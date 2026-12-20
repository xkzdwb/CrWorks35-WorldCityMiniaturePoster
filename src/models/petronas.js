/* 双峰塔 — 吉隆坡。参考：https://en.wikipedia.org/wiki/Petronas_Towers https://www.petronas.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.petronas = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const silver = '#c6cbca';
    const glass = '#7f8f8f';
    const trim = '#aeb5b3';

    // 单塔：两个错 45° 的方框叠成八角星平面，逐层收分
    function tower(cx) {
      const tiers = [[0, 80, 68], [80, 70, 60], [150, 75, 52], [225, 70, 44], [295, 50, 36], [345, 35, 28]];
      tiers.forEach(function (t, ti) {
        const y0 = t[0], h = t[1], w = t[2];
        K.facade(g, { w: w, h: h, d: w, x: cx, y: y0 + h / 2, color: silver, glass: glass, cols: 6, rows: Math.max(3, Math.round(h / 14)), top: silver });
        K.facade(g, { w: w * 0.707, h: h, d: w * 0.707, x: cx, y: y0 + h / 2, ry: Math.PI / 4, color: silver, glass: glass, cols: 5, rows: Math.max(3, Math.round(h / 14)), top: silver });
        K.box(g, { w: w + 2.5, h: 1.8, d: w + 2.5, x: cx, y: y0 + h, color: trim });
        K.box(g, { w: w + 1.2, h: 1.2, d: w + 1.2, x: cx, y: y0 + h - 4, color: trim });
        // 每层正背面的竖梃，强化幕墙分格
        [-1, 1].forEach(function (s) {
          [-0.28, 0.28].forEach(function (f) {
            K.box(g, { w: 1.2, h: h - 6, d: 1, x: cx + w * f, y: y0 + h / 2, z: s * (w / 2 + 0.6), color: trim });
          });
        });
        // 四个切角的竖向棱线
        if (ti < 5) {
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) {
            K.box(g, { w: 1.4, h: h - 4, d: 1.4, x: cx + c[0] * w * 0.36, y: y0 + h / 2, z: c[1] * w * 0.36, color: '#d2d5d1', metal: 0.4, rough: 0.4 });
          });
        }
      });
      // 塔顶尖塔
      K.cyl(g, { rt: 0.8, rb: 5.5, h: 60, x: cx, y: 410, seg: 8, color: trim, metal: 0.65, rough: 0.3 });
      K.cyl(g, { r: 0.7, h: 10, x: cx, y: 445, seg: 6, color: '#e3e0d6', metal: 0.5, rough: 0.35 });
      K.cyl(g, { r: 3.4, h: 2.2, x: cx, y: 404, seg: 8, color: '#d3d7d2' });
      K.cyl(g, { r: 2.2, h: 2, x: cx, y: 438, seg: 8, color: '#d3d7d2' });
      // 底部四角竖鳍
      for (let i = 0; i < 4; i++) {
        const a = Math.PI / 4 + i * Math.PI / 2;
        K.box(g, { w: 2.4, h: 74, d: 6, x: cx + Math.cos(a) * 33, y: 37, z: Math.sin(a) * 33, ry: -a, color: trim });
      }
      // 塔基裙房、檐口与入口台阶
      K.box(g, { w: 84, h: 10, d: 84, x: cx, y: 5, color: '#b9b4a7', rough: 0.9 });
      K.box(g, { w: 88, h: 2.2, d: 88, x: cx, y: 11, color: trim });
      K.stairs(g, { steps: 4, w: 44, rise: 1.6, run: 5, x: cx, z: 52, color: '#cfc9bb' });
      // 入口雨棚与柱
      K.box(g, { w: 44, h: 2, d: 12, x: cx, y: 17, z: 44, color: '#9fa6a2' });
      [-16, 16].forEach(function (dx) {
        K.box(g, { w: 3, h: 14, d: 3, x: cx + dx, y: 7, z: 44, color: '#d0cdc1' });
      });
    }
    tower(-62);
    tower(62);

    // 41–42 层的空中连桥，双层结构
    K.box(g, { w: 78, h: 6, d: 12, y: 180, color: '#b6bebc' });
    K.box(g, { w: 78, h: 4, d: 10, y: 189, color: '#9fa8a6' });
    K.box(g, { w: 78, h: 1.8, d: 12.5, y: 176.5, color: trim });
    // 连桥两端斜撑
    [-1, 1].forEach(function (s) {
      K.beam(g, { a: [s * 33, 212, 0], b: [s * 10, 183, 0], r: 1.8, color: trim, seg: 6 });
    });
    // 桥身竖杆
    for (let i = -3; i <= 3; i++) K.box(g, { w: 1.4, h: 9, d: 9, x: i * 10, y: 184, color: '#8d9795' });
    // 连桥两侧栏杆
    [-1, 1].forEach(function (s) {
      K.railing(g, { w: 70, y: 186, z: s * 6.1, h: 4, color: '#8d9795', rail: '#c6cbca', posts: 8 });
    });

    // 塔楼周边绿化与路灯
    [[-148, 92], [-96, 120], [96, 120], [148, 92], [-162, 24], [162, 24], [0, -132]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 26, r: 8, color: '#7b8a6f', kind: 'round' });
    });
    [[-120, 104], [-48, 126], [48, 126], [120, 104], [-150, 54], [150, 54]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 15, x: l[0], y: 7.5, z: l[1], color: '#635d52', seg: 5 });
      K.sphere(g, { r: 1.5, x: l[0], y: 16, z: l[1], color: '#ffe2b2', emissive: '#ffe2b2', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    [[-164, -70, 34, 26], [164, -72, 30, 22]].forEach(function (b, i) {
      K.box(g, { w: b[2], h: b[3], d: 24, x: b[0], y: b[3] / 2, z: b[1], color: i ? '#b7b2a6' : '#cbc5b8', rough: 0.9 });
    });
    return g;
  };
})();
