/*
 * Illustrations vectorielles générées (SVG) et icônes.
 *
 * Ces illustrations s'affichent tant qu'aucune photo réelle n'a été déposée dans le dossier media/
 * (voir README). Elles ne prétendent pas être des photographies : ce sont des évocations graphiques
 * aux couleurs du pays. Dès qu'une photo existe pour une clé de contenu, elle la remplace.
 */
(function () {
  'use strict';

  var C = {
    deep: '#0b3d2e', green: '#1f7a4d', leaf: '#3fa267', ocean: '#0a4f6b', sea: '#0f7b94',
    turq: '#1fb5b0', lagoon: '#6fd8cb', sky1: '#79c5e6', sky2: '#eaf7f2', sand: '#f1deb0',
    gold: '#f0b429', red: '#c8102e', rock: '#3b3030', ember: '#ff7a1a', white: '#ffffff'
  };
  var uid = 0;

  function id(name) { uid += 1; return name + uid; }

  function grad(gid, stops, vertical) {
    var s = stops.map(function (st) {
      return '<stop offset="' + st[0] + '" stop-color="' + st[1] + '"' + (st[2] ? ' stop-opacity="' + st[2] + '"' : '') + '/>';
    }).join('');
    return '<linearGradient id="' + gid + '" x1="0" y1="0" x2="' + (vertical === false ? 1 : 0) + '" y2="' + (vertical === false ? 0 : 1) + '">' + s + '</linearGradient>';
  }

  function rect(g, x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + g + ')"/>'; }

  function wave(y, color, amp, opacity, phase) {
    var d = 'M0 ' + y, x, w = 100;
    for (x = 0; x <= 800; x += w) {
      d += ' q ' + (w / 4) + ' ' + (-amp * (((x / w + (phase || 0)) % 2) ? 1 : -1)) + ' ' + (w / 2) + ' 0 t ' + (w / 2) + ' 0';
    }
    d += ' V500 H0 Z';
    return '<path d="' + d + '" fill="' + color + '" opacity="' + (opacity == null ? 1 : opacity) + '"/>';
  }

  function sun(cx, cy, r, color) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 2.4) + '" fill="' + (color || C.gold) + '" opacity=".16"/>' +
           '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 1.5) + '" fill="' + (color || C.gold) + '" opacity=".28"/>' +
           '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (color || C.gold) + '"/>';
  }

  function palm(x, y, s, lean) {
    var tx = x + (lean || 14) * s, ty = y - 120 * s, out = '';
    out += '<path d="M' + x + ' ' + y + ' Q' + (x + 4 * s) + ' ' + (y - 70 * s) + ' ' + tx + ' ' + ty + '" stroke="#5b3a29" stroke-width="' + (5 * s) + '" fill="none" stroke-linecap="round"/>';
    [-70, -35, 0, 35, 70].forEach(function (a) {
      var rad = (a - 90) * Math.PI / 180, lx = tx + Math.cos(rad) * 62 * s, ly = ty + Math.sin(rad) * 34 * s + 18 * s;
      out += '<path d="M' + tx + ' ' + ty + ' Q' + ((tx + lx) / 2) + ' ' + (ty - 26 * s) + ' ' + lx + ' ' + ly + '" stroke="' + C.green + '" stroke-width="' + (6 * s) + '" fill="none" stroke-linecap="round"/>';
    });
    return out;
  }

  function hills(color, baseY, peaks, seed) {
    var d = 'M0 500 V' + baseY, i, n = peaks, w = 800 / n;
    for (i = 0; i < n; i++) {
      var h = 30 + ((seed * 37 + i * 53) % 70);
      d += ' Q' + (i * w + w / 2) + ' ' + (baseY - h * 2) + ' ' + ((i + 1) * w) + ' ' + (baseY - ((seed + i * 17) % 25));
    }
    d += ' V500 Z';
    return '<path d="' + d + '" fill="' + color + '"/>';
  }

  function coral(x, y, color, s) {
    var d = '';
    [[-20, -60], [0, -85], [20, -55], [-8, -40], [10, -30]].forEach(function (p) {
      d += 'M' + x + ' ' + y + ' Q' + (x + p[0] * s * 0.4) + ' ' + (y + p[1] * s * 0.5) + ' ' + (x + p[0] * s) + ' ' + (y + p[1] * s) + ' ';
    });
    return '<path d="' + d + '" stroke="' + color + '" stroke-width="' + (7 * s) + '" stroke-linecap="round" fill="none"/>';
  }

  function fish(x, y, s, color, flip) {
    var f = flip ? -1 : 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (f * s) + ' ' + s + ')">' +
           '<ellipse cx="0" cy="0" rx="14" ry="7" fill="' + color + '"/>' +
           '<path d="M-12 0 L-24 -8 L-24 8 Z" fill="' + color + '"/><circle cx="7" cy="-2" r="1.6" fill="#fff"/></g>';
  }

  function turtle(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="-34" cy="-22" rx="30" ry="9" fill="#2f8f6a" transform="rotate(-28 -34 -22)"/>' +
      '<ellipse cx="-34" cy="22" rx="30" ry="9" fill="#2f8f6a" transform="rotate(28 -34 22)"/>' +
      '<ellipse cx="34" cy="-16" rx="18" ry="7" fill="#2f8f6a" transform="rotate(30 34 -16)"/>' +
      '<ellipse cx="34" cy="16" rx="18" ry="7" fill="#2f8f6a" transform="rotate(-30 34 16)"/>' +
      '<circle cx="62" cy="0" r="12" fill="#3aa57c"/><circle cx="66" cy="-4" r="2" fill="#0b3d2e"/>' +
      '<ellipse cx="0" cy="0" rx="50" ry="36" fill="#7a5c2e"/><ellipse cx="0" cy="0" rx="40" ry="28" fill="#a07b3c"/>' +
      '<path d="M-24 -12 L0 -22 L24 -12 L24 12 L0 22 L-24 12 Z M0 -22 V22 M-24 -12 L24 12 M24 -12 L-24 12" stroke="#7a5c2e" stroke-width="3" fill="none"/></g>';
  }

  function rays() {
    var out = '';
    [120, 260, 400, 540, 680].forEach(function (x, i) {
      out += '<path d="M' + x + ' 0 L' + (x + 70) + ' 0 L' + (x + 150 - i * 12) + ' 500 L' + (x + 30) + ' 500 Z" fill="#fff" opacity=".07"/>';
    });
    return out;
  }

  function crescentStars(cx, cy, s, color) {
    var r = 31 * s, out = '<path d="M' + cx + ' ' + (cy - 30 * s) + ' A' + r + ' ' + r + ' 0 1 0 ' + cx + ' ' + (cy + 30 * s) + ' A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy - 30 * s) + ' Z" fill="' + color + '"/>';
    for (var i = 0; i < 4; i++) {
      out += '<circle cx="' + (cx + 24 * s) + '" cy="' + (cy - 26 * s + i * 17 * s) + '" r="' + (4 * s) + '" fill="' + color + '"/>';
    }
    return out;
  }

  /* ---------------- Scènes ---------------- */
  var scenes = {};

  scenes.beaches = function () {
    var s = id('s'), m = id('m');
    return '<defs>' + grad(s, [[0, '#8fd0ee'], [1, '#fdeccc']]) + grad(m, [[0, C.turq], [1, C.sea]]) + '</defs>' +
      rect(s, 0, 0, 800, 500) + sun(590, 150, 42) + rect(m, 0, 235, 800, 265) +
      wave(262, C.lagoon, 8, .55, 0) + wave(300, '#fff', 6, .35, 1) +
      '<path d="M0 500 V395 Q220 350 430 392 T800 372 V500 Z" fill="' + C.sand + '"/>' +
      '<path d="M0 500 V440 Q260 410 480 440 T800 430 V500 Z" fill="#e6cf97"/>' +
      palm(130, 420, 1.15, 22) + palm(660, 400, 1, -20);
  };

  scenes.lagoon = function () {
    var g = id('g');
    return '<defs>' + grad(g, [[0, '#7de5d6'], [.55, C.turq], [1, '#0b6f8c']]) + '</defs>' + rect(g, 0, 0, 800, 500) +
      '<ellipse cx="230" cy="190" rx="190" ry="90" fill="#aef2e6" opacity=".55"/><ellipse cx="560" cy="330" rx="250" ry="110" fill="#0b6f8c" opacity=".45"/>' +
      '<ellipse cx="620" cy="140" rx="120" ry="50" fill="#d8fbf2" opacity=".5"/>' +
      '<path d="M0 420 Q200 330 380 400 T800 350 V500 H0 Z" fill="#f1deb0" opacity=".9"/>' +
      wave(420, '#fff', 5, .3, 0) + wave(455, '#fff', 4, .2, 1);
  };

  scenes.reef = function () {
    var g = id('g');
    return '<defs>' + grad(g, [[0, '#2fb9c9'], [1, '#063a56']]) + '</defs>' + rect(g, 0, 0, 800, 500) + rays() +
      '<path d="M0 500 V430 Q200 395 400 430 T800 410 V500 Z" fill="#1b2f3a"/>' +
      coral(120, 440, '#ff7a59', 1.4) + coral(260, 450, '#ffb84d', 1.1) + coral(420, 445, '#e85d9b', 1.6) +
      coral(590, 450, '#ff7a59', 1.2) + coral(700, 440, '#ffd166', 1.5) +
      fish(200, 200, 1.4, '#ffd166') + fish(330, 260, 1, '#ff9f68', true) + fish(560, 170, 1.2, '#f7f7f7') + fish(640, 300, 1.5, '#ffd166', true);
  };

  scenes.volcano = function () {
    var s = id('s');
    return '<defs>' + grad(s, [[0, '#2b3a67'], [.55, '#c46b6b'], [1, '#ffcf8a']]) + '</defs>' + rect(s, 0, 0, 800, 500) +
      '<circle cx="640" cy="120" r="46" fill="#ffe9b8" opacity=".8"/>' +
      '<path d="M0 500 V380 Q180 340 330 300 L360 262 L440 262 L470 300 Q640 340 800 380 V500 Z" fill="' + C.rock + '"/>' +
      '<path d="M352 270 Q400 250 448 270 L440 262 L360 262 Z" fill="' + C.ember + '"/>' +
      '<path d="M385 262 Q395 200 380 150 M410 262 Q430 190 415 120" stroke="#ffffff" stroke-width="14" stroke-linecap="round" fill="none" opacity=".35"/>' +
      '<path d="M0 500 V430 Q250 410 480 440 T800 430 V500 Z" fill="' + C.deep + '"/>' + hills('#0f5a3c', 455, 8, 3);
  };

  scenes.forest = function () {
    var g = id('g'), out = '<defs>' + grad(g, [[0, '#bfe8d4'], [1, '#6fbf8f']]) + '</defs>' + rect(g, 0, 0, 800, 500);
    out += hills('#2c8a58', 330, 5, 2) + hills('#1f7a4d', 390, 6, 5) + hills('#0b3d2e', 450, 7, 9);
    for (var i = 0; i < 18; i++) {
      var x = 20 + i * 45 + (i % 3) * 7, y = 430 + (i % 4) * 14;
      out += '<rect x="' + (x - 3) + '" y="' + (y - 18) + '" width="6" height="30" fill="#4b3322"/><circle cx="' + x + '" cy="' + (y - 34) + '" r="' + (20 + (i % 3) * 5) + '" fill="' + (i % 2 ? '#145a3a' : '#1f7a4d') + '"/>';
    }
    return out;
  };

  scenes.waterfall = function () {
    var g = id('g'), p = id('p');
    return '<defs>' + grad(g, [[0, '#a5d8c0'], [1, '#e7f6ee']]) + grad(p, [[0, '#7de5d6'], [1, '#0f7b94']]) + '</defs>' + rect(g, 0, 0, 800, 500) +
      '<path d="M0 0 H800 V500 H0 Z" fill="#2c8a58" opacity=".35"/>' +
      '<path d="M0 0 H330 L310 330 L0 360 Z" fill="#1f5f45"/><path d="M800 0 H470 L500 330 L800 350 Z" fill="#17513a"/>' +
      '<rect x="340" y="0" width="120" height="340" fill="#fff" opacity=".9"/>' +
      [360, 385, 410, 435].map(function (x) { return '<rect x="' + x + '" y="0" width="6" height="340" fill="#cfe9f0" opacity=".8"/>'; }).join('') +
      rect(p, 0, 330, 800, 170) + wave(345, '#fff', 6, .5, 0) + '<ellipse cx="400" cy="352" rx="100" ry="20" fill="#fff" opacity=".6"/>' + hills('#0b3d2e', 470, 6, 4);
  };

  scenes.turtles = function () {
    var g = id('g');
    return '<defs>' + grad(g, [[0, '#46c6c2'], [1, '#0a4f6b']]) + '</defs>' + rect(g, 0, 0, 800, 500) + rays() +
      turtle(400, 240, 2.1) + fish(130, 120, 1.2, '#ffd166') + fish(690, 380, 1.3, '#f7f7f7', true) +
      '<path d="M0 500 V450 Q250 420 480 455 T800 440 V500 Z" fill="#f1deb0" opacity=".75"/>';
  };

  scenes.wildlife = function () {
    var s = id('s'), m = id('m');
    return '<defs>' + grad(s, [[0, '#76b9e6'], [1, '#e8f4fb']]) + grad(m, [[0, '#0f7b94'], [1, '#063a56']]) + '</defs>' + rect(s, 0, 0, 800, 500) + rect(m, 0, 270, 800, 230) +
      wave(285, '#4cc3c9', 8, .5, 0) +
      '<path d="M470 330 Q480 250 540 190 Q530 250 590 270 Q560 290 540 335 Z" fill="#1d3b52"/>' +
      '<path d="M120 300 q40 -70 90 0" stroke="#2c5a78" stroke-width="16" fill="none" stroke-linecap="round"/>' +
      '<path d="M250 310 q36 -60 80 0" stroke="#2c5a78" stroke-width="14" fill="none" stroke-linecap="round"/>' +
      wave(330, '#fff', 6, .25, 1) + wave(380, '#0a4f6b', 8, .6, 0);
  };

  scenes.mountains = function () {
    var g = id('g');
    return '<defs>' + grad(g, [[0, '#9ec9e6'], [1, '#f4efe0']]) + '</defs>' + rect(g, 0, 0, 800, 500) + sun(150, 120, 34, '#fff3c4') +
      '<path d="M0 360 L170 190 L260 270 L420 110 L560 260 L650 200 L800 330 V500 H0 Z" fill="#5f8f86"/>' +
      '<path d="M0 420 L140 300 L260 380 L400 250 L560 380 L700 300 L800 380 V500 H0 Z" fill="#2c6b57"/>' +
      '<path d="M420 110 L395 150 L420 140 L445 155 Z" fill="#fff" opacity=".8"/>' +
      '<rect x="0" y="330" width="800" height="60" fill="#fff" opacity=".22"/>' + hills('#0b3d2e', 470, 6, 7);
  };

  scenes.aerial = function () {
    var g = id('g');
    return '<defs>' + grad(g, [[0, '#0b6f8c'], [1, '#063a56']]) + '</defs>' + rect(g, 0, 0, 800, 500) +
      '<ellipse cx="400" cy="250" rx="300" ry="170" fill="#1fb5b0" opacity=".75"/><ellipse cx="400" cy="250" rx="250" ry="132" fill="#6fd8cb" opacity=".8"/>' +
      '<ellipse cx="400" cy="250" rx="300" ry="170" fill="none" stroke="#fff" stroke-width="5" opacity=".55" stroke-dasharray="18 14"/>' +
      '<path d="M300 250 Q330 160 420 170 Q510 190 490 260 Q470 330 390 320 Q310 320 300 250 Z" fill="#f1deb0"/>' +
      '<path d="M325 250 Q350 190 420 195 Q480 210 465 258 Q450 305 392 298 Q335 296 325 250 Z" fill="#2c8a58"/>' +
      '<path d="M360 235 Q400 215 440 240" stroke="#145a3a" stroke-width="12" fill="none" opacity=".6"/>';
  };

  scenes.villages = function () {
    var s = id('s'), m = id('m'), out = '<defs>' + grad(s, [[0, '#8fd0ee'], [1, '#fdeccc']]) + grad(m, [[0, C.turq], [1, C.sea]]) + '</defs>' + rect(s, 0, 0, 800, 500) + rect(m, 0, 330, 800, 170);
    out += wave(345, C.lagoon, 6, .5, 0) + '<path d="M0 360 H800 V500 H0 Z" fill="#e9d6a4"/>';
    var colors = ['#ffffff', '#f6efe0', '#ffe6b0', '#ffffff', '#f6efe0'];
    for (var i = 0; i < 9; i++) {
      var x = 30 + i * 85, h = 60 + (i * 29) % 50;
      out += '<rect x="' + x + '" y="' + (360 - h) + '" width="66" height="' + h + '" fill="' + colors[i % 5] + '" stroke="#d9c79a"/>' +
             '<rect x="' + (x + 24) + '" y="' + (360 - 34) + '" width="18" height="34" fill="' + (i % 2 ? C.green : '#8a5a36') + '"/>' +
             '<path d="M' + (x - 4) + ' ' + (360 - h) + ' H' + (x + 70) + ' L' + (x + 62) + ' ' + (360 - h - 14) + ' H' + (x + 4) + ' Z" fill="' + (i % 3 ? '#b4532f' : '#8a3d27') + '"/>';
    }
    out += '<rect x="372" y="150" width="30" height="170" fill="#fff" stroke="#d9c79a"/><path d="M366 150 L387 112 L408 150 Z" fill="' + C.green + '"/><circle cx="387" cy="104" r="5" fill="' + C.gold + '"/>' + sun(650, 120, 30);
    return out;
  };

  scenes.daily = function () {
    var g = id('g'), out = '<defs>' + grad(g, [[0, '#ffe7b0'], [1, '#fff6e0']]) + '</defs>' + rect(g, 0, 0, 800, 500);
    var cols = [C.red, '#fff', C.gold, '#fff', C.green, '#fff', C.sea, '#fff'];
    [0, 1, 2].forEach(function (r) {
      var x0 = 40 + r * 250;
      for (var i = 0; i < 8; i++) { out += '<path d="M' + (x0 + i * 26) + ' 150 h26 v50 q-13 14 -26 0 Z" fill="' + cols[(i + r) % 8] + '"/>'; }
      out += '<rect x="' + (x0 + 6) + '" y="200" width="6" height="170" fill="#6b4a32"/><rect x="' + (x0 + 196) + '" y="200" width="6" height="170" fill="#6b4a32"/>' +
             '<rect x="' + x0 + '" y="300" width="208" height="14" fill="#8a5a36"/>' +
             '<circle cx="' + (x0 + 40) + '" cy="286" r="14" fill="#e85d3a"/><circle cx="' + (x0 + 72) + '" cy="288" r="14" fill="' + C.gold + '"/><circle cx="' + (x0 + 106) + '" cy="286" r="14" fill="' + C.leaf + '"/><circle cx="' + (x0 + 140) + '" cy="288" r="14" fill="#e85d3a"/><circle cx="' + (x0 + 172) + '" cy="286" r="14" fill="' + C.gold + '"/>';
    });
    return out + '<rect x="0" y="400" width="800" height="100" fill="#e9d6a4"/>';
  };

  scenes.events = function () {
    var g = id('g'), out = '<defs>' + grad(g, [[0, '#0b3d2e'], [1, '#0a4f6b']]) + '</defs>' + rect(g, 0, 0, 800, 500);
    var cols = [C.gold, C.red, '#fff', C.turq];
    out += '<path d="M0 60 Q400 150 800 60" stroke="#e8d9a8" stroke-width="3" fill="none"/>';
    for (var i = 0; i < 12; i++) {
      var x = 30 + i * 66, y = 60 + 90 * Math.sin((x / 800) * Math.PI) * 1.0 + 4;
      out += '<path d="M' + x + ' ' + y + ' l24 0 l-12 30 Z" fill="' + cols[i % 4] + '"/>';
    }
    out += sun(400, 300, 70, C.gold) + '<circle cx="400" cy="300" r="40" fill="' + C.deep + '"/>' + crescentStars(398, 300, .8, C.gold);
    [170, 630].forEach(function (x) {
      out += '<ellipse cx="' + x + '" cy="400" rx="60" ry="24" fill="#8a5a36"/><rect x="' + (x - 60) + '" y="400" width="120" height="50" fill="#6b4a32"/><ellipse cx="' + x + '" cy="450" rx="60" ry="22" fill="#5a3b28"/><ellipse cx="' + x + '" cy="400" rx="52" ry="18" fill="#f3e3b9"/>';
    });
    return out;
  };

  scenes.nature = scenes.beaches;

  scenes.island = function (slug) {
    if (slug === 'grande-comore') { return scenes.volcano(); }
    if (slug === 'anjouan') { return scenes.mountains(); }
    if (slug === 'moheli') { return scenes.turtles(); }
    return scenes.aerial();
  };

  /* Motif géométrique doré pour la culture et la gastronomie */
  scenes.pattern = function (seed, mode) {
    var h = 0, i, str = String(seed || 'x');
    for (i = 0; i < str.length; i++) { h = (h * 31 + str.charCodeAt(i)) % 360; }
    var pairs = [['#0b3d2e', '#0a4f6b'], ['#0a4f6b', '#1f7a4d'], ['#3b2a1a', '#0b3d2e'], ['#0b3d2e', '#7a1426'], ['#0a3a52', '#0b3d2e']];
    var pair = pairs[h % pairs.length];
    var g = id('g'), a = mode === 'dish' ? '#fff3dc' : pair[0], b = mode === 'dish' ? '#ffd9a0' : pair[1];
    var out = '<defs>' + grad(g, [[0, a], [1, b]]) + '</defs>' + rect(g, 0, 0, 800, 500);
    if (mode === 'dish') {
      var cx = 400, cy = 250;
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="190" fill="#fff" stroke="#e8d3a6" stroke-width="6"/><circle cx="' + cx + '" cy="' + cy + '" r="150" fill="#fbf4e4" stroke="#eadbb8" stroke-width="3"/>';
      for (i = 0; i < 9; i++) {
        var ang = (i / 9) * Math.PI * 2 + h, r = 70 + (i % 3) * 22;
        out += '<circle cx="' + (cx + Math.cos(ang) * r) + '" cy="' + (cy + Math.sin(ang) * r) + '" r="' + (24 + (i % 4) * 7) + '" fill="hsl(' + ((h + i * 37) % 360 * 0.15 + 18) + ' 70% ' + (45 + (i % 3) * 8) + '%)" opacity=".92"/>';
      }
      out += '<circle cx="' + cx + '" cy="' + cy + '" r="36" fill="' + C.green + '" opacity=".85"/>';
    } else {
      for (i = 0; i < 40; i++) {
        var x = (i % 8) * 110 + (Math.floor(i / 8) % 2) * 55, y = Math.floor(i / 8) * 110;
        out += '<path d="M' + x + ' ' + (y + 55) + ' L' + (x + 55) + ' ' + y + ' L' + (x + 110) + ' ' + (y + 55) + ' L' + (x + 55) + ' ' + (y + 110) + ' Z" fill="none" stroke="' + C.gold + '" stroke-width="2" opacity=".28"/>';
      }
      var motif = h % 3, k;
      if (motif === 0) {
        out += crescentStars(400, 250, 2.6, C.gold);
      } else if (motif === 1) {
        var pts = [];
        for (k = 0; k < 16; k++) { var rr = k % 2 ? 70 : 150, an = (k / 16) * Math.PI * 2 - Math.PI / 2; pts.push((400 + Math.cos(an) * rr).toFixed(1) + ',' + (250 + Math.sin(an) * rr).toFixed(1)); }
        out += '<polygon points="' + pts.join(' ') + '" fill="' + C.gold + '" opacity=".92"/><circle cx="400" cy="250" r="44" fill="' + a + '"/><circle cx="400" cy="250" r="20" fill="' + C.gold + '"/>';
      } else {
        for (k = 5; k >= 1; k--) { out += '<circle cx="400" cy="250" r="' + (k * 32) + '" fill="none" stroke="' + C.gold + '" stroke-width="' + (k % 2 ? 7 : 2.5) + '" opacity="' + (0.35 + k * 0.1) + '"/>'; }
        for (k = 0; k < 12; k++) { var a2 = (k / 12) * Math.PI * 2; out += '<circle cx="' + (400 + Math.cos(a2) * 176).toFixed(1) + '" cy="' + (250 + Math.sin(a2) * 176).toFixed(1) + '" r="9" fill="' + C.gold + '"/>'; }
      }
    }
    return out;
  };

  var KIND_ALIAS = { beaches: 'beaches', lagoon: 'lagoon', reef: 'reef', volcano: 'volcano', forest: 'forest',
    waterfall: 'waterfall', turtles: 'turtles', wildlife: 'wildlife', mountains: 'mountains', aerial: 'aerial',
    villages: 'villages', daily: 'daily', events: 'events', nature: 'nature' };

  /** Renvoie un SVG plein cadre pour un type de scène. */
  function render(kind, seed) {
    var body;
    if (kind === 'island') { body = scenes.island(seed); }
    else if (kind === 'culture' || kind === 'dish') { body = scenes.pattern(seed, kind); }
    else { body = (scenes[KIND_ALIAS[kind] || 'nature'])(seed); }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  /** Drapeau des Comores : bandes jaune, blanche, rouge, bleue + triangle vert, croissant et 4 étoiles. */
  function flag() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" role="img" aria-label="Drapeau des Comores">' +
      '<rect width="300" height="50" y="0" fill="#fcd116"/><rect width="300" height="50" y="50" fill="#ffffff"/>' +
      '<rect width="300" height="50" y="100" fill="#ce1126"/><rect width="300" height="50" y="150" fill="#3a75c4"/>' +
      '<path d="M0 0 L150 100 L0 200 Z" fill="#3d8e33"/>' +
      '<g fill="#fff"><path d="M70 66A34.5 34.5 0 1 0 70 134A34.5 34.5 0 0 1 70 66Z"/>' +
      '<circle cx="80" cy="76" r="4.5"/><circle cx="84" cy="92" r="4.5"/><circle cx="84" cy="108" r="4.5"/><circle cx="80" cy="124" r="4.5"/></g></svg>';
  }

  function arms() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Croissant et quatre étoiles">' +
      '<circle cx="100" cy="100" r="92" fill="#0b3d2e"/><circle cx="100" cy="100" r="82" fill="none" stroke="#f0b429" stroke-width="3"/>' +
      '<path d="M112 52A48.5 48.5 0 1 0 112 148A48.5 48.5 0 0 1 112 52Z" fill="#f0b429"/>' +
      '<g fill="#fff"><circle cx="124" cy="68" r="6"/><circle cx="130" cy="92" r="6"/><circle cx="130" cy="116" r="6"/><circle cx="124" cy="140" r="6"/></g></svg>';
  }


  /** Calques de la scène d'accueil (viewBox 1600x900), animés en parallaxe par app.js. */
  function hero() {
    var s = id('hs'), m = id('hm'), f = id('hf');
    var sky = '<defs>' + grad(s, [[0, '#14608f'], [.45, '#6cc3e3'], [.78, '#fbe3b8'], [1, '#fff1d3']]) + '</defs>' +
      '<rect width="1600" height="900" fill="url(#' + s + ')"/>' + sun(1180, 380, 78) +
      '<ellipse cx="300" cy="170" rx="150" ry="26" fill="#fff" opacity=".45"/><ellipse cx="420" cy="150" rx="110" ry="22" fill="#fff" opacity=".4"/>' +
      '<ellipse cx="900" cy="110" rx="170" ry="24" fill="#fff" opacity=".35"/><ellipse cx="1400" cy="230" rx="140" ry="22" fill="#fff" opacity=".4"/>';
    var far = '<path d="M180 560 Q420 520 520 360 L560 300 L640 300 L690 360 Q820 520 1080 560 Z" fill="#0b5d63"/>' +
      '<path d="M560 300 Q600 280 640 300 L630 292 L570 292 Z" fill="#f0b429" opacity=".55"/>' +
      '<path d="M1120 560 Q1200 470 1290 470 Q1400 470 1470 560 Z" fill="#0f7066"/>' +
      '<path d="M1330 560 Q1370 520 1440 520 Q1500 520 1540 560 Z" fill="#14806f"/>' +
      '<rect y="556" width="1600" height="6" fill="#fff" opacity=".25"/>';
    var sea = '<defs>' + grad(m, [[0, '#3fd1c4'], [.5, '#1397a8'], [1, '#0a4f6b']]) + '</defs>' +
      '<rect y="560" width="1600" height="340" fill="url(#' + m + ')"/>' +
      '<ellipse cx="500" cy="700" rx="420" ry="70" fill="#9ff0e2" opacity=".35"/><ellipse cx="1180" cy="780" rx="520" ry="80" fill="#062f45" opacity=".3"/>' +
      '<path d="M0 600 q100 -14 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 V620 H0Z" fill="#fff" opacity=".25"/>' +
      '<path d="M0 660 q100 -16 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 V680 H0Z" fill="#fff" opacity=".18"/>' +
      '<path d="M0 760 q100 -18 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 V780 H0Z" fill="#fff" opacity=".14"/>';
    var fore = '<defs>' + grad(f, [[0, '#f6e6bd'], [1, '#e2c88b']]) + '</defs>' +
      '<path d="M0 900 V760 Q260 690 520 770 T900 860 V900Z" fill="url(#' + f + ')"/>' +
      '<path d="M1600 900 V740 Q1380 700 1180 790 T900 880 V900Z" fill="url(#' + f + ')"/>' +
      '<g opacity=".96">' + palm(150, 800, 2.6, 30) + palm(300, 840, 1.9, 24) + palm(1450, 790, 2.8, -34) + palm(1320, 840, 2, -22) + '</g>';
    return { sky: sky, far: far, sea: sea, fore: fore };
  }

  /* ---------------- Icônes (24x24, contour) ---------------- */
  var ICONS = {
    dive: '<path d="M3 15c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><circle cx="12" cy="7" r="3"/><path d="M12 10v3"/>',
    boat: '<path d="M3 16l2 4h14l2-4z"/><path d="M12 3v11M12 4l6 8h-6"/>',
    hike: '<path d="M2 20l6-11 4 6 3-4 7 9z"/><circle cx="17" cy="5" r="2"/>',
    turtle: '<ellipse cx="12" cy="12" rx="6" ry="5"/><circle cx="19" cy="12" r="2"/><path d="M7 8L4 5M7 16l-3 3M17 8l2-3M17 16l2 3M9 12h6"/>',
    village: '<path d="M3 20V11l5-4 5 4v9zM13 20v-6l4-3 4 3v6z"/><path d="M7 20v-4h2v4"/>',
    culture: '<circle cx="12" cy="12" r="8"/><path d="M12 4c-3 3-3 13 0 16M12 4c3 3 3 13 0 16M4 12h16"/>',
    market: '<path d="M3 9l2-5h14l2 5z"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>',
    stay: '<path d="M3 12l9-8 9 8"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
    tourism: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5L13 13l-4.500 2.500L11 11z"/>',
    agri: '<path d="M12 21V9M12 9c-4 0-6-3-6-6 4 0 6 2 6 6zM12 13c4 0 6-3 6-6-4 0-6 2-6 6z"/>',
    vanilla: '<path d="M6 20C5 14 9 8 18 4c1 8-3 14-12 16z"/><path d="M6 20L14 10"/>',
    ylang: '<circle cx="12" cy="12" r="2.500"/><path d="M12 9.500C10 6 11 3 12 3s2 3 0 6.500M14.500 12C18 10 21 11 21 12s-3 2-6.500 0M12 14.500C14 18 13 21 12 21s-2-3 0-6.500M9.500 12C6 14 3 13 3 12s3-2 6.500 0"/>',
    clove: '<circle cx="12" cy="7" r="3"/><path d="M12 10v11M9 4l-2-2M15 4l2-2M12 4V1"/>',
    fishing: '<path d="M3 12c4-6 11-6 15 0-4 6-11 6-15 0z"/><path d="M18 12l4-4v8z"/><circle cx="8" cy="11" r=".8" fill="currentColor"/>',
    crafts: '<path d="M4 20l9-9M13 11l-2-2 5-5 4 4-5 5z"/><path d="M4 20l3-1-2-2z"/>',
    entrepreneur: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    invest: '<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
    digital: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    play: '<path d="M8 5l12 7-12 7z" fill="currentColor"/>',
    close: '<path d="M5 5l14 14M19 5L5 19"/>',
    pin: '<path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.700 10.700l6.600-4.400M8.700 13.300l6.600 4.400"/>'
  };

  function icon(name, size) {
    var s = size || 24;
    return '<svg class="ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.tourism) + '</svg>';
  }

  /** Logo : croissant et quatre étoiles. */
  function logoMark() {
    return '<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="19" fill="#0b3d2e"/>' +
      '<path d="M22 8A13 13 0 1 0 22 32A13 13 0 0 1 22 8Z" fill="#f0b429"/><g fill="#fff"><circle cx="26" cy="13" r="1.600"/><circle cx="28" cy="18" r="1.600"/><circle cx="28" cy="23" r="1.600"/><circle cx="26" cy="28" r="1.600"/></g></svg>';
  }

  window.DC_ART = { hero: hero, render: render, flag: flag, arms: arms, icon: icon, logoMark: logoMark, colors: C };
}());
