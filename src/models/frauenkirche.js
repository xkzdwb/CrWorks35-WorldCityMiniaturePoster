/* 慕尼黑圣母教堂 — 慕尼黑。参考：https://en.wikipedia.org/wiki/Frauenkirche,_Munich ，https://www.muenchen.de/
 * 晚期哥特式红砖教堂：双塔绿色洋葱顶，陡峭的砖砌山墙与长中殿。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.frauenkirche = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const brick = '#b0816f';
    const trim = p.body || '#DDE5EA';
    const green = '#4e7f6a';
    const dark = '#4d3a31';

    // 基座与正面台阶
    K.box(g, { w: 150, h: 6, d: 230, y: 3, color: '#8f6255' });
    K.box(g, { w: 138, h: 4, d: 220, y: 8, color: '#9c7061' });
    K.stairs(g, { steps: 6, w: 62, rise: 1.8, run: 3.2, z: 121, color: '#b98f7d' });

    // 中殿与陡屋顶
    K.box(g, { w: 118, h: 90, d: 210, y: 45, color: brick });
    K.prism(g, { w: 118, h: 58, d: 210, y: 90, color: '#8e6255' });
    // 屋顶老虎窗
    for (let i = 0; i < 5; i++) {
      const z = -70 + i * 35;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 7, h: 9, d: 7, x: s * 38, y: 108, z: z, color: '#7d554a' });
        K.prism(g, { w: 9, h: 7, d: 8, x: s * 38, y: 112.5, z: z, ry: s * Math.PI / 2, color: '#6d4c41' });
      });
    }
    // 两侧低矮礼拜堂
    K.box(g, { w: 26, h: 48, d: 150, x: -70, y: 24, color: '#a57666' });
    K.box(g, { w: 26, h: 48, d: 150, x: 70, y: 24, color: '#a57666' });
    // 砖砌山墙（正立面）
    K.prism(g, { w: 128, h: 54, d: 16, y: 90, z: 112, color: brick });
    K.box(g, { w: 128, h: 90, d: 16, y: 45, z: 112, color: brick });
    // 正门（多层尖拱）与立柱
    K.arch(g, { w: 28, h: 42, depth: 3, y: 4, z: 121, color: dark });
    K.arch(g, { w: 36, h: 50, depth: 1.6, y: 2, z: 120.4, color: '#d8c4b4' });
    [-1, 1].forEach(function (s) {
      K.cyl(g, { r: 3, h: 38, x: s * 19, y: 21, z: 121.8, seg: 8, color: '#d8c4b4' });
    });
    // 山墙圆窗与砖雕线脚
    K.torus(g, { R: 9, r: 2, y: 104, z: 120.4, seg: 6, seg2: 24, color: '#e8dcc8' });
    K.cyl(g, { r: 7.5, h: 1.6, y: 104, z: 120.8, rx: Math.PI / 2, seg: 18, color: '#4d3a31' });
    K.box(g, { w: 1.4, h: 6, d: 1, y: 106, z: 121.2, color: '#e8dcc8' });
    K.box(g, { w: 1.4, h: 6, d: 1, y: 106, z: 121.2, rz: Math.PI / 2, color: '#e8dcc8' });
    [-58, -30, 30, 58].forEach(function (x) {
      K.box(g, { w: 5, h: 34, d: 2, x: x, y: 96, z: 120.6, color: '#c69a87' });
    });
    // 山墙小尖塔
    [-64, -30, 30, 64].forEach(function (x) {
      K.cyl(g, { r: 2.6, h: 14, x: x, y: 146, z: 112, seg: 5, color: '#b0816f' });
      K.cone(g, { r: 3.6, h: 12, x: x, y: 159, z: 112, seg: 5, color: '#8e6255' });
    });

    // 双塔
    [-46, 46].forEach(function (x) {
      K.box(g, { w: 34, h: 190, d: 34, x: x, y: 95, z: 92, color: brick });
      K.box(g, { w: 38, h: 5, d: 38, x: x, y: 190, z: 92, color: trim });
      K.cyl(g, { r: 19, h: 28, x: x, y: 207, z: 92, seg: 8, color: brick });
      K.cyl(g, { r: 21, h: 4, x: x, y: 222, z: 92, seg: 8, color: trim });
      K.onion(g, { r: 23, h: 42, x: x, y: 224, z: 92, seg: 14, color: green });
      K.sphere(g, { r: 3.5, x: x, y: 268, z: 92, color: '#c9a227', metal: 0.4, seg: 6, seg2: 5 });
      // 塔身竖线脚
      [-12, 12].forEach(function (dx) {
        K.box(g, { w: 4, h: 170, d: 3, x: x + dx, y: 86, z: 110, color: '#c69a87' });
      });
      K.arch(g, { w: 14, h: 24, depth: 2.5, x: x, y: 138, z: 110, color: dark });
      // 塔身尖拱窗与窗台
      [112, 158].forEach(function (y) {
        K.arch(g, { w: 10, h: 22, depth: 1.6, x: x, y: y, z: 110.3, color: dark });
        K.box(g, { w: 14, h: 2.4, d: 2, x: x, y: y + 24, z: 110.5, color: '#c69a87' });
      });
      // 洋葱顶棱线
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        K.beam(g, { a: [x + Math.cos(a) * 22, 226, 92 + Math.sin(a) * 22], b: [x + Math.cos(a) * 2, 264, 92 + Math.sin(a) * 2], r: 1.2, color: '#3f6a58', seg: 4 });
      }
      // 钟亭壁龛
      [0, 1, 2, 3].forEach(function (i) {
        const a = Math.PI / 2 * i;
        K.arch(g, { w: 4, h: 10, depth: 1.2, x: x + Math.cos(a) * 19, y: 200, z: 92 + Math.sin(a) * 19, ry: -a, color: dark });
      });
    });

    // 砖砌扶壁与尖顶饰
    for (let i = 0; i < 5; i++) {
      const z = -78 + i * 39;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 7, h: 62, d: 8, x: s * 59, y: 31, z: z, color: '#956959' });
        K.cone(g, { r: 4.4, h: 16, x: s * 59, y: 70, z: z, seg: 5, color: '#8e6255' });
      });
    }
    // 中殿侧高窗
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 4; i++) {
        const z = -60 + i * 40;
        K.arch(g, { w: 8, h: 20, depth: 1.4, x: s * 70, y: 38, z: z, ry: s * Math.PI / 2, color: dark });
        K.box(g, { w: 2.2, h: 2.4, d: 12, x: s * 70.4, y: 60, z: z, color: '#c69a87' });
      }
    });
    K.windows(g, { w: 84, h: 34, cols: 6, rows: 2, y: 58, z: 120.2, color: '#4d3a31' });
    return g;
  };
})();
