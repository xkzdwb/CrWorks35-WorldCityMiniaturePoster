/* 圣家堂 — 巴塞罗那。参考：https://en.wikipedia.org/wiki/Sagrada_Fam%C3%ADlia ，https://sagradafamilia.org/
 * 高迪的加泰罗尼亚现代主义教堂：诞生立面三座门廊、四座锥形高塔、彩色尖顶。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.sagrada = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E6D6BB';
    const shade = p.body2 || '#A78C68';
    const red = p.accent || '#B5432E';
    const green = p.glass || '#6E8B7E';
    const gold = '#C9A227';
    const blue = '#4C6F8A';
    const dark = '#5b4a3a';

    // 基座与正面台阶
    K.box(g, { w: 170, h: 5, d: 210, y: 2.5, color: '#cbb596' });
    K.box(g, { w: 158, h: 4, d: 200, y: 6.5, color: '#d8c4a6' });
    K.stairs(g, { steps: 6, w: 54, rise: 1.8, run: 3, z: 121, color: '#d2bd9e' });

    // 中殿与后部体量
    K.box(g, { w: 132, h: 118, d: 190, y: 59, color: stone });
    K.prism(g, { w: 132, h: 40, d: 190, y: 118, color: '#b9a184' });
    K.box(g, { w: 150, h: 80, d: 40, y: 40, z: -100, color: shade });

    // 诞生立面：三座门廊（中间宽、两侧窄）
    [[-48, 34, 54], [0, 44, 66], [48, 34, 54]].forEach(function (d, i) {
      K.box(g, { w: d[1], h: d[2], d: 22, x: d[0], y: d[2] / 2, z: 108, color: stone });
      K.prism(g, { w: d[1], h: d[1] * 0.5, d: 20, x: d[0], y: d[2], z: 108, color: shade });
      K.arch(g, { w: d[1] * 0.55, h: d[2] * 0.5, depth: 3, x: d[0], y: 4, z: 120, color: dark });
      // 门廊多层尖拱
      K.arch(g, { w: d[1] * 0.8, h: d[2] * 0.46, depth: 2, x: d[0], y: 5, z: 120.8, color: '#c7b295' });
      K.arch(g, { w: d[1] * 0.44, h: d[2] * 0.38, depth: 1.6, x: d[0], y: 5, z: 121.4, color: '#8d735a' });
      // 门侧雕塑柱
      [-1, 1].forEach(function (s) {
        K.cyl(g, { r: 2, h: d[2] * 0.82, x: d[0] + s * (d[1] / 2 + 2.5), y: d[2] * 0.41, z: 121, seg: 6, color: '#d8c6a8' });
      });
      // 门楣雕塑群（葡萄串与圣像）
      [-6, 0, 6].forEach(function (u) {
        K.sphere(g, { r: 2.8, x: d[0] + u, y: d[2] * 0.56, z: 122, color: u === 0 ? gold : green, seg: 6, seg2: 5 });
      });
      [-1, 1].forEach(function (s) {
        K.cyl(g, { r: 1.5, h: 7, x: d[0] + s * (d[1] / 2 - 5), y: d[2] * 0.32, z: 122, seg: 5, color: '#efe0c4' });
        K.sphere(g, { r: 2.1, x: d[0] + s * (d[1] / 2 - 5), y: d[2] * 0.32 + 5, z: 122, seg: 6, seg2: 4, color: '#efe0c4' });
      });
    });
    // 立面雕塑感：葡萄串/叶片用小球与斜杆示意
    for (let i = 0; i < 10; i++) {
      const x = -56 + (i % 5) * 28, y = 70 + Math.floor(i / 5) * 26;
      K.sphere(g, { r: 3.2, x: x, y: y, z: 122, color: i % 2 ? green : gold, seg: 6, seg2: 5 });
    }

    // 四座诞生立面尖塔：竖向石肋 + 分层环带 + 镂空窗洞
    [-80, -48, 48, 80].forEach(function (x, i) {
      const h = 290 + (i === 1 || i === 2 ? 30 : 0);
      K.cyl(g, { rt: 9.5, rb: 17, h: h, x: x, y: 6 + h / 2, z: 96, seg: 8, color: stone });
      for (let b = 1; b < 4; b++) {
        K.cyl(g, { rt: 13.5, rb: 13.5, h: 3, x: x, y: 6 + h * b / 4, z: 96, seg: 8, color: shade });
      }
      // 四角石肋
      for (let j = 0; j < 4; j++) {
        const a = Math.PI / 4 + j * Math.PI / 2;
        K.beam(g, {
          a: [x + Math.cos(a) * 16.5, 8, 96 + Math.sin(a) * 16.5],
          b: [x + Math.cos(a) * 9.5, 6 + h - 2, 96 + Math.sin(a) * 9.5],
          r: 1.5, color: '#d5c2a4', seg: 4
        });
      }
      // 镂空分层：每层一圈窗洞
      [0.22, 0.48, 0.74].forEach(function (f) {
        const r = 17 - (17 - 9.5) * f;
        for (let j = 0; j < 4; j++) {
          const a = j * Math.PI / 2 + Math.PI / 4;
          K.box(g, { w: 3, h: 12, d: 2.2, x: x + Math.cos(a) * r, y: 6 + h * f, z: 96 + Math.sin(a) * r, ry: -a, color: dark });
        }
      });
      K.sphere(g, { r: 9, x: x, y: 6 + h + 4, z: 96, color: i % 2 ? green : red, seg: 8, seg2: 6 });
      K.cone(g, { r: 6.5, h: 18, x: x, y: 6 + h + 17, z: 96, seg: 8, color: gold });
      K.cross(g, { s: 3, x: x, y: 6 + h + 26, z: 96, color: gold });
    });

    // 后部两座尖塔（同样加石肋与环带）
    [-52, 52].forEach(function (x, i) {
      K.cyl(g, { rt: 9, rb: 16, h: 300, x: x, y: 4 + 150, z: -105, seg: 8, color: shade });
      for (let j = 0; j < 4; j++) {
        const a = Math.PI / 4 + j * Math.PI / 2;
        K.beam(g, { a: [x + Math.cos(a) * 15.5, 6, -105 + Math.sin(a) * 15.5], b: [x + Math.cos(a) * 9, 298, -105 + Math.sin(a) * 9], r: 1.4, color: '#b8a184', seg: 4 });
      }
      [90, 180, 260].forEach(function (y) {
        K.cyl(g, { r: 13, h: 2.6, x: x, y: y, z: -105, seg: 8, color: '#93805f' });
      });
      K.sphere(g, { r: 7, x: x, y: 310, z: -105, color: i ? blue : green, seg: 8, seg2: 6 });
      K.cone(g, { r: 5, h: 15, x: x, y: 321, z: -105, seg: 8, color: gold });
    });

    // 中央最高塔（约 430）
    K.cyl(g, { rt: 12, rb: 20, h: 210, y: 138, seg: 8, color: stone });
    K.cyl(g, { r: 14, h: 6, y: 245, seg: 8, color: shade });
    // 中央塔石肋、环带与窗洞
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 17, 38, Math.sin(a) * 17], b: [Math.cos(a) * 8, 236, Math.sin(a) * 8], r: 1.6, color: '#d5c2a4', seg: 4 });
    }
    [70, 120, 180, 220].forEach(function (y) {
      K.cyl(g, { r: 17 - (y - 70) * 0.04, h: 2.6, y: y, seg: 8, color: shade });
    });
    [95, 150, 205].forEach(function (y) {
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + Math.PI / 4;
        K.box(g, { w: 2.6, h: 12, d: 2, x: Math.cos(a) * 14.5, y: y, z: Math.sin(a) * 14.5, ry: -a, color: dark });
      }
    });
    // 中央塔基座四角小尖塔
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + i * Math.PI / 2;
      K.cyl(g, { r: 2.4, h: 14, x: Math.cos(a) * 23, y: 40, z: Math.sin(a) * 23, seg: 6, color: '#d5c2a4' });
      K.cone(g, { r: 3.4, h: 10, x: Math.cos(a) * 23, y: 52, z: Math.sin(a) * 23, seg: 6, color: gold });
    }
    K.cyl(g, { rt: 6, rb: 12, h: 120, y: 303, seg: 8, color: stone });
    K.sphere(g, { r: 8, y: 368, color: red, seg: 8, seg2: 6 });
    K.cone(g, { r: 6, h: 18, y: 384, seg: 8, color: gold });
    K.cross(g, { s: 6, y: 392, color: gold });

    // 中殿两侧尖拱彩窗
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 4; i++) {
        K.arch(g, { w: 9, h: 20, depth: 1.4, x: s * 66.4, y: 62, z: -60 + i * 42, ry: s * Math.PI / 2, color: '#7d6a52' });
        K.box(g, { w: 2, h: 2.2, d: 12, x: s * 66.9, y: 84, z: -60 + i * 42, color: '#d5c2a4' });
      }
    });
    // 彩窗
    K.windows(g, { w: 96, h: 46, cols: 5, rows: 3, y: 84, z: 100.5, color: '#7d6a52' });
    return g;
  };
})();
