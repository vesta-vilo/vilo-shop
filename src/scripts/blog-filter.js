import { onReady } from './islands/on-ready.js';

/**
 * Blog index: date release and topic filter.
 *
 * Every card carries data-release (YYYY-MM-DD) and data-pillar. Cards dated after today
 * (US Pacific time) stay hidden; the rest are shown. Chips carry the same pillar value
 * (or "all"); a chip with no released card is hidden, and the whole bar is hidden until
 * at least two topics have released articles.
 */
onReady(() => {
  const filter = document.querySelector('.js-blog-filter');
  const grid = document.querySelector('.js-blog-grid');
  if (!filter || !grid) return;

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
  const cards = [...grid.querySelectorAll('[data-pillar]')].filter((card) => {
    const released = !card.dataset.release || card.dataset.release <= today;
    card.hidden = !released;
    return released;
  });

  const chips = [...filter.querySelectorAll('.js-blog-filter-chip')];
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
