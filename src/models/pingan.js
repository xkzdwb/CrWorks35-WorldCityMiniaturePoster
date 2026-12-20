/* 平安金融中心 — 深圳。参考：https://zh.wikipedia.org/wiki/%E5%B9%B3%E5%AE%89%E9%87%91%E8%9E%8D%E4%B8%AD%E5%BF%83 , https://www.sz.gov.cn/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.pingan = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const silver = '#CBC9C1';
    const dark = '#5C625F';

    // 裙楼与两翼
    K.box(g, { w: 190, h: 20, d: 170, y: 10, color: '#B7B2A6', rough: 0.85 });
    K.box(g, { w: 160, h: 18, d: 150, y: 29, color: '#C4C0B4', rough: 0.8 });
    K.box(g, { w: 60, h: 34, d: 40, x: -110, y: 17, z: 50, color: '#AFA99C' });
    K.box(g, { w: 60, h: 34, d: 40, x: 110, y: 17, z: 50, color: '#AFA99C' });
    // 裙楼分层檐口与窗框
    [20, 38, 47].forEach(function (y) {
      K.box(g, { w: 194, h: 1.6, d: 174, y: y, color: '#8F8A7E' });
    });
    K.windowFrames(g, { cols: 4, rows: 2, w: 120, h: 16, x: 0, y: 28, z: 85.5, frame: '#8E8A7E', glass: '#5B6366', frameW: 1.1, frameD: 1.2 });
    K.windowFrames(g, { cols: 4, rows: 1, w: 50, h: 9, x: -110, y: 24, z: 70.5, frame: '#8E8A7E', glass: '#5B6366', frameW: 1, frameD: 1 });
    K.windowFrames(g, { cols: 4, rows: 1, w: 50, h: 9, x: 110, y: 24, z: 70.5, frame: '#8E8A7E', glass: '#5B6366', frameW: 1, frameD: 1 });

    // 主塔下段：带窗格的方柱
    K.facade(g, { w: 138, h: 232, d: 138, y: 38 + 116, color: silver, glass: '#5B6366', cols: 8, rows: 26, top: '#D3D0C5', metal: 0.45, rough: 0.35, seed: 9 });
    // 四角倒角竖线
    [[-69, -69], [69, -69], [69, 69], [-69, 69]].forEach(function (c) {
      K.box(g, { w: 7, h: 232, d: 7, x: c[0], y: 154, z: c[1], color: '#D8D5CB', metal: 0.4, rough: 0.4 });
    });
    // 横向分隔带
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 140, h: 2.5, d: 140, y: 74 + i * 34, color: dark });
    }
    // 四面幕墙竖梃
    [-46, -16, 16, 46].forEach(function (f) {
      [1, -1].forEach(function (s) {
        K.box(g, { w: 1.6, h: 226, d: 1.4, x: f, y: 154, z: s * 69.6, color: '#9A978D', metal: 0.35, rough: 0.45 });
        K.box(g, { w: 1.4, h: 226, d: 1.6, x: s * 69.6, y: 154, z: f, color: '#9A978D', metal: 0.35, rough: 0.45 });
      });
    });

    // 上段收分（轻微内收，不是圆锥）
    K.cyl(g, { rt: 52, rb: 69, h: 122, y: 270 + 61, seg: 4, ry: Math.PI / 4, color: silver, metal: 0.5, rough: 0.32, flat: true });
    // 上段四角竖向棱线
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) {
      K.box(g, { w: 2.2, h: 118, d: 2.2, x: c[0] * 46, y: 330, z: c[1] * 46, color: '#D5D2C8', metal: 0.4, rough: 0.4 });
    });
    // 塔冠
    K.cyl(g, { rt: 22, rb: 52, h: 26, y: 392 + 13, seg: 4, ry: Math.PI / 4, color: '#B9B7AE', metal: 0.45, rough: 0.38, flat: true });
    K.box(g, { w: 30, h: 4, d: 30, y: 420, color: '#A8A498' });
    K.cyl(g, { r: 2.2, h: 24, y: 430, color: '#E4E1D6', metal: 0.6, rough: 0.25, seg: 6 });
    K.cyl(g, { r: 3, h: 1.4, y: 427, seg: 8, color: '#9F9C91' });
    K.sphere(g, { r: 2, y: 444, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.6, seg: 6, seg2: 4 });
    // 塔冠观景平台栏杆
    [[0, 14, 0], [0, -14, 0], [14, 0, Math.PI / 2], [-14, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 28, y: 422, h: 4, color: '#8F8A7E', rail: '#D5D2C8', posts: 4 });
    });

    // 塔身竖向玻璃肋
    [-40, 0, 40].forEach(function (x) {
      K.box(g, { w: 4, h: 200, d: 2, x: x, y: 148, z: 70, color: '#7E8480', metal: 0.5, rough: 0.3 });
    });
    // 四面的竖向金属肋，让方塔在侧光下有棱
    [[-35, 70], [35, 70], [-35, -70], [35, -70], [70, -35], [70, 35], [-70, -35], [-70, 35]].forEach(function (r) {
      K.box(g, { w: 3, h: 224, d: 3, x: r[0], y: 150, z: r[1], color: '#D5D2C8', metal: 0.4, rough: 0.4 });
    });
    // 塔冠四角小鳍
    [[-28, -28], [28, -28], [28, 28], [-28, 28]].forEach(function (c) {
      K.box(g, { w: 4, h: 24, d: 4, x: c[0], y: 404, z: c[1], color: '#A9A69B' });
    });

    // 入口雨棚、柱廊与台阶
    K.box(g, { w: 70, h: 3, d: 26, y: 40, z: 88, color: '#8E8A7E' });
    for (let i = -3; i <= 3; i++) {
      K.box(g, { w: 3.2, h: 38, d: 3.2, x: i * 10, y: 19, z: 99, color: '#D2CEC2' });
      K.box(g, { w: 4.4, h: 1.4, d: 4.4, x: i * 10, y: 38, z: 99, color: '#9C968A' });
    }
    K.stairs(g, { steps: 4, w: 66, rise: 1.2, run: 4, z: 108, color: '#CFC9BB' });
    K.cyl(g, { r: 0.8, h: 40, x: -92, y: 20, z: 78, color: '#9A958A', seg: 5 });
    K.cyl(g, { r: 0.8, h: 40, x: 92, y: 20, z: 78, color: '#9A958A', seg: 5 });

    // 周边低层金融区
    [[-130, -60, 58, 36], [135, -70, 46, 32], [150, 60, 38, 30], [-150, 60, 42, 28]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 30, x: b[0], y: b[2] / 2, z: b[1], color: i % 2 ? '#CBC7BB' : '#B4B0A4', rough: 0.85 });
      K.box(g, { w: b[3] + 1.5, h: 1.4, d: 31, x: b[0], y: b[2], z: b[1], color: '#8F8A7E' });
    });
    // 行道树与路灯
    [[-118, 100], [-58, 124], [58, 124], [118, 100], [-158, 18], [158, 18]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 26, r: 8, color: '#7D8F75', kind: 'round' });
    });
    [[-92, 112], [-30, 128], [30, 128], [92, 112], [-150, 54], [150, 54]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 15, x: l[0], y: 7.5, z: l[1], color: '#635D52', seg: 5 });
      K.sphere(g, { r: 1.5, x: l[0], y: 16, z: l[1], color: '#FFE2B2', emissive: '#FFE2B2', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    return g;
  };
})();
