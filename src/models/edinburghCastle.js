/* Edinburgh Castle — Edinburgh。参考：https://en.wikipedia.org/wiki/Edinburgh_Castle ; https://www.edinburghcastle.scot/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.edinburghCastle = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const rock = '#5E574C';
    const rock2 = '#6E6658';
    const wall = p.body || '#D6CDBC';
    const wallDark = '#8B8272';
    const roof = '#5A4A3C';
    const dark = '#2F2B26';

    // ---- 火山岩基座：三层岩台 + 四周犬牙状岩脊
    K.cyl(g, { rt: 118, rb: 142, h: 42, y: 21, seg: 7, color: rock });
    K.cyl(g, { rt: 96, rb: 120, h: 42, y: 63, seg: 7, color: rock2, ry: 0.4 });
    K.cyl(g, { rt: 80, rb: 98, h: 34, y: 101, seg: 7, color: rock, ry: 0.8 });
    K.sphere(g, { r: 34, x: -92, y: 26, z: 34, sx: 1.25, sy: 0.62, sz: 1, color: rock2, seg: 7, seg2: 5 });
    K.sphere(g, { r: 30, x: 96, y: 22, z: -22, sx: 1.2, sy: 0.58, sz: 1, color: rock, seg: 7, seg2: 5 });
    K.cone(g, { r: 34, h: 58, x: -118, y: 29, z: -6, seg: 6, color: rock });
    K.cone(g, { r: 28, h: 46, x: 118, y: 23, z: 32, seg: 6, color: rock2 });
    K.cone(g, { r: 26, h: 40, x: 20, y: 20, z: -104, seg: 5, color: rock2 });
    K.cone(g, { r: 20, h: 34, x: -70, y: 16, z: 108, seg: 5, color: rock });
    K.cone(g, { r: 17, h: 28, x: 74, y: 14, z: 100, seg: 5, color: rock2 });

    // ---- 城墙：前墙、侧墙、女儿墙走道与雉堞
    K.box(g, { w: 176, h: 26, d: 10, y: 131, z: 70, color: wallDark });
    K.box(g, { w: 180, h: 4, d: 14, y: 145, z: 70, color: wall });
    for (let i = 0; i < 13; i++) {
      K.box(g, { w: 8, h: 9, d: 12, x: -84 + i * 14, y: 151, z: 70, color: wallDark });
    }
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 10, h: 26, d: 88, x: s * 80, y: 131, color: wallDark });
      for (let i = 0; i < 4; i++) {
        K.box(g, { w: 12, h: 8, d: 8, x: s * 80, y: 148, z: -30 + i * 20, color: wallDark });
      }
      // 侧墙箭孔
      for (let i = 0; i < 3; i++) {
        K.box(g, { w: 2, h: 10, d: 3, x: s * 86, y: 133, z: -22 + i * 22, color: dark });
      }
    });

    // ---- 门楼：双圆塔、尖顶、闸门与旗
    [-32, 32].forEach(function (x) {
      K.cyl(g, { r: 13, h: 54, x: x, y: 145, z: 84, seg: 12, color: wall });
      K.box(g, { w: 28, h: 4, d: 28, x: x, y: 173, z: 84, color: wallDark });
      for (let i = 0; i < 5; i++) {
        K.box(g, { w: 5, h: 6, d: 5, x: x - 10 + i * 5, y: 178, z: 92, color: wallDark });
      }
      K.cone(g, { r: 14, h: 18, x: x, y: 181, z: 84, seg: 10, color: roof });
      K.box(g, { w: 3, h: 9, d: 2, x: x, y: 157, z: 97, color: dark });
    });
    K.arch(g, { w: 26, h: 34, depth: 2, y: 118, z: 91.6, color: dark });
    for (let i = 0; i < 4; i++) {
      K.box(g, { w: 1.8, h: 32, d: 1.8, x: -10 + i * 6.6, y: 134, z: 92.4, color: '#4E4A42' });
    }
    K.cyl(g, { r: 1.2, h: 26, x: 46, y: 190, z: 84, color: '#4B453C', seg: 6 });
    K.box(g, { w: 14, h: 8, d: 1, x: 53, y: 200, z: 84, color: p.accent || '#8E4B3C' });

    // ---- 半圆炮台：雉堞、炮眼与五门炮
    K.cyl(g, { rt: 40, rb: 44, h: 36, y: 136, z: 78, seg: 16, color: '#7A7163' });
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (i + 0.5) / 7;
      K.box(g, { w: 9, h: 9, d: 14, x: Math.cos(a) * 42, y: 158, z: 78 + Math.sin(a) * 42, ry: -a + Math.PI / 2, color: '#7A7163' });
    }
    [-24, -12, 0, 12, 24].forEach(function (x) {
      K.box(g, { w: 5, h: 7, d: 2, x: x, y: 138, z: 118, color: dark });
      K.box(g, { w: 8, h: 5, d: 12, x: x, y: 123, z: 112, color: '#4A443B' });
      K.cyl(g, { r: 3, h: 18, x: x, y: 125, z: 120, rx: Math.PI / 2, seg: 8, color: '#3C3934' });
      [-1, 1].forEach(function (s) {
        K.torus(g, { R: 3.4, r: 0.9, x: x + s * 5, y: 121, z: 112, ry: Math.PI / 2, color: '#3C3934', seg: 5, seg2: 10 });
      });
    });

    // ---- 宫殿主楼：檐口、窗框、老虎窗、烟囱
    K.box(g, { w: 84, h: 54, d: 58, x: -6, y: 145, z: 6, color: wall });
    K.box(g, { w: 90, h: 4, d: 64, x: -6, y: 173, z: 6, color: '#C9BFA9' });
    K.prism(g, { w: 84, h: 20, d: 58, x: -6, y: 173, z: 6, color: roof });
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const wx = -36 + c * 20;
        K.box(g, { w: 7, h: 10, d: 1.4, x: wx, y: 140 + r * 18, z: 35.4, color: dark });
        K.box(g, { w: 9, h: 2, d: 2.2, x: wx, y: 146 + r * 18, z: 35.8, color: '#C9BFA9' });
      }
    }
    [-30, 0, 30].forEach(function (x) {
      K.box(g, { w: 10, h: 10, d: 6, x: x, y: 186, z: 33, color: wall });
      K.prism(g, { w: 12, h: 7, d: 8, x: x, y: 191, z: 33, color: roof });
    });
    [-34, 18].forEach(function (x) {
      K.box(g, { w: 6, h: 14, d: 6, x: x, y: 200, z: -8, color: '#7C7466' });
    });
    [[-44, -20], [-44, 26], [34, -20], [34, 26]].forEach(function (q) {
      K.cyl(g, { r: 7, h: 44, x: q[0], y: 174, z: q[1], seg: 10, color: wall });
      K.cone(g, { r: 8.5, h: 14, x: q[0], y: 196, z: q[1], seg: 10, color: roof });
    });

    // ---- 主塔与圣玛格丽特礼拜堂
    K.box(g, { w: 28, h: 86, d: 28, x: 56, y: 161, z: -18, color: wall });
    for (let i = 0; i < 3; i++) {
      K.box(g, { w: 6, h: 8, d: 4, x: 56 - 8 + i * 8, y: 207, z: -3, color: wallDark });
    }
    K.box(g, { w: 5, h: 9, d: 1.4, x: 56, y: 178, z: -3.8, color: dark });
    K.box(g, { w: 5, h: 9, d: 1.4, x: 56, y: 194, z: -3.8, color: dark });
    K.cyl(g, { r: 1.2, h: 26, x: 18, y: 150, z: -44, color: '#4B453C', seg: 6 });
    K.box(g, { w: 15, h: 8, d: 1.2, x: 26, y: 160, z: -44, color: p.accent || '#8E4B3C' });

    K.box(g, { w: 24, h: 26, d: 18, x: -60, y: 131, z: 24, color: wall });
    K.prism(g, { w: 26, h: 12, d: 20, x: -60, y: 144, z: 24, color: roof });
    K.arch(g, { w: 8, h: 12, depth: 1.6, x: -60, y: 118, z: 33.4, color: dark });
    [-66, -54].forEach(function (x) {
      K.box(g, { w: 4, h: 8, d: 1.4, x: x, y: 136, z: 33.4, color: dark });
    });
    K.box(g, { w: 4, h: 6, d: 4, x: -60, y: 152, z: 24, color: wallDark });

    // ---- 上城主坡道：八段石阶从岩脚盘上城门
    K.stairs(g, { steps: 8, w: 44, rise: 13, run: 9, z: 94, color: '#8F8677' });

    return g;
  };
})();
