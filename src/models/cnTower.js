/* 加拿大国家电视塔 — 多伦多。参考：https://en.wikipedia.org/wiki/CN_Tower https://www.cntower.ca/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.cnTower = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const concrete = p.body || '#D9D2C6';
    const glass = '#6f7f83';
    const accent = p.accent || '#9A4B3F';
    const trim = '#cfc7b8';

    // 三根外张混凝土腿，柱脚做两级放大
    for (let i = 0; i < 3; i++) {
      const a = Math.PI / 2 + i * Math.PI * 2 / 3;
      const x0 = Math.cos(a) * 44, z0 = Math.sin(a) * 44;
      const x1 = Math.cos(a) * 30, z1 = Math.sin(a) * 30;
      const x2 = Math.cos(a) * 12, z2 = Math.sin(a) * 12;
      K.beam(g, { a: [x0, 3.6, z0], b: [x1, 42, z1], r: 7, r2: 5.4, color: concrete, seg: 10 });
      K.beam(g, { a: [x1, 42, z1], b: [x2, 92, z2], r: 5.4, r2: 3.6, color: concrete, seg: 10 });
      // 腿脚两级基座
      K.box(g, { w: 17, h: 3, d: 17, x: x0, y: 1.5, z: z0, color: trim });
      K.box(g, { w: 12, h: 7, d: 12, x: x0, y: 6.5, z: z0, color: concrete });
      // 腿外侧竖向凹槽，混凝土的分模线
      K.box(g, { w: 1.4, h: 38, d: 2, x: x0 + Math.cos(a + 1.57) * 3, y: 21, z: z0 + Math.sin(a + 1.57) * 3, ry: -a, color: '#bdb5a7' });
      K.box(g, { w: 1.2, h: 44, d: 1.8, x: x1 + Math.cos(a + 1.57) * 2.4, y: 66, z: z1 + Math.sin(a + 1.57) * 2.4, ry: -a, color: '#bdb5a7' });
    }
    // 腿间横撑，每层三面
    for (let i = 0; i < 3; i++) {
      const a1 = Math.PI / 2 + i * Math.PI * 2 / 3, a2 = a1 + Math.PI * 2 / 3;
      [30, 62].forEach(function (y) {
        const r = 44 - (44 - 30) * y / 42;
        K.beam(g, { a: [Math.cos(a1) * r, y, Math.sin(a1) * r], b: [Math.cos(a2) * r, y, Math.sin(a2) * r], r: 2, color: concrete, seg: 6 });
      });
      // 斜向交叉撑，补足桁架感
      K.beam(g, { a: [Math.cos(a1) * 41, 10, Math.sin(a1) * 41], b: [Math.cos(a2) * 31, 54, Math.sin(a2) * 31], r: 1.2, color: concrete, seg: 5 });
      K.beam(g, { a: [Math.cos(a2) * 41, 10, Math.sin(a2) * 41], b: [Math.cos(a1) * 31, 54, Math.sin(a1) * 31], r: 1.2, color: concrete, seg: 5 });
    }

    // 主塔身
    K.cyl(g, { rt: 9, rb: 14, h: 240, y: 210, seg: 18, color: concrete, rough: 0.85 });
    K.box(g, { w: 5, h: 222, d: 3, y: 210, z: 15, color: '#8d9294' });
    // 塔身四面竖肋与检修梯
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + 0.3;
      const rr = 11.5;
      K.box(g, { w: 1.4, h: 224, d: 1.6, x: Math.cos(a) * rr, y: 210, z: Math.sin(a) * rr, ry: -a, color: '#c2baac' });
    }
    K.box(g, { w: 1.2, h: 226, d: 1.2, x: 0, y: 210, z: -14, color: '#8d9294' });

    // 圆盘观景台
    K.cyl(g, { r: 50, h: 10, y: 325, seg: 30, color: glass, metal: 0.25, rough: 0.35 });
    K.cyl(g, { r: 55, h: 18, y: 339, seg: 30, color: concrete, rough: 0.8 });
    K.cyl(g, { r: 52, h: 4, y: 350, seg: 30, color: '#cfc7b8' });
    K.dome(g, { r: 52, h: 9, y: 352, seg: 30, seg2: 10, color: concrete });
    K.torus(g, { R: 54, r: 1.8, y: 347, rx: Math.PI / 2, color: accent });
    // 观景台竖向窗框
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      K.box(g, { w: 3, h: 18, d: 2.4, x: Math.cos(a) * 54, y: 339, z: Math.sin(a) * 54, ry: Math.PI / 2 - a, color: '#b7b0a2' });
    }
    // 观景台外圈栏杆与下层玻璃带
    K.cyl(g, { r: 51, h: 6, y: 318, seg: 30, color: '#7d8c8f', metal: 0.3, rough: 0.3 });
    K.torus(g, { R: 52.3, r: 1.1, y: 321, rx: Math.PI / 2, color: '#d8d3c7' });
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2;
      K.box(g, { w: 1, h: 6, d: 1, x: Math.cos(a) * 52, y: 321, z: Math.sin(a) * 52, ry: -a, color: '#d8d3c7' });
    }
    K.torus(g, { R: 49, r: 1.2, y: 351, rx: Math.PI / 2, color: '#d8d3c7' });
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2;
      K.box(g, { w: 1, h: 6, d: 1, x: Math.cos(a) * 49, y: 351, z: Math.sin(a) * 49, ry: -a, color: '#d8d3c7' });
    }
    // 观景台底面的放射状加劲肋
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      K.box(g, { w: 3, h: 2.4, d: 28, x: Math.cos(a) * 34, y: 318.5, z: Math.sin(a) * 34, ry: -a, color: '#b9b1a2' });
    }
    // 天空舱与天线
    K.cyl(g, { r: 16, h: 10, y: 372, seg: 20, color: concrete });
    K.dome(g, { r: 16, h: 5, y: 377, seg: 20, seg2: 8, color: concrete });
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      K.box(g, { w: 1.8, h: 9, d: 1.2, x: Math.cos(a) * 16.2, y: 372, z: Math.sin(a) * 16.2, ry: -a, color: '#a9a194' });
    }
    K.torus(g, { R: 16.6, r: 1, y: 377, rx: Math.PI / 2, color: '#d8d3c7' });
    K.cyl(g, { r: 3.2, h: 26, y: 390, seg: 10, color: '#9fa4a5', metal: 0.5, rough: 0.35 });
    K.cyl(g, { r: 6, h: 2, y: 414, seg: 10, color: '#8d9294' });
    K.cyl(g, { r: 1.6, h: 34, y: 420, seg: 8, color: '#9fa4a5', metal: 0.5, rough: 0.35 });
    K.cyl(g, { r: 3.4, h: 1.8, y: 432, seg: 8, color: '#8d9294' });
    K.cyl(g, { r: 0.6, h: 8, y: 442, seg: 6, color: '#d8d3c7', metal: 0.4, rough: 0.4 });
    K.sphere(g, { r: 1, y: 447, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.9, seg: 6, seg2: 4 });

    // 地面入口馆、树池与路灯
    K.box(g, { w: 46, h: 10, d: 18, y: 5, z: 72, color: '#b8b0a2', rough: 0.9 });
    K.box(g, { w: 52, h: 2, d: 22, y: 11, z: 72, color: '#8e8a7e' });
    K.stairs(g, { steps: 4, w: 30, rise: 1.6, run: 5, z: 94, color: '#cfc7b6' });
    [[-92, 70], [-50, 100], [0, 110], [52, 102], [94, 66], [-118, -6], [116, -10]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 24, r: 8, color: '#7e8f70', kind: 'round' });
    });
    [[-74, 96], [-20, 108], [38, 108], [84, 80], [-116, 26], [118, 22]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 14, x: l[0], y: 7, z: l[1], color: '#6d685e', seg: 5 });
      K.sphere(g, { r: 1.5, x: l[0], y: 15, z: l[1], color: '#ffe5b0', emissive: '#ffe5b0', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    [[-118, -70, 30, 26], [114, -74, 24, 22], [0, -116, 28, 20]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 24, x: b[0], y: b[2] / 2, z: b[1], color: i === 1 ? '#c2b9a9' : '#b0a898', rough: 0.9 });
    });
    // 斜撑圆柱端点会略穿地，整体抬回 y=0
    const bb = new THREE.Box3().setFromObject(g);
    if (bb.min.y < 0) g.position.y = -bb.min.y;
    return g;
  };
})();
