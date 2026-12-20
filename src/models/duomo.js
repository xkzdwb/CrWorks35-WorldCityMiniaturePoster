/* 米兰大教堂 — 米兰。参考：https://en.wikipedia.org/wiki/Milan_Cathedral ，https://www.duomomilano.it/
 * 意大利哥特式：白色大理石、尖券、中央尖塔与屋顶尖塔林（138 座小尖塔）。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.duomo = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const marble = p.body || '#E0D4C0';
    const shade = p.body2 || '#9A8F7E';
    const trim = p.accent || '#B45A45';
    const dark = '#4a4238';

    // 基座与正面台阶
    K.box(g, { w: 168, h: 6, d: 250, y: 3, color: '#cfc3ae' });
    K.box(g, { w: 156, h: 5, d: 238, y: 8.5, color: '#d9cdb9' });
    K.stairs(g, { steps: 7, w: 120, rise: 1.8, run: 3.4, z: 126, color: '#d8ccb8' });

    // 中殿与侧廊
    K.box(g, { w: 148, h: 96, d: 232, y: 48, color: marble });
    K.box(g, { w: 34, h: 62, d: 232, x: -82, y: 31, color: '#d5c8b4' });
    K.box(g, { w: 34, h: 62, d: 232, x: 82, y: 31, color: '#d5c8b4' });
    [-82, 82].forEach(function (x) {
      K.box(g, { w: 38, h: 4, d: 232, x: x, y: 62, color: shade });
    });
    [-1, 1].forEach(function (s) {
      [-80, -30, 20, 70].forEach(function (z) {
        K.arch(g, { w: 12, h: 22, depth: 1.6, x: s * 99.2, y: 22, z: z, ry: s * Math.PI / 2, color: '#6b5a49' });
      });
      // 侧廊尖拱高窗与窗台
      for (let i = 0; i < 3; i++) {
        const z = -60 + i * 55;
        K.arch(g, { w: 10, h: 26, depth: 1.4, x: s * 99.4, y: 42, z: z, ry: s * Math.PI / 2, color: '#6b5a49' });
        K.box(g, { w: 2, h: 3, d: 14, x: s * 99.9, y: 68, z: z, color: '#efe6d4' });
      }
    });
    // 陡峭的三角屋顶（脊线沿 z）
    K.prism(g, { w: 150, h: 46, d: 232, y: 96, color: '#b9ad99' });
    // 后殿
    K.cyl(g, { r: 56, h: 82, y: 41, z: -122, seg: 16, color: marble });
    K.dome(g, { r: 56, h: 34, y: 82, z: -122, seg: 16, color: '#b9ad99' });
    // 后殿放射扶壁
    for (let i = 0; i < 6; i++) {
      const a = (0.75 + i * 0.25) * Math.PI;
      K.box(g, { w: 8, h: 52, d: 8, x: Math.cos(a) * 60, y: 26, z: -122 + Math.sin(a) * 60, ry: -a, color: '#d7cbb6' });
    }

    // 正立面
    K.box(g, { w: 176, h: 126, d: 15, y: 63, z: 118, color: marble });
    K.prism(g, { w: 176, h: 52, d: 13, y: 126, z: 118, color: marble });
    // 玫瑰窗 + 石棂
    K.torus(g, { R: 19, r: 3.2, y: 96, z: 126, seg: 8, seg2: 36, color: trim });
    K.cyl(g, { r: 17, h: 2, y: 96, z: 126.5, seg: 24, rx: Math.PI / 2, color: '#6c5a49' });
    K.torus(g, { R: 10, r: 1.2, y: 96, z: 127, seg: 6, seg2: 24, color: '#efe6d4' });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      K.beam(g, { a: [0, 96, 127], b: [Math.cos(a) * 16, 96 + Math.sin(a) * 16, 127], r: 0.9, color: '#efe6d4', seg: 4 });
    }
    // 三座大门（外包尖拱）
    [-46, 0, 46].forEach(function (x, i) {
      const w = i === 1 ? 26 : 20, h = i === 1 ? 44 : 34;
      K.arch(g, { w: w, h: h, depth: 3, x: x, y: 6, z: 126.5, color: dark });
      K.arch(g, { w: w + 7, h: h + 8, depth: 1.4, x: x, y: 4, z: 125.8, color: '#cbbda6' });
    });
    [-23, 23].forEach(function (x) {
      K.cyl(g, { r: 3, h: 46, x: x, y: 25, z: 127.4, seg: 8, color: '#efe6d4' });
    });
    // 立面壁柱
    [-70, -23, 23, 70].forEach(function (x) {
      K.cyl(g, { r: 4.5, h: 110, x: x, y: 58, z: 128, seg: 8, color: '#efe6d4' });
      K.box(g, { w: 13, h: 5, d: 10, x: x, y: 114, z: 128, color: '#efe6d4' });
    });

    // 飞扶壁 + 扶壁尖塔
    for (let i = 0; i < 6; i++) {
      const z = -92 + i * 38;
      [-1, 1].forEach(function (s) {
        K.beam(g, { a: [s * 78, 30, z], b: [s * 92, 62, z], r: 3.4, color: '#cfc3ae', seg: 5 });
        K.beam(g, { a: [s * 80, 44, z], b: [s * 96, 74, z], r: 2.2, color: '#d7cbb6', seg: 5 });
        K.box(g, { w: 7, h: 58, d: 7, x: s * 93, y: 29, z: z, color: '#d7cbb6' });
        K.cyl(g, { r: 3.2, h: 22, x: s * 93, y: 69, z: z, seg: 6, color: '#efe7d8' });
        K.cone(g, { r: 4.6, h: 14, x: s * 93, y: 87, z: z, seg: 6, color: '#efe7d8' });
      });
    }

    // 屋顶尖塔林
    for (let i = 0; i < 6; i++) {
      const z = -100 + i * 40;
      [-1, 1].forEach(function (s) {
        const h = 92 + (i % 3) * 16;
        K.cyl(g, { r: 4.6, h: h, x: s * 70, y: 120 + h / 2, z: z, seg: 6, color: '#efe7d8' });
        K.cone(g, { r: 6.2, h: 26, x: s * 70, y: 120 + h + 13, z: z, seg: 6, color: '#efe7d8' });
        K.sphere(g, { r: 2.2, x: s * 70, y: 120 + h + 27, z: z, color: '#c9a227', seg: 5, seg2: 4 });
      });
    }
    // 屋脊小尖饰
    for (let i = 0; i < 4; i++) {
      const z = -90 + i * 58;
      K.cyl(g, { r: 2.6, h: 20, y: 152, z: z, seg: 5, color: '#efe7d8' });
      K.cone(g, { r: 3.6, h: 14, y: 168, z: z, seg: 5, color: '#efe7d8' });
    }
    // 立面两侧小尖塔
    [-84, -60, 60, 84].forEach(function (x) {
      K.cyl(g, { r: 4, h: 54, x: x, y: 150, z: 112, seg: 6, color: '#efe7d8' });
      K.cone(g, { r: 5.4, h: 20, x: x, y: 187, z: 112, seg: 6, color: '#efe7d8' });
      K.sphere(g, { r: 2, x: x, y: 200, z: 112, color: '#c9a227', seg: 5, seg2: 4 });
    });

    // 中央穹顶塔（最高点约 330）
    K.cyl(g, { r: 20, h: 56, y: 150, seg: 8, color: '#e6dcc9' });
    K.cyl(g, { r: 15, h: 10, y: 183, seg: 8, color: trim });
    // 穹顶塔采光亭小柱廊
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.cyl(g, { r: 1.8, h: 18, x: Math.cos(a) * 15, y: 189, z: Math.sin(a) * 15, seg: 6, color: '#efe7d8' });
    }
    K.cyl(g, { r: 17, h: 3, y: 199, seg: 8, color: '#efe7d8' });
    K.cone(g, { r: 22, h: 128, y: 253, seg: 8, color: '#e6dcc9' });
    K.cross(g, { s: 5, y: 316, color: '#d8cbb4' });

    // 正面窗
    K.windows(g, { w: 120, h: 40, cols: 7, rows: 2, x: 0, y: 62, z: 126.6, color: '#7b6a56' });
    return g;
  };
})();
