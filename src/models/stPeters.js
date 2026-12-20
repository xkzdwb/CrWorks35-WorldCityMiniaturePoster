/* 圣彼得大教堂 — 梵蒂冈。参考：https://en.wikipedia.org/wiki/St._Peter%27s_Basilica ，https://www.basilicasanpietro.va/
 * 文艺复兴/巴洛克：拉丁十字平面、鼓座双柱、肋拱穹顶、门前环形柱廊。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.stPeters = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#D8C9A3';
    const shade = '#c9ba97';
    const gold = p.accent || '#B08D3F';
    const lead = '#8e918d';
    const dark = '#6f6455';

    // 拉丁十字主体
    K.box(g, { w: 180, h: 104, d: 230, y: 52, color: stone });
    K.box(g, { w: 44, h: 70, d: 210, x: -98, y: 35, color: shade });
    K.box(g, { w: 44, h: 70, d: 210, x: 98, y: 35, color: shade });
    [-1, 1].forEach(function (s) {
      [-80, -40, 0, 40, 80].forEach(function (z) {
        K.arch(g, { w: 13, h: 24, depth: 1.8, x: s * 120.2, y: 22, z: z, ry: s * Math.PI / 2, color: dark });
      });
    });
    // 正立面与山花
    K.box(g, { w: 196, h: 118, d: 16, y: 59, z: 118, color: stone });
    K.prism(g, { w: 196, h: 36, d: 14, y: 118, z: 118, color: stone });
    // 巨柱式柱廊
    [-78, -56, -34, 34, 56, 78].forEach(function (x) {
      K.cyl(g, { r: 6, h: 96, x: x, y: 52, z: 128, seg: 10, color: '#e5d7b4' });
      K.box(g, { w: 15, h: 5, d: 10, x: x, y: 100, z: 128, color: '#e9ddbf' });
    });
    // 中央祝福阳台与门
    K.box(g, { w: 46, h: 26, d: 10, y: 66, z: 130, color: '#cdbb92' });
    K.arch(g, { w: 30, h: 46, depth: 3, y: 8, z: 129, color: '#4f4438' });
    K.box(g, { w: 60, h: 4, d: 12, y: 80, z: 132, color: '#b7a680' });
    // 立面壁柱与窗
    K.windows(g, { w: 130, h: 34, cols: 8, rows: 2, y: 88, z: 127.2, color: dark });
    // 立面顶部栏杆与雕像
    K.railing(g, { w: 190, h: 7, posts: 8, y: 118, z: 126.5, color: '#d7c9a7', rail: '#c9b98f' });
    [-75, -45, -15, 15, 45, 75].forEach(function (x) {
      K.cyl(g, { r: 2.2, h: 9, x: x, y: 123, z: 122, seg: 6, color: '#efe4c8' });
      K.sphere(g, { r: 2.4, x: x, y: 129, z: 122, seg: 6, seg2: 4, color: '#efe4c8' });
    });
    // 正面台阶
    K.stairs(g, { steps: 7, w: 96, rise: 1.6, run: 3.1, z: 126, color: '#cfc1a0' });

    // 鼓座：环柱 + 鼓墙
    K.cyl(g, { r: 52, h: 48, y: 128, z: -8, seg: 32, color: stone });
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      K.cyl(g, { r: 3.2, h: 40, x: Math.cos(a) * 54, y: 128, z: -8 + Math.sin(a) * 54, seg: 6, color: '#e2d4b1' });
    }
    // 鼓座拱窗与窗台
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + Math.PI / 16;
      K.arch(g, { w: 5, h: 14, depth: 1.2, x: Math.cos(a) * 52.2, y: 112, z: -8 + Math.sin(a) * 52.2, ry: -a, color: '#6f6455' });
      K.box(g, { w: 7, h: 2, d: 2, x: Math.cos(a) * 52.8, y: 126, z: -8 + Math.sin(a) * 52.8, ry: -a, color: '#e2d4b1' });
    }
    K.cyl(g, { r: 50, h: 6, y: 151, z: -8, seg: 32, color: '#c9b98f' });

    // 肋拱穹顶 + 采光亭 + 十字架
    K.dome(g, { r: 52, h: 78, y: 154, z: -8, seg: 32, seg2: 18, color: lead });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      K.beam(g, {
        a: [Math.cos(a) * 50, 158, -8 + Math.sin(a) * 50],
        b: [Math.cos(a) * 9, 228, -8 + Math.sin(a) * 9],
        r: 2.2, color: '#a8aba5', seg: 5
      });
    }
    K.cyl(g, { r: 11, h: 24, y: 240, z: -8, seg: 12, color: '#d7c9a7' });
    // 采光亭小柱廊
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.cyl(g, { r: 1.3, h: 18, x: Math.cos(a) * 8.6, y: 242, z: -8 + Math.sin(a) * 8.6, seg: 6, color: '#efe4c8' });
    }
    K.cyl(g, { r: 10, h: 2.6, y: 252, z: -8, seg: 12, color: '#efe4c8' });
    K.dome(g, { r: 11, h: 12, y: 252, z: -8, seg: 12, color: lead });
    K.sphere(g, { r: 4, y: 266, z: -8, color: gold, metal: 0.4, rough: 0.4, seg: 8, seg2: 6 });
    K.cross(g, { s: 5, y: 270, z: -8, color: '#d8cba9' });

    // 后部两个半圆小穹顶
    [-46, 46].forEach(function (x) {
      K.cyl(g, { r: 20, h: 22, x: x, y: 112, z: -118, seg: 16, color: stone });
      K.dome(g, { r: 20, h: 22, x: x, y: 122, z: -118, seg: 16, color: lead });
      K.cyl(g, { r: 6, h: 6, x: x, y: 140, z: -118, seg: 10, color: '#d7c9a7' });
      K.sphere(g, { r: 2.2, x: x, y: 148, z: -118, color: gold, seg: 6, seg2: 4 });
    });
    // 后殿高窗
    for (let i = 0; i < 6; i++) {
      K.arch(g, { w: 7, h: 16, depth: 1.2, x: -50 + i * 20, y: 58, z: -116.2, ry: Math.PI, color: dark });
    }

    // 门前柱廊：两翼弧形柱列（双排柱 + 檐部）
    [-1, 1].forEach(function (s) {
      let prev = null;
      for (let i = 0; i < 8; i++) {
        const a = (18 + i * 7.5) * Math.PI / 180;
        const x = s * Math.cos(a) * 128;
        const z = 120 + Math.sin(a) * 118;
        const h = 64;
        K.cyl(g, { r: 6.5, h: h, x: x, y: h / 2, z: z, seg: 8, color: '#e0d2ae' });
        K.cyl(g, { r: 8, h: 4, x: x, y: h, z: z, seg: 8, color: '#cbbb95' });
        // 内排柱
        const xi = s * Math.cos(a) * 108;
        const zi = 120 + Math.sin(a) * 100;
        K.cyl(g, { r: 5.2, h: h - 8, x: xi, y: (h - 8) / 2, z: zi, seg: 8, color: '#dccda8' });
        K.cyl(g, { r: 6.4, h: 3.6, x: xi, y: h - 8, z: zi, seg: 8, color: '#cbbb95' });
        if (prev) {
          K.beam(g, { a: [prev[0], h + 4, prev[1]], b: [x, h + 4, z], r: 3, color: '#d5c6a2', seg: 6 });
        }
        prev = [x, z];
      }
    });
    return g;
  };
})();
