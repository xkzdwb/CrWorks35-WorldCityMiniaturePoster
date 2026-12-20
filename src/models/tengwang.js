/* 滕王阁 — 南昌。参考：http://www.cntwg.com/ ; https://zh.wikipedia.org/wiki/%E6%BB%95%E7%8E%8B%E9%98%81 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.tengwang = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const opts = city.model.opts || {};
    const tiers = opts.tiers || 3;
    const red = '#8f3f33', red2 = '#77342a', wall = '#e4d8bf', stone = '#cfc6b1';
    const green = '#4f7a60', green2 = '#3e6450', gold = '#c8a45d';

    // 石砌台座、压面与踏跺
    K.box(g, { w: 210, h: 26, d: 152, y: 13, color: stone });
    K.box(g, { w: 192, h: 9, d: 136, y: 30, color: '#dcd3bf' });
    K.box(g, { w: 214, h: 3, d: 156, y: 27, color: '#b9b09c' });
    for (let i = 0; i < 3; i++) K.box(g, { w: 92 - i * 10, h: 7, d: 20, y: 3.5 + i * 7, z: 84 - i * 6, color: '#c4baa5' });
    [-48, 48].forEach(function (x) { K.box(g, { w: 6, h: 18, d: 26, x, y: 9, z: 82, color: '#b9af9b' }); });
    [[-74, 62], [74, 62]].forEach(function (r) {
      rail(g, K, { w: r[1], h: 11, x: r[0], y: 34, z: 68, color: '#d3cbb7', posts: 4, gap: 15 });
    });
    [-104, 104].forEach(function (x) {
      rail(g, K, { w: 136, h: 11, x, y: 34, z: 0, ry: Math.PI / 2, color: '#d3cbb7', posts: 5, gap: 26 });
    });

    // 两侧小阁，拉出滕王阁特有的横向层叠轮廓
    [-110, 110].forEach(function (x) {
      K.box(g, { w: 58, h: 38, d: 54, x, y: 57, z: -6, color: wall });
      for (let i = 0; i < 3; i++) K.cyl(g, { r: 2.4, h: 38, x: x - 14 + i * 14, y: 57, z: 22, color: red, seg: 8 });
      bracketRow(g, K, 52, 20, 74, '#7d6045', 3);
      eaveSkirt(g, K, 76, 70, 16, 76, green, green2);
      K.box(g, { w: 44, h: 26, d: 40, x, y: 100, z: -6, color: wall });
      for (let i = 0; i < 2; i++) K.box(g, { w: 10, h: 16, d: 1.4, x: x - 7 + i * 14, y: 101, z: 15, color: '#5d4433' });
      eaveSkirt(g, K, 58, 52, 14, 113, green, green2);
      roofBlock(g, K, 52, 46, 22, 127, green, green2);
    });

    // 主体三层层叠飞檐
    let y = 38;
    const widths = [148, 124, 100];
    for (let t = 0; t < tiers; t++) {
      const w = widths[Math.min(t, widths.length - 1)];
      const bh = t === 0 ? 54 : 50;
      K.box(g, { w, h: bh, d: w * 0.62, y: y + bh / 2, color: wall });
      // 朱红立柱与额枋
      for (let i = 0; i < 5; i++) {
        const x = -w / 2 + 8 + i * (w - 16) / 4;
        K.cyl(g, { r: 3, h: bh, x, y: y + bh / 2, z: w * 0.31 + 1, color: red, seg: 9 });
        K.cyl(g, { r: 2.6, h: bh, x, y: y + bh / 2, z: -w * 0.31 - 1, color: red, seg: 8 });
      }
      K.box(g, { w: w + 4, h: 7, d: w * 0.62 + 4, y: y + bh - 3, color: red2 });
      K.box(g, { w: w - 12, h: 5, d: w * 0.62 + 3, y: y + bh - 9, color: green2 });
      // 隔扇门窗
      for (let i = 0; i < 3; i++) {
        K.box(g, { w: 15, h: bh * 0.45, d: 1.6, x: -w / 2 + 22 + i * (w - 44) / 2, y: y + bh * 0.42, z: w * 0.31 + 1.6, color: '#5d4433' });
        K.box(g, { w: 1.3, h: bh * 0.44, d: 1.8, x: -w / 2 + 22 + i * (w - 44) / 2, y: y + bh * 0.42, z: w * 0.31 + 2.4, color: '#8a6a4c' });
        K.box(g, { w: 13, h: 1.3, d: 1.8, x: -w / 2 + 22 + i * (w - 44) / 2, y: y + bh * 0.55, z: w * 0.31 + 2.4, color: '#8a6a4c' });
      }
      bracketRow(g, K, w + 2, w * 0.31 + 3, y + bh - 1, '#7d6045', 4);
      bracketRow(g, K, w + 2, -w * 0.31 - 3, y + bh - 1, '#7d6045', 4);
      // 平座栏杆
      K.box(g, { w: w + 20, h: 5, d: w * 0.62 + 16, y: y + bh + 2, color: green2 });
      for (let i = 0; i < 3; i++) K.box(g, { w: 1.8, h: 13, d: 1.8, x: -(w + 16) / 2 + 4 + i * (w + 16 - 8) / 2, y: y + bh + 9, z: w * 0.31 + 9, color: '#7a5a40' });
      // 腰檐与瓦垄
      eaveSkirt(g, K, w + 44, w * 0.62 + 30, 22, y + bh + 5, green, green2);
      tileRidges(g, K, w + 44, w * 0.62 + 30, y + bh + 8, green2, 2);
      y += bh + 27;
    }

    // 顶层小阁与攒尖顶
    K.box(g, { w: 74, h: 30, d: 56, y: y + 15, color: wall });
    for (let i = 0; i < 4; i++) K.cyl(g, { r: 2.6, h: 30, x: -30 + i * 20, y: y + 15, z: 29, color: red, seg: 8 });
    K.box(g, { w: 78, h: 6, d: 60, y: y + 30, color: green2 });
    bracketRow(g, K, 78, 30, y + 28, '#7d6045', 5);
    roofBlock(g, K, 108, 74, 30, y + 30, green, green2);
    // 鎏金宝顶
    K.cyl(g, { r: 4, h: 16, y: y + 68, color: gold, seg: 10 });
    for (let i = 0; i < 2; i++) K.torus(g, { R: 7 - i * 1.5, r: 1.4, y: y + 64 + i * 8, rx: Math.PI / 2, color: gold });
    K.sphere(g, { r: 5, y: y + 82, color: gold, metal: 0.5, rough: 0.3, seg: 14, seg2: 10 });

    // 台座前石灯与樟树
    [-80, 80].forEach(function (x) {
      K.cyl(g, { r: 2.6, h: 18, x, y: 48, z: 74, color: '#b8ad98', seg: 6 });
      K.box(g, { w: 12, h: 10, d: 12, x, y: 60, z: 74, color: '#c9bfab' });
      K.pyramid(g, { w: 16, h: 6, x, y: 66, z: 74, color: '#8f8877' });
      K.tree(g, { x: x < 0 ? x - 34 : x + 34, z: 58, h: 74, r: 22, kind: 'round', color: '#657a5d' });
    });
    return g;
  };

  function rail(g, K, o) {
    const grp = new K.THREE.Group();
    grp.position.set(o.x || 0, o.y || 0, o.z || 0);
    grp.rotation.y = o.ry || 0;
    g.add(grp);
    K.railing(grp, { w: o.w, h: o.h || 11, color: o.color, posts: o.posts, gap: o.gap });
  }
  function bracketRow(g, K, w, z, y, color, n) {
    K.box(g, { w: w, h: 3, d: 4, y: y, z: z, color: color });
    for (let i = 0; i < n; i++) {
      K.box(g, { w: 4, h: 5, d: 5, x: -w / 2 + 4 + i * (w - 8) / (n - 1), y: y + 3, z: z, color: color });
    }
  }
  function tileRidges(g, K, w, d, y, color, n) {
    for (let i = 0; i < n; i++) {
      const fx = -0.45 + i * 0.3;
      K.beam(g, { a: [fx * w, y, d * 0.48], b: [fx * w * 0.35, y + 9, d * 0.18], r: 1.1, color: color, seg: 4 });
      K.beam(g, { a: [fx * w, y, -d * 0.48], b: [fx * w * 0.35, y + 9, -d * 0.18], r: 1.1, color: color, seg: 4 });
    }
  }
  function roofBlock(g, K, w, d, h, y, color, edge) {
    K.box(g, { w: w, h: 8, d: d, y: y, color: edge });
    K.pyramid(g, { w: w * 1.38, d: d * 1.38, h: h, y: y + 4, color: color });
    const yy = y + 4 + h * 0.55;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.47, y + 4, s[1] * d * 0.47], b: [s[0] * w * 0.58, yy, s[1] * d * 0.58], r: 2, color: edge, seg: 5 });
      K.sphere(g, { r: 2.2, x: s[0] * w * 0.58, y: yy, z: s[1] * d * 0.58, color: edge, seg: 6, seg2: 4 });
    });
    for (let i = -1; i <= 1; i++) {
      const fx = i / 3;
      K.beam(g, { a: [fx * w * 0.62, y + 6, d * 0.62], b: [fx * w * 0.18, y + 4 + h * 0.88, d * 0.18], r: 1.2, color: edge, seg: 4 });
      K.beam(g, { a: [fx * w * 0.62, y + 6, -d * 0.62], b: [fx * w * 0.18, y + 4 + h * 0.88, -d * 0.18], r: 1.2, color: edge, seg: 4 });
    }
    K.box(g, { w: w * 0.26, h: 7, d: 8, y: y + h, color: edge });
  }
  function eaveSkirt(g, K, w, d, h, y, color, edge) {
    K.box(g, { w: w, h: 7, d: d, y: y, color: edge });
    const m = K.cyl(g, { rt: w * 0.31, rb: w * 0.707, h: h, y: y + 3 + h / 2, seg: 4, ry: Math.PI / 4, color: color });
    m.scale.z = d / w;
    const yy = y + 3 + h * 0.72;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.45, y + 3, s[1] * d * 0.45], b: [s[0] * w * 0.56, yy, s[1] * d * 0.56], r: 2, color: edge, seg: 5 });
    });
  }
})();
