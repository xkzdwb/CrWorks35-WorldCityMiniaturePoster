/* Jet d'Eau — Geneva。参考：https://en.wikipedia.org/wiki/Jet_d%27Eau ; https://www.geneve.com/en */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.jetDEau = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const water = '#D8EFF5';
    const water2 = '#B9DDE8';
    const stone = p.body || '#E0D8C8';
    const stone2 = '#C8BFAC';
    const iron = '#54605F';
    const H = (city.model.opts && city.model.opts.height) || 260;
    const rnd = K.rand(9);

    // ---- 石砌取水平台与伸入湖面的栈桥
    K.cyl(g, { r: 60, h: 10, y: 5, seg: 8, color: stone2, ry: Math.PI / 8 });
    K.cyl(g, { r: 48, h: 8, y: 14, seg: 8, color: stone, ry: Math.PI / 8 });
    K.torus(g, { R: 57, r: 2.4, y: 10, rx: Math.PI / 2, seg: 6, seg2: 8, color: stone2 });
    // 平台栏杆：十二根石柱 + 环形扶手
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      K.cyl(g, { r: 1.8, h: 16, x: Math.cos(a) * 53, y: 18, z: Math.sin(a) * 53, seg: 6, color: stone2 });
      K.sphere(g, { r: 2.6, x: Math.cos(a) * 53, y: 27, z: Math.sin(a) * 53, seg: 7, seg2: 5, color: stone2 });
    }
    K.torus(g, { R: 53, r: 1.3, y: 25, rx: Math.PI / 2, seg: 6, seg2: 40, color: iron });
    K.torus(g, { R: 53, r: 1.1, y: 18, rx: Math.PI / 2, seg: 6, seg2: 40, color: iron });

    // 栈桥：桥面、路缘、栏杆、系船柱
    K.box(g, { w: 64, h: 10, d: 150, y: 5, z: -115, color: stone2 });
    K.box(g, { w: 70, h: 4, d: 156, y: 11, z: -115, color: stone });
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 7; i++) {
        K.box(g, { w: 3, h: 14, d: 3, x: s * 31, y: 18, z: -50 - i * 20, color: iron });
      }
      K.beam(g, { a: [s * 31, 25, -42], b: [s * 31, 25, -186], r: 1.2, color: iron, seg: 5 });
      K.beam(g, { a: [s * 31, 17, -42], b: [s * 31, 17, -186], r: 0.9, color: iron, seg: 5 });
    });
    [-60, -110, -160].forEach(function (z) {
      [-36, 36].forEach(function (x) {
        K.cyl(g, { r: 3.4, h: 9, x: x, y: 17, z: z, seg: 8, color: '#4A4238' });
      });
    });

    // 栈桥尽头的泵房与检修梯
    K.box(g, { w: 34, h: 26, d: 26, x: 0, y: 26, z: -182, color: stone });
    K.box(g, { w: 38, h: 5, d: 30, x: 0, y: 41, z: -182, color: stone2 });
    K.box(g, { w: 9, h: 16, d: 1.6, x: 0, y: 22, z: -168.8, color: '#3C3730' });
    [-10, 10].forEach(function (x) {
      K.box(g, { w: 6, h: 7, d: 1.4, x: x, y: 30, z: -168.8, color: '#4E5A5C' });
    });
    [-58, -58].forEach(function () {});
    K.box(g, { w: 4, h: 34, d: 4, x: 54, y: 19, z: -34, color: iron });
    K.box(g, { w: 4, h: 34, d: 4, x: 62, y: 19, z: -34, color: iron });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 12, h: 1.6, d: 1.6, x: 58, y: 6 + i * 6, z: -34, color: iron });
    }

    // ---- 喷口与阀件
    K.cyl(g, { r: 14, h: 10, y: 23, seg: 16, color: '#7E8C90' });
    K.torus(g, { R: 14.5, r: 2, y: 28, rx: Math.PI / 2, color: '#B9C6C9', seg: 6, seg2: 24 });
    K.cyl(g, { rt: 6, rb: 9, h: 10, y: 33, seg: 12, color: '#9AA8AB' });
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
      K.cyl(g, { r: 2.2, h: 18, x: d[0] * 18, y: 22, z: d[1] * 18, seg: 8, color: '#6E7C80' });
      K.torus(g, { R: 4, r: 0.9, x: d[0] * 18, y: 32, z: d[1] * 18, rx: Math.PI / 2, color: '#4E5A5C', seg: 5, seg2: 12 });
    });

    // ---- 主水柱 + 两层水雾锥
    K.cyl(g, { rt: 5, rb: 8, h: H * 0.94, y: H * 0.47 + 4, seg: 12, color: water, opacity: 0.88, rough: 0.25, flat: false });
    K.cyl(g, { rt: 24, rb: 10, h: H * 0.95, y: H * 0.48 + 4, seg: 14, color: water, opacity: 0.22, rough: 0.3, flat: false });
    K.cyl(g, { rt: 42, rb: 14, h: H * 0.78, y: H * 0.4 + 4, seg: 16, color: water2, opacity: 0.09, rough: 0.4, flat: false });
    // 环状水幕
    [0.22, 0.46, 0.7].forEach(function (t) {
      K.torus(g, { R: 8 + t * 26, r: 1.6, y: H * t + 4, rx: Math.PI / 2, seg: 5, seg2: 28, color: water, opacity: 0.28, rough: 0.3, flat: false });
    });

    // 顶部散开的水花
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      K.sphere(g, {
        r: 8 + rnd() * 7,
        x: Math.cos(a) * (10 + rnd() * 16),
        y: H * (0.86 + rnd() * 0.12),
        z: Math.sin(a) * (10 + rnd() * 16),
        sx: 1.2, sy: 0.8, sz: 1.2,
        color: water, opacity: 0.35, rough: 0.3, seg: 9, seg2: 7, flat: false
      });
    }
    // 水雾颗粒
    for (let i = 0; i < 22; i++) {
      const t = 0.1 + rnd() * 0.8;
      const a = rnd() * Math.PI * 2;
      const r = 4 + rnd() * (6 + t * 22);
      K.sphere(g, {
        r: 1.4 + rnd() * 3.2,
        x: Math.cos(a) * r, y: H * t, z: Math.sin(a) * r,
        color: water, opacity: 0.3 + rnd() * 0.3, rough: 0.25, seg: 6, seg2: 5, flat: false
      });
    }
    // 底部溅起的水花
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.sphere(g, { r: 4 + rnd() * 3, x: Math.cos(a) * (16 + rnd() * 6), y: 26 + rnd() * 6, z: Math.sin(a) * (16 + rnd() * 6), color: water2, opacity: 0.4, seg: 7, seg2: 5, flat: false });
    }
    // 平台四角灯柱
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      const x = Math.cos(a) * 44, z = Math.sin(a) * 44;
      K.cyl(g, { r: 1.4, h: 26, x: x, y: 31, z: z, seg: 6, color: iron });
      K.sphere(g, { r: 3.4, x: x, y: 46, z: z, color: '#F3E6B8', emissive: '#F3E6B8', emissiveIntensity: 0.45, seg: 8, seg2: 6 });
      K.cone(g, { r: 4, h: 4, x: x, y: 51, z: z, seg: 6, color: iron });
    }

    return g;
  };
})();
