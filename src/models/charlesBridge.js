/* Charles Bridge — Prague。参考：https://en.wikipedia.org/wiki/Charles_Bridge ; https://commons.wikimedia.org/wiki/Category:Charles_Bridge */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.charlesBridge = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E7D5B8';
    const stoneDark = '#C3AE8E';
    const stoneLight = '#F0E2C8';
    const towerStone = '#6B6152';
    const statStone = '#575049';
    const dark = '#2E2A25';
    const deckY = 66;

    // 七个桥拱做成一块带洞的挤出墙体，省 mesh 又保证真拱
    const holes = [];
    for (let i = 0; i < 7; i++) holes.push(archHole(-174 + i * 58, 42, 40));
    K.extrude(g, {
      pts: [[-204, 0], [204, 0], [204, 58], [-204, 58]],
      holes: holes, depth: 46, color: stone
    });
    // 拱券石：每拱五块楔石，贴在正面
    for (let i = 0; i < 7; i++) {
      const cx = -174 + i * 58, r = 24;
      for (let k = 0; k < 5; k++) {
        const a = Math.PI * k / 4;
        K.box(g, {
          w: 8, h: 5, d: 2.2,
          x: cx + Math.cos(a) * r, y: 19 + Math.sin(a) * r, z: 23.6,
          rz: a + Math.PI / 2, color: stoneLight
        });
      }
    }
    // 桥墩分水尖
    [-145, -87, -29, 29, 87, 145].forEach(function (x) {
      K.cyl(g, { r: 23, h: 58, x: x, y: 29, z: 0, seg: 4, ry: Math.PI / 4, color: stoneDark });
    });
    K.box(g, { w: 414, h: 9, d: 54, y: deckY - 4, color: stoneDark });
    K.box(g, { w: 420, h: 4, d: 58, y: deckY + 1, color: stone });
    // 桥面两侧的路缘与栏杆
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 414, h: 5, d: 4, y: deckY + 3, z: s * 25, color: stoneLight });
      K.railing(g, { w: 404, h: 10, y: deckY + 4, z: s * 26, color: '#9C917D', posts: 10 });
    });

    // 两侧各 12 尊圣像，基座 + 身体 + 头 + 偶尔的十字架
    [-1, 1].forEach(function (side) {
      for (let i = 0; i < 12; i++) {
        const x = -165 + i * 30;
        K.box(g, { w: 10, h: 3, d: 10, x: x, y: 82, z: side * 27, color: stoneDark });
        K.box(g, { w: 8, h: 7, d: 8, x: x, y: 87, z: side * 27, color: '#CBBFA6' });
        K.cyl(g, { rt: 2.6, rb: 4.2, h: 15, x: x, y: 98, z: side * 27, color: statStone, seg: 7 });
        K.sphere(g, { r: 3.2, x: x, y: 107.5, z: side * 27, color: statStone, seg: 8, seg2: 6 });
        if (i % 3 === 1) {
          K.box(g, { w: 1.2, h: 9, d: 1.2, x: x, y: 111.5, z: side * 27, color: statStone });
          K.box(g, { w: 5, h: 1.2, d: 1.2, x: x, y: 113.5, z: side * 27, color: statStone });
        }
      }
    });

    // 桥灯：铸铁灯柱 + 玻璃灯罩
    [-190, -95, 0, 95, 190].forEach(function (x) {
      [-1, 1].forEach(function (side) {
        K.cyl(g, { r: 1.6, h: 16, x: x, y: 88, z: side * 27, color: dark, seg: 6 });
        K.box(g, { w: 6, h: 7, d: 6, x: x, y: 99, z: side * 27, color: '#E8D9AE', emissive: '#E8D9AE', emissiveIntensity: 0.45 });
        K.cone(g, { r: 4.4, h: 4, x: x, y: 104.5, z: side * 27, seg: 6, color: dark });
      });
    });

    // 老城桥塔（右端）：窗、角塔、雉堞
    K.box(g, { w: 44, h: 100, d: 44, x: 180, y: 50, color: towerStone });
    K.box(g, { w: 50, h: 6, d: 50, x: 180, y: 103, color: '#5B5346' });
    K.box(g, { w: 38, h: 24, d: 38, x: 180, y: 118, color: towerStone });
    K.pyramid(g, { w: 40, d: 40, h: 32, x: 180, y: 130, color: '#3B352D' });
    [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(function (s) {
      K.cone(g, { r: 4, h: 15, x: 180 + s[0] * 16, y: 137.5, z: s[1] * 16, color: '#3B352D', seg: 5 });
      K.box(g, { w: 6, h: 10, d: 6, x: 180 + s[0] * 20, y: 108, z: s[1] * 20, color: towerStone });
      K.cone(g, { r: 4.6, h: 12, x: 180 + s[0] * 20, y: 119, z: s[1] * 20, color: '#3B352D', seg: 4 });
    });
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        K.box(g, { w: 5, h: 11, d: 1.6, x: 168 + c * 12, y: 62 + r * 20, z: 22.8, color: dark });
        K.box(g, { w: 7, h: 2, d: 2, x: 168 + c * 12, y: 69 + r * 20, z: 23.4, color: '#8C8270' });
      }
    }
    K.arch(g, { w: 20, h: 28, depth: 2, x: 180, y: 0, z: 22.6, color: '#241F1B' });
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 5, h: 5, d: 4, x: 162 + i * 9, y: 112, z: 20, color: towerStone });
    }

    // 小城桥塔（左端，一高一低两座）
    K.box(g, { w: 34, h: 84, d: 34, x: -180, y: 42, z: -10, color: towerStone });
    K.pyramid(g, { w: 36, d: 36, h: 26, x: -180, y: 84, z: -10, color: '#3B352D' });
    K.box(g, { w: 26, h: 64, d: 26, x: -180, y: 32, z: 16, color: towerStone });
    K.pyramid(g, { w: 28, d: 28, h: 20, x: -180, y: 64, z: 16, color: '#3B352D' });
    [-186, -174].forEach(function (x) {
      K.box(g, { w: 4, h: 9, d: 1.4, x: x, y: 46, z: 7.5, color: dark });
    });
    K.box(g, { w: 4, h: 9, d: 1.4, x: -180, y: 88, z: 8, color: dark });
    K.box(g, { w: 36, h: 4, d: 36, x: -180, y: 86, z: -10, color: '#7E7464' });

    return g;
  };

  function archHole(cx, w, h) {
    const r = w / 2, pts = [[cx - w / 2, 0], [cx + w / 2, 0], [cx + w / 2, h - r]];
    for (let i = 1; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      pts.push([cx + Math.cos(a) * r, h - r + Math.sin(a) * r]);
    }
    return pts;
  }
})();
