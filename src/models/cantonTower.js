/* 广州塔 — 广州。参考：https://en.wikipedia.org/wiki/Canton_Tower https://www.cantontower.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.cantonTower = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const silver = '#b9c2c4';
    const dark = '#55666c';
    const accent = p.accent || '#B05A42';
    const H = 410;

    // 双曲面半径：底部 68，细腰 26，顶部 48
    function radiusAt(y) {
      if (y <= 210) { const t = (210 - y) / 210; return 26 + 42 * t * t; }
      const t = (y - 210) / 200; return 26 + 22 * t * t;
    }

    // 四根底部斜撑与方形柱脚，落到地面
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      K.box(g, { w: 16, h: 7, d: 16, x: Math.cos(a) * 62, y: 3.5, z: Math.sin(a) * 62, color: '#9ea7a8', rough: 0.85 });
      K.beam(g, { a: [Math.cos(a) * 60, 1.6, Math.sin(a) * 60], b: [Math.cos(a) * 34, 52, Math.sin(a) * 34], r: 2.2, color: silver, seg: 6 });
    }
    // 入口裙房、台阶与两侧矮墙
    K.box(g, { w: 54, h: 14, d: 20, y: 7, z: 82, color: '#b5ada0', rough: 0.9 });
    K.box(g, { w: 60, h: 2.2, d: 24, y: 15, z: 82, color: '#8e8a7e' });
    K.stairs(g, { steps: 4, w: 40, rise: 1.8, run: 5, z: 102, color: '#cfc7b6' });
    [-40, 40].forEach(function (x) {
      K.box(g, { w: 18, h: 7, d: 30, x: x, y: 3.5, z: 92, color: '#a9a295', rough: 0.9 });
    });

    // 扭转斜交网格，两组反向螺旋形成「小蛮腰」
    for (let d = 0; d < 2; d++) {
      for (let i = 0; i < 18; i++) {
        const a0 = i / 18 * Math.PI * 2;
        const pts = [];
        [0, 80, 160, 210, 260, 340, 410].forEach(function (y) {
          const a = a0 + (d ? -1 : 1) * 0.95 * (y / H);
          pts.push([Math.cos(a) * radiusAt(y), y, Math.sin(a) * radiusAt(y)]);
        });
        K.tube(g, { points: pts, r: 1.35, color: silver, seg: 34, radial: 4 });
      }
    }
    // 水平环梁，加密到每 30–50 单位一道
    [0, 30, 60, 90, 110, 135, 160, 185, 210, 235, 260, 285, 310, 335, 360, 385, 410].forEach(function (y) {
      K.torus(g, { R: radiusAt(y), r: 1.5, y: Math.max(1.5, y), rx: Math.PI / 2, color: silver });
    });

    // 核心电梯筒与上下观景层
    K.cyl(g, { r: 7, h: 405, y: 205, seg: 14, color: dark, metal: 0.3, rough: 0.5 });
    // 电梯导轨与检修环
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + 0.4;
      K.box(g, { w: 1.2, h: 404, d: 1.6, x: Math.cos(a) * 8.2, y: 202, z: Math.sin(a) * 8.2, ry: -a, color: '#aab3b4' });
    }
    [160, 220, 280].forEach(function (yy) {
      K.cyl(g, { r: 11.4, h: 2.2, y: yy, seg: 18, color: '#8f9a9b', metal: 0.3, rough: 0.5 });
      K.torus(g, { R: 11.6, r: 0.9, y: yy + 1.2, rx: Math.PI / 2, color: silver });
    });
    // 下观景层：玻璃带、挑檐与一圈栏杆
    K.cyl(g, { r: 33, h: 5, y: 122, seg: 24, color: accent, rough: 0.6 });
    K.cyl(g, { r: 35, h: 7, y: 127, seg: 24, color: '#6f8185', metal: 0.3, rough: 0.35 });
    K.torus(g, { R: 35.5, r: 1.1, y: 131, rx: Math.PI / 2, color: '#d4d9d8' });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      K.box(g, { w: 1.2, h: 7, d: 1.2, x: Math.cos(a) * 35.4, y: 127.5, z: Math.sin(a) * 35.4, ry: -a, color: '#d4d9d8' });
      K.box(g, { w: 4, h: 3, d: 1, x: Math.cos(a) * 34.4, y: 122, z: Math.sin(a) * 34.4, ry: -a, color: '#8fa0a4', emissive: '#8fa0a4', emissiveIntensity: 0.2 });
    }
    // 上观景层：更宽的玻璃球冠与天线基座
    K.cyl(g, { r: 41, h: 8, y: 398, seg: 26, color: '#8fa0a2', metal: 0.4, rough: 0.4 });
    K.cyl(g, { r: 42, h: 6, y: 404, seg: 26, color: '#6f8185', metal: 0.3, rough: 0.35 });
    K.torus(g, { R: 42.5, r: 1.8, y: 403, rx: Math.PI / 2, color: accent });
    K.torus(g, { R: 42.2, r: 1, y: 408, rx: Math.PI / 2, color: '#d4d9d8' });
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      K.box(g, { w: 1, h: 6, d: 1, x: Math.cos(a) * 42, y: 406, z: Math.sin(a) * 42, ry: -a, color: '#d4d9d8' });
    }
    // 顶部天线分节与航空灯
    K.cyl(g, { r: 1.8, h: 28, y: 420, seg: 8, color: silver, metal: 0.6, rough: 0.3 });
    K.cyl(g, { r: 3.2, h: 2, y: 414, seg: 8, color: '#9ba4a5' });
    K.cyl(g, { r: 0.8, h: 14, y: 441, seg: 6, color: silver, metal: 0.6, rough: 0.3 });
    K.cyl(g, { r: 1.8, h: 1.8, y: 434, seg: 6, color: '#9ba4a5' });
    K.sphere(g, { r: 1.2, y: 448, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.9, seg: 6, seg2: 4 });

    // 周边树池、路灯与低矮商业体
    [[-108, 62], [-70, 102], [0, 116], [70, 104], [110, 60], [-124, -12], [124, -16]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 26, r: 9, color: '#78896b', kind: 'round' });
    });
    [[-88, 96], [-30, 112], [34, 112], [92, 88], [-118, 24], [118, 20]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 15, x: l[0], y: 7.5, z: l[1], color: '#6d685e', seg: 5 });
      K.sphere(g, { r: 1.6, x: l[0], y: 16, z: l[1], color: '#ffe5b0', emissive: '#ffe5b0', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    [[-118, -78, 32, 28], [116, -84, 26, 24]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 26, x: b[0], y: b[2] / 2, z: b[1], color: i ? '#b9b1a2' : '#c6beae', rough: 0.9 });
    });
    return g;
  };
})();
