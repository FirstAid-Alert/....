const navigation = performance.getEntriesByType('navigation')[0];
if (navigation?.type === 'reload') {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

const modelStages = document.querySelectorAll('.model-stage, .receiver-model-stage');

modelStages.forEach((stage) => {
  const model = stage.querySelector('model-viewer');
  const progress = stage.querySelector('.loader-track i');
  if (!model) return;

  model.addEventListener('progress', (event) => {
    const amount = Math.round((event.detail?.totalProgress || 0) * 100);
    if (progress) progress.style.setProperty('--load-progress', `${Math.max(amount, 3)}%`);
  });
  model.addEventListener('load', () => stage.classList.add('model-loaded'), { once: true });
  model.addEventListener('error', () => stage.classList.add('model-error'));
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.poster-header, .panel, .poster-end');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  document.body.classList.add('motion-ready');
  revealTargets.forEach((element, index) => {
    element.classList.add('motion-reveal');
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

  revealTargets.forEach((element) => revealObserver.observe(element));
}



