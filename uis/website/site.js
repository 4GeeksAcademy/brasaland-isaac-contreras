const toggle = document.querySelector('#toggle');
const navigation = document.querySelector('#nav');

function setMenu(open) {
  navigation.classList.toggle('hidden', !open);
  navigation.classList.toggle('flex', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.querySelector('header').addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

const list = document.querySelector('#platos');
if (list) {
  const cards = [...list.children];
  const detail = document.querySelector('#detalle');

  function move(direction) {
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const max = list.scrollWidth - list.clientWidth;
    let left = list.scrollLeft + direction * step;
    if (direction > 0 && list.scrollLeft >= max - 1) left = 0;
    if (direction < 0 && list.scrollLeft <= 1) left = max;
    list.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  document.querySelector('#prev').addEventListener('click', () => move(-1));
  document.querySelector('#next').addEventListener('click', () => move(1));
  for (const card of cards) {
    card.querySelector('button').addEventListener('click', () => {
      const photo = card.querySelector('img');
      detail.querySelector('img').src = photo.src;
      detail.querySelector('img').alt = photo.alt;
      detail.querySelector('h3').textContent = card.querySelector('button').textContent.trim();
      detail.querySelector('p').textContent = card.querySelector('p').textContent;
      detail.showModal();
    });
  }
}
