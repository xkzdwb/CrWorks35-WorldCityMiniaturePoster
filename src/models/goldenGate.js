/* 金门大桥 — 旧金山。参考：https://en.wikipedia.org/wiki/Golden_Gate_Bridge , https://www.goldengate.org/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.goldenGate = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const orange = '#C0503A';        // International Orange
    const dark = '#8C3A2A';
    const deckY = 72;
    const towerX = 92;
    const cableZ = 13.5;

    // 桥面与加劲桁架
    K.box(g, { w: 420, h: 7, d: 26, y: deckY, color: '#6E6A63', rough: 0.9 });
    K.box(g, { w: 420, h: 5, d: 3, y: deckY - 7, z: 12, color: orange });
    K.box(g, { w: 420, h: 5, d: 3, y: deckY - 7, z: -12, color: orange });
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 2, h: 11, d: 23, x: -196 + i * 49, y: deckY - 10, color: dark });
    }
    // 桥面下弦斜撑
    for (let i = 0; i < 6; i++) {
      const x = -180 + i * 60;
      K.beam(g, { a: [x, deckY - 14, -12], b: [x + 30, deckY - 14, 12], r: 0.8, color: dark, seg: 4 });
      K.beam(g, { a: [x + 30, deckY - 14, -12], b: [x + 60, deckY - 14, 12], r: 0.8, color: dark, seg: 4 });
    }
    // 两侧桥栏与路灯
    [12, -12].forEach(function (z) {
      K.railing(g, { w: 404, h: 9, y: deckY + 4, z: z, color: '#B84A36', rail: '#D05C42', posts: 20, postW: 1.3 });
    });
    [-170, -125, -60, 60, 125, 170].forEach(function (x) {
      K.cyl(g, { r: 1.1, h: 12, x: x, y: deckY + 12, z: 14, color: '#9A9384', seg: 5 });
      K.sphere(g, { r: 2, x: x, y: deckY + 18, z: 14, color: '#F2DCA0', emissive: '#F2DCA0', emissiveIntensity: 0.45, seg: 7, seg2: 5 });
      K.cyl(g, { r: 1.1, h: 12, x: x, y: deckY + 12, z: -14, color: '#9A9384', seg: 5 });
      K.sphere(g, { r: 2, x: x, y: deckY + 18, z: -14, color: '#F2DCA0', emissive: '#F2DCA0', emissiveIntensity: 0.45, seg: 7, seg2: 5 });
    });

    // 两座装饰艺术风格桥塔：双柱 + 横撑 + 阶梯塔冠
    [-towerX, towerX].forEach(function (tx) {
      [-cableZ, cableZ].forEach(function (tz) {
        K.box(g, { w: 15, h: 252, d: 15, x: tx, y: 126, z: tz, color: orange, rough: 0.55 });
        K.box(g, { w: 24, h: 5, d: 24, x: tx, y: 3, z: tz, color: '#B9B2A4', rough: 0.95 });
        K.box(g, { w: 20, h: 5, d: 20, x: tx, y: 8, z: tz, color: '#AFA89B', rough: 0.95 });
        K.box(g, { w: 3.5, h: 230, d: 2, x: tx, y: 130, z: tz + 8, color: dark });
        // 柱身竖向凹槽
        [-4, 0, 4].forEach(function (dx) {
          K.box(g, { w: 1.2, h: 238, d: 1.2, x: tx + dx, y: 128, z: tz - 7.8, color: dark });
        });
      });
      // 双柱之间的横撑与 X 形斜撑（塔身桁架）
      [66, 108, 150, 192, 228].forEach(function (sy) {
        K.box(g, { w: 11, h: 9, d: 34, x: tx, y: sy, color: orange });
      });
      [86, 128, 170, 210].forEach(function (sy) {
        K.beam(g, { a: [tx, sy - 20, -cableZ], b: [tx, sy + 20, cableZ], r: 1.4, color: dark, seg: 5 });
        K.beam(g, { a: [tx, sy - 20, cableZ], b: [tx, sy + 20, -cableZ], r: 1.4, color: dark, seg: 5 });
      });
      K.box(g, { w: 21, h: 8, d: 41, x: tx, y: 256, color: orange });
      K.box(g, { w: 15, h: 10, d: 31, x: tx, y: 265, color: orange });
      // 塔顶主缆鞍座
      [-cableZ, cableZ].forEach(function (tz) {
        K.box(g, { w: 10, h: 5, d: 10, x: tx, y: 270, z: tz, color: '#7C3224' });
      });
    });

    // 主缆（抛物线）+ 边跨缆
    [-cableZ, cableZ].forEach(function (cz) {
      const main = [];
      for (let i = 0; i <= 12; i++) {
        const x = -towerX + (2 * towerX * i) / 12;
        main.push([x, 88 + 176 * Math.pow(x / towerX, 2), cz]);
      }
      K.tube(g, { points: main, r: 2.2, seg: 30, radial: 5, color: orange });
      [-1, 1].forEach(function (s) {
        const side = [];
        for (let i = 0; i <= 6; i++) {
          const t = i / 6;
          side.push([s * (towerX + 104 * t), 262 - 148 * t - 14 * Math.sin(Math.PI * t), cz]);
        }
        K.tube(g, { points: side, r: 2.2, seg: 20, radial: 5, color: orange });
      });
    });

    // 吊索
    [-cableZ, cableZ].forEach(function (cz) {
      for (let x = -84; x <= 84; x += 12) {
        const cy = 88 + 176 * Math.pow(x / towerX, 2);
        K.cyl(g, { r: 0.6, h: cy - deckY, x: x, y: (cy + deckY) / 2, z: cz, color: orange, seg: 5 });
      }
    });

    // 锚碇与引桥墩
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 28, h: 64, d: 46, x: s * 196, y: 32, color: '#B5AD9E', rough: 0.95 });
      K.box(g, { w: 30, h: 6, d: 48, x: s * 196, y: 67, color: '#9E9688', rough: 0.95 });
      [148, 182].forEach(function (px) {
        K.box(g, { w: 8, h: deckY - 8, d: 10, x: s * px, y: (deckY - 8) / 2, color: orange });
      });
      // 引桥拱券
      for (let i = 0; i < 3; i++) {
        K.arch(g, { w: 24, h: 18, depth: 6, x: s * (120 + i * 24), y: 4, z: 0, color: '#AFA79A' });
      }
    });
    return g;
  };
})();
