/* Brandenburg Gate — Berlin。参考：https://en.wikipedia.org/wiki/Brandenburg_Gate ; https://www.visitberlin.de/en/brandenburg-gate */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.brandenburgGate = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#C9C2B2';
    const stone2 = '#B7AF9C';
    const stone3 = '#DCD5C5';
    const gold = '#C9A24A';
    const dark = '#4A463D';

    // ---- 台基与台阶
    K.box(g, { w: 330, h: 4, d: 92, y: 2, color: stone2 });
    K.box(g, { w: 310, h: 4, d: 80, y: 6, color: stone });
    K.stairs(g, { steps: 4, w: 190, rise: 2.4, run: 6, z: 44, color: stone2 });

    // ---- 前后两排各六根多立克柱，中间五条通道
    const xs = [-110, -66, -22, 22, 66, 110];
    [-22, 22].forEach(function (z) {
      xs.forEach(function (x) {
        K.box(g, { w: 23, h: 10, d: 23, x: x, y: 13, z: z, color: stone2 });
        K.cyl(g, { r: 9.2, h: 88, x: x, y: 62, z: z, seg: 14, color: stone, flat: false });
        K.cyl(g, { rt: 10.6, rb: 9.2, h: 5, x: x, y: 108.5, z: z, seg: 14, color: stone3, flat: false });
        K.box(g, { w: 23, h: 8, d: 23, x: x, y: 115, z: z, color: stone2 });
        // 凹槽：正面两道细线足够在缩略图上读出柱式
        [-2.6, 2.6].forEach(function (dx) {
          K.box(g, { w: 1.4, h: 80, d: 1.2, x: x + dx, y: 60, z: z + 8.6, color: stone2 });
        });
      });
    });

    // ---- 檐部：额枋、三陇板、檐壁浮雕、齿饰
    K.box(g, { w: 274, h: 16, d: 64, y: 127, color: stone });
    K.box(g, { w: 280, h: 9, d: 68, y: 139.5, color: stone2 });
    K.box(g, { w: 288, h: 6, d: 72, y: 147, color: stone3 });
    for (let i = 0; i < 12; i++) {
      K.box(g, { w: 6, h: 8, d: 2, x: -100 + i * 18, y: 127, z: 33, color: stone2 });
    }
    [-96, -64, -32, 0, 32, 64, 96].forEach(function (x) {
      K.box(g, { w: 20, h: 12, d: 1.8, x: x, y: 127, z: 33.4, color: stone3 });
    });
    for (let i = 0; i < 16; i++) {
      K.box(g, { w: 3.5, h: 3.5, d: 2, x: -130 + i * 17.4, y: 143, z: 36.5, color: stone3 });
    }

    // ---- 阁楼与铭文带
    K.box(g, { w: 252, h: 26, d: 48, y: 163, color: stone });
    K.box(g, { w: 258, h: 4, d: 52, y: 178, color: stone2 });
    K.box(g, { w: 210, h: 6, d: 1.6, y: 163, z: 24.5, color: stone3 });
    K.box(g, { w: 210, h: 6, d: 1.6, y: 163, z: -24.5, color: stone3 });

    // ---- 两侧翼楼：柱廊 + 窗 + 女儿墙雕像
    [-1, 1].forEach(function (side) {
      const bx = side * 182;
      K.box(g, { w: 78, h: 46, d: 44, x: bx, y: 29, z: -22, color: stone });
      K.box(g, { w: 84, h: 5, d: 48, x: bx, y: 54, color: stone2 });
      K.box(g, { w: 88, h: 3, d: 52, x: bx, y: 57.5, color: stone3 });
      [-28, -9.5, 9.5, 28].forEach(function (dx) {
        K.box(g, { w: 5, h: 38, d: 4, x: bx + dx, y: 27, z: 0, color: stone2 });
        K.box(g, { w: 7, h: 3, d: 5, x: bx + dx, y: 47, z: 0, color: stone3 });
      });
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          const wx = bx - 19 + c * 19;
          K.box(g, { w: 9, h: 12, d: 1.4, x: wx, y: 18 + r * 17, z: 0.6, color: dark });
          K.box(g, { w: 11, h: 2, d: 2, x: wx, y: 25 + r * 17, z: 0.9, color: stone3 });
        }
      }
      for (let i = 0; i < 5; i++) {
        K.box(g, { w: 8, h: 6, d: 8, x: bx - 30 + i * 15, y: 61, z: -22, color: stone2 });
      }
      [-24, 24].forEach(function (dx) {
        K.cyl(g, { rt: 1.6, rb: 3.4, h: 10, x: bx + dx, y: 68, z: -22, seg: 6, color: stone2 });
        K.sphere(g, { r: 2.4, x: bx + dx, y: 74, z: -22, seg: 7, seg2: 5, color: stone2 });
      });
    });

    // ---- 四马战车与胜利女神
    K.box(g, { w: 96, h: 6, d: 36, y: 181, color: stone2 });
    K.box(g, { w: 84, h: 4, d: 30, y: 186, color: stone3 });
    [-27, -9, 9, 27].forEach(function (x) {
      K.box(g, { w: 9, h: 13, d: 26, x: x, y: 195, z: 7, color: dark });
      K.box(g, { w: 7.5, h: 12, d: 11, x: x, y: 204, z: 16, rx: -0.35, color: dark });
      K.box(g, { w: 6, h: 6, d: 9, x: x, y: 210, z: 22, color: dark });
      K.box(g, { w: 2.2, h: 11, d: 2.2, x: x - 3, y: 186, z: 14, color: dark });
      K.box(g, { w: 2.2, h: 11, d: 2.2, x: x + 3, y: 186, z: 2, color: dark });
      K.box(g, { w: 2, h: 8, d: 2, x: x, y: 197, z: -7, rz: 0.4, color: dark });
    });
    K.box(g, { w: 30, h: 16, d: 16, x: 0, y: 197, z: -14, color: gold });
    K.torus(g, { R: 7.5, r: 2, x: -13, y: 188, z: -14, ry: Math.PI / 2, color: dark });
    K.torus(g, { R: 7.5, r: 2, x: 13, y: 188, z: -14, ry: Math.PI / 2, color: dark });
    K.cyl(g, { rt: 2.6, rb: 5.2, h: 22, x: 0, y: 216, z: -14, color: gold, seg: 8 });
    K.sphere(g, { r: 4, x: 0, y: 229, z: -14, color: gold, seg: 10, seg2: 8 });
    K.box(g, { w: 14, h: 9, d: 1.6, x: 8, y: 219, z: -14, rz: 0.62, color: gold });
    K.box(g, { w: 14, h: 9, d: 1.6, x: -8, y: 219, z: -14, rz: -0.62, color: gold });
    K.box(g, { w: 1.4, h: 24, d: 1.4, x: 0, y: 226, z: -14, color: dark });
    K.box(g, { w: 5, h: 10, d: 1.2, x: 3.4, y: 235, z: -14, rz: 0.5, color: gold });

    // ---- 门前灯柱
    [-150, 150].forEach(function (x) {
      [-38, 38].forEach(function (z) {
        K.cyl(g, { r: 2, h: 30, x: x, y: 15, z: z, seg: 8, color: dark });
        K.box(g, { w: 7, h: 8, d: 7, x: x, y: 34, z: z, color: '#EAD9A8', emissive: '#EAD9A8', emissiveIntensity: 0.4 });
        K.cone(g, { r: 5, h: 4, x: x, y: 40, z: z, seg: 6, color: dark });
      });
    });

    return g;
  };
})();
