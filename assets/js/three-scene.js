/**
 * Hero 3D scene — interactive neural network field + wireframe core.
 * Three.js (ES module). Progressive enhancement: the page works without it.
 * - Respects prefers-reduced-motion (renders one static frame)
 * - Pauses when hero is off-screen or tab hidden
 * - DPR capped, particle count scales with viewport
 * - Fully disposes GPU resources on teardown
 */
import * as THREE from 'three';

const hero = document.getElementById('home');
const canvas = document.getElementById('heroCanvas');

if (hero && canvas) init();

function init() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    canvas.remove(); // no WebGL — silently fall back to the CSS background
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 14;

  const BLUE = new THREE.Color('#ff5722');
  const SKY = new THREE.Color('#e4beb4');

  /* ---------- Particle network ---------- */
  const isSmall = () => innerWidth < 768;
  const COUNT = isSmall() ? 70 : 170;
  const LINK_DIST = 4.2;
  const MAX_LINKS = COUNT * 6;

  const pos = new Float32Array(COUNT * 3);
  const vel = new Float32Array(COUNT * 3);
  const bounds = { x: 14, y: 8, z: 5 };
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * bounds.x * 2;
    pos[i * 3 + 1] = (Math.random() - 0.5) * bounds.y * 2;
    pos[i * 3 + 2] = (Math.random() - 0.5) * bounds.z * 2;
    vel[i * 3] = (Math.random() - 0.5) * 0.008;
    vel[i * 3 + 1] = (Math.random() - 0.5) * 0.008;
    vel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
  }

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pointsMat = new THREE.PointsMaterial({
    color: SKY, size: 0.17, transparent: true, opacity: 1,
    sizeAttenuation: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(pointsGeo, pointsMat);

  const linePos = new Float32Array(MAX_LINKS * 6);
  const lineCol = new Float32Array(MAX_LINKS * 6);
  const linesGeo = new THREE.BufferGeometry();
  linesGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  linesGeo.setAttribute('color', new THREE.BufferAttribute(lineCol, 3));
  linesGeo.setDrawRange(0, 0);
  const linesMat = new THREE.LineBasicMaterial({
    vertexColors: true, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const lines = new THREE.LineSegments(linesGeo, linesMat);

  const network = new THREE.Group();
  network.add(points, lines);
  scene.add(network);

  /* ---------- Wireframe core (behind the portrait, right side) ---------- */
  const core = new THREE.Group();
  const icoGeo = new THREE.IcosahedronGeometry(2.6, 1);
  const icoMat = new THREE.MeshBasicMaterial({ color: BLUE, wireframe: true, transparent: true, opacity: 0.5 });
  const ico = new THREE.Mesh(icoGeo, icoMat);
  const innerGeo = new THREE.OctahedronGeometry(1.5, 0);
  const innerMat = new THREE.MeshBasicMaterial({ color: SKY, wireframe: true, transparent: true, opacity: 0.6 });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  const ringGeo = new THREE.TorusGeometry(3.7, 0.012, 8, 160);
  const ringMat = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.55 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2.4;
  core.add(ico, inner, ring);
  scene.add(core);

  /* ---------- Sizing ---------- */
  function resize() {
    const { clientWidth: w, clientHeight: h } = hero;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // place core roughly behind the portrait column (right), smaller on mobile
    const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const visW = visH * camera.aspect;
    if (w >= 1024) { core.position.set(visW * 0.27, -visH * 0.02, -3); core.scale.setScalar(1.55); }
    else { core.position.set(0, -visH * 0.18, -4); core.scale.setScalar(0.8); }
    bounds.x = visW / 2 + 1; bounds.y = visH / 2 + 1;
  }
  new ResizeObserver(resize).observe(hero);
  resize();

  /* ---------- Input ---------- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
  }, { passive: true });

  /* ---------- Loop ---------- */
  let visible = true, running = false, raf = 0, t0 = performance.now();
  const tmp = new THREE.Color();

  function step(time) {
    const t = (time - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    // move particles & bounce at bounds
    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      pos[k] += vel[k]; pos[k + 1] += vel[k + 1]; pos[k + 2] += vel[k + 2];
      if (Math.abs(pos[k]) > bounds.x) vel[k] *= -1;
      if (Math.abs(pos[k + 1]) > bounds.y) vel[k + 1] *= -1;
      if (Math.abs(pos[k + 2]) > bounds.z) vel[k + 2] *= -1;
    }
    pointsGeo.attributes.position.needsUpdate = true;

    // build links
    let n = 0;
    for (let i = 0; i < COUNT && n < MAX_LINKS; i++) {
      for (let j = i + 1; j < COUNT && n < MAX_LINKS; j++) {
        const dx = pos[i * 3] - pos[j * 3], dy = pos[i * 3 + 1] - pos[j * 3 + 1], dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < LINK_DIST) {
          const a = 1 - d / LINK_DIST;
          tmp.copy(BLUE).lerp(SKY, a).multiplyScalar(a);
          const o = n * 6;
          linePos[o] = pos[i * 3]; linePos[o + 1] = pos[i * 3 + 1]; linePos[o + 2] = pos[i * 3 + 2];
          linePos[o + 3] = pos[j * 3]; linePos[o + 4] = pos[j * 3 + 1]; linePos[o + 5] = pos[j * 3 + 2];
          lineCol[o] = lineCol[o + 3] = tmp.r; lineCol[o + 1] = lineCol[o + 4] = tmp.g; lineCol[o + 2] = lineCol[o + 5] = tmp.b;
          n++;
        }
      }
    }
    linesGeo.setDrawRange(0, n * 2);
    linesGeo.attributes.position.needsUpdate = true;
    linesGeo.attributes.color.needsUpdate = true;

    // parallax + scroll depth
    const sy = Math.min(scrollY / (hero.clientHeight || 1), 1);
    network.rotation.y = mouse.x * 0.18 + t * 0.02;
    network.rotation.x = -mouse.y * 0.1;
    network.position.y = sy * 2;
    core.rotation.y = t * 0.18 + mouse.x * 0.5;
    core.rotation.x = Math.sin(t * 0.25) * 0.2 - mouse.y * 0.35;
    inner.rotation.y = -t * 0.5; inner.rotation.z = t * 0.3;
    ring.rotation.z = t * 0.12;
    core.position.y += (Math.sin(t * 0.8) * 0.002);
    canvas.style.opacity = String(1 - sy * 0.8);

    renderer.render(scene, camera);
  }

  function loop(time) {
    if (!running) return;
    step(time);
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!running && !reduced) { running = true; raf = requestAnimationFrame(loop); } }
  function stop() { running = false; cancelAnimationFrame(raf); }

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : visible && start()));

  if (reduced) step(performance.now()); else start();
  canvas.classList.add('is-ready');

  addEventListener('pagehide', () => {
    stop();
    [pointsGeo, linesGeo, icoGeo, innerGeo, ringGeo].forEach((g) => g.dispose());
    [pointsMat, linesMat, icoMat, innerMat, ringMat].forEach((m) => m.dispose());
    renderer.dispose();
  });
}
