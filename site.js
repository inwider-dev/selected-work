const filters = document.querySelector('.filters');
const grid = document.querySelector('.grid');
const cards = [...grid.querySelectorAll('.card')];
const count = document.querySelector('#count');
const buttons = [...filters.querySelectorAll('button')];
filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  grid.classList.toggle('is-filtered', filter !== 'all');
  buttons.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
  let total = 0;
  cards.forEach((card) => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
    if (!card.hidden) total += 1;
  });
  count.textContent = String(total).padStart(2, '0');
});
