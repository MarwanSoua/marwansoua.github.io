const street = document.querySelector('.pfe-street');

if (street) {
  const viewer = street.querySelector('model-viewer');
  const poster = street.querySelector('.pfe-street-poster');
  const openButton = street.querySelector('.pfe-street-load');
  const views = [...street.querySelectorAll('[data-street-orbit]')];
  const status = street.querySelector('.pfe-street-status');
  let activeView = views[0];

  function applyCamera() {
    viewer.cameraOrbit = activeView.dataset.streetOrbit;
    viewer.cameraTarget = activeView.dataset.streetTarget;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) viewer.jumpCameraToGoal();
  }

  function showFallback(message) {
    viewer.hidden = true;
    poster.hidden = false;
    openButton.disabled = false;
    status.textContent = message;
  }

  viewer.addEventListener('load', () => {
    viewer.hidden = false;
    poster.hidden = true;
    openButton.hidden = true;
    applyCamera();
    status.textContent = 'Fais glisser pour tourner et zoome pour examiner le passage.';
    if (street.getClientRects().length && document.activeElement === document.body) {
      activeView.focus({preventScroll: true});
    }
  });
  const fallbackMessage = 'La 3D n’a pas pu se charger. Les trois angles restent disponibles en images.';
  viewer.addEventListener('error', () => showFallback(fallbackMessage));

  openButton.addEventListener('click', async () => {
    openButton.disabled = true;
    status.textContent = 'Chargement du modèle 3D…';
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) {
        showFallback('WebGL est indisponible sur ce navigateur. Les trois angles restent disponibles en images.');
        return;
      }
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js');
      await customElements.whenDefined('model-viewer');
      viewer.setAttribute('src', 'assets/pfe/traversee-pfe.glb');
      viewer.hidden = false;
    } catch {
      showFallback(fallbackMessage);
    }
  });

  for (const button of views) {
    button.addEventListener('click', () => {
      activeView = button;
      for (const view of views) view.setAttribute('aria-pressed', String(view === activeView));
      poster.src = 'assets/pfe/' + activeView.dataset.streetPoster;
      poster.alt = activeView.textContent + ' du tronçon de traversée du PFE.';
      if (viewer.loaded) applyCamera();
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
