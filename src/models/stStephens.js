/* 圣斯特凡大教堂 — 维也纳。参考：https://en.wikipedia.org/wiki/St._Stephen%27s_Cathedral,_Vienna ，https://www.stephanskirche.at/
 * 哥特式大教堂：彩色菱形瓦屋顶、南塔尖顶（136m）、北塔文艺复兴顶与大西门。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.stStephens = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E8DCC3';
    const shade = p.body2 || '#A8B09A';
    const roofDark = '#4f4b44';
    const tiles = ['#d8b84a', '#a24a3a', '#e8e2d0', '#4e7a66', '#3f3c36'];

    // 基座与西立面台阶
    K.box(g, { w: 132, h: 5, d: 220, y: 2.5, color: '#cfc1a5' });
    K.stairs(g, { steps: 6, w: 70, rise: 1.8, run: 3.2, z: 117, color: '#d3c6ab' });

    // 中殿与陡峭屋顶
    K.box(g, { w: 108, h: 86, d: 200, y: 43, color: stone });
    K.prism(g, { w: 112, h: 64, d: 200, y: 86, color: roofDark });
    // 彩色菱形瓦（两面坡各三排）
    const halfW = 56, rise = 64, ang = Math.atan2(rise, halfW);
    [-1, 1].forEach(function (s) {
      for (let r = 0; r < 3; r++) {
        const t = 0.2 + r * 0.3;
        for (let c = 0; c < 7; c++) {
          K.box(g, {
            w: 13, h: 2.4, d: 12,
            x: s * (halfW * (1 - t) + 1.5), y: 87 + rise * t + 1.5, z: -84 + c * 28,
            rz: -s * ang, color: tiles[(r + c) % tiles.length]
          });
        }
      }
    });
    // 屋脊彩瓦
    for (let c = 0; c < 7; c++) {
      K.box(g, { w: 8, h: 3, d: 24, y: 151, z: -84 + c * 28, color: c % 2 ? '#c9a227' : '#8f3f34' });
    }
    // 屋脊小尖饰
    for (let c = 0; c < 6; c++) {
      K.cyl(g, { r: 2.2, h: 14, y: 159, z: -76 + c * 30, seg: 5, color: '#d3c6ab' });
      K.cone(g, { r: 3.2, h: 10, y: 171, z: -76 + c * 30, seg: 5, color: '#5a564e' });
    }

    // 南塔（高塔，约 400）
    K.box(g, { w: 32, h: 190, d: 32, x: 62, y: 95, z: 34, color: stone });
    K.cyl(g, { r: 17, h: 62, x: 62, y: 221, z: 34, seg: 8, color: stone });
    K.cyl(g, { r: 19, h: 4, x: 62, y: 254, z: 34, seg: 8, color: '#cfc1a5' });
    K.cone(g, { r: 19, h: 110, x: 62, y: 309, z: 34, seg: 8, color: '#5a564e' });
    K.sphere(g, { r: 4, x: 62, y: 368, z: 34, color: '#c9a227', metal: 0.5, rough: 0.35, seg: 6, seg2: 5 });
    K.cross(g, { s: 4, x: 62, y: 372, z: 34, color: '#d8cbaa' });
    // 塔顶四角小尖塔
    [[-14, -14], [14, -14], [-14, 14], [14, 14]].forEach(function (q) {
      K.cone(g, { r: 4, h: 24, x: 62 + q[0], y: 260, z: 34 + q[1], seg: 6, color: '#5a564e' });
    });
    // 南塔钟面与竖向窗
    K.torus(g, { R: 7, r: 1.7, x: 62, y: 162, z: 50.3, seg: 6, seg2: 20, color: '#6b6457' });
    K.cyl(g, { r: 6, h: 1.4, x: 62, y: 162, z: 50.3, rx: Math.PI / 2, seg: 16, color: '#e2ddcf' });
    K.box(g, { w: 1, h: 4.5, d: 0.8, x: 62, y: 164, z: 51, color: '#4b4137' });
    [92, 126].forEach(function (y) {
      K.arch(g, { w: 7, h: 16, depth: 1.3, x: 62, y: y, z: 50.4, color: '#4a3e33' });
    });

    // 北塔（较矮，文艺复兴绿顶）
    K.box(g, { w: 28, h: 140, d: 28, x: -62, y: 70, z: 34, color: stone });
    K.cyl(g, { r: 13, h: 24, x: -62, y: 152, z: 34, seg: 8, color: stone });
    K.dome(g, { r: 15, h: 22, x: -62, y: 164, z: 34, seg: 12, color: '#4e7a66' });
    K.cyl(g, { r: 3, h: 14, x: -62, y: 186, z: 34, seg: 6, color: '#c9a227' });
    // 北塔钟亭小柱廊与拱窗
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      K.cyl(g, { r: 1.2, h: 18, x: -62 + Math.cos(a) * 10.5, y: 154, z: 34 + Math.sin(a) * 10.5, seg: 5, color: '#d3c6ab' });
    }
    [78, 112].forEach(function (y) {
      K.arch(g, { w: 6, h: 14, depth: 1.2, x: -62, y: y, z: 48.4, color: '#4a3e33' });
    });

    // 西立面
    K.box(g, { w: 124, h: 98, d: 16, y: 49, z: 108, color: stone });
    K.prism(g, { w: 124, h: 56, d: 14, y: 98, z: 108, color: stone });
    // 山墙彩色菱形瓦
    [[-36, 102], [-30, 118], [-22, 134], [36, 102], [30, 118], [22, 134]].forEach(function (q, i) {
      K.box(g, { w: 9, h: 9, d: 1.6, x: q[0], y: q[1], z: 116, rz: Math.PI / 4, color: tiles[i % tiles.length] });
    });
    // 大西门（多层尖拱）
    K.arch(g, { w: 34, h: 56, depth: 4, y: 4, z: 117, color: '#4a3e33' });
    K.arch(g, { w: 42, h: 64, depth: 1.4, y: 2, z: 116.3, color: '#d3c6ab' });
    K.arch(g, { w: 26, h: 46, depth: 1.2, y: 6, z: 117.6, color: '#6b5a45' });
    [-1, 1].forEach(function (s) {
      K.cyl(g, { r: 3, h: 40, x: s * 22, y: 24, z: 118.2, seg: 8, color: '#e2d5b9' });
    });
    K.torus(g, { R: 15, r: 2.6, y: 120, z: 117, seg: 6, seg2: 28, color: '#8f3f34' });
    K.cyl(g, { r: 13, h: 2, y: 120, z: 117.5, rx: Math.PI / 2, seg: 20, color: '#6b5a45' });
    // 立面雕像与壁龛
    [-48, -34, 34, 48].forEach(function (x) {
      K.arch(g, { w: 8, h: 18, depth: 1.2, x: x, y: 100, z: 116.6, color: '#6b5a45' });
      K.cyl(g, { r: 1.6, h: 8, x: x, y: 106, z: 117.4, seg: 5, color: '#efe4cb' });
      K.sphere(g, { r: 1.8, x: x, y: 112, z: 117.4, seg: 5, seg2: 4, color: '#efe4cb' });
    });
    // 立面双小塔
    [-50, 50].forEach(function (x) {
      K.cyl(g, { r: 7, h: 46, x: x, y: 122, z: 108, seg: 8, color: stone });
      K.cone(g, { r: 9, h: 30, x: x, y: 153, z: 108, seg: 8, color: '#5a564e' });
    });

    // 飞扶壁、尖顶饰与高窗
    for (let i = 0; i < 5; i++) {
      const z = -70 + i * 38;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 7, h: 60, d: 9, x: s * 58, y: 30, z: z, color: '#d3c6ab' });
        // 双层飞券
        K.beam(g, { a: [s * 64, 54, z], b: [s * 55, 84, z], r: 2.6, color: '#c9bda2', seg: 4 });
        K.beam(g, { a: [s * 64, 76, z], b: [s * 55, 96, z], r: 1.8, color: '#c9bda2', seg: 4 });
        // 扶壁尖顶
        K.cyl(g, { r: 3.2, h: 16, x: s * 58, y: 68, z: z, seg: 6, color: '#d3c6ab' });
        K.cone(g, { r: 4.4, h: 12, x: s * 58, y: 82, z: z, seg: 6, color: '#5a564e' });
        // 尖拱高窗与窗棂
        K.arch(g, { w: 9, h: 24, depth: 1.6, x: s * 54.4, y: 38, z: z + 12, ry: s * Math.PI / 2, color: '#4a3e33' });
        K.box(g, { w: 1.2, h: 20, d: 1.2, x: s * 54.9, y: 48, z: z + 12, color: '#d3c6ab' });
        K.box(g, { w: 2, h: 2.4, d: 12, x: s * 55.2, y: 60, z: z + 12, color: '#d3c6ab' });
      });
    }
    K.windows(g, { w: 90, h: 36, cols: 6, rows: 2, y: 62, z: 116.5, color: '#4a3e33' });
    return g;
  };
})();
