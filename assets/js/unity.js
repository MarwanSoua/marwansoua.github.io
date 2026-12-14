const page=document.querySelector('#view-projets .u11');
if(page){
  const film=page.querySelector('video');
  const chapters=[...page.querySelectorAll('[data-sec]')];
  function mark(time){
    chapters.forEach((b,i)=>b.setAttribute('aria-pressed',String(time>=+b.dataset.sec&&(!chapters[i+1]||time<+chapters[i+1].dataset.sec))));
  }
  chapters.forEach(b=>b.onclick=()=>{film.currentTime=+b.dataset.sec;mark(film.currentTime);});
  film.addEventListener('timeupdate',()=>mark(film.currentTime));
  mark(0);
  const steps=page.querySelectorAll('[data-step]');
  steps.forEach((button,i)=>button.onclick=()=>{
    steps.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    page.querySelector('#u11-car').setAttribute('transform','translate('+(i?158:48)+' 116)');
    page.querySelector('#u11-light').setAttribute('fill',i===2?'#7dff95':'#ff807f');
    page.querySelector('#u11-person').setAttribute('cy',i===2?98:186);
    page.querySelector('[role=status]').textContent=[
      'Signal piéton rouge. La voiture approche du passage.',
      'Signal piéton rouge. La voiture est arrêtée avant la ligne.',
      'Signal piéton vert. Le piéton traverse et la voiture reste à l’arrêt.'
    ][i];
  });
}
