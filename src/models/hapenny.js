/* Ha'penny Bridge — Dublin。参考：https://en.wikipedia.org/wiki/Ha%27penny_Bridge ; https://www.visitdublin.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.hapenny = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const white = '#E9E5D8';
    const white2 = '#CFCABD';
    const lamp = '#F3E6B8';
    const span = 320, rise = 50, baseY = 9;

    function deckY(x) { return baseY + rise * Math.cos(x / span * Math.PI); }
    function slope(x) { return -rise * Math.PI / span * Math.sin(x / span * Math.PI); }

    // 弧形桥面
    const N = 20;
    for (let i = 0; i < N; i++) {
      const x = -160 + 8 + i * 16;
      K.box(g, { w: 16.4, h: 4.5, d: 34, x: x, y: deckY(x) - 2.2, rz: Math.atan(slope(x)), color: white });
    }
    // 桥面两侧的路缘随拱线走
    for (let i = 0; i < N; i++) {
      const x = -160 + 8 + i * 16;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 16.4, h: 2.4, d: 2.4, x: x, y: deckY(x) + 1.2, z: s * 17.2, color: white2 });
      });
    }
    // 栏杆立柱
    for (let i = 0; i <= 10; i++) {
      const x = -160 + i * 32;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 2.4, h: 16, d: 2.4, x: x, y: deckY(x) + 8, z: s * 16, color: white });
      });
    }
    // 顶部扶手
    for (let i = 0; i < 10; i++) {
      const x1 = -160 + i * 32, x2 = x1 + 32;
      [-1, 1].forEach(function (s) {
        K.beam(g, { a: [x1, deckY(x1) + 16, s * 16], b: [x2, deckY(x2) + 16, s * 16], r: 1.5, color: white, seg: 6 });
        K.beam(g, { a: [x1, deckY(x1) + 8, s * 16], b: [x2, deckY(x2) + 8, s * 16], r: 0.7, color: white2, seg: 5 });
      });
    }
    // 下方拱肋
    for (let i = 0; i < 10; i++) {
      const x1 = -160 + i * 32, x2 = x1 + 32;
      [-1, 1].forEach(function (s) {
        K.beam(g, { a: [x1, deckY(x1) - 7, s * 10], b: [x2, deckY(x2) - 7, s * 10], r: 2.2, color: white2, seg: 6 });
      });
    }
    // 肋与桥面之间的吊杆
    for (let i = 1; i < 10; i += 2) {
      const x = -160 + i * 32;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 1.6, h: 8, d: 1.6, x: x, y: deckY(x) - 5, z: s * 10, color: white2 });
      });
    }
    // 桥头四座铸铁门柱：基座、柱身、灯亭、尖顶
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        const x = sx * 168, z = sz * 16;
        K.box(g, { w: 14, h: 10, d: 14, x: x, y: 5, z: z, color: white2 });
        K.cyl(g, { rt: 2.4, rb: 3.6, h: 130, x: x, y: 75, z: z, seg: 10, color: white });
        K.torus(g, { R: 4.4, r: 1.1, x: x, y: 128, z: z, rx: Math.PI / 2, color: white2, seg: 5, seg2: 14 });
        K.box(g, { w: 9, h: 15, d: 9, x: x, y: 143, z: z, color: lamp, emissive: lamp, emissiveIntensity: 0.45 });
        K.cone(g, { r: 7, h: 8, x: x, y: 154.5, z: z, seg: 8, color: white });
        K.cyl(g, { r: 1.2, h: 8, x: x, y: 162, z: z, seg: 6, color: white2 });
      });
      // 两端门柱之间的横梁
      K.box(g, { w: 3, h: 3, d: 40, x: sx * 168, y: 118, z: 0, color: white2 });
    });
    // 桥台
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 26, h: 9, d: 44, x: s * 178, y: 4.5, z: 0, color: white2 });
    });
    // 桥面灯
    [-80, 0, 80].forEach(function (x) {
      [-1, 1].forEach(function (s) {
        K.cyl(g, { r: 1.2, h: 22, x: x, y: deckY(x) + 26, z: s * 16, color: white, seg: 6 });
        K.sphere(g, { r: 3.8, x: x, y: deckY(x) + 40, z: s * 16, color: lamp, emissive: lamp, emissiveIntensity: 0.45, seg: 10, seg2: 8 });
        K.cone(g, { r: 4.4, h: 5, x: x, y: deckY(x) + 45.5, z: s * 16, color: white, seg: 8 });
      });
    });

    return g;
  };
})();
