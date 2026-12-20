/* St Mark's Campanile — Venice。参考：https://en.wikipedia.org/wiki/St_Mark%27s_Campanile ; https://commons.wikimedia.org/wiki/Category:St_Mark%27s_Campanile */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.campanile = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const brick = p.body || '#C98F6B';
    const brickDark = '#A85C3E';
    const stone = '#EFE8D8';
    const green = '#5C8A70';
    const gold = '#C9A24A';
    const dark = '#3A2E27';
    const bw = 54, shaftH = 250, plinthH = 14;
    const shaftMid = plinthH + shaftH / 2;

    // 基座：三层收分石台、四角扶壁与正面台阶
    K.box(g, { w: bw + 24, h: 5, d: bw + 24, y: 2.5, color: '#A89680' });
    K.box(g, { w: bw + 16, h: plinthH - 5, d: bw + 16, y: 5 + (plinthH - 5) / 2, color: '#B3A28C' });
    K.box(g, { w: bw + 8, h: 4, d: bw + 8, y: plinthH + 2, color: '#C9B99E' });
    K.stairs(g, { steps: 5, w: 42, rise: 1.9, run: 3.1, z: (bw + 8) / 2, color: '#CBBB9F' });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 9, h: 24, d: 9, x: s[0] * (bw / 2 + 4), y: 18, z: s[1] * (bw / 2 + 4), color: '#BFAE94' });
      K.cone(g, { r: 5.5, h: 9, x: s[0] * (bw / 2 + 4), y: 34.5, z: s[1] * (bw / 2 + 4), seg: 4, color: '#C9B99E' });
    });
    // 底层三座拱门与门柱
    [[-15, 11, 20], [0, 15, 26], [15, 11, 20]].forEach(function (d) {
      K.arch(g, { w: d[1], h: d[2], depth: 2.4, x: d[0], y: 18, z: bw / 2 + 0.8, color: dark });
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 2.4, h: d[2] * 0.8, d: 2.4, x: d[0] + s * (d[1] / 2 + 2), y: 18 + d[2] * 0.4, z: bw / 2 + 2, color: '#D8C5A8' });
      });
    });

    K.box(g, { w: bw, h: shaftH, d: bw, y: shaftMid, color: brick });

    // 砖塔立面的竖向壁柱，缩略图上靠它读出砖红色方塔
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        K.box(g, { w: 6, h: shaftH, d: 6, x: sx * (bw / 2 - 1), y: shaftMid, z: sz * (bw / 2 - 1), color: brickDark });
      });
    });
    [-13, 13].forEach(function (x) {
      K.box(g, { w: 4, h: shaftH, d: 2, x: x, y: shaftMid, z: bw / 2 + 0.4, color: brickDark });
      K.box(g, { w: 4, h: shaftH, d: 2, x: x, y: shaftMid, z: -bw / 2 - 0.4, color: brickDark });
    });
    [-13, 13].forEach(function (z) {
      K.box(g, { w: 2, h: shaftH, d: 4, x: bw / 2 + 0.4, y: shaftMid, z: z, color: brickDark });
      K.box(g, { w: 2, h: shaftH, d: 4, x: -bw / 2 - 0.4, y: shaftMid, z: z, color: brickDark });
    });

    [70, 132, 196, 244].forEach(function (y) {
      K.box(g, { w: bw + 4, h: 4, d: bw + 4, y: y, color: '#D8C5A8' });
    });

    [58, 130, 208].forEach(function (y) {
      [-11, 11].forEach(function (x) {
        K.box(g, { w: 6, h: 15, d: 1.6, x: x, y: y, z: bw / 2 + 0.8, color: dark });
        K.box(g, { w: 6, h: 15, d: 1.6, x: x, y: y, z: -bw / 2 - 0.8, color: dark });
      });
      [-11, 11].forEach(function (z) {
        K.box(g, { w: 1.6, h: 15, d: 6, x: bw / 2 + 0.8, y: y, z: z, color: dark });
        K.box(g, { w: 1.6, h: 15, d: 6, x: -bw / 2 - 0.8, y: y, z: z, color: dark });
      });
    });

    // 砖墙上的窄拱壁龛（两层）
    [-1, 1].forEach(function (s) {
      [92, 164].forEach(function (y) {
        [-1, 1].forEach(function (u) {
          K.arch(g, { w: 7, h: 15, depth: 1.6, x: u * 13, y: y, z: s * (bw / 2 + 0.9), ry: s > 0 ? 0 : Math.PI, color: dark });
        });
      });
    });

    // 白色钟亭
    const belY = plinthH + shaftH;
    K.box(g, { w: 64, h: 4, d: 64, y: belY - 2, color: '#E3D9C6' });
    K.box(g, { w: 60, h: 54, d: 60, y: belY + 27, color: stone });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 8, h: 54, d: 8, x: s[0] * 26, y: belY + 27, z: s[1] * 26, color: '#DCD2BE' });
    });
    K.arch(g, { w: 28, h: 40, depth: 3, y: belY + 8, z: 30.4, color: dark });
    K.arch(g, { w: 28, h: 40, depth: 3, y: belY + 8, z: -30.4, ry: Math.PI, color: dark });
    K.arch(g, { w: 28, h: 40, depth: 3, x: 30.4, y: belY + 8, ry: Math.PI / 2, color: dark });
    K.arch(g, { w: 28, h: 40, depth: 3, x: -30.4, y: belY + 8, ry: -Math.PI / 2, color: dark });
    // 钟亭拱窗外框
    [[0, 32, 0], [0, -32, 0], [32, 0, Math.PI / 2], [-32, 0, Math.PI / 2]].forEach(function (d) {
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 3, h: 42, d: 3, x: d[0] + (d[2] ? 0 : s * 16), y: belY + 8 + 20, z: d[1] + (d[2] ? s * 16 : 0), color: '#D8CDB8' });
      });
    });
    // 钟亭外廊：楼板 + 栏杆
    K.box(g, { w: 74, h: 4, d: 74, y: belY + 2, color: '#E3D9C6' });
    K.railing(g, { w: 70, h: 8, posts: 5, y: belY + 4, z: 36, color: stone, rail: '#D8CDB8' });
    K.railing(g, { w: 70, h: 8, posts: 5, y: belY + 4, z: -36, color: stone, rail: '#D8CDB8' });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 2, h: 1.4, d: 70, x: s * 36, y: belY + 12, color: '#D8CDB8' });
      K.box(g, { w: 1.8, h: 1.2, d: 70, x: s * 36, y: belY + 7, color: '#D8CDB8' });
      for (let i = -2; i <= 2; i++) {
        K.box(g, { w: 1.8, h: 8, d: 1.8, x: s * 36, y: belY + 8, z: i * 15, color: stone });
      }
    });

    K.box(g, { w: 68, h: 6, d: 68, y: belY + 57, color: '#E3D9C6' });
    K.box(g, { w: 62, h: 16, d: 62, y: belY + 65, color: stone });
    [0, 1, 2, 3].forEach(function (i) {
      const a = Math.PI / 2 * i;
      K.box(g, { w: 8, h: 11, d: 2, x: Math.cos(a) * 31, y: belY + 65, z: Math.sin(a) * 31, ry: -a, color: dark });
    });
    // 钟亭顶四角小尖塔
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.cyl(g, { r: 3, h: 16, x: s[0] * 35, y: belY + 78, z: s[1] * 35, seg: 6, color: stone });
      K.cone(g, { r: 4.2, h: 14, x: s[0] * 35, y: belY + 93, z: s[1] * 35, seg: 6, color: stone });
    });

    // 绿色锥顶 + 金天使
    K.pyramid(g, { w: 62, d: 62, h: 58, y: belY + 73, color: green });
    // 锥顶棱线
    [[-22, -22], [-22, 22], [22, -22], [22, 22]].forEach(function (q) {
      K.beam(g, { a: [q[0], belY + 73, q[1]], b: [0, belY + 131, 0], r: 1.2, color: '#4a7560', seg: 4 });
      K.sphere(g, { r: 2, x: q[0], y: belY + 73, z: q[1], color: gold, seg: 6, seg2: 4 });
    });
    K.cyl(g, { rt: 2, rb: 5.5, h: 17, y: belY + 139.5, color: gold, seg: 8 });
    K.sphere(g, { r: 3.6, y: belY + 155, color: gold, seg: 10, seg2: 8 });
    K.box(g, { w: 14, h: 8, d: 1.6, x: 6, y: belY + 147, rz: 0.55, color: gold });
    K.box(g, { w: 14, h: 8, d: 1.6, x: -6, y: belY + 147, rz: -0.55, color: gold });

    return g;
  };
})();
