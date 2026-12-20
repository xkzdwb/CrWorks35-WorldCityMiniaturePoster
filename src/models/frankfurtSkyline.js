/* 法兰克福天际线 — 法兰克福。参考：https://en.wikipedia.org/wiki/Frankfurt , https://en.wikipedia.org/wiki/Commerzbank_Tower */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.frankfurtSkyline = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const glass = '#7E98A2';
    const glass2 = '#8FA6AC';
    const white = '#DCD8CC';
    const stone = '#C9C1B0';

    // 商业银行大厦：三叠退台 + 高桅杆
    tower(g, K, -92, -36, 74, 70, 332, glass, 32);
    K.box(g, { w: 62, h: 18, d: 56, x: -92, y: 350, z: -36, color: glass2 });
    K.box(g, { w: 48, h: 16, d: 44, x: -92, y: 367, z: -36, color: glass });
    K.box(g, { w: 34, h: 14, d: 32, x: -92, y: 382, z: -36, color: glass2 });
    K.cyl(g, { r: 1.6, h: 52, x: -92, y: 415, z: -36, color: white, seg: 5 });
    K.box(g, { w: 26, h: 3, d: 24, x: -92, y: 391, z: -36, color: white });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 1.6, h: 18, d: 1.6, x: -92 + s * 16, y: 400, z: -36, color: white });
    });

    // 展览中心塔（Messeturm）：方塔 + 金字塔冠
    tower(g, K, -8, 8, 64, 64, 300, glass2, 30);
    K.pyramid(g, { w: 64, d: 64, h: 46, x: -8, y: 300, z: 8, color: glass });
    K.cyl(g, { r: 1.2, h: 22, x: -8, y: 352, z: 8, color: white, seg: 5 });
    K.box(g, { w: 50, h: 3, d: 50, x: -8, y: 303, z: 8, color: white });

    // 美因塔：细方塔 + 圆鼓 + 天线
    tower(g, K, 62, -42, 52, 52, 246, glass, 24);
    K.cyl(g, { r: 30, h: 18, x: 62, y: 255, z: -42, color: white, seg: 20 });
    K.dome(g, { r: 30, h: 10, x: 62, y: 264, z: -42, color: '#C8C4B8' });
    K.cyl(g, { r: 1.2, h: 44, x: 62, y: 298, z: -42, color: white, seg: 5 });
    K.torus(g, { R: 8, r: 1.2, x: 62, y: 267, z: -42, rx: Math.PI / 2, color: white, seg: 4, seg2: 16 });

    // 西端一号：斜顶
    tower(g, K, 122, 20, 48, 48, 208, glass2, 18);
    K.box(g, { w: 50, h: 9, d: 50, x: 122, y: 214, z: 20, rx: 0.22, color: glass });

    // 两座前景矮塔
    tower(g, K, -152, 52, 44, 42, 158, glass, 14);
    tower(g, K, 24, 78, 50, 44, 124, glass2, 12);
    K.box(g, { w: 54, h: 8, d: 48, x: 24, y: 128, z: 78, color: white });

    // 塔顶设备层，让玻璃塔冠不是光板
    [[-92, -36, 392, 26], [122, 20, 220, 16], [-152, 52, 160, 14], [24, 78, 130, 16]].forEach(function (t) {
      K.box(g, { w: t[3], h: 4, d: t[3], x: t[0], y: t[2] + 2, z: t[1], color: white });
    });

    // 河岸低层街区与旧城山墙，给天际线一个基座
    [[-178, 10, 38, 30], [-128, 6, 30, 26], [-60, 30, 34, 24], [96, 62, 30, 22], [160, 4, 26, 20]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: b[3] * 0.7, x: b[0], y: b[2] / 2, z: b[1], color: i % 2 ? stone : '#B3AB9A', rough: 0.9 });
      if (i < 2) K.prism(g, { w: b[3] + 2, h: 10, d: b[3] * 0.7, x: b[0], y: b[2], z: b[1], color: '#8E5A46' });
      // 屋顶老虎窗与烟囱
      K.box(g, { w: 6, h: 7, d: 5, x: b[0] + 4, y: b[2] + 3, z: b[1] + b[3] * 0.28, color: stone });
      K.box(g, { w: 4, h: 9, d: 4, x: b[0] - 6, y: b[2] + 4, z: b[1] - b[3] * 0.2, color: '#8C8375' });
    });

    // 旧城山墙屋排：尖顶、窗、老虎窗，补齐河岸前景
    for (let i = 0; i < 6; i++) {
      const x = -160 + i * 64, h = 36 + (i % 3) * 8;
      K.box(g, { w: 44, h: h, d: 30, x: x, y: h / 2, z: 116, color: i % 2 ? '#C9BFA9' : '#D6CCB6' });
      K.prism(g, { w: 46, h: 16, d: 32, x: x, y: h, z: 116, color: '#8E5A46' });
      for (let c = 0; c < 3; c++) {
        K.box(g, { w: 7, h: 9, d: 1.4, x: x - 12 + c * 12, y: 18, z: 131.2, color: '#4E5A5C' });
      }
      K.box(g, { w: 8, h: 6, d: 4, x: x, y: h + 6, z: 128, color: stone });
      K.box(g, { w: 3, h: 7, d: 3, x: x + 14, y: h + 9, z: 112, color: '#8C8375' });
    }

    // 河岸灯柱与行道树
    [-140, -70, 0, 70, 140].forEach(function (x) {
      K.cyl(g, { r: 1.2, h: 18, x: x, y: 9, z: 140, color: '#4A4640', seg: 6 });
      K.sphere(g, { r: 2.6, x: x, y: 20, z: 140, color: '#EAD9A8', emissive: '#EAD9A8', emissiveIntensity: 0.4, seg: 7, seg2: 5 });
    });
    [-96, 48].forEach(function (x) {
      K.tree(g, { kind: 'round', x: x, y: 0, z: 140, h: 22, r: 7, color: '#6E7B58' });
    });

    return g;
  };

  function tower(g, K, x, z, w, d, h, color, bands) {
    K.facade(g, { w: w, h: h, d: d, x: x, y: h / 2, z: z, color: color, glass: '#4E5F64', cols: 7, rows: Math.max(10, Math.round(h / 12)), top: '#D5D1C5', metal: 0.35, rough: 0.4, seed: x + z + 40 });
    for (let i = 1; i < bands; i++) {
      K.box(g, { w: w + 1.5, h: 1.4, d: d + 1.5, x: x, y: (h / bands) * i, z: z, color: '#C8C4B8' });
    }
    // 正面的竖向铝框
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 1.6, h: h * 0.92, d: 1.4, x: x + s * w * 0.22, y: h * 0.47, z: z + d / 2 + 0.6, color: '#D8D4C8' });
    });
    // 顶部女儿墙
    K.box(g, { w: w + 2, h: 2.2, d: d + 2, x: x, y: h - 1, z: z, color: '#D8D4C8' });
  }
})();
