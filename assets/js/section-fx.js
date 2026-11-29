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

  /* 2. 3D tilt on cards (desktop pointers only) */
  if (finePointer && !reduced) {
    sections.forEach((sec) => {
      sec.querySelectorAll('.glass-card').forEach((card) => {
        if (card.classList.contains('timeline-entry')) return; // keep long text cards steady
        let raf = 0;
        card.addEventListener('pointermove', (e) => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            card.style.setProperty('--rx', `${(-py * 5).toFixed(2)}deg`);
            card.style.setProperty('--ry', `${(px * 6).toFixed(2)}deg`);
          });
        });
        card.addEventListener('pointerleave', () => {
          cancelAnimationFrame(raf);
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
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
