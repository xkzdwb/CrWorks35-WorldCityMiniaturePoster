/* 弗林德斯街车站 — 墨尔本。参考：https://en.wikipedia.org/wiki/Flinders_Street_railway_station , https://www.melbourne.vic.gov.au/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.flinders = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const cream = '#DDBE63';        // 标志性奶油黄立面
    const trim = '#EAD79A';
    const copper = '#5E8B72';       // 氧化铜绿穹顶
    const slate = '#4F5C58';
    const glass = '#3C4644';

    // 站前台阶与铺地
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 240 - i * 8, h: 3, d: 8, y: 1.5 + i * 1.7, z: 43 + i * 6, color: '#CFC7B4' });
    }
    K.box(g, { w: 420, h: 4, d: 96, y: 2, color: '#C9C1AE' });

    // 主立面
    K.facade(g, { w: 400, h: 78, d: 76, y: 40, color: cream, glass: glass, cols: 16, rows: 2, top: cream, seed: 7 });
    K.box(g, { w: 406, h: 8, d: 80, y: 82, color: trim });
    K.cornice(g, { w: 410, d: 84, y: 88, color: trim, trim: '#F1E2A9' });
    K.box(g, { w: 404, h: 6, d: 84, y: 94, color: slate });
    // 双坡屋面
    K.box(g, { w: 406, h: 5, d: 44, y: 105, z: 19, rx: 0.42, color: slate });
    K.box(g, { w: 406, h: 5, d: 44, y: 105, z: -19, rx: -0.42, color: slate });
    // 屋脊冠饰
    for (let i = 0; i < 8; i++) {
      K.box(g, { w: 3, h: 7, d: 3, x: -175 + i * 50, y: 116, z: 0, color: '#8D9488' });
    }

    // 拱廊：12 个拱窗 + 壁柱 + 拱心石
    for (let i = 0; i < 12; i++) {
      const x = -168 + i * 30.5;
      K.arch(g, { w: 17, h: 33, depth: 2, x: x, y: 24, z: 38.5, color: glass });
      K.box(g, { w: 5, h: 7, d: 2, x: x, y: 52, z: 39.5, color: '#C9A94F' });
    }
    for (let i = 0; i < 13; i++) {
      K.box(g, { w: 5, h: 58, d: 4, x: -183 + i * 30.5, y: 43, z: 38, color: trim });
      K.box(g, { w: 7, h: 3, d: 5, x: -183 + i * 30.5, y: 71, z: 38.2, color: '#F0DFA4' });
    }
    K.box(g, { w: 396, h: 5, d: 16, y: 30, z: 43, color: '#6E7F6B' });    // 雨棚
    K.box(g, { w: 396, h: 3, d: 3, y: 58, z: 39, color: trim });
    // 雨棚斜撑
    for (let i = 0; i < 11; i++) {
      K.beam(g, { a: [-190 + i * 38, 27, 40], b: [-190 + i * 38, 33, 32], r: 1.1, color: '#5D6E5B', seg: 5 });
    }

    // 中央门楼与钟塔
    K.box(g, { w: 164, h: 118, d: 88, y: 59, color: cream });
    K.box(g, { w: 170, h: 7, d: 94, y: 121, color: trim });
    K.prism(g, { w: 164, h: 20, d: 88, y: 124, color: cream });
    K.box(g, { w: 50, h: 56, d: 50, y: 152, color: cream });
    // 钟塔壁柱与窗框
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 5, h: 52, d: 5, x: s * 21, y: 152, z: 24, color: trim });
    });
    K.windowFrames(g, { w: 30, h: 34, cols: 2, rows: 1, x: 0, y: 150, z: 25.6, frame: '#C9A94F', glass: '#5C5A4E', frameW: 1.3 });
    K.box(g, { w: 44, h: 5, d: 44, y: 182, color: trim });
    K.box(g, { w: 36, h: 24, d: 36, y: 196, color: cream });
    K.box(g, { w: 42, h: 4, d: 42, y: 209, color: trim });
    // 钟塔顶部栏杆
    K.railing(g, { w: 38, h: 7, y: 211, z: 19, color: '#E6D69C', rail: '#F0DFA4', posts: 7, postW: 1.2 });
    K.cyl(g, { r: 26, h: 10, y: 216, color: copper, seg: 16 });
    K.dome(g, { r: 26, h: 26, y: 221, color: copper, seg: 24, seg2: 12 });
    K.cyl(g, { r: 6, h: 12, y: 251, color: copper, seg: 10 });
    K.sphere(g, { r: 4, x: 0, y: 258, z: 0, color: '#C9A45D', metal: 0.5, rough: 0.35, seg: 10, seg2: 8 });
    K.cyl(g, { r: 1.2, h: 26, y: 272, color: '#8C8678', seg: 6 });
    K.box(g, { w: 18, h: 9, d: 1, x: 9, y: 278, z: 0, color: '#B54A3F' });  // 旗

    // 钟面（正面 + 侧面）与刻度
    K.cyl(g, { r: 12, h: 2, y: 172, z: 25.5, rx: Math.PI / 2, color: '#F6F1E2', seg: 20 });
    K.torus(g, { R: 12, r: 1.4, y: 172, z: 26.6, color: '#3A3A34' });
    K.box(g, { w: 1.2, h: 9, d: 1, y: 175, z: 27.2, color: '#3A3A34' });
    K.box(g, { w: 7, h: 1.2, d: 1, x: 3, y: 172, z: 27.2, color: '#3A3A34' });
    K.cyl(g, { r: 12, h: 2, x: 25.5, y: 172, rz: Math.PI / 2, color: '#F6F1E2', seg: 20 });
    K.torus(g, { R: 12, r: 1.4, x: 26.6, y: 172, ry: Math.PI / 2, color: '#3A3A34' });
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      K.box(g, { w: 1.4, h: 2.6, d: 0.8, x: Math.cos(a) * 9.5, y: 172 + Math.sin(a) * 9.5, z: 27.3, color: '#3A3A34' });
    }

    // 两翼绿色小穹顶
    [-155, 155].forEach(function (x) {
      K.cyl(g, { r: 18, h: 12, x: x, y: 96, color: cream, seg: 14 });
      K.dome(g, { r: 18, h: 22, x: x, y: 102, color: copper, seg: 18, seg2: 10 });
      K.sphere(g, { r: 3, x: x, y: 126, color: '#C9A45D', metal: 0.5, rough: 0.35, seg: 8, seg2: 6 });
    });

    // 站台灯柱与旗杆
    [-190, -120, 120, 190].forEach(function (x) {
      K.cyl(g, { r: 1.4, h: 20, x: x, y: 10, z: 36, color: '#4E5C50', seg: 6 });
      K.box(g, { w: 5, h: 2, d: 5, x: x, y: 21, z: 36, color: '#4E5C50' });
      K.sphere(g, { r: 2.6, x: x, y: 23, z: 36, color: '#F0DFA0', emissive: '#F0DFA0', emissiveIntensity: 0.45, seg: 8, seg2: 6 });
    });
    [-60, 0, 60].forEach(function (x) {
      K.cyl(g, { r: 0.8, h: 26, x: x, y: 13, z: 55, color: '#7E7869', seg: 5 });
      K.box(g, { w: 10, h: 4, d: 0.8, x: x + 5, y: 24, z: 55, color: '#B54A3F' });
    });

    // 站名
    K.textPlane(g, { text: 'FLINDERS STREET', x: 0, y: 108, z: 45, w: 132, h: 16, fontSize: 40, color: '#4A4436', weight: '700' });
    return g;
  };
})();
