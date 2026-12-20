/* 肯雅塔国际会议中心 — 内罗毕。参考：https://en.wikipedia.org/wiki/Kenyatta_International_Convention_Centre https://www.kicc.co.ke/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.kicc = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const body = p.body || '#E0C9A2';
    const glass = p.glass || '#9FB2BC';
    const accent = p.accent || '#B5643C';
    const trim = '#c7b28c';

    // 裙楼与基座
    K.box(g, { w: 190, h: 40, d: 140, y: 20, color: body, rough: 0.9 });
    K.box(g, { w: 196, h: 5, d: 146, y: 42.5, color: trim });
    K.facade(g, { w: 156, h: 18, d: 112, y: 51, color: body, glass: glass, cols: 18, rows: 3, top: body });
    // 裙楼窗框与檐口
    K.windowFrames(g, { w: 146, h: 13, cols: 8, rows: 2, y: 51, z: 56.3, frame: '#d8c8a8', glass: '#7c909a', frameW: 1.3 });
    K.cornice(g, { w: 192, d: 112, y: 60, color: '#d4c19c', trim: '#e2d2b2' });
    // 后侧低矮的圆形会议厅
    K.cyl(g, { r: 52, h: 12, y: 46, z: -62, seg: 26, color: body, rough: 0.9 });
    K.cyl(g, { r: 40, h: 5, y: 55, z: -62, seg: 24, color: trim });
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      K.box(g, { w: 4, h: 8, d: 3, x: Math.cos(a) * 46, y: 47, z: -62 + Math.sin(a) * 46, ry: Math.PI / 2 - a, color: '#b49a73' });
    }
    // 入口柱廊与雨棚
    K.columns(g, { count: 7, w: 150, h: 28, y: 0, z: 74, r: 4, color: trim, capital: '#e0d0b0', seg: 10 });
    K.box(g, { w: 160, h: 5, d: 18, y: 34, z: 74, color: body });
    K.box(g, { w: 176, h: 3, d: 22, y: 38, z: 74, color: trim });
    // 入口台阶
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 140 - i * 8, h: 3, d: 8, y: 1.5 + i * 1.8, z: 84 + i * 5, color: '#d8c9ad' });
    }

    // 圆柱塔楼
    K.cyl(g, { r: 24, h: 190, y: 145, seg: 22, color: body, rough: 0.85 });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      K.box(g, { w: 6, h: 168, d: 2, x: Math.cos(a) * 23.5, y: 145, z: Math.sin(a) * 23.5, ry: Math.PI / 2 - a, color: glass, emissive: glass, emissiveIntensity: 0.18 });
    }
    for (let i = 0; i < 12; i++) {
      const a = (i + 0.5) / 12 * Math.PI * 2;
      K.box(g, { w: 1.8, h: 174, d: 1.6, x: Math.cos(a) * 24.2, y: 145, z: Math.sin(a) * 24.2, ry: Math.PI / 2 - a, color: '#efe6d0' });
    }
    [65, 85, 105, 125, 145, 165, 185, 205, 225].forEach(function (y) {
      K.cyl(g, { r: 24.6, h: 1.6, y: y, seg: 22, color: trim });
    });
    // 塔身竖向壁柱
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.box(g, { w: 3.2, h: 180, d: 2.6, x: Math.cos(a) * 23.8, y: 145, z: Math.sin(a) * 23.8, ry: Math.PI / 2 - a, color: '#d1ba94' });
    }

    // 顶部圆盘会议厅
    K.cyl(g, { rt: 50, rb: 20, h: 22, y: 251, seg: 30, color: body, rough: 0.85 });
    K.cyl(g, { r: 50, h: 14, y: 269, seg: 30, color: body, rough: 0.8 });
    K.cyl(g, { r: 52, h: 4, y: 278, seg: 30, color: trim });
    K.dome(g, { r: 50, h: 8, y: 280, seg: 30, seg2: 10, color: body });
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      K.box(g, { w: 2.4, h: 16, d: 3.2, x: Math.cos(a) * 49, y: 269, z: Math.sin(a) * 49, ry: Math.PI / 2 - a, color: '#e8dcc2' });
    }
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) / 8 * Math.PI * 2;
      K.box(g, { w: 3, h: 10, d: 2.4, x: Math.cos(a) * 50.5, y: 266, z: Math.sin(a) * 50.5, ry: Math.PI / 2 - a, color: trim });
    }
    // 圆盘栏杆
    K.railing(g, { w: 74, h: 5, y: 281, z: 20, color: '#d8c8a8', rail: '#e2d2b2', posts: 8, postW: 1.2 });
    // 顶端天线
    K.cyl(g, { r: 1.6, h: 16, y: 296, seg: 8, color: trim, metal: 0.4, rough: 0.4 });
    K.sphere(g, { r: 2, y: 305, color: accent, seg: 8, seg2: 6 });

    // 广场：矮墙、旗杆、树与灯柱
    [[-96, 58], [96, 58]].forEach(function (c) {
      K.box(g, { w: 70, h: 6, d: 5, x: c[0], y: 3, z: c[1], color: '#c9b795' });
    });
    [-70, 0, 70].forEach(function (x) {
      K.cyl(g, { r: 0.9, h: 34, x: x, y: 17, z: 62, color: '#b0a58e', seg: 5 });
      K.box(g, { w: 12, h: 6, d: 0.8, x: x + 6, y: 29, z: 62, color: accent });
      K.sphere(g, { r: 1.6, x: x, y: 35, z: 62, color: '#c9a45d', metal: 0.5, rough: 0.4, seg: 6, seg2: 5 });
    });
    [[-120, 40], [-110, 76], [118, 44], [130, 78]].forEach(function (t, i) {
      K.tree(g, { kind: i % 2 ? 'round' : 'cone', x: t[0], y: 0, z: t[1], h: 26 + (i % 3) * 6, r: 8, color: i % 2 ? '#6C7F50' : '#5E7547' });
    });
    [[-140, 22], [140, 24], [-84, 92], [86, 94]].forEach(function (c) {
      K.cyl(g, { r: 1.2, h: 18, x: c[0], y: 9, z: c[1], color: '#8f8a7c', seg: 5 });
      K.sphere(g, { r: 2.6, x: c[0], y: 20, z: c[1], color: '#f4dea8', emissive: '#f4dea8', emissiveIntensity: 0.45, seg: 7, seg2: 5 });
    });
    return g;
  };
})();
