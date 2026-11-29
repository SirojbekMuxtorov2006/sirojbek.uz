/**
 * Ambient 3D layer — a fixed, low-opacity canvas of drifting wireframe
 * polyhedra that react to scroll position. Sits behind page content.
 * Pauses when hidden, static under prefers-reduced-motion.
 */
import * as THREE from 'three';

const canvas = document.getElementById('ambientCanvas');
if (canvas && innerWidth >= 768) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { canvas.remove(); }
  if (renderer) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 16;

    const palette = ['#3b82f6', '#38bdf8', '#60a5fa', '#34d399'];
    const geos = [
      new THREE.IcosahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0),
      new THREE.TetrahedronGeometry(1, 0), new THREE.TorusGeometry(0.8, 0.22, 8, 20),
      new THREE.BoxGeometry(1.2, 1.2, 1.2),
    ];
    const mats = palette.map((c) => new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.5 }));
    const shapes = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(geos[i % geos.length], mats[i % mats.length]);
      const side = i % 2 ? 1 : -1;
      m.userData = {
        baseY: (Math.random() - 0.5) * 30,         // spread across scroll depth
        x: side * (7 + Math.random() * 6),          // keep to the edges
        z: -2 - Math.random() * 6,
        s: 0.6 + Math.random() * 1.1,
        spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.004),
        par: 0.5 + Math.random() * 1.2,
      };
      m.scale.setScalar(m.userData.s);
      scene.add(m); shapes.push(m);
    }

    const resize = () => {
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.setSize(innerWidth, innerHeight, false);
      camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    };
    addEventListener('resize', resize); resize();

    const mouse = { x: 0, y: 0 };
    addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });

    let raf = 0, running = false;
    const render = () => {
      const sy = scrollY / 60; // world units per scroll
      for (const m of shapes) {
        const d = m.userData;
        m.position.set(d.x + mouse.x * d.par, d.baseY + sy * d.par - mouse.y * d.par, d.z);
        m.rotation.x += d.spin.x; m.rotation.y += d.spin.y; m.rotation.z += d.spin.z;
      }
      renderer.render(scene, camera);
    };
    const loop = () => { if (!running) return; render(); raf = requestAnimationFrame(loop); };
    const start = () => { if (!running && !reduced) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    if (reduced) { render(); addEventListener('scroll', render, { passive: true }); } else start();
    canvas.classList.add('is-ready');
    addEventListener('pagehide', () => { stop(); geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); renderer.dispose(); });
  }
}
