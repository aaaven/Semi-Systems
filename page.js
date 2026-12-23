// The seven artwork images form their own sequence, separate from the two illustrations.
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');
const controls = viewer.querySelector('.controls');
const counter = viewer.querySelector('output');
const links = [...document.querySelectorAll('.enlarge')];
const plates = links.filter(link => link.querySelector('img').src.endsWith('.jpg'));
let current = 0;

function show(link) {
  current = plates.indexOf(link);
  controls.hidden = current < 0;
  photo.src = link.href;
  photo.alt = link.querySelector('img').alt;
  caption.textContent = link.dataset.title;
  counter.value = current < 0 ? '' : (current + 1) + ' / ' + plates.length;
}
function step(direction) {
  if (current >= 0) show(plates[(current + direction + plates.length) % plates.length]);
}
if (typeof viewer.showModal === 'function') {
  for (const link of links) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link);
      viewer.showModal();
    });
  }
}
viewer.querySelector('.next').addEventListener('click', () => step(1));
viewer.querySelector('.prev').addEventListener('click', () => step(-1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') step(1);
  if (event.key === 'ArrowLeft') step(-1);
});
viewer.addEventListener('click', event => {
  if (event.target.closest('button:not(.close), .controls, figcaption')) return;
  viewer.close();
});
