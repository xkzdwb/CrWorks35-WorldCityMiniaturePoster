/* 圣保罗艺术博物馆 — 圣保罗。参考：https://en.wikipedia.org/wiki/S%C3%A3o_Paulo_Museum_of_Art , https://masp.org.br/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.masp = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const red = '#B23B2E';          // MASP 标志性混凝土红
    const red2 = '#983226';
    const glass = '#2F383A';

    // 四根巨柱：撑起整个玻璃盒子
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        K.box(g, { w: 15, h: 96, d: 15, x: sx * 118, z: sz * 30, y: 48, color: red, rough: 0.7 });
        K.box(g, { w: 23, h: 5, d: 23, x: sx * 118, z: sz * 30, y: 94, color: red2 });
        K.box(g, { w: 21, h: 4, d: 21, x: sx * 118, z: sz * 30, y: 2, color: red2 });
        K.box(g, { w: 19, h: 2, d: 19, x: sx * 118, z: sz * 30, y: 6, color: red2 });
      });
    });

    // 下梁与上梁（悬挑体量的红色边框）
    K.box(g, { w: 320, h: 13, d: 66, y: 104, color: red, rough: 0.65 });
    K.box(g, { w: 320, h: 15, d: 66, y: 183, color: red, rough: 0.65 });
    K.box(g, { w: 300, h: 4, d: 58, y: 112, z: 0, color: red2 });
    K.box(g, { w: 328, h: 4, d: 72, y: 191, color: red2 });
    // 上下梁之间的红色吊杆
    [-110, -78, -46, 46, 78, 110].forEach(function (x) {
      K.box(g, { w: 4, h: 58, d: 4, x: x, y: 145, z: 30, color: red2 });
    });

    // 悬挂的玻璃展厅
    K.box(g, { w: 262, h: 66, d: 52, y: 143, color: glass, rough: 0.28, metal: 0.35 });
    // 玻璃幕墙竖挺与横档
    for (let i = 0; i < 19; i++) {
      K.box(g, { w: 2.2, h: 66, d: 2, x: -126 + i * 14, y: 143, z: 26.5, color: '#C7CFC9' });
    }
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 262, h: 1.6, d: 2, y: 116 + i * 11, z: 26.6, color: '#C7CFC9' });
    }
    // 玻璃盒子两端封板
    K.box(g, { w: 6, h: 66, d: 54, x: -131, y: 143, color: red });
    K.box(g, { w: 6, h: 66, d: 54, x: 131, y: 143, color: red });
    // 端部斜撑
    [-1, 1].forEach(function (s) {
      K.beam(g, { a: [s * 118, 104, 30], b: [s * 134, 176, 30], r: 2, color: red2, seg: 5 });
      K.beam(g, { a: [s * 118, 183, -30], b: [s * 134, 112, -30], r: 2, color: red2, seg: 5 });
    });

    // 底层红色楼梯、侧墙与扶手
    for (let i = 0; i < 4; i++) {
      K.box(g, { w: 96 - i * 8, h: 5, d: 12, y: 2.5 + i * 5, z: 62 + i * 9, color: '#C9BFA9' });
    }
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 3, h: 18, d: 42, x: s * 48, y: 9, z: 73, color: red2 });
    });
    K.railing(g, { w: 70, h: 8, y: 20, z: 86, color: '#B03A2C', rail: '#C24A38', posts: 8, postW: 1.2 });
    K.box(g, { w: 84, h: 34, d: 40, y: 17, z: -6, color: '#D8D0BF' });
    K.box(g, { w: 66, h: 24, d: 3, y: 14, z: 15, color: glass });

    // 标牌
    K.textPlane(g, { text: 'MASP', x: 0, y: 121, z: 34, w: 54, h: 13, fontSize: 42, color: '#F2EDE0', weight: '800' });

    // 保利斯塔大道背景楼群（低矮、退后），两栋带窗框
    [[-150, 78, 52], [-95, 92, 44], [10, 84, 58], [150, 70, 40], [196, 88, 36]].forEach(function (b, i) {
      K.box(g, { w: 46, h: b[1], d: 30, x: b[0], y: b[1] / 2, z: -110 - (i % 2) * 26, color: ['#BDB6A8', '#A9A79C', '#C6BEAF'][i % 3], rough: 0.9 });
    });
    K.windowFrames(g, { w: 34, h: 44, cols: 2, rows: 3, x: -150, y: 44, z: -94.8, frame: '#9C968A', glass: '#62696B', frameW: 1.2 });
    K.windowFrames(g, { w: 34, h: 44, cols: 2, rows: 3, x: 10, y: 46, z: -120.8, frame: '#9C968A', glass: '#62696B', frameW: 1.2 });

    // 广场树、灯柱、矮墙与长椅
    [[-160, 46], [-120, 60], [-40, 56], [40, 58], [120, 62], [160, 48]].forEach(function (t, i) {
      K.tree(g, { kind: i % 2 ? 'round' : 'cone', x: t[0], y: 0, z: t[1], h: 22 + (i % 3) * 4, r: 7, color: i % 2 ? '#6C7C5C' : '#5F7350' });
    });
    [-176, -60, 60, 176].forEach(function (x) {
      K.cyl(g, { r: 1.2, h: 17, x: x, y: 8.5, z: 76, color: '#8E897D', seg: 5 });
      K.sphere(g, { r: 2.8, x: x, y: 19, z: 76, color: '#F2DCA8', emissive: '#F2DCA8', emissiveIntensity: 0.45, seg: 7, seg2: 5 });
    });
    [-110, -30, 60].forEach(function (x) {
      K.box(g, { w: 42, h: 5, d: 4, x: x, y: 2.5, z: 88, color: '#C0BAAE' });
    });
    [-90, 0, 90].forEach(function (x) {
      K.box(g, { w: 16, h: 2, d: 4, x: x, y: 4, z: 80, color: '#B49A74' });
      K.box(g, { w: 16, h: 4, d: 1.4, x: x, y: 6, z: 78, color: '#B49A74' });
    });
    return g;
  };
})();
