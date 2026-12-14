const tour = document.querySelector('#view-projets .pdi-tour');
if (tour) {
  const stops = tour.querySelectorAll('button[data-stop]');
  const markers = tour.querySelectorAll('#pdi-action > g');
  stops.forEach((button, index) => {
    button.addEventListener('click', () => {
      stops.forEach((item, i) => {
        item.setAttribute('aria-pressed', String(i === index));
        item.querySelector('span').hidden = i !== index;
        markers[i].classList.toggle('selected', i === index);
      });
    });
  });
}

// Projection orthographique et tampon de profondeur, sans dépendance WebGL.
function makeRenderer(canvas, buffer) {
  const size = new DataView(buffer).getUint32(12,true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,size)));
  const positions = new Float32Array(buffer,28+size,meta.accessors[0].count*3);
  const indices = new Uint16Array(buffer,28+size+meta.bufferViews[1].byteOffset,meta.accessors[1].count);
  const points = new Float32Array(positions.length);
  const ctx = canvas.getContext('2d');
  const w=canvas.width, h=canvas.height;
  const depth=new Float32Array(w*h), frame=ctx.createImageData(w,h);
  const pixels=new Uint32Array(frame.data.buffer);
  const shades=Array.from({length:256},(_,i)=>0xff000000|((40+i*.54)<<16)|((37+i*.72)<<8)|(32+i*.87));
  return (yaw,pitch,zoom)=>{
    const a=Math.cos(yaw), b=Math.sin(yaw), c=Math.cos(pitch), d=Math.sin(pitch);
    const scale=Math.min(w*.415,h*.51)*zoom;
    for(let i=0;i<points.length;i+=3){
      const x=positions[i],y=positions[i+1],z=positions[i+2],rz=a*z-b*x;
      points[i]=w/2+scale*(a*x+b*z);
      points[i+1]=h*.455-scale*(c*y-d*rz);
      points[i+2]=scale*(d*y+c*rz);
    }
    depth.fill(-Infinity);pixels.fill(0);
    for(let i=0;i<indices.length;i+=3){
      const u=3*indices[i],v=3*indices[i+1],t=3*indices[i+2];
      const x=points[u],y=points[u+1],z=points[u+2];
      const X=points[v],Y=points[v+1],U=points[t],V=points[t+1];
      const ax=X-x,ay=Y-y,az=points[v+2]-z,bx=U-x,by=V-y,bz=points[t+2]-z;
      const nz=ax*by-ay*bx;
      if(Math.abs(nz)<.001)continue;
      const nx=ay*bz-az*by,ny=az*bx-ax*bz;
      const light=(-.52*nx-.76*ny+.38*nz)*Math.sign(nz)/Math.sqrt(nx*nx+ny*ny+nz*nz);
      const color=shades[Math.min(255,Math.max(0,Math.round(68+174*light+12*y/h)))];
      const left=Math.max(0,Math.ceil(Math.min(x,X,U))), right=Math.min(w-1,Math.floor(Math.max(x,X,U)));
      const top=Math.max(0,Math.ceil(Math.min(y,Y,V))),bottom=Math.min(h-1,Math.floor(Math.max(y,Y,V)));
      for(let py=top;py<=bottom;py++){
        for(let px=left;px<=right;px++){
          const r=((px-x)*by-(py-y)*bx)/nz,s=((py-y)*ax-(px-x)*ay)/nz;
          if(r<0||s<0||r+s>1)continue;
          const slot=py*w+px, distance=z+r*az+s*bz;
          if(distance>depth[slot]){depth[slot]=distance;pixels[slot]=color;}
        }
      }
    }
    ctx.putImageData(frame,0,0);
  };
}
const pavilion = document.querySelector('#view-projets .pdi');
if(pavilion){
  const view=pavilion.querySelector('canvas'), msg=pavilion.querySelector('.pv-msg');
  const controls=pavilion.querySelectorAll('[data-pv]');
  let yaw=-.43,pitch=.29,zoom=1,drag=null,render,pending=false;
  function refresh(){
    if(!render||pending)return;
    pending=true;
    requestAnimationFrame(()=>{pending=false;render(yaw,pitch,zoom);});
  }
  function change(action){
    if(action==='home'){yaw=-.43;pitch=initialPitch;zoom=1;}
    if(action==='top'){yaw=0;pitch=Math.PI/2;zoom=1;}
    if(action==='left')yaw-=.26;
    if(action==='right')yaw+=.26;
    if(action==='up')pitch+=.15;
    if(action==='down')pitch-=.15;
    if(action==='minus'||action==='plus')zoom=Math.max(.6,Math.min(3,zoom*(action==='plus'?1.2:1/1.2)));
    pitch=Math.max(-1.57,Math.min(Math.PI/2,pitch));
    refresh();
  }
  controls.forEach(btn=>{btn.disabled=true;btn.onclick=()=>change(btn.dataset.pv);});
  view.onkeydown=e=>{
    const action={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'plus','=':'plus','-':'minus',Home:'home'}[e.key];
    if(action){e.preventDefault();change(action);}
  };
  view.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch,e.pointerId];
  };
  view.onpointermove=e=>{
    if(!drag||drag[4]!==e.pointerId)return;
    yaw=drag[2]+(e.clientX-drag[0])*5/view.clientWidth;
    pitch=Math.max(-1.57,Math.min(1.57,drag[3]+(e.clientY-drag[1])*3/view.clientHeight));refresh();
  };
  view.onlostpointercapture=()=>{drag=null;};
  let revision=0,initialPitch=.29;
  const choices=pavilion.querySelectorAll('[data-mesh]');
  choices.forEach(btn=>btn.onclick=()=>loadModel(btn.dataset.mesh));
  async function loadModel(name='pavillon'){
    const id=++revision;
    msg.hidden=false;msg.textContent='Chargement…';
    controls.forEach(btn=>btn.disabled=true);
    try{
      const response=await fetch('assets/pavillon/'+name+'.glb');
      if(!response.ok)throw Error('GLB');
      const data=await response.arrayBuffer();
      if(id!==revision)return;
      render=makeRenderer(view,data);
      yaw=-.43;initialPitch=pitch=name==='arche'?-.56:.29;zoom=1;
      choices.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.mesh===name)));
      view.setAttribute('aria-label',choices.item([...choices].findIndex(x=>x.dataset.mesh===name)).textContent+' en 3D. Flèches pour tourner, plus et moins pour zoomer, Début pour réinitialiser.');
      pavilion.querySelector('#pv-info').textContent={
        pavillon:'Faites pivoter le pavillon pour examiner ses coupoles et ses façades.',
        arche:'Observez la face intérieure de l’arche et le motif qui suit la courbure du toit.',
        fenetre:'Zoomez sur le réseau de losanges qui se répète sur la fenêtre.'
      }[name];
      render(yaw,pitch,zoom);msg.hidden=true;view.parentElement.classList.add('loaded');
      controls.forEach(btn=>btn.disabled=false);
    }catch{if(id!==revision)return;controls.forEach(btn=>btn.disabled=!render);msg.textContent='Maquette indisponible. La capture Unreal est visible ci-dessous.';}
  }
  const article=pavilion.closest('[data-page]');
  const lazy=new MutationObserver(startWhenOpen);
  function startWhenOpen(){
    if(!article.hidden){
      lazy.disconnect();
      loadModel();
    }
  }
  lazy.observe(article,{attributes:true,attributeFilter:['hidden']});
  startWhenOpen();
  const hallSlider = pavilion.querySelector('#pv-split');
  pavilion.querySelectorAll('[data-photo-compare]').forEach(comparison => {
    const slider = comparison.querySelector('[data-compare-slider]');
    const frame = comparison.querySelector('.pv-frame');
    const syncSplit = () => {
      frame.style.setProperty('--split', slider.value + '%');
      slider.setAttribute('aria-valuetext', slider.value + ' % de la photo de référence');
    };

    slider.addEventListener('input', syncSplit);
    comparison.querySelectorAll('[data-split]').forEach(button => {
      button.addEventListener('click', () => {
        slider.value = button.dataset.split;
        syncSplit();
      });
    });
    syncSplit();
  });

  const scrollOptions = {behavior: 'instant', block: 'center'};
  pavilion.querySelector('[data-pv-jump]').onclick = event => {
    event.preventDefault();
    choices[0].click();
    view.focus({preventScroll: true});
    view.scrollIntoView(scrollOptions);
  };
  pavilion.querySelector('.pv-jump:not([data-pv-jump]):not([data-pv-scene])').onclick = event => {
    event.preventDefault();
    const heading = pavilion.querySelector('#pv-details-title');
    heading.setAttribute('tabindex', '-1');
    heading.focus({preventScroll: true});
    heading.scrollIntoView(scrollOptions);
  };
  pavilion.querySelector('[data-pv-scene]').onclick = event => {
    event.preventDefault();
    pavilion.querySelector('.pv-compare [data-split="0"]').click();
    hallSlider.focus({preventScroll: true});
    hallSlider.scrollIntoView(scrollOptions);
  };
}
