(() => {
  const section = document.querySelector('.certifications');
  if (!section) return;

  const viewport = section.querySelector('.badge-carousel');
  const track = section.querySelector('.badge-track');
  const original = section.querySelector('.badge-group');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  let lastWidth = 0;

  function configure() {
    track.querySelectorAll('[data-copy]').forEach(copy => copy.remove());
    section.classList.remove('is-animated');

    const width = original.getBoundingClientRect().width;

    if (reduce.matches || !width || original.children.length < 2) return;

    const count = Math.ceil(viewport.clientWidth / width) + 1;

    for (let i = 0; i < count; i++) {
      const copy = original.cloneNode(true);

      copy.dataset.copy = '';
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(a => a.tabIndex = -1);

      track.appendChild(copy);
    }

    track.style.setProperty('--badge-distance', `${width}px`);
    track.style.setProperty('--badge-duration', `${Math.max(15, width / 20)}s`);

    section.classList.add('is-animated');
  }

  viewport.addEventListener('focusout', event => {
    if (!viewport.contains(event.relatedTarget)) {
      viewport.scrollLeft = 0;
    }
  });

  function onResize() {
    const width = viewport.clientWidth;

    if (width !== lastWidth) {
      lastWidth = width;
      configure();
    }
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(onResize).observe(viewport);
  } else {
    window.addEventListener('resize', onResize);
  }

  if (reduce.addEventListener) {
    reduce.addEventListener('change', configure);
  } else {
    reduce.addListener(configure);
  }

  onResize();
})();
