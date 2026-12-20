/* 桌山 — 开普敦。参考：https://en.wikipedia.org/wiki/Table_Mountain , https://www.tablemountain.net/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.tableMountain = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;

    // 主山体：正面轮廓挤出，平顶 + 近乎垂直的砂岩崖壁
    K.extrude(g, {
      pts: [[-195, 0], [-190, 44], [-176, 106], [-160, 190], [-142, 244], [-110, 258], [90, 262], [124, 252], [148, 214], [166, 150], [182, 74], [190, 0]],
      depth: 170, z: -32, color: '#8B8074', rough: 0.95, flat: true
    });
    // 平顶台面
    K.box(g, { w: 236, h: 9, d: 174, y: 260, z: -32, color: '#A79684', rough: 0.95 });
    K.box(g, { w: 210, h: 5, d: 150, y: 266, z: -32, color: '#B4A28E', rough: 0.95 });

    // 崖壁细岩层：贴面浅浮雕，不做外挑平台
    [[-110, 218, 80, 0.015], [-20, 238, 150, -0.012], [70, 220, 110, 0.018], [-140, 168, 60, -0.024], [120, 152, 70, 0.02],
     [-90, 190, 100, 0.012], [20, 176, 110, -0.015], [100, 196, 80, 0.01]].forEach(function (b) {
      K.box(g, { w: b[2], h: 2.6, d: 2, x: b[0], y: b[1], z: 54, rz: b[3], color: '#9C8E7C' });
    });
    // 垂直裂隙
    [[-150, 80, 5], [-108, 64, 4], [-64, 96, 6], [-18, 88, 4], [28, 104, 5], [74, 76, 4], [118, 70, 6], [158, 56, 4]].forEach(function (b) {
      K.box(g, { w: b[2], h: b[1], d: 2, x: b[0], y: 128 + (b[1] % 3) * 12 + b[1] / 2, z: 54, rz: 0.012, color: '#7D7162' });
    });

    // 桌布云：山顶连成一片，左缘向崖下漫出
    [[-44, 267, 40], [0, 269, 40], [44, 267, 40]].forEach(function (c) {
      K.sphere(g, { r: c[2], x: c[0], y: c[1], z: 58, sx: 1.5, sy: 0.5, sz: 1.7, color: '#F7F6F1', rough: 1, seg: 16, seg2: 10 });
    });
    [[-184, 246, 32], [-186, 228, 32], [-188, 210, 30]].forEach(function (c) {
      K.sphere(g, { r: c[2], x: c[0], y: c[1], z: 58, sx: 1.4, sy: 0.7, sz: 1.3, color: '#F7F6F1', rough: 1, seg: 14, seg2: 8 });
    });

    // 山顶步道栏杆
    K.railing(g, { w: 190, h: 6, y: 268, z: 22, color: '#B9AF9C', rail: '#CFC5B1', posts: 14, postW: 1.3 });

    // 右侧狮头峰与左侧魔鬼峰，交代开普敦山群
    K.cone(g, { r: 46, h: 128, x: 180, y: 64, z: -120, color: '#8E8172', seg: 9, flat: true });
    K.cyl(g, { r: 20, h: 22, x: 180, y: 136, z: -120, color: '#A0917E', seg: 9 });
    K.pyramid(g, { w: 92, d: 90, h: 142, x: -176, y: 0, z: -140, color: '#877B6D' });
    // 山脚植被与碎石
    [[-180, 40], [-130, 20], [-70, 32], [60, 28], [140, 24], [180, 14], [-200, 30], [-110, 44], [-20, 38], [30, 48], [100, 40], [160, 34],
     [-210, 50], [-150, 56], [-90, 52], [20, 56], [90, 54], [150, 50], [-170, 64], [-40, 62], [40, 66], [120, 60], [200, 42]].forEach(function (t, i) {
      K.tree(g, { kind: i % 2 ? 'round' : 'cone', x: t[0], y: 0, z: t[1], h: 22 + (i % 3) * 5, r: 6 + (i % 2) * 2, color: i % 2 ? '#6C7A58' : '#5E7049' });
    });
    for (let i = 0; i < 10; i++) {
      K.sphere(g, { r: 5 + (i % 3) * 2, x: -200 + i * 42, y: 6.4, z: 70 + (i % 4) * 8, sx: 1.4, sy: 0.6, sz: 1, color: '#736C5C', seg: 7, seg2: 5 });
    }
    for (let i = 0; i < 8; i++) {
      K.sphere(g, { r: 6 + (i % 2) * 2, x: -170 + i * 48, y: 5.1, z: 86, sx: 1.6, sy: 0.55, sz: 1.1, color: '#8A8570', seg: 7, seg2: 5 });
    }

    // 索道上下站、缆线与缆车厢
    K.box(g, { w: 8, h: 34, d: 8, x: 40, y: 17, z: 74, color: '#B8B2A4' });
    K.box(g, { w: 10, h: 6, d: 10, x: 40, y: 37, z: 74, color: '#9C9688' });
    K.box(g, { w: 22, h: 10, d: 18, x: 58, y: 271, z: 8, color: '#C2BCAD' });
    K.box(g, { w: 26, h: 3, d: 22, x: 58, y: 277, z: 8, color: '#9C9688' });
    K.box(g, { w: 16, h: 8, d: 12, x: 40, y: 4, z: 74, color: '#A9A395' });
    K.beam(g, { a: [40, 40, 74], b: [58, 266, 8], r: 0.7, color: '#6E685C', seg: 4 });
    K.box(g, { w: 9, h: 9, d: 7, x: 50, y: 152, z: 46, color: '#D8D2C2' });
    K.box(g, { w: 7, h: 4, d: 5, x: 50, y: 158, z: 46, color: '#9C9688' });
    g.scale.x = 0.90;
    return g;
  };
})();
