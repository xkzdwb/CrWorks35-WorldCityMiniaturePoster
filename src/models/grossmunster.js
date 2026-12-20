/* 苏黎世大教堂 — 苏黎世。参考：https://en.wikipedia.org/wiki/Grossm%C3%BCnster ，https://www.grossmuenster.ch/
 * 罗曼式双塔教堂：正立面双塔与八角尖顶，长中殿与后殿，浅色石墙。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.grossmunster = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E4E0D5';
    const shade = p.body2 || '#9AA9A6';
    const roofC = '#5d6b66';
    const dark = '#4b4137';

    // 基座与正面台阶
    K.box(g, { w: 120, h: 5, d: 190, y: 2.5, color: '#cfcabc' });
    K.box(g, { w: 108, h: 4, d: 180, y: 7, color: '#d9d3c3' });
    K.stairs(g, { steps: 6, w: 50, rise: 1.7, run: 3, z: 102, color: '#d5cfbf' });

    // 中殿、屋顶与后殿
    K.box(g, { w: 92, h: 82, d: 172, y: 41, color: stone });
    K.prism(g, { w: 94, h: 44, d: 172, y: 82, color: roofC });
    K.cyl(g, { r: 38, h: 70, y: 35, z: -100, seg: 16, color: stone });
    K.dome(g, { r: 38, h: 26, y: 70, z: -100, seg: 16, color: roofC });
    // 后殿放射壁柱与拱窗
    for (let i = 0; i < 5; i++) {
      const a = (0.7 + i * 0.3) * Math.PI;
      K.box(g, { w: 5, h: 52, d: 5, x: Math.cos(a) * 39, y: 26, z: -100 + Math.sin(a) * 39, ry: -a, color: '#d5cfbf' });
      K.arch(g, { w: 7, h: 16, depth: 1.4, x: Math.cos(a) * 37, y: 34, z: -100 + Math.sin(a) * 37, ry: -a + Math.PI, color: dark });
    }

    // 双塔
    [-34, 34].forEach(function (x) {
      K.box(g, { w: 28, h: 186, d: 28, x: x, y: 93, z: 86, color: stone });
      K.box(g, { w: 31, h: 5, d: 31, x: x, y: 186, z: 86, color: shade });
      K.cyl(g, { r: 15, h: 24, x: x, y: 200, z: 86, seg: 8, color: stone });
      K.cone(g, { r: 18, h: 58, x: x, y: 241, z: 86, seg: 8, color: roofC });
      K.sphere(g, { r: 3, x: x, y: 272, z: 86, color: '#c9a227', metal: 0.4, seg: 6, seg2: 5 });
      // 塔身角柱与钟面
      [-11, 11].forEach(function (dx) {
        K.box(g, { w: 3.5, h: 170, d: 3.5, x: x + dx, y: 86, z: 100, color: '#cfcabc' });
        K.box(g, { w: 3.5, h: 170, d: 3.5, x: x + dx, y: 86, z: 72, color: '#cfcabc' });
      });
      K.torus(g, { R: 7, r: 1.8, x: x, y: 156, z: 101, seg: 6, seg2: 20, color: '#6b6457' });
      K.cyl(g, { r: 6, h: 1.4, x: x, y: 156, z: 101, rx: Math.PI / 2, seg: 16, color: '#d9d3c3' });
      K.box(g, { w: 0.9, h: 4.6, d: 0.8, x: x, y: 158, z: 101.8, color: '#4b4137' });
      // 塔身分层檐口
      [44, 108, 170].forEach(function (y) {
        K.box(g, { w: 31, h: 2.6, d: 31, x: x, y: y, z: 86, color: '#cfcabc' });
      });
      // 塔身拱窗
      [64, 120].forEach(function (y) {
        K.arch(g, { w: 9, h: 22, depth: 1.4, x: x, y: y, z: 100.4, color: dark });
        K.box(g, { w: 13, h: 2.2, d: 2, x: x, y: y + 23, z: 100.6, color: '#e2ddcf' });
      });
    });

    // 交叉部小塔
    K.cyl(g, { r: 9, h: 34, y: 84, z: -30, seg: 8, color: stone });
    K.cone(g, { r: 11, h: 24, y: 101, z: -30, seg: 8, color: roofC });
    // 小塔拱窗与四角尖饰
    [0, 1, 2, 3].forEach(function (i) {
      const a = Math.PI / 2 * i;
      K.arch(g, { w: 4, h: 9, depth: 1.2, x: Math.cos(a) * 9, y: 88, z: -30 + Math.sin(a) * 9, ry: -a, color: dark });
      K.cone(g, { r: 2.6, h: 10, x: Math.cos(a + Math.PI / 4) * 12, y: 91, z: -30 + Math.sin(a + Math.PI / 4) * 12, seg: 4, color: roofC });
    });

    // 罗曼式拱门（多层门套）与门柱
    K.arch(g, { w: 24, h: 38, depth: 3, y: 4, z: 101, color: dark });
    K.arch(g, { w: 32, h: 46, depth: 1.8, y: 2, z: 100.2, color: '#d9d3c3' });
    K.arch(g, { w: 40, h: 54, depth: 1.2, y: 0, z: 99.6, color: '#cfcabc' });
    [-1, 1].forEach(function (s) {
      K.arch(g, { w: 13, h: 24, depth: 2.4, x: s * 22, y: 8, z: 101, color: dark });
      K.cyl(g, { r: 3, h: 30, x: s * 13, y: 15, z: 102, seg: 8, color: '#e2ddcf' });
    });
    for (let i = 0; i < 5; i++) {
      K.arch(g, { w: 9, h: 16, depth: 1.8, x: -28 + i * 14, y: 92, z: 101, color: '#6d6558' });
    }
    // 中殿高窗与窗套
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 4; i++) {
        const z = -60 + i * 42;
        K.arch(g, { w: 8, h: 18, depth: 1.6, x: s * 47, y: 40, z: z, ry: s * Math.PI / 2, color: dark });
        K.box(g, { w: 2, h: 2.2, d: 12, x: s * 47.6, y: 60, z: z, color: '#d5cfbf' });
      }
    });
    // 扶壁
    for (let i = 0; i < 4; i++) {
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 6, h: 56, d: 9, x: s * 50, y: 28, z: -66 + i * 42, color: shade });
        K.cone(g, { r: 3.6, h: 12, x: s * 50, y: 62, z: -66 + i * 42, seg: 4, color: '#b9c2b8' });
      });
    }
    // 屋顶老虎窗
    for (let i = 0; i < 5; i++) {
      const z = -60 + i * 30;
      K.box(g, { w: 6, h: 8, d: 6, y: 100, z: z, color: '#4f5d58' });
      K.prism(g, { w: 8, h: 6, d: 7, y: 104, z: z, color: '#45524e' });
    }
    return g;
  };
})();
