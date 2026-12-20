/* 滨海湾金沙 — 新加坡。参考：https://www.marinabaysands.com/ ; https://en.wikipedia.org/wiki/Marina_Bay_Sands */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.marinaBaySands = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const glass = '#b9c7c0', frame = '#e6e2d6', gold = p.glass || '#C9A46A', dark = '#5c6a6a';

    // 三座塔楼：微收分的玻璃幕墙
    [-86, 0, 86].forEach(function (x, idx) {
      const w = 58, h = 278, d = 46;
      K.facade(g, { w, h, d, x, y: h / 2, z: 0, color: frame, glass: glass, cols: 7, rows: 46, seed: 11 + idx, top: frame, metal: 0.35 });
      // 白色竖向边框
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 4, h, d: d + 2, x: x + s * (w / 2 - 2), y: h / 2, z: 0, color: frame });
      });
      [-18, 0, 18].forEach(function (mx) {
        K.box(g, { w: 1.6, h: h - 20, d: 2, x: x + mx, y: h / 2, z: 24, color: '#f0ece0' });
      });
      // 幕墙细竖梃与楼层横档
      for (let i = 0; i < 8; i++) {
        K.box(g, { w: 1.1, h: h - 12, d: 1.4, x: x - 24.5 + i * 7, y: h / 2, z: 23.4, color: '#dcd8ca' });
        K.box(g, { w: 1.1, h: h - 12, d: 1.4, x: x - 24.5 + i * 7, y: h / 2, z: -23.4, color: '#dcd8ca' });
      }
      for (let i = 0; i < 6; i++) {
        K.box(g, { w: w + 1, h: 1.2, d: 1.2, x, y: 40 + i * 42, z: 23.6, color: '#d8d4c6' });
      }
      K.box(g, { w: w + 4, h: 6, d: d + 4, y: h + 3, x, color: frame });
      K.box(g, { w: w + 8, h: 2, d: d + 8, y: h + 7, x, color: '#d4d0c2' });
      // 塔顶机械层与擦窗机轨道
      K.box(g, { w: 34, h: 12, d: 26, x, y: h + 12, z: -4, color: dark });
      K.box(g, { w: 40, h: 2, d: 3, x, y: h + 19, z: 4, color: frame });
      // 塔脚雨棚
      K.box(g, { w: 72, h: 8, d: 34, x, y: 4, z: 26, color: frame });
      K.box(g, { w: 3, h: 8, d: 3, x: x - 28, y: 12, z: 40, color: frame });
      K.box(g, { w: 3, h: 8, d: 3, x: x + 28, y: 12, z: 40, color: frame });
      // 入口门斗
      K.box(g, { w: 20, h: 16, d: 6, x, y: 8, z: 43, color: '#cfd6cf', rough: 0.3, metal: 0.3 });
    });

    // 空中花园：横跨三塔的船形平台
    const y = 284;
    K.box(g, { w: 272, h: 18, d: 76, y: y, z: 2, color: frame });
    K.box(g, { w: 276, h: 4, d: 80, y: y - 8, z: 2, color: '#cfc9b8' });
    // 平台底部桁架
    for (let i = 0; i < 10; i++) {
      K.box(g, { w: 2, h: 8, d: 70, x: -126 + i * 28, y: y - 12, z: 2, color: '#c9c3b2' });
    }
    K.box(g, { w: 268, h: 2, d: 3, y: y - 12, z: 34, color: '#c9c3b2' });
    // 前伸的船头
    K.box(g, { w: 266, h: 12, d: 40, y: y + 2, z: 54, color: frame, rx: -0.06 });
    // 空中花园绿化与泳池
    K.box(g, { w: 250, h: 4, d: 24, y: y + 9, z: -2, color: '#6f8f63' });
    K.box(g, { w: 240, h: 2.5, d: 10, y: y + 10, z: 40, color: '#79b4c4', metal: 0.3, rough: 0.2 });
    // 泳池边栏杆与躺椅
    K.railing(g, { w: 238, h: 5, y: y + 9, z: 47, color: '#e9e4d6', rail: '#f2ede0', posts: 16, postW: 1.2 });
    for (let i = 0; i < 8; i++) {
      const lx = -112 + i * 31;
      K.box(g, { w: 12, h: 2, d: 5, x: lx, y: y + 11, z: 34, color: '#f4efe2' });
      K.box(g, { w: 12, h: 1, d: 2, x: lx, y: y + 13, z: 30, color: '#e8e2d4' });
    }
    // 观景平台栏杆
    K.box(g, { w: 264, h: 2.5, d: 2, y: y + 12, z: 76, color: '#f0ece0' });
    // 顶部树木与灯杆
    [-112, -88, -44, 0, 44, 88, 112].forEach(function (x, i) {
      K.tree(g, { x, z: -2 - (i % 2) * 8, y: y + 10, h: 14 + (i % 3) * 4, r: 6, kind: 'round', color: '#6f8f63', trunkColor: '#7b6750' });
    });
    [-96, -48, 0, 48, 96].forEach(function (x) {
      K.cyl(g, { r: 0.8, h: 14, x, y: y + 20, z: 40, color: '#d8d2c2', seg: 5 });
      K.sphere(g, { r: 2.2, x, y: y + 27, z: 40, color: '#f6e2b0', emissive: '#f6e2b0', emissiveIntensity: 0.5, seg: 8, seg2: 6 });
    });
    // 塔楼之间的金色装饰带
    [-46, 46].forEach(function (x) {
      K.box(g, { w: 2, h: 240, d: 2, x, y: 150, z: 23.5, color: gold, metal: 0.6, rough: 0.3 });
    });

    // 塔脚广场：水池、绿化、灯柱
    K.box(g, { w: 300, h: 3, d: 130, y: 1.5, z: 6, color: '#d9d3c4' });
    K.box(g, { w: 180, h: 2.4, d: 26, y: 2.6, z: 58, color: '#7fb0bd', metal: 0.3, rough: 0.2 });
    for (let i = 0; i < 8; i++) {
      K.box(g, { w: 18, h: 4, d: 8, x: -126 + i * 36, y: 2, z: -44, color: '#6f8f63' });
    }
    [[-150, 62], [-120, 82], [120, 82], [150, 62]].forEach(function (c, i) {
      K.tree(g, { kind: 'cone', x: c[0], y: 0, z: c[1], h: 24 + (i % 2) * 6, r: 7, color: '#5F7C52' });
    });
    [-150, -50, 50, 150].forEach(function (x) {
      K.cyl(g, { r: 1.1, h: 16, x, y: 8, z: 70, color: '#9d988a', seg: 5 });
      K.sphere(g, { r: 2.4, x, y: 18, z: 70, color: '#f6e2b0', emissive: '#f6e2b0', emissiveIntensity: 0.45, seg: 7, seg2: 5 });
    });
    return g;
  };
})();
