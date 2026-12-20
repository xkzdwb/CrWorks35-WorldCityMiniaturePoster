/* Elizabeth Tower (Big Ben) — London。参考：https://en.wikipedia.org/wiki/Big_Ben ; https://commons.wikimedia.org/wiki/Category:Elizabeth_Tower */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.clockTower = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#C8BEA7';
    const stone2 = '#B7AC93';
    const stone3 = '#D9CFB9';
    const gold = '#C9A24A';
    const dark = '#43403A';
    const lead = '#5A554C';

    // ---- 基座：三级台基、门前台阶、尖拱门廊与角部壁柱
    K.box(g, { w: 88, h: 5, d: 88, y: 2.5, color: stone2 });
    K.box(g, { w: 78, h: 36, d: 78, y: 24, color: stone });
    K.box(g, { w: 84, h: 5, d: 84, y: 44.5, color: stone3 });
    K.stairs(g, { steps: 4, w: 40, rise: 3, run: 5.5, z: 41, color: stone2 });
    K.arch(g, { w: 26, h: 36, depth: 1.4, y: 6, z: 38.6, color: stone3 });
    K.arch(g, { w: 21, h: 32, depth: 2.2, y: 6, z: 38.6, color: dark });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 7, h: 36, d: 7, x: s[0] * 36, y: 24, z: s[1] * 36, color: stone2 });
    });

    // ---- 塔身：四角扶壁、腰线、双排哥特尖窗
    K.box(g, { w: 64, h: 190, d: 64, y: 141, color: stone });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 8, h: 190, d: 8, x: s[0] * 30, y: 141, z: s[1] * 30, color: stone2 });
      K.box(g, { w: 11, h: 4, d: 11, x: s[0] * 30, y: 234, z: s[1] * 30, color: stone3 });
    });
    [70, 110, 150, 190, 228].forEach(function (y) {
      K.box(g, { w: 68, h: 4, d: 68, y: y, color: stone2 });
    });
    // 尖拱窗：石框 + 深色窗芯 + 竖棂
    function lancet(x, y, z, ry, w, h) {
      K.arch(g, { w: w + 4, h: h + 3, depth: 1.4, x: x, y: y, z: z, ry: ry, color: stone3 });
      K.arch(g, { w: w, h: h, depth: 2.4, x: x, y: y, z: z, ry: ry, color: dark });
      K.box(g, { w: 1.6, h: h * 0.72, d: 2.8, x: x, y: y + h * 0.33, z: z, ry: ry, color: stone3 });
      K.box(g, { w: w + 6, h: 2.2, d: 3, x: x, y: y - 1, z: z, ry: ry, color: stone2 });
    }
    [106, 166].forEach(function (y) {
      lancet(0, y, 32.4, 0, 12, 34);
      lancet(0, y, -32.4, Math.PI, 12, 34);
      lancet(32.4, y, 0, Math.PI / 2, 12, 34);
      lancet(-32.4, y, 0, -Math.PI / 2, 12, 34);
    });
    // 正面大窗（钟层下的玫瑰窗位）
    K.arch(g, { w: 20, h: 46, depth: 1.6, y: 184, z: 32.4, color: stone3 });
    K.arch(g, { w: 15, h: 40, depth: 2.4, y: 184, z: 32.4, color: dark });
    K.box(g, { w: 2, h: 30, d: 2.8, y: 200, z: 32.4, color: stone3 });

    // ---- 钟层：四面钟盘、刻度、指针与角部小尖塔
    K.box(g, { w: 82, h: 54, d: 82, y: 263, color: stone });
    K.box(g, { w: 88, h: 4, d: 88, y: 238, color: stone2 });
    K.box(g, { w: 88, h: 5, d: 88, y: 288, color: stone2 });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 9, h: 54, d: 9, x: s[0] * 39, y: 263, z: s[1] * 39, color: stone2 });
    });
    const faces = [
      { x: 0, z: 41.6, rx: Math.PI / 2, ry: 0 },
      { x: 0, z: -41.6, rx: Math.PI / 2, ry: Math.PI },
      { x: 41.6, z: 0, rx: 0, rz: Math.PI / 2, ry: Math.PI / 2 },
      { x: -41.6, z: 0, rx: 0, rz: Math.PI / 2, ry: -Math.PI / 2 }
    ];
    faces.forEach(function (f) {
      K.cyl(g, { r: 27, h: 2.4, x: f.x, y: 261, z: f.z, rx: f.rx, rz: f.rz, color: '#F4EEDC', seg: 28 });
      K.torus(g, { R: 27.5, r: 2.6, x: f.x, y: 261, z: f.z, ry: f.ry, color: gold, seg: 8, seg2: 30 });
      // 8 个钟点刻度
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * Math.PI * 2;
        const lx = Math.sin(a) * 22, lz = Math.cos(a) * 22;
        if (f.ry === 0 || f.ry === Math.PI) {
          K.box(g, { w: 2.2, h: 4, d: 1.2, x: lx, y: 261 + lz, z: f.z + (f.ry === 0 ? 1.2 : -1.2), color: dark });
        } else {
          K.box(g, { w: 1.2, h: 4, d: 2.2, x: f.x + (f.ry > 0 ? 1.2 : -1.2), y: 261 + lz, z: lx, color: dark });
        }
      }
      const dir = f.ry === 0 ? 1 : f.ry === Math.PI ? -1 : 0;
      if (dir) {
        K.beam(g, { a: [0, 261, f.z + dir * 1.6], b: [6, 277, f.z + dir * 1.6], r: 1.5, color: dark, seg: 4 });
        K.beam(g, { a: [0, 261, f.z + dir * 1.6], b: [-9, 269, f.z + dir * 1.6], r: 1.8, color: dark, seg: 4 });
      }
    });
    // 钟层四角的哥特小尖塔
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.box(g, { w: 8, h: 22, d: 8, x: s[0] * 42, y: 300, z: s[1] * 42, color: stone });
      K.cone(g, { r: 5, h: 22, x: s[0] * 42, y: 322, z: s[1] * 42, seg: 4, color: lead });
    });

    // ---- 钟楼（belfry）与铁铸尖顶
    K.box(g, { w: 74, h: 40, d: 74, y: 310, color: stone });
    K.box(g, { w: 80, h: 4, d: 80, y: 292, color: stone2 });
    [0, Math.PI, Math.PI / 2, -Math.PI / 2].forEach(function (ry, i) {
      const x = i < 2 ? 0 : (i === 2 ? 37.4 : -37.4);
      const z = i < 2 ? (i === 0 ? 37.4 : -37.4) : 0;
      [-13, 13].forEach(function (off) {
        const ox = i < 2 ? off : 0, oz = i < 2 ? 0 : off;
        K.arch(g, { w: 16, h: 32, depth: 2.4, x: x + ox, y: 294, z: z + oz, ry: ry, color: dark });
        K.box(g, { w: 1.4, h: 20, d: 2.6, x: x + ox, y: 310, z: z + oz, ry: ry, color: stone2 });
      });
    });
    K.cornice(g, { w: 82, d: 82, y: 330, color: stone2, trim: stone3 });
    K.pyramid(g, { w: 84, d: 84, h: 62, y: 333, color: lead });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.cone(g, { r: 4.5, h: 22, x: s[0] * 35, y: 333, z: s[1] * 35, seg: 5, color: '#4A463F' });
      K.box(g, { w: 2, h: 30, d: 2, x: s[0] * 20, y: 350, z: s[1] * 20, rz: s[0] * 0.18, rx: s[1] * -0.18, color: '#4A463F' });
    });
    K.cyl(g, { r: 2.4, h: 26, y: 404, seg: 8, color: gold });
    K.sphere(g, { r: 4, y: 419, seg: 10, seg2: 8, color: gold });
    K.cyl(g, { rt: 0, rb: 3, h: 12, y: 429, seg: 6, color: gold });

    // ---- 议会外墙：西侧翼楼、扶壁、窗与角塔
    K.box(g, { w: 172, h: 60, d: 56, x: -136, y: 30, z: -8, color: stone });
    K.box(g, { w: 178, h: 4, d: 60, x: -136, y: 61, color: stone2 });
    for (let i = 0; i < 6; i++) {
      const x = -212 + i * 30;
      K.box(g, { w: 5, h: 60, d: 4, x: x, y: 30, z: 21, color: stone2 });
      for (let r = 0; r < 2; r++) {
        K.box(g, { w: 9, h: 14, d: 1.5, x: x + 15, y: 20 + r * 22, z: 21.5, color: dark });
        K.box(g, { w: 11, h: 2, d: 2.2, x: x + 15, y: 27 + r * 22, z: 21.8, color: stone3 });
      }
    }
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 8, h: 7, d: 8, x: -218 + i * 20, y: 66, z: 18, color: stone2 });
    }
    K.cyl(g, { r: 9, h: 74, x: -228, y: 38, z: -8, seg: 10, color: stone });
    K.cone(g, { r: 10, h: 18, x: -228, y: 84, z: -8, seg: 8, color: lead });
    [46, 62].forEach(function (y) {
      K.box(g, { w: 3, h: 8, d: 1.4, x: -228, y: y, z: 1, color: dark });
    });
    K.box(g, { w: 4, h: 12, d: 4, x: -228, y: 96, z: -8, color: gold });

    // ---- 街灯与栏杆（周边小体量）
    [-30, 30, 70].forEach(function (x) {
      K.cyl(g, { r: 1.4, h: 24, x: x, y: 12, z: 48, seg: 6, color: dark });
      K.box(g, { w: 5, h: 6, d: 5, x: x, y: 27, z: 48, color: '#E8D9AE', emissive: '#E8D9AE', emissiveIntensity: 0.45 });
      K.cone(g, { r: 3.6, h: 4, x: x, y: 32, z: 48, seg: 6, color: dark });
    });
    K.railing(g, { w: 120, h: 10, y: 0, z: 56, color: '#4B4A45', posts: 9 });

    return g;
  };
})();
