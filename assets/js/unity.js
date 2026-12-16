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
    page.querySelector('[data-u16-traffic-status]').textContent=[
      'Signal piéton rouge. La voiture approche du passage.',
      'Signal piéton rouge. La voiture est arrêtée avant la ligne.',
      'Signal piéton vert. Le piéton traverse et la voiture reste à l’arrêt.'
    ][i];
  });
}

if (page?.classList.contains('u16')) {
  for (const button of page.querySelectorAll('[data-u16-jump]')) {
    button.addEventListener('click', () => {
      const section = document.getElementById('u16-' + button.dataset.u16Jump);
      section.querySelector('h4').focus({preventScroll: true});
      section.scrollIntoView({block: 'start'});
    });
  }

  const spots = [...page.querySelectorAll('[data-u16-spot]')];
  function selectSpot(selected) {
    for (const button of spots) {
      const active = selected === button;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    }
  }
  for (const button of spots) {
    button.addEventListener('click', () => selectSpot(button));
  }
  selectSpot(spots[0]);

  const lighting = [...page.querySelectorAll('[data-u16-light]')];
  const sky = page.querySelector('#u16-traffic-sky');
  for (const button of lighting) {
    button.addEventListener('click', () => {
      for (const option of lighting) option.setAttribute('aria-pressed', String(option === button));
      sky.setAttribute('fill', button.dataset.u16Light === 'nuit' ? '#101c31' : '#35516a');
    });
  }

  const slider = page.querySelector('#u16-pan-range');
  const pan = page.querySelector('.u16-pan-frame');
  function comparePan() {
    pan.style.setProperty('--pan-split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + ' % de la vue avant');
  }
  slider.addEventListener('input', comparePan);
  for (const button of page.querySelectorAll('[data-u16-pan]')) {
    button.addEventListener('click', () => {
      slider.value = button.dataset.u16Pan;
      comparePan();
    });
  }
  comparePan();
}

for (const group of page?.querySelectorAll('[data-u17-panel-group]') ?? []) {
  const options = [...group.querySelectorAll('button[aria-controls]')];
  const markers = group.querySelectorAll('.u17-location');
  options.forEach((button, selected) => {
    button.addEventListener('click', () => {
      options.forEach((option, index) => {
        const active = index === selected;
        option.setAttribute('aria-pressed', String(active));
        document.getElementById(option.getAttribute('aria-controls')).hidden = !active;
        markers[index]?.toggleAttribute('hidden', !active);
      });
    });
  });
}
