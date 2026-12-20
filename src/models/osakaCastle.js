/* 大阪城天守阁 — 大阪。参考：https://www.osakacastle.net/ ; https://en.wikipedia.org/wiki/Osaka_Castle */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.osakaCastle = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const stone = '#7f857a', stone2 = '#6e746a', stone3 = '#8d9286';
    const wall = p.body || '#E0D2BB', wall2 = '#efe4cf';
    const green = '#4f7a62', green2 = '#3d6250', gold = '#c9a24f';

    // 石垣：上窄下宽的四方锥台 + 层石与转角石
    K.cyl(g, { rt: 100, rb: 156, h: 84, y: 42, seg: 4, ry: Math.PI / 4, color: stone });
    K.box(g, { w: 228, h: 6, d: 228, y: 3, color: stone2 });
    K.box(g, { w: 148, h: 7, d: 148, y: 86, color: '#9a9e90' });
    [16, 34, 52, 70].forEach(function (yy, i) {
      const t = yy / 84;
      const w = 222 - t * 72;
      K.box(g, { w, h: 2.6, d: w, y: yy, color: i % 2 ? stone2 : stone3 });
    });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 7, h: 76, d: 7, x: s[0] * 110, y: 40, z: s[1] * 110, color: '#8c9185', rz: s[0] * 0.07 });
    });
    // 石垣表面错缝石块
    for (let i = 0; i < 9; i++) {
      const x = -100 + i * 25;
      K.box(g, { w: 16, h: 8, d: 2, x, y: 20 + (i % 3) * 18, z: 138 - i * 2, color: i % 2 ? '#878c80' : '#767c71' });
    }
    // 石垣前的登城石阶
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 44 - i * 3, h: 5, d: 8, y: 2.5 + i * 5, z: 148 - i * 7, color: '#9da294' });
    }

    // 五重天守
    let y = 92;
    const widths = [130, 116, 102, 90, 76];
    for (let t = 0; t < 5; t++) {
      const w = widths[t];
      const bh = 34;
      K.box(g, { w, h: bh, d: w * 0.82, y: y + bh / 2, color: wall });
      K.box(g, { w: w - 10, h: 2.2, d: w * 0.82 + 1.5, y: y + 6, color: '#cfc2aa' });
      // 狭间（射击孔）与竖格子窗
      for (let i = 0; i < 6; i++) {
        K.box(g, { w: 7, h: 11, d: 1.4, x: -w * 0.36 + i * w * 0.144, y: y + 21, z: w * 0.41 + 1, color: '#3d3a35' });
        K.box(g, { w: 1.2, h: 10, d: 1.6, x: -w * 0.36 + i * w * 0.144, y: y + 21, z: w * 0.41 + 1.8, color: '#6e6354' });
      }
      for (let i = 0; i < 5; i++) {
        K.box(g, { w: 3.5, h: 3.5, d: 1.2, x: -w * 0.3 + i * w * 0.15, y: y + 11, z: w * 0.41 + 1, color: '#514c44' });
      }
      K.box(g, { w: w - 18, h: 3, d: 1.4, y: y + 6.5, z: w * 0.41 + 1, color: '#f2e8d5' });
      // 千鸟破风（三角山花）
      if (t > 0) {
        K.prism(g, { w: w * 0.34, h: 13, d: 4, x: 0, y: y + bh - 2, z: w * 0.41 + 3, color: wall2 });
        K.box(g, { w: w * 0.3, h: 1.6, d: 1.4, y: y + bh + 8, z: w * 0.41 + 5.4, color: gold });
        K.box(g, { w: 3, h: 4, d: 1.2, y: y + bh + 10, z: w * 0.41 + 5.4, color: gold });
      }
      // 斗拱与檐下椽头
      bracketRow(g, K, w + 6, w * 0.41 + 2, y + bh - 4, '#4b4237', 7);
      // 绿色腰檐
      if (t < 4) {
        eaveSkirt(g, K, w + 36, w * 0.82 + 28, 20, y + bh + 3, green, green2);
        K.box(g, { w: w + 30, h: 1.6, d: w * 0.82 + 24, y: y + bh + 3, color: gold });
        tileRidges(g, K, w + 36, w * 0.82 + 28, y + bh + 6, green2, 4);
      } else {
        // 最上层观景回廊
        K.box(g, { w: w + 14, h: 4, d: w * 0.82 + 12, y: y + bh + 2, color: '#8f9384' });
        K.railing(g, { w: w + 10, h: 10, y: y + bh + 4, z: w * 0.41 + 6, color: '#8f9384', posts: 7, gap: 13 });
      }
      y += bh + 22;
    }

    // 顶层大屋顶与金鯱
    roofBlock(g, K, 108, 90, 34, y - 4, green, green2, gold);
    [-1, 1].forEach(function (s) {
      K.cone(g, { r: 4.5, h: 13, x: s * 26, y: y + 43, z: 0, color: gold, seg: 6, rz: s * 0.4 });
      K.sphere(g, { r: 3.4, x: s * 31, y: y + 44, z: 0, color: gold, seg: 8, seg2: 6 });
      K.box(g, { w: 2.4, h: 7, d: 2.4, x: s * 34, y: y + 48, z: 0, color: gold, rz: s * 0.5 });
    });
    K.cyl(g, { r: 2.5, h: 12, y: y + 36, color: gold, seg: 8 });
    K.sphere(g, { r: 4.5, y: y + 44, color: gold, metal: 0.6, rough: 0.3, seg: 12, seg2: 8 });

    // 周边：石灯笼、松树、石垣脚石
    [-140, 140].forEach(function (x) {
      K.box(g, { w: 16, h: 6, d: 16, x, y: 3, z: 120, color: '#8f9488' });
      K.cyl(g, { r: 3, h: 18, x, y: 15, z: 120, color: '#9aa092', seg: 6 });
      K.box(g, { w: 13, h: 10, d: 13, x, y: 29, z: 120, color: '#a8ad9f' });
      K.pyramid(g, { w: 17, h: 7, x, y: 34, z: 120, color: '#7d8378' });
    });
    [[-176, 140], [176, 140], [-186, 20]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 52, r: 17, color: '#5c7052', y: 0 });
    });
    return g;
  };

  function bracketRow(g, K, w, z, y, color, n) {
    K.box(g, { w: w, h: 3, d: 4.5, y: y, z: z, color: color });
    for (let i = 0; i < n; i++) {
      K.box(g, { w: 4, h: 6, d: 5, x: -w / 2 + 4 + i * (w - 8) / (n - 1), y: y + 3.5, z: z, color: color });
    }
  }
  function tileRidges(g, K, w, d, y, color, n) {
    for (let i = 0; i < n; i++) {
      const fx = -0.45 + i * 0.3;
      K.beam(g, { a: [fx * w, y, d * 0.48], b: [fx * w * 0.35, y + 8, d * 0.18], r: 1.1, color: color, seg: 4 });
      K.beam(g, { a: [fx * w, y, -d * 0.48], b: [fx * w * 0.35, y + 8, -d * 0.18], r: 1.1, color: color, seg: 4 });
    }
  }
  function roofBlock(g, K, w, d, h, y, color, edge, trim) {
    K.box(g, { w: w, h: 8, d: d, y: y, color: edge });
    K.pyramid(g, { w: w * 1.38, d: d * 1.38, h: h, y: y + 4, color: color });
    const yy = y + 4 + h * 0.55;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.47, y + 4, s[1] * d * 0.47], b: [s[0] * w * 0.58, yy, s[1] * d * 0.58], r: 2, color: edge, seg: 5 });
    });
    for (let i = -2; i <= 2; i++) {
      const fx = i / 3;
      K.beam(g, { a: [fx * w * 0.62, y + 5, d * 0.62], b: [fx * w * 0.2, y + 4 + h * 0.9, d * 0.2], r: 1.2, color: edge, seg: 4 });
      K.beam(g, { a: [fx * w * 0.62, y + 5, -d * 0.62], b: [fx * w * 0.2, y + 4 + h * 0.9, -d * 0.2], r: 1.2, color: edge, seg: 4 });
    }
    K.box(g, { w: w * 0.5, h: 5, d: 7, y: y + h + 2, color: trim });
  }
  function eaveSkirt(g, K, w, d, h, y, color, edge) {
    K.box(g, { w: w, h: 7, d: d, y: y, color: edge });
    const mm = K.cyl(g, { rt: w * 0.31, rb: w * 0.707, h, y: y + 3 + h / 2, seg: 4, ry: Math.PI / 4, color });
    mm.scale.z = d / w;
    const yy = y + 3 + h * 0.7;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.45, y + 3, s[1] * d * 0.45], b: [s[0] * w * 0.56, yy, s[1] * d * 0.56], r: 2, color: edge, seg: 5 });
    });
  }
})();
