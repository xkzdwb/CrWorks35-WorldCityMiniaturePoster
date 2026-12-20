/* 好莱坞标志 — 洛杉矶。参考：https://en.wikipedia.org/wiki/Hollywood_Sign , https://en.wikipedia.org/wiki/Mount_Lee */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.hollywoodSign = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const letters = 'HOLLYWOOD';

    // 主山脊：用正面的山形轮廓挤出，避免方盒子
    K.extrude(g, {
      pts: [[-215, 0], [-215, 26], [-165, 44], [-120, 66], [-70, 92], [-10, 112], [55, 120], [110, 106], [160, 78], [200, 48], [215, 22], [215, 0]],
      depth: 160, z: -55, color: '#8C875F', flat: true
    });
    // 背脊
    K.extrude(g, {
      pts: [[-205, 0], [-205, 20], [-150, 48], [-80, 76], [0, 92], [80, 82], [160, 56], [205, 18], [205, 0]],
      depth: 120, z: -175, color: '#7A7756'
    });
    // 裸露岩层与冲沟
    [[-120, 52, 0.2], [-40, 84, -0.15], [40, 96, 0.1], [125, 74, 0.25], [-180, 34, 0.1], [-82, 66, -0.2], [8, 102, 0.05], [92, 88, -0.12], [168, 58, 0.18]].forEach(function (r) {
      K.box(g, { w: 54 + (Math.abs(r[0]) % 20), h: 8, d: 8, x: r[0], y: r[1], z: 28, rz: r[2], color: '#A39A76' });
    });
    // 山脚冲积扇
    for (let i = 0; i < 7; i++) {
      K.cyl(g, { rt: 16 + i * 2, rb: 34 + i * 2, h: 8, x: -180 + i * 60, y: 4, z: 62, seg: 9, color: '#9B9270' });
    }

    // 白色字母牌，沿山坡一字排开
    for (let i = 0; i < letters.length; i++) {
      const x = -164 + i * 41;
      const y = 68 + i * 2.4;
      K.textPlane(g, {
        text: letters[i], x: x, y: y, z: 34, w: 40, h: 52,
        fontSize: 120, font: 'Arial, Helvetica, sans-serif', weight: '900', color: '#F4F1E5'
      });
      // 背后支撑钢架
      K.box(g, { w: 3, h: 28, d: 3, x: x, y: y - 28, z: 30, color: '#D8D4C6' });
      K.box(g, { w: 28, h: 2, d: 2, x: x, y: y - 42, z: 31, color: '#CFCBBD' });
      K.box(g, { w: 2, h: 26, d: 2, x: x - 12, y: y - 20, z: 31, color: '#C8C4B6' });
      K.box(g, { w: 2, h: 24, d: 2, x: x + 12, y: y - 18, z: 31, color: '#C8C4B6' });
      K.beam(g, { a: [x - 12, y - 34, 31], b: [x + 12, y - 8, 31], r: 0.7, color: '#C8C4B6', seg: 4 });
    }

    // 山顶天线与警示灯
    [[26, -42], [48, -52], [70, -60]].forEach(function (a, i) {
      const h = 62 - i * 10;
      K.cyl(g, { r: 1.4, h: h, x: a[0], y: 118 + h / 2, z: a[1], color: '#9A9689', seg: 6 });
      K.sphere(g, { r: 2.6, x: a[0], y: 118 + h, z: a[1], color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.5, seg: 8, seg2: 6 });
      K.box(g, { w: 8, h: 1.6, d: 8, x: a[0], y: 118 + h * 0.55, z: a[1], color: '#8E8A7D' });
    });

    // 山脚灌木与远处低矮城区，给足尺度感
    [[-185, 54], [-150, 62], [178, 60], [200, 48], [140, 66], [-60, 76], [-200, 40], [-110, 84], [110, 80], [190, 76]].forEach(function (t, i) {
      K.tree(g, { kind: i % 2 ? 'round' : 'cone', x: t[0], y: 0, z: t[1], h: 24 + (i % 3) * 6, r: 8 + (i % 2) * 2, color: i % 2 ? '#6E7B4E' : '#5F7048' });
    });
    for (let i = 0; i < 10; i++) {
      K.sphere(g, { r: 7 + (i % 3) * 2, x: -200 + i * 44, y: 10 + (i % 2) * 2, z: 92 + (i % 4) * 8, sx: 1.4, sy: 0.7, sz: 1, color: i % 2 ? '#7A8658' : '#67774C', seg: 8, seg2: 6 });
    }
    [[-80, 12], [-30, 6], [30, 10], [85, 4], [130, 8], [-130, 16], [0, 18], [190, 12], [60, 22], [-190, 8]].forEach(function (b, i) {
      const bh = 14 + (i % 4) * 6;
      K.box(g, { w: 30 + (i % 3) * 8, h: bh, d: 22, x: b[0], y: bh / 2, z: b[1] + 92, color: ['#D8CFBE', '#CEC5B4', '#E1D8C7'][i % 3], rough: 0.9 });
      K.box(g, { w: 24, h: 2, d: 2, x: b[0], y: bh * 0.6, z: b[1] + 103, color: '#7E8A8C' });
    });
    // 山道护栏
    K.railing(g, { w: 220, h: 6, y: 0, z: 118, color: '#C8C2B2', rail: '#D6D0C0', posts: 12, postW: 1.4 });

    return g;
  };
})();
