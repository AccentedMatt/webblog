(() => {
  const section = document.querySelector('.certifications');
  if (!section) return;
  const viewport = section.querySelector('.badge-carousel');
  const track = section.querySelector('.badge-track');
  const original = section.querySelector('.badge-group');
  const button = section.querySelector('.badge-pause');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastWidth = 0;
  function configure() {
    track.querySelectorAll('[data-copy]').forEach(copy => copy.remove());
    section.classList.remove('is-animated');
    button.hidden = true;
    const width = original.getBoundingClientRect().width;
    if (reduce.matches || !width || original.children.length < 2) return;
    // Clone enough complete groups to cover the viewport throughout the loop.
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
    button.hidden = false;
  }
  button.addEventListener('click', () => {
    const paused = section.classList.toggle('is-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.textContent = paused ? 'Resume carousel' : 'Pause carousel';
  });
  viewport.addEventListener('focusout', event => {
    if (!viewport.contains(event.relatedTarget)) viewport.scrollLeft = 0;
  });
  // Avoid rebuilding the animation on unrelated resize events.
  function onResize() {
    const width = viewport.clientWidth;
    if (width !== lastWidth) { lastWidth = width; configure(); }
  }
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(viewport);
  else window.addEventListener('resize', onResize);
  if (reduce.addEventListener) reduce.addEventListener('change', configure);
  else reduce.addListener(configure);
  onResize();
})();
