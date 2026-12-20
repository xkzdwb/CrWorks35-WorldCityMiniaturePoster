/* 崇圣寺三塔 — 大理。参考：https://en.wikipedia.org/wiki/Three_Pagodas ; https://commons.wikimedia.org/wiki/Category:Three_Pagodas */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.threePagodas = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const white = p.body || '#C6D2D4', white2 = '#dde5e3', eave = '#a9b5b1', eave2 = '#94a29e', gold = '#c2a35c';

    // 千寻塔：方形十六层密檐，高约 69 米
    squarePagoda(g, K, 0, 0, 408, 16, 78, white, white2, eave, eave2, gold, 1);
    // 南北两座小塔：八角十层，高约 42 米
    octPagoda(g, K, -100, 40, 244, 10, 50, white, eave, eave2, gold);
    octPagoda(g, K, 100, 40, 244, 10, 50, white, eave, eave2, gold);
    return g;
  };

  function squarePagoda(g, K, x, z, H, stories, base, body, body2, eave, eave2, gold, k) {
    const plinth = 22 * k;
    K.box(g, { w: base + 34, h: plinth, d: base + 34, x, y: plinth / 2, z, color: '#cfc9b8' });
    K.box(g, { w: base + 24, h: 6, d: base + 24, x, y: plinth + 3, z, color: '#ded7c5' });
    K.box(g, { w: base + 38, h: 3, d: base + 38, x, y: plinth - 4, z, color: '#bdb5a2' });
    // 台基踏跺与栏杆
    for (let i = 0; i < 3; i++) K.box(g, { w: 30 - i * 4, h: 4, d: 10, x, y: 2 + i * 4, z: z + base / 2 + 18 - i * 4, color: '#d8d2c0' });
    [-1, 1].forEach(function (s) {
      const grp = new K.THREE.Group();
      grp.position.set(x + s * (base / 2 + 15), plinth + 6, z);
      grp.rotation.y = Math.PI / 2;
      g.add(grp);
      K.railing(grp, { w: base + 30, h: 9, color: '#cfc9b8', posts: 7, gap: 18 });
    });
    let y = plinth + 6;
    const firstH = 28 * k;
    K.box(g, { w: base, h: firstH, d: base, x, y: y + firstH / 2, z, color: body });
    K.box(g, { w: base + 16, h: 5, d: base + 16, x, y: y + firstH, z, color: eave });
    K.box(g, { w: 18 * k, h: 20 * k, d: 2, x, y: y + 11, z: z + base / 2 + 1, color: '#6f6353' });
    // 四角起翘
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [x + s[0] * base * 0.5, y + firstH, z + s[1] * base * 0.5], b: [x + s[0] * base * 0.62, y + firstH + 8, z + s[1] * base * 0.62], r: 1.8, color: eave2, seg: 4 });
    });
    y += firstH + 5;
    for (let i = 1; i < stories; i++) {
      const t = (i - 1) / (stories - 2);
      const w = base * (1 - t * 0.52);
      const h = 15 * k;
      K.box(g, { w, h, d: w, x, y: y + h / 2, z, color: i % 2 ? body : body2 });
      K.box(g, { w: w + 15, h: 4, d: w + 15, x, y: y + h, z, color: eave });
      if (i % 4 === 1) K.box(g, { w: w + 16, h: 1.8, d: w + 16, x, y: y + h - 2, z, color: eave2 });
      // 正面壁龛与两侧小窗
      K.box(g, { w: 9, h: 10, d: 1.6, x, y: y + h * 0.45, z: z + w / 2 + 0.8, color: '#6f6353' });
      if (i % 3 === 0) {
        K.box(g, { w: 1.4, h: 9, d: 1.8, x, y: y + h * 0.45, z: z + w / 2 + 1.6, color: eave2 });
        K.box(g, { w: 7, h: 1.4, d: 1.8, x, y: y + h * 0.7, z: z + w / 2 + 1.6, color: eave2 });
      }
      // 密檐转角起翘
      if (i % 4 === 1) {
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
          K.beam(g, { a: [x + s[0] * w * 0.5, y + h, z + s[1] * w * 0.5], b: [x + s[0] * (w * 0.5 + 5), y + h + 6, z + s[1] * (w * 0.5 + 5)], r: 1.2, color: eave2, seg: 4 });
        });
      }
      y += h + 4;
    }
    // 塔顶：叠涩座 + 金刹
    K.box(g, { w: 30, h: 14, d: 30, x, y: y + 7, z, color: eave2 });
    K.cyl(g, { r: 2.2, h: H - y - 10, x, y: y + (H - y) / 2, z, color: gold, seg: 8 });
    for (let i = 0; i < 6; i++) K.torus(g, { R: 9 - i, r: 1.5, x, y: y + 18 + i * 9, z, rx: Math.PI / 2, color: gold });
    K.sphere(g, { r: 6, x, y: H - 4, z, color: gold, metal: 0.55, rough: 0.3, seg: 14, seg2: 10 });
    // 两株塔松
    [-1, 1].forEach(function (s) {
      K.tree(g, { x: x + s * (base / 2 + 26), z: z + 34, h: 48, r: 14, kind: 'round', color: '#5f7355' });
    });
  }

  function octPagoda(g, K, x, z, H, stories, base, body, eave, eave2, gold) {
    K.cyl(g, { r: (base + 26) / 2, h: 18, x, y: 9, z, seg: 8, color: '#cfc9b8' });
    K.cyl(g, { r: (base + 32) / 2, h: 3, x, y: 3, z, seg: 8, color: '#bdb5a2' });
    for (let i = 0; i < 3; i++) K.box(g, { w: 22 - i * 3, h: 3.5, d: 8, x, y: 1.75 + i * 3.5, z: z + 30 - i * 3, color: '#d8d2c0' });
    let y = 18;
    for (let i = 0; i < stories; i++) {
      const t = i / (stories - 1);
      const w = base * (1 - t * 0.5);
      const h = i === 0 ? 22 : 13;
      K.cyl(g, { r: w / 2, h, x, y: y + h / 2, z, seg: 8, color: body });
      K.cyl(g, { r: w / 2 + 7, h: 3.4, x, y: y + h, z, seg: 8, color: eave });
      // 每层正面壁龛
      K.box(g, { w: 8, h: 9, d: 1.4, x, y: y + h * 0.45, z: z + w / 2 + 0.7, color: '#6f6353' });
      // 翼角起翘
      for (let s = 0; s < 8; s++) {
        if (i % 2) continue;
        const a = s / 8 * Math.PI * 2;
        K.beam(g, { a: [x + Math.cos(a) * (w / 2 + 4), y + h, z + Math.sin(a) * (w / 2 + 4)], b: [x + Math.cos(a) * (w / 2 + 9), y + h + 5, z + Math.sin(a) * (w / 2 + 9)], r: 1, color: eave2, seg: 3 });
      }
      y += h + 3.4;
    }
    K.cyl(g, { r: 7, h: 10, x, y: y + 5, z, seg: 8, color: eave2 });
    K.cyl(g, { r: 1.6, h: H - y - 4, x, y: y + (H - y) / 2, z, color: gold, seg: 8 });
    for (let i = 0; i < 4; i++) K.torus(g, { R: 5 - i * 0.8, r: 1.1, x, y: y + 12 + i * 7, z, rx: Math.PI / 2, color: gold });
    K.sphere(g, { r: 4.2, x, y: H - 3, z, color: gold, metal: 0.55, rough: 0.3, seg: 12, seg2: 8 });
  }
})();
