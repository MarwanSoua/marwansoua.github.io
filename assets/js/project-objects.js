const fallbackMessage = 'La 3D est indisponible sur ce navigateur. L’aperçu reste visible.';
let viewerModule;

function prepareViewer() {
  if (!viewerModule) {
    viewerModule = (async () => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) throw new Error('WebGL 2 indisponible');
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      await import('https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js');
    })();
  }
  return viewerModule;
}

const loads = new Map();
const nearViewport = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    nearViewport.unobserve(entry.target);
    loads.get(entry.target)();
    loads.delete(entry.target);
  }
}, {rootMargin: '160px 0px'});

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
    const reset = panel.querySelector('[data-object-reset]');
    const status = panel.querySelector('[role="status"]');

    function fallback() {
      stage.classList.remove('object-loaded');
      viewer.setAttribute('inert', '');
      viewer.removeAttribute('src');
      reset.hidden = true;
      status.textContent = fallbackMessage;
    }

    viewer.addEventListener('load', () => {
      stage.classList.add('object-loaded');
      viewer.removeAttribute('inert');
      reset.hidden = false;
      status.textContent = 'Fais glisser pour tourner et zoome pour examiner le modèle.';
    });

    viewer.addEventListener('error', fallback);
    reset.addEventListener('click', () => {
      viewer.cameraOrbit = viewer.getAttribute('camera-orbit');
      viewer.cameraTarget = 'auto auto auto';
      viewer.fieldOfView = 'auto';
      viewer.jumpCameraToGoal();
    });

    loads.set(stage, async () => {
      try {
        await prepareViewer();
        viewer.loading = 'eager';
        viewer.setAttribute('src', viewer.dataset.src);
      } catch {
        fallback();
      }
    });
    nearViewport.observe(stage);
  }
}

const signalHeading = document.querySelector('#pfe-signals-title');
document.querySelector('[data-jump-to-signals]')?.addEventListener('click', () => {
  signalHeading.focus({preventScroll: true});
  signalHeading.scrollIntoView({block: 'center', behavior: 'instant'});
});
