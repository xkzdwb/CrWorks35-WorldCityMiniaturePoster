/* 帝国大厦 — 纽约。参考：https://www.esbnyc.com/about/architecture-design https://en.wikipedia.org/wiki/Empire_State_Building */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.empireState = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#C8B79E';
    const trim = p.accent || '#B1814F';
    const dark = '#6f6a60';
    const alum = '#9aa1a3';

    // 基座与入口柱廊
    K.box(g, { w: 192, h: 8, d: 142, y: 4, color: '#b0a48f', rough: 0.95 });
    K.box(g, { w: 180, h: 30, d: 130, y: 23, color: stone, rough: 0.92 });
    K.box(g, { w: 164, h: 8, d: 116, y: 42, color: trim });
    K.cornice(g, { w: 168, d: 120, y: 47, color: trim, trim: '#d8c8a8' });
    K.stairs(g, { steps: 5, w: 84, rise: 2, run: 6, z: 88, color: '#cfc5ae' });
    K.columns(g, { count: 8, w: 120, h: 32, y: 9, z: 72, r: 2.2, color: '#d4c6ad', capital: trim });
    K.box(g, { w: 88, h: 4, d: 22, y: 44, z: 80, color: trim });
    for (let i = -2; i <= 2; i++) K.box(g, { w: 9, h: 32, d: 7, x: i * 21, y: 24, z: 66, color: trim });
    K.box(g, { w: 70, h: 30, d: 8, y: 15, z: 67, color: dark });
    K.box(g, { w: 5, h: 24, d: 10, x: -36, y: 33, z: 70, color: '#e2d6bd' });
    K.box(g, { w: 5, h: 24, d: 10, x: 36, y: 33, z: 70, color: '#e2d6bd' });

    // 阶梯退台的石灰岩主体
    K.facade(g, { w: 156, h: 52, d: 108, y: 56, color: stone, glass: '#6b6d66', cols: 12, rows: 8, top: stone });
    K.facade(g, { w: 124, h: 148, d: 90, y: 156, color: stone, glass: '#6b6d66', cols: 10, rows: 22, top: stone });
    K.facade(g, { w: 106, h: 34, d: 78, y: 247, color: stone, glass: '#6b6d66', cols: 8, rows: 5, top: stone });
    K.facade(g, { w: 88, h: 30, d: 66, y: 294, color: stone, glass: '#6b6d66', cols: 7, rows: 5, top: stone });
    K.facade(g, { w: 70, h: 26, d: 54, y: 322, color: stone, glass: '#6b6d66', cols: 6, rows: 4, top: stone });
    K.facade(g, { w: 54, h: 18, d: 42, y: 344, color: stone, glass: '#6b6d66', cols: 5, rows: 3, top: stone });

    // 底层正面的窗框，给近景一层实窗
    K.windowFrames(g, { cols: 5, rows: 2, w: 140, h: 34, y: 58, z: 54.9, frame: '#d9cbb2', glass: '#5f6663', frameW: 1.8 });

    // 每个退台顶部的檐口
    [[82, 160, 112], [230, 112, 84], [264, 94, 72], [294, 76, 60], [320, 58, 46], [338, 44, 34]].forEach(function (b) {
      K.box(g, { w: b[1], h: 3.4, d: b[2], y: b[0], color: trim });
    });
    // 82 / 230 / 294 三个大退台再加一道叠涩檐口
    [[82, 156, 108], [230, 108, 80], [294, 72, 56]].forEach(function (b) {
      K.cornice(g, { w: b[1], d: b[2], y: b[0], color: trim, trim: '#d8c8a8' });
    });

    // 竖向壁柱，Art Deco 的垂直线条
    for (let i = -4; i <= 4; i++) {
      K.box(g, { w: 3.4, h: 140, d: 2.4, x: i * 13, y: 156, z: 45.5, color: trim });
      K.box(g, { w: 3.4, h: 140, d: 2.4, x: i * 13, y: 156, z: -45.5, color: trim });
    }
    for (let i = -3; i <= 3; i++) {
      K.box(g, { w: 3, h: 46, d: 2.2, x: i * 20, y: 56, z: 54.5, color: trim });
    }
    // 侧面壁柱，保证旋转到侧面也有节奏
    [-4, -2, 0, 2, 4].forEach(function (k) {
      K.box(g, { w: 2.4, h: 138, d: 3.2, x: 62.5, y: 156, z: k * 13, color: trim });
      K.box(g, { w: 2.4, h: 138, d: 3.2, x: -62.5, y: 156, z: k * 13, color: trim });
    });

    // 86 层与 102 层观景台：一周栏杆与挑檐
    [[264, 102, 70], [320, 74, 50]].forEach(function (d) {
      [[0, 1, 0], [0, -1, 0], [1, 0, Math.PI / 2], [-1, 0, Math.PI / 2]].forEach(function (r) {
        const sub = new THREE.Group();
        sub.position.set(r[0] * d[1] / 2, 0, r[1] * d[1] / 2);
        sub.rotation.y = r[2];
        g.add(sub);
        K.railing(sub, { w: d[2], y: d[0] + 2, h: 5, color: '#8d8168', rail: '#d5c8ab', gap: 17 });
      });
      K.box(g, { w: d[1] + 6, h: 1.6, d: d[1] + 6, y: d[0] + 1, color: trim });
    });

    // 顶部装饰艺术冠与铝制尖塔
    K.cyl(g, { r: 23, h: 22, y: 353, seg: 18, color: stone });
    K.cyl(g, { r: 24.5, h: 3, y: 347, seg: 18, color: trim });
    K.cyl(g, { rt: 2, rb: 17, h: 16, y: 372, seg: 14, color: stone });
    K.cyl(g, { rt: 3, rb: 9, h: 10, y: 385, seg: 12, color: '#b8b2a4' });
    K.cyl(g, { r: 4.5, h: 26, y: 403, color: alum, metal: 0.7, rough: 0.3, seg: 8 });
    K.cyl(g, { r: 2.2, h: 22, y: 427, color: alum, metal: 0.7, rough: 0.3, seg: 8 });
    K.cyl(g, { r: 0.9, h: 10, y: 443, color: alum, metal: 0.8, rough: 0.25, seg: 6 });
    K.sphere(g, { r: 1, y: 448.7, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.9, seg: 6, seg2: 4 });

    // 顶部四角小灯
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      K.box(g, { w: 3, h: 9, d: 3, x: 20 * s[0], y: 360, z: 20 * s[1], color: trim });
      K.sphere(g, { r: 1.2, x: 20 * s[0], y: 366, z: 20 * s[1], color: '#ffd9a0', emissive: '#ffd9a0', emissiveIntensity: 0.9, seg: 6, seg2: 4 });
    });
    // 冠部投光灯带
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      K.box(g, { w: 3, h: 5, d: 2, x: Math.cos(a) * 18, y: 365, z: Math.sin(a) * 18, ry: -a, color: '#f1e4c8', emissive: '#f1e4c8', emissiveIntensity: 0.35 });
    }

    // 周边低层建筑、行道树与路灯
    [[-128, 58, 34, 38], [132, 54, 28, 34], [-138, -58, 30, 32], [136, -64, 36, 30]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 28, x: b[0], y: b[2] / 2, z: b[1], color: i % 2 ? '#bfb29b' : '#aa9f8c', rough: 0.9 });
      K.box(g, { w: b[3] + 3, h: 2, d: 31, x: b[0], y: b[2] + 1, z: b[1], color: '#8d8168' });
    });
    [[-104, 86], [-62, 106], [-14, 112], [40, 110], [92, 92], [-124, -14], [126, -18]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 26, r: 9, color: '#77876a', kind: 'round' });
    });
    [[-84, 104], [-28, 116], [22, 116], [78, 100], [-120, 28], [122, 26]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 16, x: l[0], y: 8, z: l[1], color: '#635d52', seg: 5 });
      K.sphere(g, { r: 1.7, x: l[0], y: 17, z: l[1], color: '#ffe2b2', emissive: '#ffe2b2', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    return g;
  };
})();
