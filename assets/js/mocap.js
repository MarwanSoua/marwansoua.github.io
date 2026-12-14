const mocapPage = document.querySelector('.mocap-page');

if (mocapPage) {
  const selector = mocapPage.querySelector('.mocap-selector');
  const buttons = [...selector.querySelectorAll('[data-mocap-select]')];
  const clips = [...mocapPage.querySelectorAll('[data-mocap-clip]')];

  function selectClip(name) {
    for (const clip of clips) {
      clip.hidden = clip.dataset.mocapClip !== name;
      if (clip.hidden) clip.querySelector('video').pause();
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.mocapSelect === name));
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => selectClip(button.dataset.mocapSelect));
  }
  selectClip(buttons[0].dataset.mocapSelect);
  selector.hidden = false;
}
