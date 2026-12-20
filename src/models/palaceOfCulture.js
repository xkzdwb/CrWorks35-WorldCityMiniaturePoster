/* Palace of Culture and Science — Warsaw。参考：https://en.wikipedia.org/wiki/Palace_of_Culture_and_Science ; https://go2warsaw.pl/en/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.palaceOfCulture = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const body = p.body || '#D9CFC0';
    const stone = '#C6BBA7';
    const accent = p.accent || '#A63D40';
    const dark = '#4B4741';

    // 基座与两翼
    K.box(g, { w: 244, h: 46, d: 150, y: 23, color: body });
    K.box(g, { w: 252, h: 5, d: 158, y: 48, color: stone });
    for (let i = 0; i < 9; i++) {
      K.arch(g, { w: 18, h: 30, depth: 3, x: -96 + i * 24, y: 8, z: 75.5, color: dark });
      K.box(g, { w: 4, h: 6, d: 2, x: -96 + i * 24, y: 40, z: 77, color: stone });
    }
    // 基座壁柱与柱间檐部
    for (let i = 0; i <= 8; i++) {
      K.box(g, { w: 5, h: 34, d: 3, x: -108 + i * 24, y: 31, z: 76.5, color: stone });
      K.box(g, { w: 7, h: 2.4, d: 4, x: -108 + i * 24, y: 48, z: 76.8, color: '#D6CAB4' });
    }
    K.cornice(g, { w: 250, d: 154, y: 47, color: stone, trim: '#D8CCB6' });

    // 第二、三层退台
    K.box(g, { w: 194, h: 50, d: 122, y: 73, color: body });
    K.cornice(g, { w: 202, d: 130, y: 100, color: stone, trim: '#D8CCB6' });
    K.box(g, { w: 148, h: 48, d: 96, y: 124, color: body });
    K.cornice(g, { w: 156, d: 104, y: 150, color: stone, trim: '#D8CCB6' });
    // 退台栏杆
    [-1, 1].forEach(function (s) {
      K.railing(g, { w: 186, h: 6, y: 103, z: s * 62, color: '#D2C6B0', rail: '#E0D5C0', posts: 12, postW: 1.3 });
      K.railing(g, { w: 140, h: 6, y: 153, z: s * 49, color: '#D2C6B0', rail: '#E0D5C0', posts: 10, postW: 1.3 });
    });
    // 退台角部尖饰
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        K.box(g, { w: 8, h: 12, d: 8, x: sx * 92, y: 107, z: sz * 58, color: stone });
        K.pyramid(g, { w: 9, d: 9, h: 9, x: sx * 92, y: 113, z: sz * 58, color: '#B9AE99' });
        K.box(g, { w: 7, h: 10, d: 7, x: sx * 70, y: 157, z: sz * 46, color: stone });
      });
    });

    // 主塔（带窗格贴图，省 mesh）
    K.facade(g, { w: 88, h: 150, d: 70, y: 225, color: body, glass: '#7C8288', cols: 6, rows: 12, seed: 7, top: body, metal: 0.08 });
    // 主塔竖向壁柱与楼层腰线
    [-38, -13, 13, 38].forEach(function (x) {
      K.box(g, { w: 5, h: 150, d: 3, x: x, y: 225, z: 36, color: stone });
      K.box(g, { w: 7, h: 3, d: 4, x: x, y: 298, z: 36.5, color: '#D8CCB6' });
    });
    [-30, 30].forEach(function (x) {
      K.box(g, { w: 3, h: 150, d: 3, x: x, y: 225, z: -36, color: stone });
    });

    // 钟层与顶部收分
    K.box(g, { w: 82, h: 18, d: 64, y: 309, color: body });
    K.cornice(g, { w: 90, d: 72, y: 317, color: stone, trim: '#D8CCB6' });
    K.box(g, { w: 64, h: 24, d: 52, y: 336, color: body });
    K.box(g, { w: 72, h: 5, d: 60, y: 350, color: stone });
    K.box(g, { w: 44, h: 16, d: 40, y: 360, color: body });

    // 四面钟盘与刻度指针
    [[0, 33], [0, -33], [42, 0], [-42, 0]].forEach(function (f) {
      const isZ = f[0] === 0;
      K.cyl(g, {
        r: 9, h: 2,
        x: isZ ? 0 : f[0], y: 309, z: isZ ? f[1] : 0,
        rx: isZ ? Math.PI / 2 : 0, rz: isZ ? 0 : Math.PI / 2,
        color: '#F2EAD8', seg: 20
      });
      K.torus(g, { R: 9, r: 1.2, x: isZ ? 0 : f[0] + (f[0] > 0 ? 1 : -1), y: 309, z: isZ ? f[1] + (f[1] > 0 ? 1 : -1) : 0, rx: isZ ? Math.PI / 2 : 0, ry: isZ ? 0 : Math.PI / 2, color: '#8A8272' });
      K.box(g, { w: 1, h: 6, d: 0.8, x: isZ ? 0 : f[0] + (f[0] > 0 ? 1.2 : -1.2), y: 312, z: isZ ? f[1] + (f[1] > 0 ? 1.2 : -1.2) : 0, color: '#4B4741' });
      K.box(g, { w: 4.5, h: 1, d: 0.8, x: isZ ? 2 : f[0] + (f[0] > 0 ? 1.2 : -1.2), y: 309, z: isZ ? f[1] + (f[1] > 0 ? 1.2 : -1.2) : 2, color: '#4B4741' });
    });

    // 尖塔与四面小尖饰
    K.pyramid(g, { w: 40, d: 40, h: 44, y: 368, color: stone });
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        K.cyl(g, { rt: 0.4, rb: 2.6, h: 16, x: sx * 16, y: 372, z: sz * 16, seg: 6, color: '#CFC4AF' });
      });
    });
    K.cyl(g, { rt: 0.8, rb: 4, h: 10, y: 417, seg: 6, color: stone });
    K.cyl(g, { r: 1.2, h: 6, y: 425, seg: 6, color: '#7A7468' });
    K.sphere(g, { r: 1.5, y: 428.5, seg: 8, seg2: 6, color: accent });

    // 广场：灯柱、旗杆与绿篱
    [[-146, 62], [-120, 86], [120, 86], [146, 62]].forEach(function (c) {
      K.cyl(g, { r: 1.4, h: 20, x: c[0], y: 10, z: c[1], color: '#8E887A', seg: 6 });
      K.sphere(g, { r: 3, x: c[0], y: 22, z: c[1], color: '#F2DCA8', emissive: '#F2DCA8', emissiveIntensity: 0.45, seg: 8, seg2: 6 });
    });
    [-62, 0, 62].forEach(function (x) {
      K.cyl(g, { r: 0.8, h: 30, x: x, y: 15, z: 92, color: '#B2A88F', seg: 5 });
      K.box(g, { w: 12, h: 6, d: 0.8, x: x + 6, y: 26, z: 92, color: accent });
      K.sphere(g, { r: 1.4, x: x, y: 30.5, z: 92, color: '#C9A45D', metal: 0.5, rough: 0.4, seg: 6, seg2: 5 });
    });
    [-180, -150, 150, 180].forEach(function (x, i) {
      K.box(g, { w: 34, h: 6, d: 8, x: x, y: 3, z: 40 + (i % 2) * 12, color: '#7C8A66' });
    });
    return g;
  };
})();
