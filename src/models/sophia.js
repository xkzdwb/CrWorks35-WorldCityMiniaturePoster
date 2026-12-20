/* 圣索菲亚教堂 — 哈尔滨。参考：https://en.wikipedia.org/wiki/Saint_Sophia_Cathedral,_Harbin ，https://zh.wikipedia.org/wiki/圣索菲亚教堂
 * 拜占庭风格：红砖墙、绿色洋葱穹顶、前方钟楼，平面呈拉丁十字。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.sophia = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const brick = '#99584c';
    const trim = p.body || '#DAD4C8';
    const green = '#4f7d63';
    const dark = '#4a3931';

    // 基座平台与台阶
    K.box(g, { w: 140, h: 5, d: 150, y: 2.5, color: '#7d453c' });
    K.box(g, { w: 128, h: 4, d: 138, y: 6.5, color: '#8e4f44' });
    K.stairs(g, { steps: 6, w: 34, rise: 1.7, run: 3, z: 92, color: '#a86150' });

    // 拉丁十字体量
    K.box(g, { w: 92, h: 95, d: 92, y: 47.5, color: brick });
    K.box(g, { w: 54, h: 68, d: 44, y: 34, z: 64, color: brick });
    K.box(g, { w: 54, h: 68, d: 44, y: 34, z: -64, color: brick });
    K.box(g, { w: 44, h: 68, d: 54, x: -64, y: 34, color: brick });
    K.box(g, { w: 44, h: 68, d: 54, x: 64, y: 34, color: brick });
    // 白色水平线脚
    [30, 62, 88].forEach(function (y) {
      K.box(g, { w: 96, h: 2.6, d: 96, y: y, color: trim });
    });
    // 十字臂山墙与转角壁柱
    [[0, 86, 0], [0, -86, Math.PI], [86, 0, Math.PI / 2], [-86, 0, -Math.PI / 2]].forEach(function (d) {
      K.prism(g, { w: 46, h: 26, d: 12, x: d[0], y: 62, z: d[1], ry: d[2], color: brick });
      K.arch(g, { w: 10, h: 18, depth: 1.4, x: d[0], y: 64, z: d[1] + 6.6, ry: d[2], color: dark });
    });
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        K.box(g, { w: 4, h: 88, d: 4, x: sx * 44, y: 47, z: sz * 44, color: '#a86150' });
      });
    });

    // 中央鼓座 + 绿色洋葱顶
    K.cyl(g, { r: 30, h: 46, y: 118, seg: 12, color: brick });
    // 鼓座壁柱与拱窗
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      K.box(g, { w: 3, h: 40, d: 3, x: Math.cos(a) * 30.4, y: 118, z: Math.sin(a) * 30.4, ry: -a, color: '#b06a58' });
      if (i % 2 === 0) {
        K.arch(g, { w: 6, h: 16, depth: 1.2, x: Math.cos(a) * 31, y: 114, z: Math.sin(a) * 31, ry: -a, color: dark });
      }
    }
    K.cyl(g, { r: 32, h: 4, y: 143, seg: 12, color: trim });
    K.onion(g, { r: 34, h: 58, y: 145, seg: 16, color: green });
    // 洋葱顶棱线
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 33, 151, Math.sin(a) * 33], b: [Math.cos(a) * 3, 199, Math.sin(a) * 3], r: 1.3, color: '#3f6a54', seg: 4 });
    }
    K.cyl(g, { r: 24, h: 2.6, y: 168, seg: 16, color: '#d8cbb2' });
    K.cross(g, { s: 5, y: 198, color: '#cdbb99' });

    // 四角小洋葱顶
    [[-52, -52], [52, -52], [-52, 52], [52, 52]].forEach(function (q) {
      K.cyl(g, { r: 10, h: 24, x: q[0], y: 80, z: q[1], seg: 8, color: brick });
      K.onion(g, { r: 12, h: 22, x: q[0], y: 92, z: q[1], seg: 10, color: green });
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        K.beam(g, { a: [q[0] + Math.cos(a) * 11, 94, q[1] + Math.sin(a) * 11], b: [q[0] + Math.cos(a) * 2, 110, q[1] + Math.sin(a) * 2], r: 0.8, color: '#3f6a54', seg: 4 });
      }
      K.cross(g, { s: 2.8, x: q[0], y: 110, z: q[1], color: '#cdbb99' });
    });

    // 前方钟楼
    K.box(g, { w: 32, h: 128, d: 32, y: 64, z: 76, color: brick });
    K.box(g, { w: 36, h: 4, d: 36, y: 128, z: 76, color: trim });
    K.cyl(g, { r: 14, h: 24, y: 142, z: 76, seg: 8, color: brick });
    K.onion(g, { r: 17, h: 30, y: 154, z: 76, seg: 12, color: green });
    K.cross(g, { s: 3.6, y: 182, z: 76, color: '#cdbb99' });
    // 钟楼窗、壁柱与洋葱顶棱线
    [44, 96].forEach(function (y) {
      K.arch(g, { w: 8, h: 18, depth: 1.4, x: 0, y: y, z: 92.4, color: dark });
    });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 3, h: 118, d: 3, x: s * 14, y: 59, z: 93, color: '#b06a58' });
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 16, 158, 76 + Math.sin(a) * 16], b: [Math.cos(a) * 2, 181, 76 + Math.sin(a) * 2], r: 0.8, color: '#3f6a54', seg: 4 });
    }

    // 拱形门窗
    K.arch(g, { w: 24, h: 36, depth: 3, y: 4, z: 86, color: dark });
    K.arch(g, { w: 32, h: 42, depth: 1.6, y: 2, z: 85.2, color: trim });
    [-1, 1].forEach(function (s) {
      K.arch(g, { w: 14, h: 24, depth: 2.5, x: s * 26, y: 30, z: 87, color: dark });
      K.arch(g, { w: 12, h: 22, depth: 2, x: s * 74, y: 30, z: 18, ry: Math.PI / 2, color: dark });
      K.cyl(g, { r: 2.4, h: 34, x: s * 13, y: 20, z: 88, seg: 6, color: trim });
    });
    K.windows(g, { w: 64, h: 24, cols: 5, rows: 2, y: 64, z: 47, color: '#4c3a31' });
    // 侧墙高窗与窗套
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 3; i++) {
        K.arch(g, { w: 7, h: 16, depth: 1.2, x: s * 46.4, y: 44, z: -40 + i * 40, ry: s * Math.PI / 2, color: dark });
        K.box(g, { w: 2, h: 2, d: 10, x: s * 46.8, y: 54, z: -40 + i * 40, color: trim });
      }
    });
    return g;
  };
})();
