/* 望江楼（崇丽阁）— 成都。参考：https://en.wikipedia.org/wiki/Wangjiang_Pavilion ; https://commons.wikimedia.org/wiki/Category:Wangjiang_Pavilion */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.wangjiang = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const red = '#8d3f33', red2 = '#74342a', wall = '#e6dcc5', stone = '#cbc2ae';
    const tile = '#5f6f63', tile2 = '#4d5b51', gold = '#c9a45d';

    // 石台基、压面、踏跺与临江石栏
    K.box(g, { w: 158, h: 22, d: 126, y: 11, color: stone });
    K.box(g, { w: 144, h: 7, d: 114, y: 25, color: '#dbd2be' });
    K.box(g, { w: 162, h: 3, d: 130, y: 22, color: '#b3aa96' });
    for (let i = 0; i < 3; i++) K.box(g, { w: 78 - i * 9, h: 6, d: 18, y: 3 + i * 6, z: 70 - i * 6, color: '#bfb5a0' });
    [-40, 40].forEach(function (x) { K.box(g, { w: 5, h: 16, d: 24, x, y: 8, z: 68, color: '#b1a793' }); });
    [[-56, 48], [56, 48]].forEach(function (r) {
      rail(g, K, { w: r[1], h: 10, x: r[0], y: 29, z: 60, color: '#b7ad97', posts: 4, gap: 13 });
    });
    [-76, 76].forEach(function (x) {
      rail(g, K, { w: 112, h: 10, x, y: 29, z: 0, ry: Math.PI / 2, color: '#b7ad97', posts: 5, gap: 24 });
    });

    // 一、二层：方形
    let y = 32;
    [[112, 92, 50], [96, 82, 46]].forEach(function (t, idx) {
      const w = t[0], d = t[1], bh = t[2];
      K.box(g, { w, h: bh, d, y: y + bh / 2, color: wall });
      for (let i = 0; i < 4; i++) {
        const x = -w / 2 + 7 + i * (w - 14) / 3;
        K.cyl(g, { r: 2.8, h: bh, x, y: y + bh / 2, z: d / 2 + 1, color: red, seg: 9 });
        K.cyl(g, { r: 2.8, h: bh, x, y: y + bh / 2, z: -d / 2 - 1, color: red, seg: 9 });
      }
      K.box(g, { w: w - 8, h: 5, d: d + 3, y: y + bh - 8, color: red2 });
      for (let i = 0; i < 3; i++) {
        K.box(g, { w: 15, h: bh * 0.46, d: 1.6, x: -w / 3 + i * w / 3, y: y + bh * 0.43, z: d / 2 + 1.5, color: '#57402f' });
        K.box(g, { w: 1.3, h: bh * 0.45, d: 1.8, x: -w / 3 + i * w / 3, y: y + bh * 0.43, z: d / 2 + 2.3, color: '#8a6a4c' });
        K.box(g, { w: 13, h: 1.3, d: 1.8, x: -w / 3 + i * w / 3, y: y + bh * 0.58, z: d / 2 + 2.3, color: '#8a6a4c' });
      }
      bracketRow(g, K, w - 4, d / 2 + 3, y + bh - 2, '#7d6045', 5);
      K.box(g, { w: w + 18, h: 5, d: d + 16, y: y + bh + 2, color: tile2 });
      if (idx === 0) rail(g, K, { w: w + 4, h: 10, x: 0, y: y + bh + 5, z: d / 2 + 8, color: '#7a5a40', posts: 6, gap: 15 });
      sqEave(g, K, w + 38, d + 34, 18, y + bh + 5, tile, tile2);
      tileRidges(g, K, w + 38, d + 34, y + bh + 8, tile2, 2);
      y += bh + 22;
    });

    // 三、四层：八角
    [[74, 32], [58, 30]].forEach(function (t, idx) {
      const w = t[0], bh = t[1];
      K.cyl(g, { r: w / 2, h: bh, y: y + bh / 2, seg: 8, color: wall });
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * Math.PI * 2 + Math.PI / 8;
        K.cyl(g, { r: 2.3, h: bh, x: Math.cos(a) * w / 2, y: y + bh / 2, z: Math.sin(a) * w / 2, color: red, seg: 8 });
      }
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * Math.PI * 2;
        K.box(g, { w: 10, h: bh * 0.42, d: 1.4, x: Math.cos(a) * w / 2, y: y + bh * 0.44, z: Math.sin(a) * w / 2 + 1, ry: -a, color: '#57402f' });
        K.box(g, { w: 1, h: bh * 0.4, d: 1.6, x: Math.cos(a) * w / 2, y: y + bh * 0.44, z: Math.sin(a) * w / 2 + 1.6, ry: -a, color: '#8a6a4c' });
      }
      bracketOct(g, K, w / 2 + 1, y + bh - 2, '#7d6045');
      K.cyl(g, { r: w / 2 + 10, h: 5, y: y + bh + 2, seg: 8, color: tile2 });
      if (idx === 0) octRail(g, K, w / 2 + 8, y + bh + 5, '#7a5a40');
      octEave(g, K, w + 34, 16, y + bh + 5, tile, tile2);
      octTile(g, K, w + 34, y + bh + 8, tile2);
      y += bh + 20;
    });

    // 八角攒尖顶 + 鎏金宝顶
    K.cyl(g, { r: 36, h: 8, y: y + 4, seg: 8, color: tile2 });
    K.cone(g, { r: 38, h: 54, y: y + 8 + 27, seg: 8, color: tile });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.beam(g, { a: [Math.cos(a) * 33, y + 8, Math.sin(a) * 33], b: [Math.cos(a) * 43, y + 30, Math.sin(a) * 43], r: 2, color: tile2, seg: 5 });
      K.sphere(g, { r: 2.4, x: Math.cos(a) * 43, y: y + 30, z: Math.sin(a) * 43, color: tile2, seg: 6, seg2: 4 });
    }
    K.cyl(g, { r: 4.5, h: 16, y: y + 70, color: gold, seg: 10 });
    for (let i = 0; i < 3; i++) K.torus(g, { R: 9 - i * 1.6, r: 1.4, y: y + 60 + i * 7, rx: Math.PI / 2, color: gold });
    K.sphere(g, { r: 6, y: y + 80, color: gold, metal: 0.55, rough: 0.3, seg: 14, seg2: 10 });

    // 台前石灯与竹林
    [-92, 92].forEach(function (x) {
      K.cyl(g, { r: 2.6, h: 16, x, y: 8, z: 82, color: '#b7ad97', seg: 6 });
      K.box(g, { w: 11, h: 9, d: 11, x, y: 20, z: 82, color: '#c9bfab' });
      K.pyramid(g, { w: 15, h: 5, x, y: 25, z: 82, color: '#8f8877' });
    });
    [[-112, -60], [112, -58]].forEach(function (t) {
      for (let i = 0; i < 3; i++) {
        K.cyl(g, { r: 1.2, h: 70 + i * 12, x: t[0] + i * 5, y: (70 + i * 12) / 2, z: t[1] + i * 4, color: '#6f7d51', seg: 5 });
        K.cone(g, { r: 8, h: 22, x: t[0] + i * 5, y: 66 + i * 12, z: t[1] + i * 4, color: '#5f7048', seg: 6 });
      }
    });
    return g;
  };

  function rail(g, K, o) {
    const grp = new K.THREE.Group();
    grp.position.set(o.x || 0, o.y || 0, o.z || 0);
    grp.rotation.y = o.ry || 0;
    g.add(grp);
    K.railing(grp, { w: o.w, h: o.h || 10, color: o.color, posts: o.posts, gap: o.gap });
  }
  function bracketRow(g, K, w, z, y, color, n) {
    K.box(g, { w: w, h: 3, d: 4, y: y, z: z, color: color });
    for (let i = 0; i < n; i++) K.box(g, { w: 4, h: 5, d: 5, x: -w / 2 + 4 + i * (w - 8) / (n - 1), y: y + 3, z: z, color: color });
  }
  function bracketOct(g, K, r, y, color) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.box(g, { w: 5, h: 4, d: 5, x: Math.cos(a) * r, y: y, z: Math.sin(a) * r, color: color });
    }
  }
  function tileRidges(g, K, w, d, y, color, n) {
    for (let i = 0; i < n; i++) {
      const fx = -0.45 + i * 0.3;
      K.beam(g, { a: [fx * w, y, d * 0.48], b: [fx * w * 0.35, y + 8, d * 0.18], r: 1, color: color, seg: 4 });
      K.beam(g, { a: [fx * w, y, -d * 0.48], b: [fx * w * 0.35, y + 8, -d * 0.18], r: 1, color: color, seg: 4 });
    }
  }
  function octTile(g, K, w, y, color) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.beam(g, { a: [Math.cos(a) * w * 0.44, y, Math.sin(a) * w * 0.44], b: [Math.cos(a) * w * 0.2, y + 7, Math.sin(a) * w * 0.2], r: 1, color: color, seg: 4 });
    }
  }
  function octRail(g, K, r, y, color) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const grp = new K.THREE.Group();
      grp.position.set(Math.cos(a) * r * 0.924, y, Math.sin(a) * r * 0.924);
      grp.rotation.y = -a + Math.PI / 2;
      g.add(grp);
      K.railing(grp, { w: r * 0.765, h: 9, color: color, posts: 3, gap: 11 });
    }
  }
  function sqEave(g, K, w, d, h, y, color, edge) {
    K.box(g, { w, h: 7, d, y, color: edge });
    const m = K.cyl(g, { rt: w * 0.31, rb: w * 0.707, h, y: y + 3 + h / 2, seg: 4, ry: Math.PI / 4, color });
    m.scale.z = d / w;
    const yy = y + 3 + h * 0.7;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.45, y + 3, s[1] * d * 0.45], b: [s[0] * w * 0.56, yy, s[1] * d * 0.56], r: 1.8, color: edge, seg: 5 });
    });
  }
  function octEave(g, K, w, h, y, color, edge) {
    K.cyl(g, { r: w / 2, h: 7, y, seg: 8, color: edge });
    K.cyl(g, { rt: w * 0.3, rb: w * 0.52, h, y: y + 3 + h / 2, seg: 8, color });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * w * 0.44, y + 3, Math.sin(a) * w * 0.44], b: [Math.cos(a) * w * 0.54, y + 3 + h * 0.7, Math.sin(a) * w * 0.54], r: 1.7, color: edge, seg: 5 });
    }
  }
})();
