/* V1.3 DOM simulation — not a browser test. */
import {readFileSync} from 'node:fs';
function runChecks(source){
 const results=[];const check=(name,ok)=>{results.push([name,!!ok]);if(!ok)throw Error(name)};
 let focus=null,scroll=420,frames=[],observers=[];
 class E{
   constructor(tag='div',txt=''){this.tagName=tag.toUpperCase();this._text=txt;this.children=[];this.attrs={};this.events={};this.matches={};this.style={overflow:'',setProperty(){}};this.hidden=false;this.open=false;this.isConnected=true;this._classes=new Set();this.classList={add:(...n)=>n.forEach(x=>this._classes.add(x)),remove:(...n)=>n.forEach(x=>this._classes.delete(x)),contains:n=>this._classes.has(n),toggle:(n,f)=>{let v=f===undefined?!this._classes.has(n):f;v?this._classes.add(n):this._classes.delete(n);return v;}}}
   get textContent(){return this._text+this.children.map(c=>c.textContent).join('')} set textContent(v){this._text=v;this.children=[]}
   get firstChild(){return this.children[0]||null}
   get className(){return [...this._classes].join(' ')}set className(v){this._classes=new Set(v.split(/\s+/).filter(Boolean))}
   append(...els){for(const el of els){if(el.parentElement)el.remove();this.children.push(el);el.parentElement=this;el.isConnected=true}}
   before(el){const p=this.parentElement;if(!p)return;const i=p.children.indexOf(this);p.children.splice(i,0,el);el.parentElement=p}
   remove(){if(this.parentElement){let p=this.parentElement;p.children=p.children.filter(c=>c!==this);this.parentElement=null;}this.isConnected=false}
   replaceChildren(...els){this.children=[];this._text='';this.append(...els)}
   setAttribute(k,v){this.attrs[k]=String(v)}getAttribute(k){return this.attrs[k]??null}removeAttribute(k){delete this.attrs[k]}
   querySelectorAll(q){if(this.matches[q])return this.matches[q];let found=[];const visit=n=>{for(const c of n.children){if(q.startsWith('.')?c.classList.contains(q.slice(1)):c.tagName===q.toUpperCase())found.push(c);visit(c)}};visit(this);return found}
   querySelector(q){return this.querySelectorAll(q)[0]||null}
   addEventListener(n,fn){(this.events[n]??=[]).push(fn)}emit(n,extra={}){for(const fn of this.events[n]||[])fn({target:this,...extra})}
   click(){this.emit('click')} focus(){focus=this}
   showModal(){if(this.open)throw Error('double modal');this.open=true}
   close(){this.open=false;this.emit('close')}
 }
 const root=new E(),project=new E(),skills=new E(),skillGrid=new E(),tree=new E(),tabs=new E(),body=new E('body');skills.append(skillGrid);skillGrid.className='skills-bento';const skillCards=Object.fromEntries(["methodologie","rigueur","moteurs","tracking","mocap","modelisation","gameplay","optimisation","validation"].map(k=>{const card=new E();card.scrollIntoView=()=>{scroll=500};skillGrid.append(card);return ['competence-'+k,card]}));root.classList.add('active');root.append(tree);project.append(tabs);
 const step=Array.from({length:8},(_,i)=>{const el=new E('li');el.append(new E('strong','Step '+i));root.append(el);return el});
 const dom=Array.from({length:5},(_,i)=>{const el=new E('article');el.append(new E('h3','Domain '+i));root.append(el);return el});
 const pillar=Array.from({length:8},(_,i)=>{const el=new E('article');el.append(new E('h3','Pillar '+i));root.append(el);return el});
 const fam=[5,4,6,4,3,4].map((n,i)=>{const el=new E('article');const h=new E('h3');h.append(new E('svg'),new E('b','Family '+i));const ul=new E('ul');for(let k=0;k<n;k++){const li=new E('li');li.append(new E('strong','Tech '+i+'-'+k),new E('span','Description'));ul.append(li)}el.append(h,ul);tree.append(el);return el});
 root.matches['.profile-cycle-steps li']=step;root.matches['.profile-domains .profile-card']=dom;root.matches['.profile-pillars .profile-card']=pillar;root.matches['.profile-family']=fam;root.matches['.profile-tree']=[tree];root.matches['.profile-section,.profile-card,.profile-cycle,.profile-cycle-steps li,.profile-family,.profile-domains,.profile-pillars']=[...step,...dom,...pillar,...fam];
 const tech=fam.flatMap(f=>f.querySelectorAll('li'));
 const doc={body,hidden:false,addEventListener(){},createElement:t=>new E(t),getElementById:id=>id==='view-profil'?root:id==='view-projets'?project:id==='view-competences'?skills:skillCards[id]||null,querySelector:q=>{const m=q.match(/data-project="(\d)"/);return m?projectTabs[+m[1]-1]:null}};
 const projectTabs=Array.from({length:4},()=>new E('button'));project.matches['.project-tabs']=[tabs];let selected=0;projectTabs.forEach((t,i)=>t.addEventListener('click',()=>{selected=i+1}));
 let hash='#profil/approche';const handlers={};const location={get hash(){return hash},set hash(v){hash=v.startsWith('#')?v:'#'+v;root.classList.toggle('active',hash.startsWith('#profil'));project.classList.toggle('active',hash==='#projets');skills.classList.toggle('active',hash==='#competences');scroll=0;for(const o of observers)o();for(const f of handlers.hashchange||[])f();}};
 const history={pushState(s,_,v){hash=v}};const win={dispatchEvent(e){const v=hash;location.hash=v;},get scrollY(){return scroll},scrollTo:o=>{scroll=o.top},addEventListener:(n,f)=>(handlers[n]??=[]).push(f),IntersectionObserver:true};
 const raf=f=>{frames.push(f);return frames.length};const flush=()=>{while(frames.length)frames.shift()()};
 class MO{constructor(f){this.f=f}observe(){if(!observers.includes(this.f))observers.push(this.f)}}
 let io;class IO{constructor(f){io=f}observe(){}}
 new Function('document','window','location','HTMLDialogElement','matchMedia','MutationObserver','IntersectionObserver','requestAnimationFrame','cancelAnimationFrame','history','Event',source)(doc,win,location,E,()=>({matches:false}),MO,IO,raf,()=>{},history,class{constructor(type){this.type=type}});
 const dialog=root.querySelector('dialog'), all=[...step,...dom,...pillar,...tech],btns=all.map(el=>el.querySelector('.profile-detail-trigger'));
 check('47 triggers',btns.length===47&&btns.every(Boolean));
 check('native dialog accessible name',dialog.getAttribute('aria-labelledby')==='profile-detail-title');
 check('all buttons have labels',btns.every(b=>b.getAttribute('aria-label').startsWith('Explorer : ')));
 for(let i=0;i<btns.length;i++){btns[i].click();check('open/close fiche '+(i+1),dialog.open&&btns[i].getAttribute('aria-expanded')==='true'&&body.style.overflow==='hidden');dialog.querySelector('.profile-close').click();check('restore focus fiche '+(i+1),!dialog.open&&focus===btns[i]&&btns[i].getAttribute('aria-expanded')==='false'&&body.style.overflow==='');}
 btns[0].click();dialog.click();check('backdrop closes',!dialog.open);
 const groupsToTest=[[0,8],[8,5],[13,8],[21,26]];
 const prev=dialog.querySelector('.profile-dialog-prev'),next=dialog.querySelector('.profile-dialog-next'),count=dialog.querySelector('.profile-dialog-count');
 for(const [start,n] of groupsToTest){
   btns[start].click();check('group start '+start,prev.disabled&&count.textContent==='1 / '+n&&!next.disabled);
   for(let i=1;i<n;i++){next.click();check('next '+start+' '+i,dialog.open&&count.textContent===(i+1)+' / '+n&&btns[start+i].getAttribute('aria-expanded')==='true'&&btns[start+i-1].getAttribute('aria-expanded')==='false');}
   check('last boundary '+start,next.disabled&&!prev.disabled);next.click();check('no overflow '+start,count.textContent===n+' / '+n);
   for(let i=n-2;i>=0;i--){prev.click();check('previous '+start+' '+i,count.textContent===(i+1)+' / '+n&&btns[start+i].getAttribute('aria-expanded')==='true');}
   check('first boundary '+start,prev.disabled&&!next.disabled);prev.click();check('no underflow '+start,count.textContent==='1 / '+n);
   dialog.querySelector('.profile-close').click();check('return original focus '+start,focus===btns[start]&&!dialog.open);
   btns[start].click();next.click();dialog.querySelector('.profile-close').click();check('return origin after navigating '+start,focus===btns[start]&&!dialog.open&&btns[start+1].getAttribute('aria-expanded')==='false');
 }

 const actions=root.querySelectorAll('.profile-tree-action');check('six branches initially expanded',fam.every(f=>!f.querySelector('ul').hidden));
 actions[1].click();check('collapse all',fam.every(f=>f.querySelector('ul').hidden&&f.querySelector('.profile-family-toggle').getAttribute('aria-expanded')==='false'));
 fam[0].querySelector('.profile-family-toggle').click();check('single branch',!fam[0].querySelector('ul').hidden&&fam.slice(1).every(f=>f.querySelector('ul').hidden));
 actions[0].click();check('expand all',fam.every(f=>!f.querySelector('ul').hidden));
 btns[0].click();dialog.querySelector('.profile-detail-link').click();check('project navigation',hash==='#projets'&&selected===1&&!dialog.open);
 check('return control',!!project.querySelector('.profile-return-link'));
 project.querySelector('.profile-return-link').click();flush();check('restore reading',hash==='#profil/approche'&&scroll===420&&focus===btns[0]&&!project.querySelector('.profile-return-link'));
 io([{target:step[0],isIntersecting:true}]);check('visible animation',step[0].classList.contains('profile-v13-visible'));io([{target:step[0],isIntersecting:false}]);check('offscreen animation flag removed',!step[0].classList.contains('profile-v13-visible'));
 btns[0].click();scroll=0;const skillLink=dialog.querySelector('.profile-skill-link');check('methodology skill link',skillLink.textContent.includes('Méthodologie de projet'));skillLink.click();flush();check('skill target navigation',hash==='#competences'&&focus===skillCards['competence-methodologie']&&scroll===500&&!dialog.open);check('skill return control',!!skills.querySelector('.profile-return-link'));skills.querySelector('.profile-return-link').click();flush();check('skill return reading',hash==='#profil/approche'&&scroll===420&&focus===btns[0]&&!skills.querySelector('.profile-return-link'));
 btns[12].click();check('no invented training skill',!dialog.querySelector('.profile-skill-link'));dialog.querySelector('.profile-close').click();
 check('return marker cleared',root.getAttribute('data-profile-return-hash')===null);
 check('V1.4 active class',root.classList.contains('profile-v14'));
 return results;
}
const results=runChecks(readFileSync(new URL('../assets/js/profile-v13.js',import.meta.url),'utf8')); console.log(results.length+'/'+results.length+' checks passed');
