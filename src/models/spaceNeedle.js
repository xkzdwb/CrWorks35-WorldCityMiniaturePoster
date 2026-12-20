/* 太空针塔 — 西雅图。参考：https://en.wikipedia.org/wiki/Space_Needle https://www.spaceneedle.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.spaceNeedle = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const white = '#e4e0d4';
    const cream = p.body2 || '#C9B8A3';
    const accent = p.accent || '#3E6B5E';
    const glass = '#5B6770';

    // 三根弯曲塔腿
    for (let i = 0; i < 3; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 3;
      const pts = [[Math.cos(a) * 42, 3.5, Math.sin(a) * 42], [Math.cos(a) * 31, 62, Math.sin(a) * 31], [Math.cos(a) * 20, 122, Math.sin(a) * 20], [Math.cos(a) * 12, 170, Math.sin(a) * 12]];
      for (let k = 0; k < 3; k++) K.beam(g, { a: pts[k], b: pts[k + 1], r: 5.2 - k * 0.8, r2: 4.4 - k * 0.8, color: white, seg: 8 });
      // 两级混凝土柱脚
      K.box(g, { w: 14, h: 4, d: 14, x: Math.cos(a) * 42, y: 2, z: Math.sin(a) * 42, color: cream });
      K.box(g, { w: 10, h: 4, d: 10, x: Math.cos(a) * 42, y: 6, z: Math.sin(a) * 42, color: '#d6cbbb' });
    }
    // 腿间横撑与交叉斜撑
    for (let i = 0; i < 3; i++) {
      const a1 = Math.PI / 2 + i * Math.PI * 2 / 3, a2 = a1 + Math.PI * 2 / 3;
      K.beam(g, { a: [Math.cos(a1) * 36, 48, Math.sin(a1) * 36], b: [Math.cos(a2) * 36, 48, Math.sin(a2) * 36], r: 1.6, color: white, seg: 6 });
      K.beam(g, { a: [Math.cos(a1) * 26, 104, Math.sin(a1) * 26], b: [Math.cos(a2) * 26, 104, Math.sin(a2) * 26], r: 1.4, color: white, seg: 6 });
      K.beam(g, { a: [Math.cos(a1) * 38, 20, Math.sin(a1) * 38], b: [Math.cos(a2) * 28, 96, Math.sin(a2) * 28], r: 1, color: white, seg: 5 });
      K.beam(g, { a: [Math.cos(a2) * 38, 20, Math.sin(a2) * 38], b: [Math.cos(a1) * 28, 96, Math.sin(a1) * 28], r: 1, color: white, seg: 5 });
    }
    // 中央塔身
    K.cyl(g, { rt: 10, rb: 13, h: 150, y: 200, seg: 16, color: cream, rough: 0.85 });
    // 塔身四道竖向导轨
    [0, 1, 2, 3].forEach(function (i) {
      const a = i / 4 * Math.PI * 2 + 0.4;
      K.box(g, { w: 1.8, h: 140, d: 1.4, x: Math.cos(a) * 12.4, y: 205, z: Math.sin(a) * 12.4, ry: Math.PI / 2 - a, color: '#b8afa2' });
    });

    // 飞碟观景台
    K.cyl(g, { r: 42, h: 10, y: 272, seg: 30, color: glass, metal: 0.2, rough: 0.35 });
    K.cyl(g, { r: 47, h: 8, y: 281, seg: 30, color: white, rough: 0.8 });
    K.dome(g, { r: 47, h: 13, y: 285, seg: 30, seg2: 12, color: white });
    K.torus(g, { R: 48, r: 1.6, y: 288, rx: Math.PI / 2, color: accent });
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2;
      K.box(g, { w: i % 2 ? 1 : 2.2, h: i % 2 ? 10 : 10, d: i % 2 ? 1 : 2.2, x: Math.cos(a) * (i % 2 ? 46.2 : 46), y: 281, z: Math.sin(a) * (i % 2 ? 46.2 : 46), ry: Math.PI / 2 - a, color: i % 2 ? '#cfc7b8' : accent });
      K.box(g, { w: 4, h: 4, d: 1.2, x: Math.cos(a) * 41.5, y: 272, z: Math.sin(a) * 41.5, ry: Math.PI / 2 - a, color: '#8fa0a4', emissive: '#8fa0a4', emissiveIntensity: 0.2 });
    }
    // 观景环廊栏杆
    K.torus(g, { R: 44.5, r: 0.6, y: 279, rx: Math.PI / 2, color: '#a8a196' });
    K.torus(g, { R: 44.5, r: 0.5, y: 275.5, rx: Math.PI / 2, color: '#a8a196' });
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * Math.PI * 2;
      K.box(g, { w: 0.8, h: 6, d: 0.8, x: Math.cos(a) * 44.5, y: 275, z: Math.sin(a) * 44.5, color: '#a8a196' });
    }
    // 顶部小屋与天线
    K.cyl(g, { r: 14, h: 12, y: 304, seg: 16, color: white });
    K.cyl(g, { r: 9, h: 5, y: 312, seg: 14, color: accent });
    K.cyl(g, { r: 2.2, h: 28, y: 329, seg: 8, color: white, metal: 0.3, rough: 0.4 });
    K.cyl(g, { r: 1, h: 16, y: 351, seg: 6, color: white, metal: 0.3, rough: 0.4 });
    K.cyl(g, { r: 2.6, h: 1.2, y: 335, seg: 8, color: '#cfc7b8' });
    K.cyl(g, { r: 2, h: 1.2, y: 347, seg: 8, color: '#cfc7b8' });
    K.sphere(g, { r: 1, y: 359, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 1, seg: 6, seg2: 4 });

    // 入口小馆、树池与路灯
    K.box(g, { w: 34, h: 8, d: 16, y: 4, z: 60, color: cream, rough: 0.9 });
    K.box(g, { w: 38, h: 1.8, d: 20, y: 9, z: 60, color: '#a8a196' });
    K.stairs(g, { steps: 4, w: 28, rise: 1.4, run: 4, z: 76, color: '#cfc7b8' });
    [[-104, 74], [-56, 104], [0, 116], [56, 104], [104, 74], [-118, -18], [118, -18]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 26, r: 8, color: '#7d8f75', kind: 'round' });
    });
    [[-84, 92], [-24, 114], [24, 114], [84, 92], [-116, 34], [116, 34]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 14, x: l[0], y: 7, z: l[1], color: '#635d52', seg: 5 });
      K.sphere(g, { r: 1.5, x: l[0], y: 15, z: l[1], color: '#ffe2b2', emissive: '#ffe2b2', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    [[-128, -62, 34, 22], [126, -66, 30, 20], [0, -118, 40, 24]].forEach(function (b, i) {
      K.box(g, { w: b[2], h: b[3], d: 24, x: b[0], y: b[3] / 2, z: b[1], color: i % 2 ? '#b8b2a6' : '#cfc8ba', rough: 0.9 });
    });
    return g;
  };
})();
