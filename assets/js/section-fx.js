/**
 * Section FX — progressive enhancement for Experience, Skills, Projects,
 * Services and Education. Pure DOM, no dependencies.
 */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const ids = ['experience', 'skills', 'projects', 'services', 'education'];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

  /* 1. Section index numbers + stagger indexes */
  sections.forEach((sec, i) => {
    sec.dataset.index = String(i + 1).padStart(2, '0');
    sec.querySelectorAll('.glass-card').forEach((card, n) => card.style.setProperty('--i', n % 6));
  });

  /* 2. 3D tilt & cursor spotlight on cards (desktop pointers only) */
  if (finePointer && !reduced) {
    sections.forEach((sec) => {
      sec.querySelectorAll('.glass-card').forEach((card) => {
        if (card.classList.contains('timeline-entry')) return; // keep long text cards steady
        const isProject = card.classList.contains('project-showcase-card');
        const isSkill = card.classList.contains('skill-domain-card');
        const hasSpotlight = isProject || isSkill;
        const maxTiltX = isProject ? 8.5 : isSkill ? 6.5 : 5;
        const maxTiltY = isProject ? 10 : isSkill ? 7.5 : 6;
        let raf = 0;

        card.addEventListener('pointerenter', () => {
          if (hasSpotlight) card.classList.add('is-tilting');
        });

        card.addEventListener('pointermove', (e) => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const r = card.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width;
            const ny = (e.clientY - r.top) / r.height;
            const px = nx - 0.5;
            const py = ny - 0.5;
            card.style.setProperty('--rx', `${(-py * maxTiltX * 2).toFixed(2)}deg`);
            card.style.setProperty('--ry', `${(px * maxTiltY * 2).toFixed(2)}deg`);
            if (hasSpotlight) {
              card.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
              card.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
            }
          });
        });

        card.addEventListener('pointerleave', () => {
          cancelAnimationFrame(raf);
          card.classList.remove('is-tilting');
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
          if (hasSpotlight) {
            card.style.setProperty('--mx', '50%');
            card.style.setProperty('--my', '50%');
          }
        });
      });
    });
  }

  /* 3. Timeline progress fill driven by scroll */
  const tl = document.querySelector('.career-timeline');
  if (tl) {
    const update = () => {
      const r = tl.getBoundingClientRect();
      const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      tl.style.setProperty('--tl-p', p.toFixed(4));
      tl.querySelectorAll('.timeline-entry').forEach((en) => {
        const er = en.getBoundingClientRect();
        en.classList.toggle('is-passed', er.top < vh * 0.6);
      });
    };
    addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    addEventListener('resize', update);
    update();
  }

})();
