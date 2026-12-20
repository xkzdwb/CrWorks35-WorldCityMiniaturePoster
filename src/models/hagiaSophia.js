/* 圣索菲亚大教堂 — 伊斯坦布尔。参考：https://en.wikipedia.org/wiki/Hagia_Sophia ，https://muze.gov.tr/
 * 拜占庭建筑：巨大中央穹顶、层层半穹顶、四角宣礼塔，粉红石墙。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.hagiaSophia = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E2D2B6';
    const shade = p.body2 || '#5E8C8A';
    const lead = '#8f958f';
    const red = p.accent || '#A8463C';

    // 基座平台与台阶
    K.box(g, { w: 240, h: 5, d: 210, y: 2.5, color: '#cbb997' });
    K.box(g, { w: 226, h: 4, d: 196, y: 7, color: '#d8c6a8' });
    K.stairs(g, { steps: 6, w: 58, rise: 1.7, run: 3, z: 105, color: '#d2bf9d' });

    // 主体与侧廊
    K.box(g, { w: 200, h: 98, d: 170, y: 49, color: stone });
    K.box(g, { w: 214, h: 64, d: 150, y: 32, color: '#d8c6a8' });
    // 扶壁墩
    [[-104, 40], [104, 40], [-104, -40], [104, -40]].forEach(function (q) {
      K.box(g, { w: 18, h: 84, d: 34, x: q[0], y: 42, z: q[1], color: '#cbb997' });
    });
    // 底层附加扶壁
    [[-104, 85], [104, 85], [-104, -85], [104, -85]].forEach(function (q) {
      K.box(g, { w: 14, h: 52, d: 18, x: q[0], y: 26, z: q[1], color: '#cbb997' });
    });

    // 中央鼓座与穹顶
    K.cyl(g, { r: 54, h: 44, y: 120, seg: 32, color: stone });
    // 鼓座窗洞
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      K.box(g, { w: 6, h: 20, d: 3, x: Math.cos(a) * 54, y: 126, z: Math.sin(a) * 54, ry: Math.PI / 2 - a, color: '#6f6a5c' });
      K.box(g, { w: 9, h: 2, d: 4, x: Math.cos(a) * 54.5, y: 137, z: Math.sin(a) * 54.5, ry: Math.PI / 2 - a, color: '#cbb997' });
    }
    K.dome(g, { r: 54, h: 50, y: 142, seg: 32, seg2: 18, color: lead });
    // 穹顶肋
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 52, 146, Math.sin(a) * 52], b: [Math.cos(a) * 8, 190, Math.sin(a) * 8], r: 1.6, color: '#a3a69f', seg: 4 });
    }
    K.cyl(g, { r: 9, h: 12, y: 194, seg: 12, color: stone });
    K.sphere(g, { r: 4, y: 204, color: '#c9a227', metal: 0.5, rough: 0.35, seg: 8, seg2: 6 });

    // 前后左右半穹顶
    [[0, 100, 0], [0, -100, Math.PI], [92, 0, Math.PI / 2], [-92, 0, -Math.PI / 2]].forEach(function (d) {
      K.dome(g, { r: 33, h: 20, x: d[0], y: 92, z: d[1], seg: 20, color: lead });
      // 半穹顶外缘小拱窗
      [-1, 0, 1].forEach(function (u) {
        const a = d[2] + u * 0.4;
        K.arch(g, { w: 6, h: 12, depth: 1.2, x: d[0] + Math.cos(a) * 33, y: 86, z: d[1] + Math.sin(a) * 33, ry: -a, color: '#6f6a5c' });
      });
    });

    // 四座宣礼塔（含阳台栏杆、砖带与小拱窗）
    [[-102, -80], [102, -80], [-102, 80], [102, 80]].forEach(function (q) {
      K.cyl(g, { r: 6.5, h: 260, x: q[0], y: 130, z: q[1], seg: 10, color: '#cdbb9a' });
      [168, 224].forEach(function (y) {
        K.cyl(g, { r: 10, h: 4, x: q[0], y: y, z: q[1], seg: 10, color: red });
        K.torus(g, { R: 9.5, r: 1.3, x: q[0], y: y + 2.5, z: q[1], seg: 6, seg2: 18, color: '#8f7f68' });
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          K.box(g, { w: 1.2, h: 5, d: 1.2, x: q[0] + Math.cos(a) * 9.2, y: y + 5, z: q[1] + Math.sin(a) * 9.2, color: '#cdbb9a' });
        }
      });
      // 塔身小拱窗
      [72, 116, 194].forEach(function (y) {
        K.arch(g, { w: 4, h: 9, depth: 1.2, x: q[0], y: y, z: q[1] + 6.7, color: '#4d3b31' });
      });
      K.cone(g, { r: 9.5, h: 34, x: q[0], y: 277, z: q[1], seg: 10, color: '#b9c0bb' });
      K.sphere(g, { r: 3, x: q[0], y: 296, z: q[1], color: '#c9a227', metal: 0.4, seg: 6, seg2: 5 });
    });

    // 立面门窗
    K.arch(g, { w: 26, h: 42, depth: 3, y: 4, z: 86, color: '#4d3b31' });
    K.arch(g, { w: 34, h: 50, depth: 1.6, y: 2, z: 85.2, color: '#d8c6a8' });
    [-1, 1].forEach(function (s) {
      K.arch(g, { w: 16, h: 28, depth: 2.5, x: s * 38, y: 6, z: 86, color: '#4d3b31' });
      K.arch(g, { w: 13, h: 24, depth: 2, x: s * 76, y: 8, z: 86, color: '#4d3b31' });
      K.cyl(g, { r: 3, h: 36, x: s * 52, y: 20, z: 87.5, seg: 8, color: '#d8c6a8' });
    });
    K.windows(g, { w: 150, h: 34, cols: 10, rows: 2, y: 66, z: 86, color: '#5d4a3c' });
    K.windows(g, { w: 150, h: 34, cols: 10, rows: 2, y: 66, z: -86, color: '#5d4a3c' });
    // 侧面高窗
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 4; i++) {
        K.arch(g, { w: 8, h: 18, depth: 1.4, x: s * 107.2, y: 66, z: -60 + i * 40, ry: s * Math.PI / 2, color: '#5d4a3c' });
      }
    });
    return g;
  };
})();
