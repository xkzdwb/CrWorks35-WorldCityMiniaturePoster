/* Pagoda — Chinese tiered pagoda (Ningbo, Hangzhou, Suzhou, Nanjing). */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.pagoda = function (K, city) {
    const THREE = K.THREE;
    const o = city.model.opts || {};
    const g = new K.THREE.Group();
    const sides = o.sides || 8;
    const tiers = o.tiers || 7;
    const p = city.palette;
    const body = p.body || '#e3d4b8';
    const wall = mix(body, '#f0e7d6', 0.38);
    const roof = p.roof || '#6d4c3d';
    const trim = p.accent || '#9a5a48';
    const dark = '#3b3630';

    // 石台基、压面石与前踏跺
    K.box(g, { w: 250, h: 26, d: 250, y: 13, color: '#cfc6b5' });
    K.box(g, { w: 220, h: 8, d: 220, y: 30, color: '#ded5c2' });
    K.box(g, { w: 252, h: 3, d: 252, y: 27, color: '#b8af9d' });
    for (let i = 0; i < 3; i++) {
      K.box(g, { w: 86 - i * 12, h: 8, d: 22, y: 4 + i * 8, z: 137 - i * 9, color: '#d8cfbd' });
    }
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 8, h: 20, d: 30, x: s * 50, y: 10, z: 136, color: '#c9c0ae' });
    });
    // 台基栏杆（前侧留出踏跺）
    [[-70, 88], [70, 88]].forEach(function (r) {
      rail(g, K, { w: r[1], h: 12, x: r[0], y: 34, z: 118, color: '#d3cbb8', posts: 5, gap: 16 });
    });
    [-118, 118].forEach(function (x) {
      rail(g, K, { w: 232, h: 12, x, y: 34, z: 0, ry: Math.PI / 2, color: '#d3cbb8', posts: 8, gap: 26 });
    });

    let y = 38;
    for (let t = 0; t < tiers; t++) {
      const wallH = Math.max(15, 30 - t * 1.5);
      const r = Math.max(18, 68 - t * 4.6);
      const slabR = r * 1.48;
      // 墙身
      K.cyl(g, { r, h: wallH, y: y + wallH / 2, seg: sides, color: wall, flat: true });
      // 转角柱
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * Math.PI * 2 + Math.PI / sides;
        K.box(g, { w: 4.2, h: wallH * 0.92, d: 4.2, x: Math.cos(a) * r * 0.94, y: y + wallH / 2, z: Math.sin(a) * r * 0.94, ry: -a, color: trim });
      }
      // 正面门与直棂窗
      const doorW = Math.max(10, r * 0.36);
      K.box(g, { w: doorW, h: wallH * 0.56, d: 2.2, x: 0, y: y + wallH * 0.38, z: r * 0.98, color: dark });
      K.box(g, { w: 1.6, h: wallH * 0.5, d: 2.4, x: 0, y: y + wallH * 0.38, z: r * 1.02, color: trim });
      // 斗拱：檐下转角小铺作
      for (let s = 0; s < sides; s += Math.max(1, Math.round(sides / 2))) {
        const a = (s / sides) * Math.PI * 2 + Math.PI / sides;
        K.box(g, { w: 6, h: 5, d: 6, x: Math.cos(a) * r * 1.02, y: y + wallH - 2, z: Math.sin(a) * r * 1.02, color: trim });
        K.box(g, { w: 8, h: 2, d: 8, x: Math.cos(a) * r * 1.02, y: y + wallH + 1, z: Math.sin(a) * r * 1.02, color: '#6b5844' });
      }
      // 平座与瓦檐
      K.cyl(g, { r: slabR, h: 5, y: y + wallH + 2.5, seg: sides, color: roof });
      const roofH = Math.max(9, 14 - t * 0.45);
      K.cyl(g, { rt: Math.max(8, r * 0.46), rb: slabR, h: roofH, y: y + wallH + 5 + roofH / 2, seg: sides, color: roof });
      // 瓦垄（每层两条通脊）
      K.beam(g, { a: [slabR * 0.55, y + wallH + 5, slabR * 0.55], b: [r * 0.3, y + wallH + 5 + roofH * 0.9, r * 0.3], r: 1.2, color: '#4e392d', seg: 4 });
      // 翼角起翘
      for (let s = 0; s < sides; s++) {
        const a = (s / sides) * Math.PI * 2 + Math.PI / sides;
        const x1 = Math.cos(a) * slabR * 0.96, z1 = Math.sin(a) * slabR * 0.96;
        const x2 = Math.cos(a) * slabR * 1.16, z2 = Math.sin(a) * slabR * 1.16;
        K.beam(g, { a: [x1, y + wallH + 4, z1], b: [x2, y + wallH + 11, z2], r: 1.7, color: roof, seg: 5 });
      }
      y += wallH + 5 + roofH;
    }

    // 塔刹
    K.cyl(g, { r: 4.5, h: 28, y: y + 14, color: trim, seg: 8 });
    for (let i = 0; i < 4; i++) K.torus(g, { R: 9 - i * 1.3, r: 1.6, x: 0, y: y + 6 + i * 6, z: 0, rx: Math.PI / 2, color: '#b9965b' });
    K.sphere(g, { r: 6, x: 0, y: y + 32, z: 0, color: '#c8a45d', metal: 0.5, rough: 0.32, seg: 14, seg2: 10 });

    // 石狮、石灯与银杏
    [-96, 96].forEach(function (x) {
      K.box(g, { w: 15, h: 9, d: 15, x, y: 4.5, z: 128, color: '#c6bca9' });
      K.cyl(g, { r: 3, h: 20, x, y: 19, z: 128, color: '#b9ae9b', seg: 6 });
      K.box(g, { w: 14, h: 10, d: 14, x, y: 34, z: 128, color: '#c9bfab' });
      K.pyramid(g, { w: 18, d: 18, h: 7, x, y: 39, z: 128, color: '#9e9382' });
    });
    [-128, 128].forEach(function (x) {
      K.tree(g, { x, z: -128, h: 62, r: 20, kind: 'round', color: '#6d7f5e' });
    });
    return g;
  };

  function rail(g, K, o) {
    const grp = new K.THREE.Group();
    grp.position.set(o.x || 0, o.y || 0, o.z || 0);
    grp.rotation.y = o.ry || 0;
    g.add(grp);
    K.railing(grp, { w: o.w, h: o.h || 12, color: o.color, posts: o.posts, gap: o.gap });
  }
  function mix(a, b, t) {
    const pa = parse(a), pb = parse(b);
    return '#' + [0, 1, 2].map(i => Math.round(pa[i] + (pb[i] - pa[i]) * t).toString(16).padStart(2, '0')).join('');
  }
  function parse(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
})();
