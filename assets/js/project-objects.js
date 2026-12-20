const fallbackMessage = 'La 3D est indisponible sur ce navigateur. L’aperçu reste visible.';

for (const gallery of document.querySelectorAll('[data-object-gallery]')) {
  const choices = [...gallery.querySelectorAll('[data-object-choice]')];
  const panels = [...gallery.querySelectorAll('[data-object-panel]')];

  for (const [index, choice] of choices.entries()) {
    choice.addEventListener('click', () => {
      choices.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
      panels.forEach((panel, position) => { panel.hidden = position !== index; });
    });
  }

  for (const panel of panels) {
    const viewer = panel.querySelector('model-viewer');
    const stage = panel.querySelector('.object-stage');
    const open = panel.querySelector('[data-object-load]');
    const status = panel.querySelector('[role="status"]');

    function fallback() {
      stage.classList.remove('object-loaded');
      viewer.setAttribute('inert', '');
      viewer.removeAttribute('src');
      open.disabled = false;
      status.textContent = fallbackMessage;
    }

    viewer.addEventListener('load', () => {
      stage.classList.add('object-loaded');
      viewer.removeAttribute('inert');
      open.disabled = false;
      open.textContent = 'Réinitialiser la vue';
      status.textContent = 'Fais glisser pour tourner et zoome pour examiner le modèle.';
    });

    viewer.addEventListener('error', () => {
      open.textContent = 'Ouvrir en 3D';
      fallback();
    });

    open.addEventListener('click', async () => {
      if (stage.classList.contains('object-loaded')) {
        viewer.cameraOrbit = viewer.getAttribute('camera-orbit');
        viewer.cameraTarget = 'auto auto auto';
        viewer.fieldOfView = 'auto';
        viewer.jumpCameraToGoal();
        return;
      }

      open.disabled = true;
      status.textContent = 'Chargement du modèle 3D…';
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) {
          fallback();
          return;
        }
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js');
        viewer.setAttribute('src', viewer.dataset.src);
      } catch {
        fallback();
      }
    });
  }
}

const signalHeading = document.querySelector('#pfe-signals-title');
document.querySelector('[data-jump-to-signals]')?.addEventListener('click', () => {
  signalHeading.focus({preventScroll: true});
  signalHeading.scrollIntoView({block: 'center', behavior: 'instant'});
});
