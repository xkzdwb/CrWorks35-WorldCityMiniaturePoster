/* Miniature City — shared modelling kit.
 * All builders receive K (this object) and one city record.
 * Units are scene pixels: the poster is 1086 x 1448, so 1 unit ≈ 1 px.
 * Convention: y is measured upward from the model's own base (y=0).
 * All box/cylinder `y` values are the CENTRE of the primitive.
 */
window.MK = (function () {
  const THREE = window.THREE;
  const cache = new Map();

  function mat(color, o = {}) {
    const key = [color, o.rough, o.metal, o.flat, o.opacity, o.emissive, o.emissiveIntensity, o.side].join('|');
    if (cache.has(key)) return cache.get(key);
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color),
      roughness: o.rough == null ? 0.78 : o.rough,
      metalness: o.metal == null ? 0.04 : o.metal,
      flatShading: o.flat == null ? true : o.flat,
      transparent: o.opacity != null && o.opacity < 1,
      opacity: o.opacity == null ? 1 : o.opacity,
      side: o.side || THREE.FrontSide,
      emissive: new THREE.Color(o.emissive || 0x000000),
      emissiveIntensity: o.emissiveIntensity == null ? 0 : o.emissiveIntensity
    });
    cache.set(key, m);
    return m;
  }

  function mesh(g, geom, material) {
    const m = new THREE.Mesh(geom, material);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  }

  function apply(m, o) {
    if (o.rx) m.rotation.x = o.rx;
    if (o.ry) m.rotation.y = o.ry;
    if (o.rz) m.rotation.z = o.rz;
    return m;
  }

  function box(g, o) {
    const m = mesh(g, new THREE.BoxGeometry(o.w, o.h, o.d), typeof o.color === 'string' || typeof o.color === 'number' ? mat(o.color, o) : o.color);
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    return m;
  }

  function cyl(g, o) {
    const rt = o.rt == null ? (o.r == null ? 1 : o.r) : o.rt;
    const rb = o.rb == null ? (o.r == null ? rt : o.r) : o.rb;
    const m = mesh(g, new THREE.CylinderGeometry(rt, rb, o.h, o.seg || 20, 1, !!o.open), mat(o.color, o));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    return m;
  }

  function cone(g, o) { return cyl(g, Object.assign({}, o, { rt: 0, rb: o.r == null ? 1 : o.r })); }

  function sphere(g, o) {
    const m = mesh(g, new THREE.SphereGeometry(o.r, o.seg || 24, o.seg2 || 16), mat(o.color, o));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
    apply(m, o);
    return m;
  }

  function torus(g, o) {
    const m = mesh(g, new THREE.TorusGeometry(o.R, o.r, o.seg || 8, o.seg2 || 32, o.arc == null ? Math.PI * 2 : o.arc), mat(o.color, o));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    return m;
  }

  function lathe(g, o) {
    const pts = o.points.map(p => new THREE.Vector2(p[0], p[1]));
    const m = mesh(g, new THREE.LatheGeometry(pts, o.seg || 32), mat(o.color, o));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    return m;
  }

  function prism(g, o) {
    const w = o.w, h = o.h, d = o.d;
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0); shape.lineTo(w / 2, 0); shape.lineTo(0, h); shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
    geom.translate(0, 0, -d / 2);
    const m = mesh(g, geom, mat(o.color, o));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    return m;
  }

  function pyramid(g, o) {
    const r = o.w / 2;
    const m = mesh(g, new THREE.ConeGeometry(r, o.h, 4), mat(o.color, o));
    m.scale.z = (o.d || o.w) / o.w;
    m.position.set(o.x || 0, (o.y || 0) + o.h / 2, o.z || 0);
    m.rotation.y = (o.ry || 0) + Math.PI / 4;
    m.rotation.x = o.rx || 0;
    m.rotation.z = o.rz || 0;
    return m;
  }

  function dome(g, o) {
    const m = mesh(g, new THREE.SphereGeometry(o.r, o.seg || 28, o.seg2 || 14, 0, Math.PI * 2, 0, Math.PI / 2), mat(o.color, o));
    m.scale.y = o.h / o.r;
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    return m;
  }

  function onion(g, o) {
    const r = o.r, h = o.h;
    return lathe(g, Object.assign({}, o, {
      points: [[0, 0], [r * 0.82, 0.02 * h], [r, 0.12 * h], [r * 1.12, 0.34 * h], [r * 0.96, 0.55 * h], [r * 0.58, 0.76 * h], [r * 0.22, 0.92 * h], [0, h]]
    }));
  }

  function beam(g, o) {
    const a = new THREE.Vector3(o.a[0], o.a[1], o.a[2]);
    const b = new THREE.Vector3(o.b[0], o.b[1], o.b[2]);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const geom = new THREE.CylinderGeometry(o.r || 1, o.r2 == null ? (o.r || 1) : o.r2, len, o.seg || 8);
    const m = mesh(g, geom, mat(o.color, o));
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return m;
  }

  function tube(g, o) {
    const pts = o.points.map(p => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = new THREE.CatmullRomCurve3(pts);
    const m = mesh(g, new THREE.TubeGeometry(curve, o.seg || 32, o.r || 1, o.radial || 6, false), mat(o.color, o));
    return m;
  }

  function extrude(g, o) {
    const shape = new THREE.Shape();
    o.pts.forEach((p, i) => i ? shape.lineTo(p[0], p[1]) : shape.moveTo(p[0], p[1]));
    if (o.holes) o.holes.forEach(h => { const path = new THREE.Path(); h.forEach((p, i) => i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1])); shape.holes.push(path); });
    const geom = new THREE.ExtrudeGeometry(shape, { depth: o.depth, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 1 });
    geom.translate(0, 0, -o.depth / 2);
    const m = mesh(g, geom, mat(o.color, o));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    return m;
  }

  function arch(g, o) {
    const w = o.w, h = o.h, r = w / 2;
    const pts = [];
    pts.push([-w / 2, 0], [w / 2, 0], [w / 2, h - r]);
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI;
      pts.push([Math.cos(a) * r, h - r + Math.sin(a) * r]);
    }
    return extrude(g, Object.assign({}, o, { pts }));
  }

  function windowTexture(base, glass, cols, rows, seed) {
    const key = ['win', base, glass, cols, rows, seed].join('|');
    if (cache.has(key)) return cache.get(key);
    const w = 256, h = 256;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const c = cv.getContext('2d');
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    const rnd = rand(seed || 1);
    const cw = w / cols, ch = h / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const lit = rnd() < 0.22;
        c.fillStyle = lit ? '#f6dfae' : glass;
        c.globalAlpha = lit ? 0.95 : 0.82;
        c.fillRect(x * cw + cw * 0.24, y * ch + ch * 0.26, cw * 0.52, ch * 0.44);
      }
    }
    c.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 4;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    cache.set(key, tex);
    return tex;
  }

  function facade(g, o) {
    const tex = windowTexture(o.color, o.glass || '#53636b', o.cols || 7, o.rows || 18, o.seed || o.x || 1);
    const side = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: o.metal == null ? 0.05 : o.metal, flatShading: true });
    const top = mat(o.top || o.color, o);
    const geom = new THREE.BoxGeometry(o.w, o.h, o.d);
    const m = new THREE.Mesh(geom, [side, side, top, top, side, side]);
    m.castShadow = true; m.receiveShadow = true;
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    apply(m, o);
    g.add(m);
    return m;
  }

  function windows(g, o) {
    const cols = o.cols || 6, rows = o.rows || 12;
    const w = o.w, h = o.h, gapX = w / cols, gapY = h / rows;
    const color = o.color || '#f4dfb4';
    const out = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (o.rand && o.rand() > 0.72) continue;
        const m = box(g, { w: gapX * 0.42, h: gapY * 0.38, d: 1.4, x: (o.x || 0) - w / 2 + gapX * (x + 0.5), y: (o.y || 0) - h / 2 + gapY * (y + 0.5), z: o.z || 0, color, emissive: color, emissiveIntensity: 0.35, flat: true });
        out.push(m);
      }
    }
    return out;
  }

  function textPlane(g, o) {
    const pad = 16, font = (o.weight || '700') + ' ' + (o.fontSize || 96) + 'px ' + (o.font || 'Georgia, serif');
    const cv = document.createElement('canvas');
    const ctx = cv.getContext('2d');
    ctx.font = font;
    const tw = Math.ceil(ctx.measureText(o.text).width) + pad * 2;
    cv.width = tw; cv.height = (o.fontSize || 96) * 1.4;
    const c = cv.getContext('2d');
    c.font = font;
    c.fillStyle = o.color || '#f2ead8';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    if (o.stroke) { c.strokeStyle = o.stroke; c.lineWidth = 3; c.strokeText(o.text, cv.width / 2, cv.height / 2); }
    c.fillText(o.text, cv.width / 2, cv.height / 2);
    const tex = new THREE.CanvasTexture(cv);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.h || o.w * cv.height / cv.width), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    m.position.set(o.x || 0, o.y || 0, o.z || 0);
    m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
    g.add(m);
    return m;
  }

  function star(g, o) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 4;
      const r = i % 2 ? (o.r || 8) * 0.28 : (o.r || 8);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return extrude(g, { pts, depth: o.depth || 3, x: o.x || 0, y: o.y || 0, z: o.z || 0, color: o.color, ry: o.ry || 0 });
  }

  function cross(g, o) {
    const s = o.s || 8;
    box(g, { w: s, h: s * 3, d: s * 0.35, x: o.x || 0, y: (o.y || 0) + s * 1.5, z: o.z || 0, color: o.color });
    box(g, { w: s * 0.35, h: s, d: s * 0.33, x: o.x || 0, y: (o.y || 0) + s * 2.65, z: o.z || 0, color: o.color });
  }

  function tree(g, o) {
    const x = o.x || 0, z = o.z || 0, h = o.h || 30, r = o.r || 10;
    if (o.kind === 'round') sphere(g, { r, x, y: (o.y || 0) + h * 0.72, z, color: o.color, sx: 1, sy: h / (2 * r), sz: 1, seg: 10, seg2: 8 });
    else cone(g, { r, h, x, y: (o.y || 0) + h / 2, z, color: o.color, seg: 9 });
    if (o.trunk !== false) cyl(g, { r: r * 0.12, h: h * 0.35, x, y: (o.y || 0) + h * 0.17, z, color: o.trunkColor || '#5a4a3a', seg: 5 });
  }

  function rand(seed) {
    let s = typeof seed === 'string' ? [...seed].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) : (seed || 1) >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function water(g, o) {
    const m = box(g, { w: o.w || 400, h: 6, d: o.d || 200, x: o.x || 0, y: o.y || -3, z: o.z || 0, color: o.color || '#9fb6b9', opacity: o.opacity == null ? 0.86 : o.opacity, metal: 0.25, rough: 0.32, flat: false });
    m.castShadow = false;
    return m;
  }

  // A run of posts and rails along local X. Rotate the group for Z runs.
  function railing(g, o) {
    const w = o.w || 100, h = o.h || 10, y = o.y || 0, z = o.z || 0;
    const color = o.color || '#8b8170', rail = o.rail || color;
    box(g, { w: w, h: 1.5, d: o.d || 2.2, y: y + h, z: z, color: rail });
    box(g, { w: w, h: 1.1, d: o.d || 1.8, y: y + h * 0.42, z: z, color: rail });
    const n = o.posts || Math.max(2, Math.round(w / (o.gap || 12)));
    for (let i = 0; i <= n; i++) {
      const x = -w / 2 + w * i / n;
      box(g, { w: o.postW || 1.5, h: h, d: o.postD || 1.5, x: x, y: y + h / 2, z: z, color: color, ry: o.ry || 0 });
    }
    return g;
  }

  // Straight flight of steps rising toward +Z.
  function stairs(g, o) {
    const n = o.steps || 6, w = o.w || 80, rise = o.rise || 4, run = o.run || 7;
    const color = o.color || '#cfc6b5';
    for (let i = 0; i < n; i++) {
      box(g, { w: w, h: rise * (i + 1), d: run, y: (rise * (i + 1)) / 2, z: (o.z || 0) + run * (n - i - 1), color: color });
    }
    return g;
  }

  // Classical colonnade along local X: base, shaft, capital.
  function columns(g, o) {
    const n = o.count || 6, w = o.w || 100, h = o.h || 40, y = o.y || 0, z = o.z || 0;
    const color = o.color || '#d8cdb8', cap = o.capital || color;
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + w * (i + 0.5) / n;
      box(g, { w: o.r * 2.4, h: 3, d: o.r * 2.4, x: x, y: y + 1.5, z: z, color: cap });
      cyl(g, { r: o.r, h: h - 6, x: x, y: y + 3 + (h - 6) / 2, z: z, seg: o.seg || 14, color: color, flat: false });
      box(g, { w: o.r * 2.5, h: 3, d: o.r * 2.5, x: x, y: y + h - 1.5, z: z, color: cap });
    }
    return g;
  }

  // Layered cornice: three stepped bands, cheap but reads at poster size.
  function cornice(g, o) {
    const w = o.w || 100, d = o.d || 20, y = o.y || 0, color = o.color || '#b9aa92';
    box(g, { w: w, h: 2.4, d: d, y: y, color: color });
    box(g, { w: w * 1.045, h: 1.8, d: d * 1.06, y: y + 2.1, color: color });
    box(g, { w: w * 1.09, h: 1.4, d: d * 1.12, y: y + 3.7, color: o.trim || color });
    return g;
  }

  // Recessed window grid with frames on the +Z face.
  function windowFrames(g, o) {
    const cols = o.cols || 6, rows = o.rows || 8, w = o.w || 80, h = o.h || 100;
    const gapX = w / cols, gapY = h / rows, fw = o.frameW || 1.6, fd = o.frameD || 1.8;
    const frame = o.frame || o.color || '#d9cdb8', glass = o.glass || '#596a70';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (o.x || 0) - w / 2 + gapX * (c + 0.5);
        const y = (o.y || 0) - h / 2 + gapY * (r + 0.5);
        box(g, { w: gapX * 0.52, h: gapY * 0.56, d: 1.2, x: x, y: y, z: o.z || 0, color: glass, emissive: glass, emissiveIntensity: 0.12 });
        box(g, { w: gapX * 0.60, h: fw, d: fd, x: x, y: y + gapY * 0.29, z: (o.z || 0) + 0.7, color: frame });
        box(g, { w: gapX * 0.60, h: fw, d: fd, x: x, y: y - gapY * 0.29, z: (o.z || 0) + 0.7, color: frame });
        box(g, { w: fw, h: gapY * 0.56, d: fd, x: x - gapX * 0.26, y: y, z: (o.z || 0) + 0.7, color: frame });
        box(g, { w: fw, h: gapY * 0.56, d: fd, x: x + gapX * 0.26, y: y, z: (o.z || 0) + 0.7, color: frame });
      }
    }
    return g;
  }

  return { THREE, mat, mesh, box, cyl, cone, sphere, torus, lathe, prism, pyramid, dome, onion, beam, tube, extrude, arch, facade, windows, railing, stairs, columns, cornice, windowFrames, textPlane, star, cross, tree, water, rand, rad: d => d * Math.PI / 180 };
})();
