/* 郑王庙 — 曼谷。参考：https://en.wikipedia.org/wiki/Wat_Arun ; https://www.tourismthailand.org/Attraction/wat-arun */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.watArun = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const cream = p.body || '#E7D6B8', cream2 = '#f1e3c9';
    const terra = '#b65c42', green = '#5e7c6e', gold = '#b07a2e', blue = '#4f6f86';

    // 中央主塔：五层方台 + 陡峭尖塔
    K.box(g, { w: 126, h: 12, d: 126, y: 6, color: '#d8c6a5' });
    K.box(g, { w: 116, h: 7, d: 116, y: 17, color: '#e2d3b4' });
    K.box(g, { w: 104, h: 6, d: 104, y: 23, color: cream2 });
    // 四面登台踏跺
    [0, 1, 2, 3].forEach(function (s) {
      for (let i = 0; i < 3; i++) {
        const d = 10, w = 26 - i * 4;
        const x = s === 0 ? 0 : s === 1 ? 63 + i * 4 : s === 2 ? 0 : -63 - i * 4;
        const z = s === 0 ? 63 + i * 4 : s === 1 ? 0 : s === 2 ? -63 - i * 4 : 0;
        K.box(g, { w: s % 2 ? d : w, h: 4, d: s % 2 ? w : d, x, y: 2 + i * 4, z, color: '#cdbb9c' });
      }
    });
    let y = 26;
    const widths = [96, 84, 72, 60, 48];
    widths.forEach(function (w, i) {
      K.box(g, { w, h: 24, d: w, y: y + 12, color: cream });
      // 彩色瓷片环带，远看是郑王庙的赭红/翠绿横纹
      K.box(g, { w: w + 2, h: 4, d: w + 2, y: y + 5, color: i % 2 ? green : terra });
      K.box(g, { w: w + 2, h: 3, d: w + 2, y: y + 13, color: i % 2 ? terra : green });
      K.box(g, { w: w + 2, h: 2, d: w + 2, y: y + 20, color: gold });
      K.box(g, { w: w - 8, h: 4, d: 1.8, y: y + 8, z: w / 2 + 0.6, color: i % 2 ? green : terra });
      K.box(g, { w: 1.8, h: 4, d: w - 8, x: w / 2 + 0.6, y: y + 8, color: i % 2 ? terra : green });
      K.box(g, { w: w - 8, h: 4, d: 1.8, y: y + 8, z: -w / 2 - 0.6, color: i % 2 ? terra : green });
      K.box(g, { w: 1.8, h: 4, d: w - 8, x: -w / 2 - 0.6, y: y + 8, color: i % 2 ? green : terra });
      // 四面壁龛
      [[0, w / 2 + 0.8], [0, -w / 2 - 0.8], [w / 2 + 0.8, 0], [-w / 2 - 0.8, 0]].forEach(function (q, k) {
        K.box(g, { w: 9, h: 12, d: 1.6, x: q[0], y: y + 14, z: q[1], ry: k > 1 ? Math.PI / 2 : 0, color: '#7d6a52' });
        K.box(g, { w: 7, h: 8, d: 1.9, x: q[0], y: y + 14, z: q[1], ry: k > 1 ? Math.PI / 2 : 0, color: '#4b3d2e' });
      });
      // 檐口小托块
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 8, h: 3, d: 8, x: s * w * 0.42, y: y + 23, z: w * 0.42, color: cream2 });
        K.box(g, { w: 8, h: 3, d: 8, x: s * w * 0.42, y: y + 23, z: -w * 0.42, color: cream2 });
      });
      // 层间小角塔
      [-1, 1].forEach(function (s) {
        K.cone(g, { r: 3, h: 12, x: s * (w / 2 - 2), y: y + 28, z: w / 2 - 2, color: cream2, seg: 4 });
        K.cone(g, { r: 3, h: 12, x: s * (w / 2 - 2), y: y + 28, z: -w / 2 + 2, color: cream2, seg: 4 });
      });
      y += 24;
    });
    // 尖塔
    K.box(g, { w: 40, h: 12, d: 40, y: y + 6, color: cream2 });
    K.box(g, { w: 44, h: 3, d: 44, y: y + 2, color: gold });
    K.cone(g, { r: 20, h: 200, y: y + 12 + 100, seg: 4, color: cream });
    // 塔身彩色瓷片横带（四面）
    for (let i = 0; i < 6; i++) {
      const t = i / 6;
      const w = 38 - t * 30;
      [0, 1, 2, 3].forEach(function (s) {
        K.box(g, { w: s % 2 ? 1.2 : w, h: 3, d: s % 2 ? w : 1.2, x: s === 1 ? w / 2 + 0.8 : s === 3 ? -w / 2 - 0.8 : 0, y: y + 24 + i * 24, z: s === 0 ? w / 2 + 0.8 : s === 2 ? -w / 2 - 0.8 : 0, color: i % 2 ? terra : green });
      });
    }
    // 尖塔上的小龛
    for (let i = 0; i < 4; i++) {
      const w = 30 - i * 6;
      K.box(g, { w: 6, h: 9, d: 1.4, y: y + 40 + i * 28, z: w * 0.62, color: '#6b5941' });
      K.box(g, { w: 6, h: 9, d: 1.4, y: y + 40 + i * 28, z: -w * 0.62, color: '#6b5941' });
    }
    // 塔尖金饰
    K.cyl(g, { r: 3.2, h: 26, y: y + 218, color: gold, seg: 8 });
    for (let i = 0; i < 4; i++) K.torus(g, { R: 7 - i, r: 1.2, y: y + 205 + i * 7, rx: Math.PI / 2, color: gold });
    K.sphere(g, { r: 5, y: y + 232, color: gold, metal: 0.55, rough: 0.3, seg: 12, seg2: 8 });

    // 四座小塔
    [[-76, 56], [76, 56], [-76, -56], [76, -56]].forEach(function (c) {
      smallPrang(g, K, c[0], c[1], cream, cream2, terra, green, gold);
    });

    // 寺院矮墙、门柱、菩提树
    [[-1, 0], [1, 0]].forEach(function (s) {
      K.box(g, { w: 52, h: 18, d: 6, x: s[0] * 118, y: 9, z: 76, color: '#d6c4a4' });
      K.box(g, { w: 8, h: 24, d: 8, x: s[0] * 118, y: 12, z: 76, color: cream2 });
      K.pyramid(g, { w: 12, h: 7, x: s[0] * 118, y: 24, z: 76, color: terra });
    });
    [[-138, -24], [138, -24]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 64, r: 22, kind: 'round', color: '#55705a' });
    });
    return g;
  };

  function smallPrang(g, K, x, z, cream, cream2, terra, green, gold) {
    K.box(g, { w: 48, h: 10, d: 48, x, y: 5, z, color: '#d8c6a5' });
    for (let i = 0; i < 3; i++) K.box(g, { w: 22 - i * 4, h: 3, d: 8, x, y: 1.5 + i * 3, z: z + 28 - i * 3, color: '#cdbb9c' });
    let yy = 10;
    [38, 30, 22].forEach(function (w, i) {
      K.box(g, { w, h: 15, d: w, x, y: yy + 7.5, z, color: cream });
      K.box(g, { w: w - 6, h: 3, d: 1.4, x, y: yy + 5, z: z + w / 2 + 0.5, color: i % 2 ? green : terra });
      K.box(g, { w: 1.2, h: 3, d: w - 6, x: x + w / 2 + 0.5, y: yy + 5, z, color: i % 2 ? terra : green });
      K.box(g, { w: 6, h: 8, d: 1.2, x, y: yy + 8, z: z + w / 2 + 1, color: '#6b5941' });
      K.box(g, { w: 7, h: 2, d: 7, x: x + w * 0.38, y: yy + 15, z: z + w * 0.38, color: cream2 });
      K.box(g, { w: 7, h: 2, d: 7, x: x - w * 0.38, y: yy + 15, z: z - w * 0.38, color: cream2 });
      yy += 15;
    });
    K.cone(g, { r: 10, h: 78, x, y: yy + 39, z, seg: 4, color: cream2 });
    K.cyl(g, { r: 2, h: 12, x, y: yy + 80, z, color: gold, seg: 6 });
    K.sphere(g, { r: 3.4, x, y: yy + 87, z, color: gold, metal: 0.5, rough: 0.3, seg: 10, seg2: 6 });
  }
})();
