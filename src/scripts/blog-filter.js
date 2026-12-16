import { onReady } from './islands/on-ready.js';

/**
 * Blog index topic filter.
 * Cards carry data-pillar; chips carry the same value (or "all").
 * Chips with no matching card are hidden, and the whole bar is hidden
 * until at least two topics have articles.
 */
onReady(() => {
  const filter = document.querySelector('.js-blog-filter');
  const grid = document.querySelector('.js-blog-grid');
  if (!filter || !grid) return;

  const chips = [...filter.querySelectorAll('.js-blog-filter-chip')];
  const cards = [...grid.querySelectorAll('[data-pillar]')];
  const used = new Set(cards.map((card) => card.dataset.pillar));

  chips.forEach((chip) => {
    const pillar = chip.dataset.pillar;
    chip.hidden = pillar !== 'all' && !used.has(pillar);
  });
  filter.hidden = used.size < 2;

  filter.addEventListener('click', (event) => {
    const chip = event.target.closest('.js-blog-filter-chip');
    if (!chip) return;

    const pillar = chip.dataset.pillar;
    chips.forEach((item) => {
      const active = item === chip;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    cards.forEach((card) => {
      card.hidden = pillar !== 'all' && card.dataset.pillar !== pillar;
    });
  });
});
