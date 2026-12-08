const menu = document.querySelector('.menu');
const links = document.querySelector('#navlinks');
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!expanded));
  links.classList.toggle('open', !expanded);
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  links.classList.remove('open');
}));
window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); menu.focus();
  }
});

// Add optional skills only if they fit without increasing the overview height.
(() => {
  const grid = document.querySelector('.glance-grid');
  const extras = Array.from(document.querySelectorAll('.glance-extra'));
  if (!grid || !extras.length) return;
  let frame = 0;
  let lastWidth = -1;
  const fit = () => {
    extras.forEach(pill => { pill.hidden = true; });
    const card = extras[0].closest('.glance-card');
    const baseline = card.getBoundingClientRect().height;
    for (const pill of extras) {
      pill.hidden = false;
      if (card.getBoundingClientRect().height > baseline + 0.5 || card.scrollHeight > card.clientHeight + 1) pill.hidden = true;
    }
  };
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fit);
  };
  schedule();
  window.addEventListener('resize', schedule, { passive: true });
  if (document.fonts) document.fonts.ready.then(schedule);
  if ('ResizeObserver' in window) {
    new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;
      if (Math.abs(width - lastWidth) > 0.5) {
        lastWidth = width;
        schedule();
      }
    }).observe(grid);
  }
})();
