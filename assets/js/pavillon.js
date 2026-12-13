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
