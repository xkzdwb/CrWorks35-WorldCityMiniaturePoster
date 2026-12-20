/* 东方明珠 — 上海。参考：https://en.wikipedia.org/wiki/Oriental_Pearl_Tower https://www.orientalpearltower.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.orientalPearl = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const shell = '#c9c0b9';
    const steel = '#b3b7b8';
    const glass = p.accent || '#4F6570';
    const concrete = '#b8b1a7';

    // 三根斜撑立柱 + 中心混凝土筒
    for (let i = 0; i < 3; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 3;
      K.beam(g, { a: [Math.cos(a) * 74, 4, Math.sin(a) * 74], b: [Math.cos(a) * 52, 48, Math.sin(a) * 52], r: 6.5, r2: 5.5, color: steel, seg: 12 });
      K.beam(g, { a: [Math.cos(a) * 52, 48, Math.sin(a) * 52], b: [Math.cos(a) * 16, 106, Math.sin(a) * 16], r: 5.5, r2: 4, color: steel, seg: 12 });
      // 柱顶小球
      K.sphere(g, { r: 9, x: Math.cos(a) * 47, y: 72, z: Math.sin(a) * 47, color: shell, metal: 0.4, rough: 0.4, seg: 14, seg2: 10 });
      // 两级混凝土柱脚
      K.box(g, { w: 20, h: 4, d: 20, x: Math.cos(a) * 74, y: 2, z: Math.sin(a) * 74, color: concrete, rough: 0.95 });
      K.box(g, { w: 14, h: 5, d: 14, x: Math.cos(a) * 74, y: 6.5, z: Math.sin(a) * 74, color: '#c4bdb2', rough: 0.9 });
    }
    K.cyl(g, { r: 17, h: 88, y: 44, seg: 18, color: concrete, rough: 0.9 });
    K.cyl(g, { r: 22, h: 10, y: 5, seg: 20, color: '#b1a99d', rough: 0.9 });
    K.cyl(g, { r: 24, h: 2.4, y: 11, seg: 20, color: '#968f84' });
    // 中心筒入口柱廊
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      if (Math.sin(a) < -0.2) continue;
      K.box(g, { w: 2.6, h: 12, d: 2.6, x: Math.cos(a) * 30, y: 17, z: Math.sin(a) * 30, color: '#d3ccc0' });
      K.box(g, { w: 4, h: 1.6, d: 4, x: Math.cos(a) * 30, y: 24, z: Math.sin(a) * 30, color: '#a69f93' });
    }
    // 三根柱子之间的底部斜撑
    for (let i = 0; i < 3; i++) {
      const a1 = Math.PI / 2 + i * Math.PI * 2 / 3, a2 = a1 + Math.PI * 2 / 3;
      K.beam(g, { a: [Math.cos(a1) * 58, 34, Math.sin(a1) * 58], b: [Math.cos(a2) * 58, 34, Math.sin(a2) * 58], r: 2.2, color: steel, seg: 8 });
      K.beam(g, { a: [Math.cos(a1) * 62, 16, Math.sin(a1) * 62], b: [Math.cos(a2) * 62, 16, Math.sin(a2) * 62], r: 1.6, color: steel, seg: 8 });
    }

    // 下球体
    K.sphere(g, { r: 44, y: 128, color: shell, metal: 0.55, rough: 0.32, seg: 26, seg2: 18 });
    [0, 1, 2].forEach(function (i) {
      const yy = 106 + i * 22, rr = Math.sqrt(Math.max(0, 44 * 44 - (yy - 128) * (yy - 128)));
      K.torus(g, { R: rr + 0.6, r: 1.6, y: yy, rx: Math.PI / 2, color: '#8f8d88' });
    });
    // 下球体纬向玻璃窗带与竖梃
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.box(g, { w: 5, h: 9, d: 2, x: Math.cos(a) * 43, y: 128, z: Math.sin(a) * 43, ry: Math.PI / 2 - a, color: glass, emissive: glass, emissiveIntensity: 0.25 });
      const b = a + Math.PI / 8;
      K.box(g, { w: 1.2, h: 10, d: 2.2, x: Math.cos(b) * 43.2, y: 128, z: Math.sin(b) * 43.2, ry: Math.PI / 2 - b, color: '#8f8d88' });
    }
    // 下球体观景环廊
    K.cyl(g, { r: 46, h: 2.4, y: 151, seg: 24, color: '#a8a49b', metal: 0.35, rough: 0.5 });
    K.torus(g, { R: 45.6, r: 0.7, y: 157, rx: Math.PI / 2, color: '#7f8584' });
    K.torus(g, { R: 45.6, r: 0.5, y: 153.6, rx: Math.PI / 2, color: '#7f8584' });
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * Math.PI * 2;
      K.box(g, { w: 0.9, h: 5, d: 0.9, x: Math.cos(a) * 45.6, y: 155, z: Math.sin(a) * 45.6, color: '#7f8584' });
    }

    // 中段塔身与中球体
    K.cyl(g, { r: 11, h: 74, y: 207, seg: 14, color: steel, metal: 0.4, rough: 0.45 });
    K.sphere(g, { r: 36, y: 278, color: shell, metal: 0.55, rough: 0.32, seg: 24, seg2: 16 });
    [252, 278, 302].forEach(function (yy) {
      const rr = Math.sqrt(Math.max(0, 36 * 36 - (yy - 278) * (yy - 278)));
      K.torus(g, { R: rr + 0.6, r: 1.5, y: yy, rx: Math.PI / 2, color: '#8f8d88' });
    });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2 + 0.3;
      K.box(g, { w: i % 2 ? 1.2 : 4.5, h: i % 2 ? 9 : 8, d: i % 2 ? 2.2 : 1.8, x: Math.cos(a) * (i % 2 ? 35.2 : 35), y: 278, z: Math.sin(a) * (i % 2 ? 35.2 : 35), ry: Math.PI / 2 - a, color: i % 2 ? '#8f8d88' : glass, emissive: i % 2 ? '#000000' : glass, emissiveIntensity: i % 2 ? 0 : 0.25 });
    }
    // 中球体一圈外挑平台
    K.torus(g, { R: 37, r: 1.4, y: 262, rx: Math.PI / 2, color: '#9a978f' });

    // 上球体与天线
    K.cyl(g, { r: 7, h: 40, y: 334, seg: 12, color: steel, metal: 0.45, rough: 0.4 });
    K.sphere(g, { r: 18, y: 370, color: shell, metal: 0.55, rough: 0.32, seg: 20, seg2: 14 });
    K.torus(g, { R: 18.4, r: 1.4, y: 370, rx: Math.PI / 2, color: '#8f8d88' });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + 0.4;
      K.box(g, { w: i % 2 ? 1 : 3.6, h: i % 2 ? 5.6 : 5, d: i % 2 ? 1.6 : 1.4, x: Math.cos(a) * (i % 2 ? 17.8 : 17.5), y: 370, z: Math.sin(a) * (i % 2 ? 17.8 : 17.5), ry: Math.PI / 2 - a, color: i % 2 ? '#8f8d88' : glass, emissive: i % 2 ? '#000000' : glass, emissiveIntensity: i % 2 ? 0 : 0.25 });
    }
    // 上球体顶部平台栏杆
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      K.box(g, { w: 0.8, h: 4, d: 0.8, x: Math.cos(a) * 12, y: 386, z: Math.sin(a) * 12, color: '#8f8d88' });
    }
    K.torus(g, { R: 12, r: 0.5, y: 388, rx: Math.PI / 2, color: '#8f8d88' });

    K.cyl(g, { r: 2.4, h: 30, y: 402, seg: 8, color: steel, metal: 0.6, rough: 0.3 });
    K.cyl(g, { r: 1.1, h: 18, y: 426, seg: 6, color: steel, metal: 0.6, rough: 0.3 });
    K.cyl(g, { r: 2.2, h: 1.4, y: 429, seg: 8, color: '#8f8d88' });
    K.cyl(g, { r: 1.8, h: 1.2, y: 436, seg: 8, color: '#8f8d88' });
    K.sphere(g, { r: 2.2, y: 442, color: '#d8cfc3', metal: 0.3, rough: 0.4, seg: 8, seg2: 6 });
    K.sphere(g, { r: 0.9, y: 445, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 1, seg: 6, seg2: 4 });

    // 滨江小体量：树、路灯、低楼
    [[-118, 76], [-64, 112], [0, 124], [64, 112], [118, 76], [-132, -20], [132, -20]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 28, r: 9, color: '#7d8f75', kind: 'round' });
    });
    [[-96, 94], [-32, 118], [32, 118], [96, 94], [-126, 34], [126, 34]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 15, x: l[0], y: 7.5, z: l[1], color: '#635d52', seg: 5 });
      K.sphere(g, { r: 1.5, x: l[0], y: 16, z: l[1], color: '#ffe2b2', emissive: '#ffe2b2', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    [[-142, 74, 36, 26], [144, 66, 30, 22], [-120, -104, 42, 24]].forEach(function (b, i) {
      K.box(g, { w: b[2], h: b[3], d: 26, x: b[0], y: b[3] / 2, z: b[1], color: i % 2 ? '#b8b2a6' : '#cfc8ba', rough: 0.9 });
      K.box(g, { w: b[2] + 2, h: 1.6, d: 28, x: b[0], y: b[3], z: b[1], color: '#8f887c' });
    });
    return g;
  };
})();
