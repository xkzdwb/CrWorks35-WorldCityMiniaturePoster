/* 洪崖洞 — 重庆。参考：https://en.wikipedia.org/wiki/Hongya_Cave ; https://commons.wikimedia.org/wiki/Category:Hongyadong */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.hongyadong = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const wood = '#6f4f38', wood2 = '#8a6547', wood3 = '#5b3f2d';
    const roof = '#4a4740', roof2 = '#5a564c', warm = '#f3cf8e', red = '#9d3f2f';
    const stone = '#8b8678', stone2 = '#9c9686';

    // 崖体退台与石砌护坡
    K.box(g, { w: 340, h: 12, d: 170, y: 6, z: -34, color: stone });
    [0, 1, 2].forEach(function (i) {
      const w = 320 - i * 46;
      K.box(g, { w, h: 10, d: 120 - i * 22, y: 12 + i * 26, z: -72 + i * 12, color: i % 2 ? stone2 : stone });
    });
    // 崖壁石阶
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 26, h: 6, d: 10, x: -146 + i * 5, y: 4 + i * 7, z: 34 - i * 6, color: '#aaa392' });
    }
    K.railing(g, { w: 46, h: 9, x: -134, y: 60, z: -22, ry: 0, color: '#6b6252', posts: 4 });

    // 依崖叠落的吊脚楼群：三组高低不同的楼身
    stack(g, K, -118, 26, 92, 60, 4, wood2, roof, warm);
    stack(g, K, 112, 18, 100, 64, 4, wood, roof, warm);
    stack(g, K, -18, -6, 116, 72, 6, wood2, roof, warm);
    // 前排低层，形成向观众方向的跌落
    stack(g, K, 6, 56, 86, 50, 2, wood, roof, warm);

    // 吊脚柱与斜撑
    [[-158, 60, 52], [-80, 52, 52], [60, 44, 58], [158, 40, 52], [-18, 34, 62]].forEach(function (s) {
      K.cyl(g, { r: 2.2, h: s[1], x: s[0], y: s[1] / 2, z: s[2], color: wood3, seg: 6 });
      K.cyl(g, { r: 2, h: s[1], x: s[0] + 34, y: s[1] / 2, z: s[2], color: wood3, seg: 6 });
      K.box(g, { w: 12, h: 3, d: 12, x: s[0], y: 2, z: s[2], color: '#6e695c' });
    });
    for (let i = 0; i < 6; i++) {
      K.beam(g, { a: [-150 + i * 60, 2, 64], b: [-138 + i * 60, 44, 54], r: 1.4, color: wood3, seg: 5 });
    }

    // 红灯笼与灯串
    [[-38, 214, 38], [18, 210, 40], [-30, 170, 40], [24, 168, 42], [-124, 140, 34], [120, 150, 34]].forEach(function (c) {
      K.sphere(g, { r: 5, x: c[0], y: c[1], z: c[2], color: red, emissive: '#e05a3a', emissiveIntensity: 0.9, seg: 10, seg2: 8 });
      K.cyl(g, { r: 1.2, h: 6, x: c[0], y: c[1] + 8, z: c[2], color: '#3d3025', seg: 5 });
      K.box(g, { w: 1, h: 3, d: 1, x: c[0], y: c[1] - 6, z: c[2], color: '#c9a24f' });
    });
    // 两段横向灯串
    for (let i = 0; i < 7; i++) {
      K.sphere(g, { r: 2.6, x: -62 + i * 12, y: 196 - Math.sin(i / 6 * Math.PI) * 8, z: 44, color: '#e0a24a', emissive: '#f0b85c', emissiveIntensity: 0.9, seg: 8, seg2: 6 });
    }

    // 牌匾
    K.textPlane(g, { text: '洪崖洞', x: -18, y: 118, z: 38.6, w: 52, h: 15, fontSize: 72, color: '#f6dfae', weight: '700' });

    // 周边：崖顶黄葛树、码头缆桩
    [[-176, 0, -44], [174, 0, -40], [-136, 0, -82]].forEach(function (t) {
      K.tree(g, { x: t[0], y: t[1], z: t[2], h: 96, r: 24, kind: 'round', color: '#5f7355' });
    });
    for (let i = 0; i < 4; i++) {
      K.cyl(g, { r: 3, h: 16, x: -160 + i * 26, y: 8, z: 92, color: '#5a5040', seg: 6 });
      K.torus(g, { R: 4, r: 1, x: -160 + i * 26, y: 14, z: 92, rx: Math.PI / 2, color: '#3f3830' });
    }
    return g;
  };

  // 一组吊脚楼：每层木墙 + 灰瓦腰檐 + 暖光窗带 + 挑台栏杆
  function stack(g, K, x, z, w, d, levels, wood, roof, warm) {
    let y = 0;
    for (let i = 0; i < levels; i++) {
      const ww = w * (1 - i * 0.035);
      const zz = z + i * 1.6;
      K.box(g, { w: ww, h: 30, d, x, y: y + 15, z: zz, color: i % 2 ? wood : '#7b5a40' });
      // 暖黄窗带与直棂窗
      K.box(g, { w: ww - 18, h: 11, d: 1.6, x, y: y + 16, z: zz + d / 2 + 0.8, color: warm, emissive: warm, emissiveIntensity: 1.1 });
      for (let k = 0; k < 2; k++) {
        K.box(g, { w: 1.2, h: 10, d: 1.2, x: x - (ww - 10) / 2 + k * (ww - 10), y: y + 16, z: zz + d / 2 + 1.7, color: '#5b4330' });
      }
      // 挑台与栏杆
      K.box(g, { w: ww + 8, h: 3, d: 5, x, y: y + 2, z: zz + d / 2 + 2, color: wood });
      if (i > 0 && i % 2 === 0) {
        K.railing(g, { w: ww + 4, h: 8, x: x, y: y + 4, z: zz + d / 2 + 4.4, color: '#6b4d35', posts: 4, gap: 15 });
      }
      // 腰檐、瓦口与椽头
      K.box(g, { w: ww + 10, h: 4, d: d + 9, x, y: y + 30, z: zz, color: roof });
      K.box(g, { w: ww + 16, h: 2, d: d + 14, x, y: y + 32, z: zz, color: '#6a665c' });
      for (let k = 0; k < 2; k++) {
        K.box(g, { w: 2, h: 3, d: 4, x: x - ww / 2 + 6 + k * (ww - 12), y: y + 28, z: zz + d / 2 + 5, color: '#6a665c' });
      }
      // 檐口起翘
      if (i % 2 === 0) {
        [-1, 1].forEach(function (s) {
          K.beam(g, { a: [x + s * ww / 2, y + 30, zz + d / 2], b: [x + s * (ww / 2 + 7), y + 38, zz + d / 2 + 4], r: 1.5, color: roof, seg: 5 });
        });
      }
      y += 30;
    }
    // 顶层大屋顶与正脊
    K.box(g, { w: w + 24, h: 6, d: d + 20, y: y + 3, color: roof });
    K.pyramid(g, { w: (w + 18) * 1.38, d: (d + 14) * 1.38, h: 26, y: y + 6, color: roof });
    K.box(g, { w: w * 0.28, h: 5, d: 7, y: y + 32, color: roof });
    [-1, 1].forEach(function (s) {
      K.cone(g, { r: 3, h: 7, x: s * w * 0.24, y: y + 33, color: '#3b3832', seg: 4 });
    });
    for (let k = 0; k < 1; k++) {
      K.beam(g, { a: [-w * 0.32 + k * w * 0.21, y + 7, d * 0.62], b: [-w * 0.1 + k * w * 0.07, y + 29, d * 0.14], r: 1, color: '#56534a', seg: 4 });
    }
  }
})();
