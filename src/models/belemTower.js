/* Belém Tower — Lisbon。参考：https://en.wikipedia.org/wiki/Bel%C3%A9m_Tower ; https://www.visitlisboa.com/en */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.belemTower = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E6D8BF';
    const stone2 = '#CFC0A4';
    const accent = p.accent || '#C06A3E';
    const dark = '#3E382F';
    const water = '#7E98A2';

    // ---- 特茹河水面与石砌堤岸
    K.box(g, { w: 380, h: 3, d: 250, y: 1.5, color: water, rough: 0.3, metal: 0.1 });
    [[0, 126, 390, 8], [0, -126, 390, 8], [196, 0, 8, 260], [-196, 0, 8, 260]].forEach(function (b) {
      K.box(g, { w: b[2], h: 5, d: b[3], x: b[0], y: 2.5, z: b[1], color: stone2 });
    });
    // 栈桥与系缆柱
    K.box(g, { w: 42, h: 5, d: 58, y: 2.5, z: 116, color: stone2 });
    [-1, 1].forEach(function (s) {
      [-1, 1].forEach(function (t) {
        K.cyl(g, { r: 2.6, h: 12, x: s * 18, y: 8, z: 104 + t * 22, seg: 8, color: '#4A4238' });
      });
      K.beam(g, { a: [s * 19, 13, 92], b: [s * 19, 13, 140], r: 1.1, color: '#4A4238', seg: 5 });
    });
    // 入口台阶
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 48, h: 4, d: 5, y: 2 + i * 4, z: 114 - i * 5, color: stone2 });
    }

    // ---- 下部多边形堡垒
    K.box(g, { w: 168, h: 96, d: 104, y: 48, color: stone2 });
    K.box(g, { w: 176, h: 6, d: 112, y: 99, color: stone });
    K.box(g, { w: 96, h: 34, d: 34, y: 17, z: 66, color: stone2 });
    // 堡顶雉堞
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 11, h: 10, d: 12, x: -80 + i * 20, y: 107, z: 52, color: stone2 });
      K.box(g, { w: 11, h: 10, d: 12, x: -80 + i * 20, y: 107, z: -52, color: stone2 });
    }
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 4; i++) {
        K.box(g, { w: 12, h: 10, d: 11, x: s * 84, y: 107, z: -39 + i * 26, color: stone2 });
      }
    });
    // 堡垒正面窗与炮眼
    K.windowFrames(g, { w: 72, h: 22, cols: 3, rows: 1, x: 0, y: 62, z: 83.2, frame: stone, glass: dark });
    [-56, -28, 0, 28, 56].forEach(function (x) {
      K.box(g, { w: 6, h: 10, d: 2, x: x, y: 30, z: 83.2, color: '#2E2A24' });
    });
    // 基座石缝
    for (let i = 0; i < 4; i++) {
      K.box(g, { w: 170, h: 1.4, d: 1.2, y: 18 + i * 20, z: 52.4, color: '#B8A98C' });
    }

    // ---- 主塔
    K.box(g, { w: 74, h: 130, d: 70, y: 161, color: stone });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 9, h: 130, d: 9, x: s[0] * 33, y: 161, z: s[1] * 31, color: stone2 });
    });
    [125, 160, 196].forEach(function (y) {
      K.box(g, { w: 80, h: 4, d: 76, y: y, color: stone2 });
    });
    // 曼努埃尔式绳雕
    [118, 154, 190].forEach(function (y) {
      K.torus(g, { R: 39, r: 1.6, y: y, rx: Math.PI / 2, seg: 5, seg2: 28, color: accent });
    });
    // 主塔正面两排带框窗
    K.windowFrames(g, { w: 54, h: 84, cols: 2, rows: 2, x: 0, y: 180, z: 35.3, frame: stone2, glass: dark, frameW: 2 });
    // 阳台与栏杆
    K.box(g, { w: 58, h: 3, d: 10, y: 132, z: 39, color: stone2 });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 2, h: 7, d: 2, x: -24 + i * 9.6, y: 137, z: 43, color: stone2 });
    }
    K.box(g, { w: 56, h: 1.6, d: 2.4, y: 141, z: 43, color: stone2 });

    // 正面壁龛与纹章
    K.arch(g, { w: 22, h: 34, depth: 3, y: 152, z: 35.5, color: dark });
    K.cyl(g, { rt: 2, rb: 3.5, h: 16, y: 161, z: 36, seg: 6, color: '#C9B99C' });
    K.sphere(g, { r: 2.6, y: 171, z: 36, seg: 8, seg2: 6, color: '#C9B99C' });
    // 纹章盾牌列
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 8, h: 12, d: 2, x: -24 + i * 12, y: 158, z: 35.8, color: accent });
      K.box(g, { w: 5, h: 3, d: 2.2, x: -24 + i * 12, y: 164, z: 35.9, color: stone });
    }
    // 角部绳结雕饰
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.torus(g, { R: 4.5, r: 1.4, x: s[0] * 36, y: 112, z: s[1] * 34, rx: Math.PI / 2, color: accent, seg: 5, seg2: 16 });
    });

    // 顶部平台与雉堞
    K.box(g, { w: 88, h: 8, d: 84, y: 230, color: stone });
    for (let i = 0; i < 8; i++) {
      K.box(g, { w: 10, h: 10, d: 10, x: -39 + i * 11, y: 239, z: 40, color: stone2 });
      K.box(g, { w: 10, h: 10, d: 10, x: -39 + i * 11, y: 239, z: -40, color: stone2 });
    }
    // 四角小圆顶塔
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.cyl(g, { r: 8, h: 18, x: s[0] * 38, y: 242, z: s[1] * 37, seg: 10, color: stone });
      K.dome(g, { r: 9, h: 10, x: s[0] * 38, y: 251, z: s[1] * 37, seg: 12, seg2: 7, color: stone2 });
      K.cyl(g, { r: 1.2, h: 5, x: s[0] * 38, y: 262, z: s[1] * 37, seg: 5, color: accent });
    });
    // 堡顶小穹顶
    K.cyl(g, { r: 9, h: 12, x: -52, y: 110, z: 54, seg: 10, color: stone });
    K.dome(g, { r: 10, h: 11, x: -52, y: 122, z: 54, seg: 12, seg2: 7, color: stone2 });

    // 侧翼小礼拜堂
    K.box(g, { w: 34, h: 44, d: 46, x: 100, y: 22, z: -30, color: stone2 });
    K.prism(g, { w: 36, h: 12, d: 48, x: 100, y: 44, z: -30, color: '#B9A98C' });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 5, h: 40, d: 8, x: 85, y: 20, z: -30 + s * 16, color: stone });
    });
    K.arch(g, { w: 10, h: 18, depth: 2, x: 84.2, y: 12, z: -30, ry: Math.PI / 2, color: dark });
    K.cyl(g, { r: 2.4, h: 6, x: 83.8, y: 32, z: -30, rx: Math.PI / 2, seg: 8, color: dark });

    // 塔顶旗杆与旗帜
    K.cyl(g, { r: 1.2, h: 28, y: 254, seg: 6, color: '#7A6E58' });
    K.box(g, { w: 16, h: 9, d: 1, x: 8, y: 264, color: '#C0392B' });
    K.box(g, { w: 10, h: 3, d: 1.2, x: 5, y: 264, color: '#2F6E4F' });

    // 窗与滴水兽
    [140, 172].forEach(function (y) {
      K.box(g, { w: 6, h: 12, d: 1.4, x: -20, y: y, z: 35.4, color: dark });
      K.box(g, { w: 6, h: 12, d: 1.4, x: 20, y: y, z: 35.4, color: dark });
    });
    [[-38, 200], [38, 200], [-38, 140], [38, 140]].forEach(function (d) {
      K.beam(g, { a: [d[0], d[1], 32], b: [d[0] * 1.35, d[1] - 5, 38], r: 2, color: stone2, seg: 6 });
      K.sphere(g, { r: 2.6, x: d[0] * 1.35, y: d[1] - 5, z: 38.6, seg: 6, seg2: 5, color: stone2 });
    });

    return g;
  };
})();
