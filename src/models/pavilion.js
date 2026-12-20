/* 超然楼 — 济南。参考：https://zh.wikipedia.org/wiki/%E8%B6%85%E7%84%B6%E6%A5%BC ; https://wapbaike.baidu.com/item/%E8%B6%85%E7%84%B6%E6%A5%BC */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.pavilion = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const opts = city.model.opts || {};
    const tiers = opts.tiers || 4;
    const red = '#8e4436', red2 = '#74352a', wall = '#e5dcc8', marble = '#e9e6da';
    const copper = '#5d8574', copper2 = '#496b5d', gold = '#c8a45d';

    // 汉白玉台基、踏跺与栏杆
    K.box(g, { w: 186, h: 28, d: 146, y: 14, color: marble });
    K.box(g, { w: 170, h: 7, d: 132, y: 31, color: '#f1eee3' });
    K.box(g, { w: 190, h: 3, d: 150, y: 28, color: '#d6d2c4' });
    for (let i = 0; i < 4; i++) K.box(g, { w: 88 - i * 8, h: 6, d: 18, y: 3 + i * 6, z: 80 - i * 6, color: '#dcd8ca' });
    [-46, 46].forEach(function (x) { K.box(g, { w: 6, h: 18, d: 26, x, y: 9, z: 78, color: '#dfdbcd' }); });
    [[-56, 58], [56, 58]].forEach(function (r) {
      rail(g, K, { w: r[1], h: 11, x: r[0], y: 34, z: 64, color: '#d3cfc0', posts: 4, gap: 15 });
    });
    [-90, 90].forEach(function (x) {
      rail(g, K, { w: 128, h: 11, x, y: 34, z: 0, ry: Math.PI / 2, color: '#d3cfc0', posts: 5, gap: 24 });
    });

    // 四层重檐，每层两排窗示意七层
    let y = 34;
    const widths = [136, 114, 94, 76];
    for (let t = 0; t < tiers; t++) {
      const w = widths[Math.min(t, widths.length - 1)];
      const bh = 42;
      K.box(g, { w, h: bh, d: w * 0.74, y: y + bh / 2, color: wall });
      for (let i = 0; i < 5; i++) {
        const x = -w / 2 + 7 + i * (w - 14) / 4;
        K.cyl(g, { r: 2.8, h: bh, x, y: y + bh / 2, z: w * 0.37 + 1, color: red, seg: 9 });
        K.cyl(g, { r: 2.8, h: bh, x, y: y + bh / 2, z: -w * 0.37 - 1, color: red, seg: 9 });
      }
      K.box(g, { w: w + 2, h: 6, d: w * 0.74 + 2, y: y + bh - 4, color: red2 });
      K.box(g, { w: w - 10, h: 4, d: w * 0.74 + 3, y: y + bh - 10, color: copper2 });
      for (let r = 0; r < 2; r++) {
        for (let i = 0; i < 3; i++) {
          K.box(g, { w: 12, h: 13, d: 1.6, x: -w / 2 + 20 + i * (w - 40) / 2, y: y + 14 + r * 20, z: w * 0.37 + 1.6, color: '#5d4432' });
          K.box(g, { w: 1.2, h: 12, d: 1.8, x: -w / 2 + 20 + i * (w - 40) / 2, y: y + 14 + r * 20, z: w * 0.37 + 2.4, color: '#8a6a4c' });
          K.box(g, { w: 10, h: 1.2, d: 1.8, x: -w / 2 + 20 + i * (w - 40) / 2, y: y + 19 + r * 20, z: w * 0.37 + 2.4, color: '#8a6a4c' });
        }
      }
      // 斗拱层
      bracketRow(g, K, w + 4, w * 0.37 + 3, y + bh - 2, '#7d6045', 4);
      bracketRow(g, K, w + 4, -w * 0.37 - 3, y + bh - 2, '#7d6045', 4);
      // 平座栏杆
      K.box(g, { w: w + 18, h: 5, d: w * 0.74 + 16, y: y + bh + 2, color: copper2 });
      for (let i = 0; i < 4; i++) K.box(g, { w: 1.8, h: 12, d: 1.8, x: -(w + 14) / 2 + 4 + i * (w + 14 - 8) / 3, y: y + bh + 8, z: w * 0.37 + 8, color: '#7a5a40' });
      // 腰檐、瓦垄
      eaveSkirt(g, K, w + 42, w * 0.74 + 32, 20, y + bh + 5, copper, copper2);
      tileRidges(g, K, w + 42, w * 0.74 + 32, y + bh + 8, copper2, 2);
      y += bh + 20;
    }

    // 顶层与屋顶
    K.box(g, { w: 60, h: 22, d: 48, y: y + 11, color: wall });
    for (let i = 0; i < 4; i++) K.cyl(g, { r: 2.2, h: 22, x: -24 + i * 16, y: y + 11, z: 25, color: red, seg: 8 });
    K.box(g, { w: 64, h: 5, d: 52, y: y + 22, color: copper2 });
    roofBlock(g, K, 96, 76, 32, y + 22, copper, copper2);
    K.cyl(g, { r: 3, h: 8, y: y + 60, color: gold, seg: 8 });
    K.sphere(g, { r: 5, y: y + 69, color: gold, metal: 0.5, rough: 0.3, seg: 12, seg2: 8 });

    // 台前石灯与柳树
    [-108, 108].forEach(function (x) {
      K.cyl(g, { r: 2.6, h: 16, x, y: 8, z: 96, color: '#b9b1a0', seg: 6 });
      K.box(g, { w: 12, h: 10, d: 12, x, y: 21, z: 96, color: '#cec5b2' });
      K.pyramid(g, { w: 16, h: 6, x, y: 27, z: 96, color: '#948c7d' });
      K.tree(g, { x: x < 0 ? x - 20 : x + 20, z: 62, h: 66, r: 20, kind: 'round', color: '#6d805d' });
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
    K.box(g, { w, h: 8, d, y, color: edge });
    K.pyramid(g, { w: w * 1.38, d: d * 1.38, h, y: y + 4, color });
    const yy = y + 4 + h * 0.55;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.47, y + 4, s[1] * d * 0.47], b: [s[0] * w * 0.58, yy, s[1] * d * 0.58], r: 2, color: edge, seg: 5 });
    });
    for (let i = -2; i <= 2; i++) {
      const fx = i / 3;
      K.beam(g, { a: [fx * w * 0.62, y + 6, d * 0.62], b: [fx * w * 0.16, y + 4 + h * 0.9, d * 0.16], r: 1.2, color: edge, seg: 4 });
      K.beam(g, { a: [fx * w * 0.62, y + 6, -d * 0.62], b: [fx * w * 0.16, y + 4 + h * 0.9, -d * 0.16], r: 1.2, color: edge, seg: 4 });
    }
    K.box(g, { w: w * 0.3, h: 6, d: 8, y: y + h, color: '#3f4a43' });
  }
  function eaveSkirt(g, K, w, d, h, y, color, edge) {
    K.box(g, { w, h: 7, d, y, color: edge });
    const m = K.cyl(g, { rt: w * 0.31, rb: w * 0.707, h, y: y + 3 + h / 2, seg: 4, ry: Math.PI / 4, color });
    m.scale.z = d / w;
    const yy = y + 3 + h * 0.7;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.45, y + 3, s[1] * d * 0.45], b: [s[0] * w * 0.56, yy, s[1] * d * 0.56], r: 2, color: edge, seg: 5 });
    });
  }
})();
