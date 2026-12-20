/* 滴血救世主教堂 — 圣彼得堡。参考：https://en.wikipedia.org/wiki/Church_of_the_Savior_on_Blood ，https://www.cathedral.ru/
 * 俄罗斯复兴风格：红砖墙、彩色珐琅洋葱顶，中央穹顶高 81m，四角小洋葱顶。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.saviorBlood = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const brick = '#8e4a41';
    const trim = p.body || '#C8B7A3';
    const teal = '#3f7d74';
    const gold = '#c9a227';
    const green = p.glass || '#A96152';

    // 基座平台与台阶
    K.box(g, { w: 190, h: 5, d: 190, y: 2.5, color: '#7d3f37' });
    K.box(g, { w: 176, h: 4, d: 176, y: 6.5, color: '#8e4a41' });
    K.stairs(g, { steps: 5, w: 40, rise: 1.7, run: 3, z: 96, color: '#a86150' });

    // 中央八角塔与主洋葱顶
    K.cyl(g, { r: 32, h: 118, y: 59, seg: 8, color: brick });
    K.cyl(g, { r: 34, h: 5, y: 120, seg: 8, color: trim });
    K.cyl(g, { r: 27, h: 42, y: 143, seg: 8, color: trim });
    // 中央鼓座拱窗与白色装饰带
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      K.arch(g, { w: 6, h: 14, depth: 1.4, x: Math.cos(a) * 27, y: 140, z: Math.sin(a) * 27, ry: -a, color: '#5a342e' });
      K.box(g, { w: 7, h: 2.2, d: 2.2, x: Math.cos(a) * 27.6, y: 158, z: Math.sin(a) * 27.6, ry: -a, color: '#e0d3b8' });
    }
    K.onion(g, { r: 31, h: 64, y: 164, seg: 16, color: teal });
    // 主洋葱顶棱线与彩带
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 30, 170, Math.sin(a) * 30], b: [Math.cos(a) * 4, 222, Math.sin(a) * 4], r: 1.5, color: '#356d66', seg: 4 });
    }
    [182, 198, 212].forEach(function (y, i) {
      K.cyl(g, { r: 28 - i * 7, h: 2.4, y: y, seg: 16, color: i % 2 ? '#e8ddc4' : gold });
    });
    K.cyl(g, { r: 23, h: 3, y: 186, seg: 16, color: '#e8ddc4' });
    K.cyl(g, { r: 14, h: 2.6, y: 205, seg: 16, color: gold });
    K.cross(g, { s: 6, y: 228, color: '#d9c9a4' });

    // 四角小礼拜堂
    const domes = [teal, '#B0503F', '#3E6E9C', gold];
    [[-58, -58], [58, -58], [-58, 58], [58, 58]].forEach(function (q, i) {
      K.box(g, { w: 42, h: 78, d: 42, x: q[0], y: 39, z: q[1], color: brick });
      K.prism(g, { w: 42, h: 24, d: 42, x: q[0], y: 78, z: q[1], color: '#7d3f37' });
      // 礼拜堂山墙小拱
      [-1, 1].forEach(function (s) {
        K.arch(g, { w: 8, h: 16, depth: 1.4, x: q[0] + s * 10, y: 82, z: q[1] + 21.4, color: '#5a342e' });
      });
      K.cyl(g, { r: 12, h: 20, x: q[0], y: 100, z: q[1], seg: 8, color: trim });
      K.onion(g, { r: 16, h: 30, x: q[0], y: 118, z: q[1], seg: 12, color: domes[i] });
      // 小洋葱顶棱线与彩带
      for (let j = 0; j < 6; j++) {
        const a = (j / 6) * Math.PI * 2;
        K.beam(g, { a: [q[0] + Math.cos(a) * 15, 121, q[1] + Math.sin(a) * 15], b: [q[0] + Math.cos(a) * 2, 144, q[1] + Math.sin(a) * 2], r: 0.9, color: '#2f5f59', seg: 4 });
      }
      K.cyl(g, { r: 13, h: 2, x: q[0], y: 129, z: q[1], seg: 12, color: '#e8ddc4' });
      K.cyl(g, { r: 8, h: 2, x: q[0], y: 132, z: q[1], seg: 12, color: '#efe4ca' });
      K.cross(g, { s: 3.6, x: q[0], y: 142, z: q[1], color: '#d9c9a4' });
    });

    // 四向山墙
    [[0, 92, 0], [0, -92, Math.PI], [92, 0, Math.PI / 2], [-92, 0, -Math.PI / 2]].forEach(function (d) {
      K.prism(g, { w: 54, h: 40, d: 26, x: d[0], y: 78, z: d[1], ry: d[2], color: brick });
      K.arch(g, { w: 24, h: 34, depth: 2.5, x: d[0], y: 16, z: d[1], ry: d[2], color: '#5a342e' });
      K.arch(g, { w: 32, h: 42, depth: 1.4, x: d[0], y: 12, z: d[1], ry: d[2], color: '#c8b7a3' });
      // 山墙拱形浮雕
      [-1, 1].forEach(function (s) {
        const c = Math.cos(d[2]), sn = Math.sin(d[2]);
        K.arch(g, { w: 7, h: 15, depth: 1.2, x: d[0] + s * 12 * c + 13.2 * sn, y: 88, z: d[1] - s * 12 * sn + 13.2 * c, ry: d[2], color: '#e0d3b8' });
      });
    });

    // 前侧钟楼
    K.box(g, { w: 28, h: 150, d: 28, x: 64, y: 75, z: 84, color: brick });
    K.box(g, { w: 32, h: 5, d: 32, x: 64, y: 152, z: 84, color: trim });
    K.cyl(g, { r: 13, h: 22, x: 64, y: 166, z: 84, seg: 8, color: trim });
    K.cone(g, { r: 15, h: 36, x: 64, y: 195, z: 84, seg: 8, color: '#6d3a34' });
    K.onion(g, { r: 9, h: 18, x: 64, y: 213, z: 84, seg: 10, color: green });
    K.cross(g, { s: 3.5, x: 64, y: 230, z: 84, color: '#d9c9a4' });
    // 钟楼窗与角柱
    [40, 90].forEach(function (y) {
      K.arch(g, { w: 7, h: 16, depth: 1.2, x: 64, y: y, z: 98.2, color: '#5a342e' });
    });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 3, h: 140, d: 3, x: 64 + s * 12, y: 72, z: 99, color: '#a86150' });
    });

    // 红砖墙白色装饰带与窗
    [40, 78, 108].forEach(function (y) {
      K.box(g, { w: 66, h: 3, d: 66, y: y, color: '#e0d3b8' });
    });
    K.windows(g, { w: 54, h: 40, cols: 4, rows: 3, y: 58, z: 33, color: '#4e3a31' });
    K.windows(g, { w: 54, h: 40, cols: 4, rows: 3, y: 58, z: -33, color: '#4e3a31', ry: Math.PI });
    // 侧面窗框
    [-1, 1].forEach(function (s) {
      [48, 84].forEach(function (y) {
        K.arch(g, { w: 6, h: 13, depth: 1.2, x: s * 33.4, y: y, z: 0, ry: s * Math.PI / 2, color: '#e0d3b8' });
      });
    });
    return g;
  };
})();
