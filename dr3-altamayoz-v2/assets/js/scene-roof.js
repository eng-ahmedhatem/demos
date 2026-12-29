/* Hero scene: a steel portal-frame hangar. As the visitor scrolls through the hero, the UPVC
   sheets fly in and lock onto the purlins one by one, the gold ridge cap closes the roof, then
   rain starts and bounces off it — the brand's "shield" idea, and a count of panels like the calculator.
   HTML: <div class="scene" data-component="scene-roof"><img class="scene__poster" …></div>
   Listens to "roof:set" on its root: { type: 'sheet' | 'tile' } or { color: '#hex' }.
   Shapes in code only, no model files, under 60k triangles. ?poster renders the finished roof. */
const NAME = 'scene-roof';

async function build(THREE, { scene, camera, root }) {
  const small = innerWidth < 768;
  const forced = new URLSearchParams(location.search).has('poster');
  const hero = root.closest('.hero');
  const hud = { count: hero?.querySelector('[data-roof-count]'), total: hero?.querySelector('[data-roof-total]'), bar: hero?.querySelector('[data-roof-bar]') };
  camera.fov = 32; camera.near = 0.1; camera.far = 120; camera.updateProjectionMatrix();

  scene.fog = new THREE.Fog(0x021a33, 18, 42);
  scene.add(new THREE.HemisphereLight(0xcfe0ff, 0x021a33, 1.1));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.8); key.position.set(6, 10, 7); scene.add(key);
  const rim = new THREE.PointLight(0xf2b705, 60, 22, 1.5); rim.position.set(-5, 6, -6); scene.add(rim);

  const world = new THREE.Group(); scene.add(world);
  const X = 7, HE = 2.3, R = 1.35, FR = 6, BAY = 1.35, LZ = (FR - 1) * BAY, OVER = 0.32;
  const halfX = X / 2, pitch = Math.atan(R / halfX), hyp = Math.hypot(R, halfX), LS = hyp + OVER;
  const steel = new THREE.MeshStandardMaterial({ color: 0x3d5168, roughness: 0.45, metalness: 0.65 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: 0.3, metalness: 0.7 });
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); world.add(m); return m; };

  // ground: a blueprint grid and a concrete slab
  const grid = new THREE.GridHelper(40, 40, 0x1c4a7a, 0x0d3158); grid.position.y = -0.01; world.add(grid);
  add(new THREE.BoxGeometry(X + 1.6, 0.18, LZ + 1.8), new THREE.MeshStandardMaterial({ color: 0x24405f, roughness: 0.9 }), 0, 0.09, 0);

  // portal frames: columns and rafters
  const col = new THREE.BoxGeometry(0.2, HE, 0.2);
  const raf = new THREE.BoxGeometry(hyp + 0.1, 0.22, 0.16);
  for (let f = 0; f < FR; f++) {
    const z = -LZ / 2 + f * BAY;
    [-1, 1].forEach((sd) => {
      add(col, steel, sd * halfX, 0.18 + HE / 2, z);
      add(raf, steel, sd * halfX / 2, 0.18 + HE + R / 2, z, 0, 0, -sd * pitch);
    });
  }
  // purlins (primer gold) and eave beams
  const pur = new THREE.BoxGeometry(0.09, 0.12, LZ + 0.5);
  for (let k = 0; k <= 4; k++) {
    const t = k / 4;
    [-1, 1].forEach((sd) => add(pur, gold, sd * halfX * (1 - t), 0.18 + HE + R * t + 0.12, 0, 0, 0, -sd * pitch));
  }
  // cross bracing on the end bays
  const brace = new THREE.CylinderGeometry(0.025, 0.025, Math.hypot(BAY, HE), 6);
  [-1, 1].forEach((sd) => [0, FR - 2].forEach((f) => {
    const z = -LZ / 2 + f * BAY + BAY / 2, a = Math.atan(BAY / HE);
    add(brace, steel, sd * halfX, 0.18 + HE / 2, z, a, 0, 0); add(brace, steel, sd * halfX, 0.18 + HE / 2, z, -a, 0, 0);
  }));

  // sheets
  const M = small ? 6 : 8, W = (LZ + OVER) / M;
  const sheetZ = (x) => { const s = Math.sin(x * Math.PI * 2 * 5 / W); return 0.05 * Math.sign(s) * Math.pow(Math.abs(s), 0.5); };
  const tileZ = (x, y) => (0.5 - 0.5 * Math.cos(x * Math.PI * 2 * 3 / W)) * 0.07 + (((y + LS / 2) / 0.36) % 1) * 0.06;
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xecebe4, roughness: 0.4, metalness: 0.05, side: THREE.DoubleSide });
  const target = new THREE.Color(0xecebe4);
  const proto = new THREE.PlaneGeometry(W * 1.03, LS, small ? 40 : 60, 10);
  const base = proto.attributes.position.array.slice();
  const geos = [], sheets = [];
  let mix = 0, mixTo = 0;
  const shape = () => geos.forEach((g) => {
    const pa = g.attributes.position.array;
    for (let i = 0; i < pa.length; i += 3) pa[i + 2] = sheetZ(base[i]) * (1 - mix) + tileZ(base[i], base[i + 1]) * mix;
    g.attributes.position.needsUpdate = true; g.computeVertexNormals();
  });
  const ridgeY = 0.18 + HE + R + 0.3;
  [1, -1].forEach((sd) => {
    const holder = new THREE.Group(); holder.rotation.y = sd > 0 ? Math.PI / 2 : -Math.PI / 2; world.add(holder);
    const dir = new THREE.Vector3(0, Math.sin(pitch), -Math.cos(pitch));
    const normal = new THREE.Vector3(0, Math.cos(pitch), Math.sin(pitch));
    for (let k = 0; k < M; k++) {
      const g = proto.clone(); geos.push(g);
      const m = new THREE.Mesh(g, roofMat);
      m.rotation.x = -Math.PI / 2 + pitch;
      const home = new THREE.Vector3(-LZ / 2 - OVER / 2 + W * (k + 0.5), ridgeY, 0).addScaledVector(dir, -LS / 2);
      holder.add(m);
      sheets.push({ m, home, normal, dir, order: sheets.length });
    }
  });
  // install order: alternate sides, from one gable end to the other
  sheets.sort((a, b) => (a.home.x - b.home.x) || (a.order - b.order)).forEach((sh, i) => { sh.delay = (i / sheets.length) * 0.72; });
  const TOTAL = sheets.length;
  if (hud.total) hud.total.textContent = TOTAL;
  shape();
  const cap = add(new THREE.CylinderGeometry(0.09, 0.09, LZ + OVER + 0.1, 24), gold, 0, ridgeY + 0.06, 0, Math.PI / 2, 0, 0);

  // rain that stops on the finished roof and splashes in gold
  const N = small ? 300 : 700, AX = 5.5, AZ = 5.2, TOP = 9, DROP = 0.28;
  const rain = new Float32Array(N * 6), speed = new Float32Array(N);
  const roofTop = (x, z) => (Math.abs(z) < LZ / 2 + OVER && Math.abs(x) < halfX + OVER * Math.cos(pitch)) ? ridgeY + 0.05 - Math.abs(x) * Math.tan(pitch) : 0.2;
  const seed = (i, y) => { const x = (Math.random() * 2 - 1) * AX, z = (Math.random() * 2 - 1) * AZ, yy = y ?? Math.random() * TOP; rain.set([x, yy, z, x, yy + DROP, z], i * 6); speed[i] = 8 + Math.random() * 4; };
  for (let i = 0; i < N; i++) seed(i);
  const rainGeo = new THREE.BufferGeometry(); rainGeo.setAttribute('position', new THREE.BufferAttribute(rain, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xbcd6ff, transparent: true, opacity: 0 });
  world.add(new THREE.LineSegments(rainGeo, rainMat));
  const SP = 320, sp = new Float32Array(SP * 3).fill(-50), sv = new Float32Array(SP * 3), life = new Float32Array(SP);
  let si = 0;
  const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const spMat = new THREE.PointsMaterial({ color: 0xffe38a, size: 0.06, transparent: true, opacity: 0, depthWrite: false });
  world.add(new THREE.Points(spGeo, spMat));

  root.addEventListener('roof:set', (e) => {
    if (e.detail.color) target.set(e.detail.color);
    if (e.detail.type) mixTo = e.detail.type === 'tile' ? 1 : 0;
  });
  root.dataset.live = '';

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const camA = new THREE.Vector3(12.5, 5.2, 14.5), camB = new THREE.Vector3(12, 8.6, 13.4), look = new THREE.Vector3(0, 1.7, 0);
  const tmp = new THREE.Vector3();
  let prev = 0, prog = forced ? 1 : 0, lastCount = -1, vw = 0, vh = 0;
  return (t, pnt) => {
    const dt = Math.min(t - prev, 0.05); prev = t;
    // scroll progress through the tall hero
    let goal = 1;
    if (!forced && hero) { const r = hero.getBoundingClientRect(); goal = Math.min(Math.max(-r.top / Math.max(r.height - innerHeight, 1), 0), 1) * 1.15; }
    prog += (Math.min(goal, 1) - prog) * (1 - Math.exp(-5 * dt));
    // keep the building beside the text: left on wide screens, low on phones
    const w = root.clientWidth, h = root.clientHeight;
    if (w !== vw || h !== vh) { vw = w; vh = h; if (w > 1023) camera.setViewOffset(w, h, w * 0.22, -h * 0.04, w, h); else camera.setViewOffset(w, h, 0, -h * 0.24, w, h); }
    const c = ease(prog);
    tmp.copy(camA).lerp(camB, c);
    const orbit = Math.sin(t * 0.12) * 0.25 + pnt.x * 0.3;
    camera.position.set(tmp.x * Math.cos(orbit) - tmp.z * Math.sin(orbit), tmp.y + pnt.y * -0.4, tmp.x * Math.sin(orbit) + tmp.z * Math.cos(orbit));
    camera.lookAt(look);
    // sheets
    let count = 0;
    sheets.forEach((sh) => {
      const k = Math.min(Math.max((prog - sh.delay) / 0.22, 0), 1), e = ease(k);
      if (k >= 1) count++;
      sh.m.visible = k > 0.001;
      sh.m.position.copy(sh.home).addScaledVector(sh.normal, (1 - e) * 3.2).addScaledVector(sh.dir, (1 - e) * 1.6);
      sh.m.rotation.z = (1 - e) * 0.5;
    });
    if (count !== lastCount) { lastCount = count; if (hud.count) hud.count.textContent = count; if (hud.bar) hud.bar.style.setProperty('--p', count / TOTAL); }
    const done = count === TOTAL;
    if (hero && done !== hero.hasAttribute('data-done')) hero.toggleAttribute('data-done', done);
    cap.scale.y += ((done ? 1 : 0.0001) - cap.scale.y) * (1 - Math.exp(-6 * dt));
    roofMat.color.lerp(target, 1 - Math.exp(-6 * dt));
    if (Math.abs(mix - mixTo) > 0.002) { mix += (mixTo - mix) * (1 - Math.exp(-5 * dt)); shape(); }
    // rain fades in over the last part of the scroll
    const wet = Math.min(Math.max((prog - 0.55) / 0.35, 0), 1);
    rainMat.opacity = 0.5 * wet; spMat.opacity = 0.95 * wet;
    if (wet > 0) {
      for (let i = 0; i < N; i++) {
        const o = i * 6, fall = speed[i] * dt;
        rain[o + 1] -= fall; rain[o + 4] -= fall;
        const floor = done ? roofTop(rain[o], rain[o + 2]) : 0.2;
        if (rain[o + 1] <= floor) {
          const j = si = (si + 1) % SP, onRoof = floor > 0.3;
          sp.set([rain[o], floor, rain[o + 2]], j * 3);
          sv.set([(Math.random() - 0.5) * 1.4 + (onRoof ? Math.sign(rain[o]) * 1.1 : 0), 1.2 + Math.random() * 1.4, (Math.random() - 0.5) * 1.4], j * 3);
          life[j] = 0.4; seed(i, TOP + Math.random());
        }
      }
      rainGeo.attributes.position.needsUpdate = true;
      for (let j = 0; j < SP; j++) {
        if (life[j] <= 0) { sp[j * 3 + 1] = -50; continue; }
        life[j] -= dt; sv[j * 3 + 1] -= 10 * dt;
        sp[j * 3] += sv[j * 3] * dt; sp[j * 3 + 1] += sv[j * 3 + 1] * dt; sp[j * 3 + 2] += sv[j * 3 + 2] * dt;
      }
      spGeo.attributes.position.needsUpdate = true;
    }
  };
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
const live = new WeakMap();

async function start(root) {
  const THREE = await import('three');
  const poster = root.querySelector('img');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power', preserveDrawingBuffer: new URLSearchParams(location.search).has('poster') });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
  } catch {
    return null; // no WebGL: the poster stays
  }
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%;opacity:0;transition:opacity 500ms';
  root.append(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  const css = getComputedStyle(root);
  const color = (token) => new THREE.Color(css.getPropertyValue(token).trim() || '#888888');
  const tick = await build(THREE, { scene, camera, color, root });

  const pointer = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
  const move = (e) => {
    const b = root.getBoundingClientRect();
    aim.x = ((e.clientX - b.left) / b.width) * 2 - 1;
    aim.y = ((e.clientY - b.top) / b.height) * 2 - 1;
  };
  const size = () => {
    const { clientWidth: w, clientHeight: h } = root;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 768 ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  let raf = 0, last = 0, time = 0, shown = false, visible = true;
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    const k = 1 - Math.exp(-6 * dt);
    pointer.x += (aim.x - pointer.x) * k;
    pointer.y += (aim.y - pointer.y) * k;
    tick(time, pointer);
    renderer.render(scene, camera);
    if (!shown) {
      shown = true;
      canvas.style.opacity = 1;
      if (poster) poster.style.opacity = 0;
    }
    raf = requestAnimationFrame(frame);
  };
  const run = () => {
    const go = visible && !document.hidden;
    if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  const ro = new ResizeObserver(size);
  const lost = (e) => { e.preventDefault(); dispose(); };
  function dispose() {
    cancelAnimationFrame(raf);
    raf = 0;
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', run);
    root.removeEventListener('pointermove', move);
    canvas.removeEventListener('webglcontextlost', lost);
    scene.traverse((o) => {
      o.geometry?.dispose();
      [].concat(o.material || []).forEach((m) => {
        Object.values(m).forEach((v) => v?.isTexture && v.dispose());
        m.dispose();
      });
    });
    renderer.dispose();
    canvas.remove();
    if (poster) poster.style.opacity = '';
    live.delete(root);
    delete root.dataset.readyScene;
  }
  size();
  io.observe(root);
  ro.observe(root);
  document.addEventListener('visibilitychange', run);
  if (matchMedia('(hover: hover)').matches) root.addEventListener('pointermove', move);
  canvas.addEventListener('webglcontextlost', lost);
  return dispose;
}

/** Waits until the scene is near the screen and the page has finished loading. */
export function init(root) {
  if (root.dataset.readyScene || still.matches || navigator.connection?.saveData) return;
  root.dataset.readyScene = '1';
  const near = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    if (document.readyState !== 'complete') await new Promise((r) => addEventListener('load', r, { once: true }));
    const dispose = await start(root).catch(() => null);
    if (dispose) live.set(root, dispose);
  }, { rootMargin: '200px' });
  near.observe(root);
}
export const dispose = (root) => live.get(root)?.();

if (window.SiteUI) window.SiteUI.components[NAME] = init;
document.querySelectorAll(`[data-component="${NAME}"]`).forEach(init);
