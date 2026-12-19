const street = document.querySelector('.pfe-street');

if (street) {
  const viewer = street.querySelector('model-viewer');
  const poster = street.querySelector('.pfe-street-poster');
  const openButton = street.querySelector('.pfe-street-load');
  const tools = street.querySelector('.pfe-street-tools');
  const status = street.querySelector('.pfe-street-status');

  function showFallback() {
    viewer.hidden = true;
    poster.hidden = false;
    tools.hidden = true;
    openButton.hidden = false;
    openButton.disabled = false;
    status.textContent = 'La 3D n’a pas pu se charger. L’aperçu reste disponible.';
  }

  viewer.addEventListener('load', () => {
    viewer.hidden = false;
    poster.hidden = true;
    tools.hidden = false;
    openButton.hidden = true;
    status.textContent = 'Fais glisser pour tourner et zoome pour examiner le passage.';
    tools.querySelector('button').focus({preventScroll: true});
  });
  viewer.addEventListener('error', showFallback);

  openButton.addEventListener('click', async () => {
    openButton.disabled = true;
    status.textContent = 'Chargement du modèle 3D…';
    try {
      await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js');
      await customElements.whenDefined('model-viewer');
      viewer.setAttribute('src', 'assets/pfe/traversee-pfe.glb');
      viewer.hidden = false;
    } catch {
      showFallback();
    }
  });

  for (const button of tools.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      viewer.cameraOrbit = button.dataset.streetOrbit;
      viewer.cameraTarget = button.dataset.streetTarget;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) viewer.jumpCameraToGoal();
    });
  }

  const details = {
    passage: 'Le marquage délimite la zone de traversée entre les deux trottoirs.',
    feux: 'Le niveau comporte des feux routiers et des signaux piétons. Leur séquence est pilotée dans la simulation Unreal.',
    trottoir: 'Le trottoir donne un point de repère pour observer la route avant le franchissement.'
  };
  for (const hotspot of viewer.querySelectorAll('[data-point]')) {
    hotspot.addEventListener('click', () => {
      status.textContent = details[hotspot.dataset.point];
    });
  }
}
