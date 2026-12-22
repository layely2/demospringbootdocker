/*
 * Discover Comoros : application front-end.
 * - Contenu : /api/content (Spring Boot + base de données), dans la langue choisie (FR / EN / AR).
 * - Aucun texte venant de l'API n'est inséré avec innerHTML : tout passe par textContent (anti-XSS).
 * - Les illustrations SVG (art.js) sont des chaînes statiques de confiance.
 */
(function () {
  'use strict';

  var I18N = window.DC_I18N, ART = window.DC_ART;
  var LANGS = ['fr', 'en', 'ar'];
  var MAX_PHOTO = 5 * 1024 * 1024;

  var state = {
    lang: 'fr', content: null, media: {},
    wondersFilter: 'all', mediaFilter: 'all', historyIndex: 0, itineraryIndex: 0,
    maps: { locator: null, islands: null, layer: null, placeLayer: null, placeMarkers: {}, showPlaces: true },
    lightbox: { list: [], index: 0, opener: null }
  };

  /* ------------------------------------------------------------------ utilitaires */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function t(key) {
    var d = I18N[state.lang] || I18N.fr;
    if (d[key] != null) { return d[key]; }
    return I18N.fr[key] != null ? I18N.fr[key] : key;
  }

  function append(node, child) {
    if (child == null || child === false) { return; }
    if (Array.isArray(child)) { child.forEach(function (c) { append(node, c); }); return; }
    node.appendChild(typeof child === 'string' || typeof child === 'number' ? document.createTextNode(String(child)) : child);
  }

  /** Crée un élément DOM. `html` n'est utilisé que pour les SVG statiques de art.js. */
  function h(tag, props) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v == null || v === false) { return; }
        if (k === 'class') { node.className = v; }
        else if (k === 'text') { node.textContent = v; }
        else if (k === 'html') { node.innerHTML = v; }
        else if (k.indexOf('on') === 0) { node.addEventListener(k.slice(2), v); }
        else { node.setAttribute(k, v === true ? '' : v); }
      });
    }
    for (var i = 2; i < arguments.length; i++) { append(node, arguments[i]); }
    return node;
  }

  function clear(node) { while (node.firstChild) { node.removeChild(node.firstChild); } return node; }
  function icon(name, size) { return h('span', { class: 'ico-wrap', 'aria-hidden': 'true', html: ART.icon(name, size) }); }
  function safeStore(key, value) { try { if (value === undefined) { return window.localStorage.getItem(key); } window.localStorage.setItem(key, value); } catch (e) { /* stockage indisponible */ } return null; }
  function items(kind) { return (state.content && state.content.sections[kind]) || []; }
  function stagger(i) { return '--d:' + Math.min(i, 8) * 0.07 + 's'; }

  function api(path, opts) {
    return fetch(path, opts).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
        if (!r.ok) { var err = new Error('http'); err.status = r.status; err.code = (data && data.error) || 'http'; throw err; }
        return data;
      });
    });
  }

  function errorText(err) {
    var code = err && err.code;
    var key = 'err.' + code;
    var d = I18N[state.lang] || I18N.fr;
    return d[key] ? d[key] : t(err && err.status ? 'err.validation' : 'err.network');
  }

  /* ------------------------------------------------------------------ visuels : photo réelle ou illustration */
  function visual(kind, seed, key, alt) {
    var box = h('div', { class: 'vis' });
    box.appendChild(h('div', { class: 'vis-art', html: ART.render(kind, seed) }));
    var m = key ? state.media[key] : null;
    if (m && m.image) {
      var img = new Image();
      img.alt = alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', function () { img.remove(); });
      img.addEventListener('load', function () { if (m.credit) { box.appendChild(h('span', { class: 'vis-credit', text: m.credit })); } });
      img.src = '/media/' + encodeURIComponent(m.image);
      box.appendChild(img);
    }
    return box;
  }

  /* ------------------------------------------------------------------ langue */
  function applyStatic() {
    $$('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-placeholder]').forEach(function (n) { n.setAttribute('placeholder', t(n.getAttribute('data-i18n-placeholder'))); });
    document.title = t('meta.title');
    var desc = $('meta[name="description"]'); if (desc) { desc.setAttribute('content', t('meta.description')); }
    var ogt = $('meta[property="og:title"]'); if (ogt) { ogt.setAttribute('content', t('meta.title')); }
    var ogd = $('meta[property="og:description"]'); if (ogd) { ogd.setAttribute('content', t('meta.description')); }
    $$('.lang-switch button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === state.lang)); });
  }

  function setLang(lang, skipLoad) {
    state.lang = LANGS.indexOf(lang) >= 0 ? lang : 'fr';
    var rtl = state.lang === 'ar';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    $('#bsLtr').disabled = rtl;
    $('#bsRtl').disabled = !rtl;
    safeStore('dc-lang', state.lang);
    applyStatic();
    renderShare();
    if (!skipLoad) { loadContent(); loadTestimonials(); }
  }

  function detectLang() {
    var q = /[?&]lang=(fr|en|ar)\b/.exec(window.location.search);
    if (q) { return q[1]; }
    var saved = safeStore('dc-lang');
    if (saved && LANGS.indexOf(saved) >= 0) { return saved; }
    var nav = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) >= 0 ? nav : 'fr';
  }

  /* ------------------------------------------------------------------ chargement */
  function loadContent() {
    return api('/api/content?lang=' + state.lang).then(function (data) {
      state.content = data;
      renderAll();
    }).catch(function () {
      var box = $('#islandCards');
      clear(box).appendChild(h('div', { class: 'empty' },
        h('p', { text: t('loadError') }),
        h('button', { class: 'btn btn-outline-dc', type: 'button', onclick: loadContent, text: '↻' })));
    });
  }

  function loadMedia() {
    return api('/api/media').then(function (m) { state.media = m || {}; }).catch(function () { state.media = {}; });
  }

  function renderAll() {
    renderFacts(); renderIslands(); renderWonders(); renderCulture(); renderDishes(); renderHistory();
    renderTourism(); renderEconomy(); renderMedia(); renderIdentity(); renderCta(); buildMaps();
    observeReveals(document);
  }

  /* ------------------------------------------------------------------ sections */
  function renderFacts() {
    var box = clear($('#facts'));
    items('fact').forEach(function (f, i) {
      box.appendChild(h('div', { class: 'fact reveal', style: stagger(i) },
        h('div', { class: 'fact-value', text: f.title }),
        h('div', { class: 'fact-label', text: f.subtitle }),
        f.body ? h('p', { class: 'fact-note', text: f.body }) : null));
    });
  }

  function placeIcon(cat) {
    return { city: 'village', volcano: 'hike', beach: 'boat', mountain: 'hike', heritage: 'culture', nature: 'turtle' }[cat] || 'pin';
  }

  function renderIslands() {
    var box = clear($('#islandCards'));
    state.content.islands.forEach(function (isl, i) {
      var pills = h('ul', { class: 'pill-list' });
      isl.places.slice(0, 3).forEach(function (p) { pills.appendChild(h('li', { text: p.name })); });
      var card = h('article', { class: 'island-card reveal', style: stagger(i) },
        visual('island', isl.slug, isl.imageKey, isl.name),
        h('div', { class: 'island-body' },
          isl.note ? h('span', { class: 'status-flag', text: t('islands.status') }) : null,
          h('p', { class: 'island-native', text: isl.nativeName }),
          h('h3', { class: 'island-name', text: isl.name }),
          h('p', { class: 'island-tag', text: isl.tagline }),
          h('p', { class: 'island-sum', text: isl.summary }),
          pills,
          h('button', { class: 'btn btn-gold', type: 'button', onclick: function () { openIsland(isl.slug); } },
            t('islands.explore'), icon('arrow', 18))));
      box.appendChild(card);
    });
  }

  function findIsland(slug) {
    return state.content.islands.filter(function (i) { return i.slug === slug; })[0];
  }

  function openIsland(slug, placeSlug) {
    var isl = findIsland(slug);
    if (!isl) { return; }
    var body = clear($('#islandModalBody'));
    body.appendChild(h('div', { class: 'modal-hero' },
      visual('island', isl.slug, isl.imageKey, isl.name),
      h('button', { class: 'icon-btn modal-close', type: 'button', 'data-bs-dismiss': 'modal', 'aria-label': t('islands.close') }, icon('close', 22)),
      h('div', null,
        h('p', { class: 'island-native', text: t('islands.native') + ' : ' + isl.nativeName }),
        h('h2', { class: 'island-name', id: 'islandModalTitle', text: isl.name }),
        h('p', { class: 'island-tag m-0', text: isl.tagline }))));
    var places = h('div', { class: 'place-list' });
    isl.places.forEach(function (p) {
      places.appendChild(h('div', { class: 'place' },
        h('h4', null, icon(placeIcon(p.category), 22), p.name),
        h('p', { text: p.description }),
        h('button', { class: 'link-btn', type: 'button', onclick: function () { showOnMap(isl.slug, p.slug); } },
          icon('pin', 16), t('islands.seeOnMap'))));
    });
    body.appendChild(h('div', { class: 'modal-pad' },
      h('p', { class: 'lead-text', text: isl.description }),
      isl.note ? h('div', { class: 'status-note' }, h('strong', { text: t('islands.status') + ' — ' }), isl.note) : null,
      h('h3', { class: 'h4 mt-4', text: t('islands.mustsee') }),
      places));
    var modal = bootstrap.Modal.getOrCreateInstance($('#islandModal'));
    modal.show();
    if (placeSlug) { setTimeout(function () { showOnMap(slug, placeSlug); }, 0); }
  }

  function showOnMap(islandSlug, placeSlug) {
    var modalEl = $('#islandModal');
    var inst = bootstrap.Modal.getInstance(modalEl);
    if (inst) { inst.hide(); }
    var go = function () {
      $('#islandMap').scrollIntoView({ behavior: 'smooth', block: 'center' });
      var m = state.maps.placeMarkers[islandSlug + '/' + placeSlug];
      if (m && state.maps.islands) {
        if (!state.maps.islands.hasLayer(state.maps.placeLayer)) { state.maps.placeLayer.addTo(state.maps.islands); }
        state.maps.islands.flyTo(m.getLatLng(), 11, { duration: 1.2 });
        setTimeout(function () { m.openPopup(); }, 1300);
      }
    };
    setTimeout(go, 300);
  }

  function chipsFor(box, cats, current, onPick) {
    clear(box);
    [['all', t('filter.all')]].concat(cats.map(function (c) { return [c, t('cat.' + c)]; })).forEach(function (pair) {
      box.appendChild(h('button', { class: 'chip', type: 'button', 'aria-pressed': String(pair[0] === current),
        onclick: function () { onPick(pair[0]); }, text: pair[1] }));
    });
  }

  function tile(it, onOpen, index, isVideo) {
    return h('button', { class: 'tile reveal', type: 'button', 'data-cat': it.category, style: stagger(index), onclick: onOpen, 'aria-label': it.title },
      visual(it.category, it.id, it.imageKey, it.title),
      isVideo ? h('span', { class: 'badge-video' }, icon('play', 14), t('gallery.video')) : null,
      h('span', { class: 'tile-cap' }, h('strong', { text: it.title }), it.subtitle ? h('span', { text: it.subtitle }) : null));
  }

  function renderWonders() {
    var data = items('gallery');
    var cats = [];
    data.forEach(function (d) { if (cats.indexOf(d.category) < 0) { cats.push(d.category); } });
    chipsFor($('#wondersFilters'), cats, state.wondersFilter, function (c) { state.wondersFilter = c; applyFilter('wonders', c); updateChips($('#wondersFilters'), c, cats); });
    var grid = clear($('#wonders'));
    data.forEach(function (it, i) {
      grid.appendChild(tile(it, function () { openLightbox(visibleList('wonders', data), it, this); }, i, false));
    });
    applyFilter('wonders', state.wondersFilter);
  }

  function updateChips(box, current, cats) {
    $$('.chip', box).forEach(function (b, i) {
      var val = i === 0 ? 'all' : cats[i - 1];
      b.setAttribute('aria-pressed', String(val === current));
    });
  }

  function applyFilter(gridId, cat) {
    $$('#' + gridId + ' .tile').forEach(function (n) {
      n.classList.toggle('is-hidden', cat !== 'all' && n.getAttribute('data-cat') !== cat);
    });
  }

  function visibleList(gridId, data) {
    var cat = gridId === 'wonders' ? state.wondersFilter : state.mediaFilter;
    return data.filter(function (d) { return cat === 'all' || d.category === cat; });
  }

  function renderCulture() {
    var grid = clear($('#cultureGrid'));
    items('culture').forEach(function (c, i) {
      grid.appendChild(h('article', { class: 'c-card reveal', style: stagger(i) },
        visual('culture', c.category, c.imageKey, c.title),
        h('div', { class: 'c-body' }, h('h3', { text: c.title }), h('p', { text: c.body }))));
    });
  }

  function renderDishes() {
    var grid = clear($('#dishGrid'));
    items('dish').forEach(function (d, i) {
      grid.appendChild(h('article', { class: 'dish reveal', style: stagger(i) },
        visual('dish', d.category, d.imageKey, d.title),
        h('h3', { text: d.title }), h('p', { text: d.body })));
    });
  }

  /* ---- Histoire : chronologie interactive */
  function renderHistory() {
    var data = items('history');
    var box = clear($('#timeline'));
    if (!data.length) { return; }
    if (state.historyIndex >= data.length) { state.historyIndex = 0; }
    var list = h('ul', { class: 'tl-list', role: 'list' });
    var panel = h('div', { class: 'tl-panel', 'aria-live': 'polite' });
    var buttons = [];

    function select(i, animate) {
      state.historyIndex = (i + data.length) % data.length;
      var ev = data[state.historyIndex];
      buttons.forEach(function (b, k) { if (k === state.historyIndex) { b.setAttribute('aria-current', 'true'); } else { b.removeAttribute('aria-current'); } });
      clear(panel);
      panel.appendChild(h('div', null,
        h('p', { class: 'tl-date', text: ev.subtitle }),
        h('h3', { class: 'tl-title', text: ev.title }),
        h('p', { class: 'tl-body', text: ev.body })));
      panel.appendChild(h('div', { class: 'tl-nav' },
        h('button', { class: 'btn btn-outline-dc', type: 'button', onclick: function () { select(state.historyIndex - 1, true); } }, icon('chevron', 16), t('history.prev')),
        h('span', { class: 'tl-count', text: (state.historyIndex + 1) + ' / ' + data.length }),
        h('button', { class: 'btn btn-outline-dc', type: 'button', onclick: function () { select(state.historyIndex + 1, true); } }, t('history.next'), icon('chevron', 16))));
      var prev = $$('.tl-nav .ico', panel)[0]; if (prev) { prev.style.transform = 'scaleX(-1)'; }
      if (animate) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
    }

    data.forEach(function (ev, i) {
      var b = h('button', { class: 'tl-btn', type: 'button', onclick: function () { select(i, true); }, text: ev.subtitle });
      buttons.push(b);
      list.appendChild(h('li', null, b));
    });
    box.appendChild(list); box.appendChild(panel);
    select(state.historyIndex, false);

    var extra = clear($('#historyExtra'));
    var figures = h('div', { class: 'info-card' }, h('h3', { text: t('history.figures') }));
    items('figure').forEach(function (f) {
      figures.appendChild(h('div', { class: 'figure-row' }, h('strong', { text: f.title }), h('span', { text: f.subtitle }), h('p', { text: f.body })));
    });
    var heritage = h('div', { class: 'info-card' }, h('h3', { text: t('history.heritage') }));
    items('heritage').forEach(function (f) {
      heritage.appendChild(h('div', { class: 'figure-row' }, h('strong', { text: f.title }), h('p', { text: f.body })));
    });
    extra.appendChild(h('div', { class: 'col-md-6 reveal' }, figures));
    extra.appendChild(h('div', { class: 'col-md-6 reveal' }, heritage));
  }

  /* ---- Tourisme */
  function renderTourism() {
    var grid = clear($('#experiences'));
    items('experience').forEach(function (x, i) {
      grid.appendChild(h('article', { class: 'xp reveal', style: stagger(i) },
        h('div', { class: 'xp-icon' }, icon(x.extra, 28)), h('h3', { text: x.title }), h('p', { text: x.body })));
    });
    var data = items('itinerary');
    var tabs = clear($('#itineraryTabs'));
    var panel = $('#itineraryPanel');
    if (state.itineraryIndex >= data.length) { state.itineraryIndex = 0; }
    function show(i) {
      state.itineraryIndex = i;
      $$('.tab', tabs).forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      var it = data[i];
      clear(panel);
      if (!it) { return; }
      var steps = h('ol', { class: 'steps' });
      (it.body || '').split('\n').forEach(function (line) { if (line.trim()) { steps.appendChild(h('li', { text: line.trim() })); } });
      panel.appendChild(h('span', { class: 'it-dur', text: it.subtitle }));
      panel.appendChild(steps);
    }
    data.forEach(function (it, i) {
      tabs.appendChild(h('button', { class: 'tab', type: 'button', role: 'tab', onclick: function () { show(i); },
        onkeydown: function (e) {
          var step = (document.documentElement.dir === 'rtl' ? -1 : 1);
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            var dir = e.key === 'ArrowRight' ? step : -step;
            var n = (i + dir + data.length) % data.length; show(n); $$('.tab', tabs)[n].focus(); e.preventDefault();
          }
        }, text: it.title }));
    });
    show(state.itineraryIndex);
  }

  /* ---- Économie */
  function renderEconomy() {
    var grid = clear($('#economyGrid'));
    items('economy').forEach(function (e, i) {
      grid.appendChild(h('article', { class: 'eco reveal', style: stagger(i) }, icon(e.extra, 30), h('h3', { text: e.title }), h('p', { text: e.body })));
    });
    var inv = items('invest')[0];
    var box = clear($('#investBox'));
    if (inv) {
      box.appendChild(h('div', null, h('p', { class: 'eyebrow', text: inv.subtitle }), h('h3', { text: inv.title }), h('p', { text: inv.body })));
      box.appendChild(h('a', { class: 'btn btn-lg', href: '#contact', onclick: function () { prefillContact(inv.title); } }, t('economy.cta'), icon('arrow', 18)));
    }
  }

  function prefillContact(subject) {
    var f = $('#contactForm');
    if (f && subject) { f.elements.subject.value = subject; }
  }

  /* ---- Galerie photo & vidéo */
  function renderMedia() {
    var data = items('media');
    var cats = [];
    data.forEach(function (d) { if (cats.indexOf(d.category) < 0) { cats.push(d.category); } });
    chipsFor($('#mediaFilters'), cats, state.mediaFilter, function (c) { state.mediaFilter = c; applyFilter('mediaGrid', c); updateChips($('#mediaFilters'), c, cats); });
    var grid = clear($('#mediaGrid'));
    data.forEach(function (it, i) {
      var isVideo = it.extra === 'video';
      grid.appendChild(tile(it, function () { openLightbox(visibleList('mediaGrid', data), it, this); }, i, isVideo));
    });
    applyFilter('mediaGrid', state.mediaFilter);
  }

  /* ---- Identité nationale */
  function renderIdentity() {
    var grid = clear($('#identityGrid'));
    items('symbol').forEach(function (s, i) {
      var visualNode = null, textNode = null, bodyNode = h('p', { text: s.body });
      if (s.extra === 'flag') { visualNode = h('div', { class: 'id-visual', html: ART.flag() }); }
      else if (s.extra === 'arms') { visualNode = h('div', { class: 'id-visual round', html: ART.arms() }); }
      else if (s.extra === 'anthem') {
        var m = /[«“]\s*([^»”]+?)\s*[»”]/.exec(s.body || '');
        visualNode = h('div', { class: 'id-visual' }, h('p', { class: 'id-text', text: m ? m[1] : s.title }));
      } else if (s.extra === 'motto') {
        visualNode = h('div', { class: 'id-visual' }, h('p', { class: 'id-text', text: (s.body || '').replace(/[«»“”"]/g, '').replace(/\.$/, '') }));
        bodyNode = null;
      } else if (s.extra === 'languages') {
        var tags = h('div', { class: 'lang-tags' });
        ['Shikomori', 'العربية', 'Français'].forEach(function (n) { tags.appendChild(h('span', { text: n })); });
        visualNode = h('div', { class: 'id-visual' }, tags);
      }
      grid.appendChild(h('article', { class: 'id-card reveal', style: stagger(i) }, visualNode, h('h3', { text: s.title }), bodyNode, textNode));
    });
  }

  function renderCta() {
    var art = clear($('#ctaArt'));
    art.appendChild(visual('lagoon', 'cta', 'cta', ''));
  }

  /* ------------------------------------------------------------------ cartes (Leaflet) */
  function tileLayer() {
    return L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© OpenStreetMap' });
  }

  function marker(latlng, cls) {
    return L.marker(latlng, { icon: L.divIcon({ className: 'dc-marker ' + cls, html: '<span></span>', iconSize: cls.indexOf('island') >= 0 ? [26, 26] : [18, 18] }), keyboard: true });
  }

  function lazyInit(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { rootMargin: '300px' });
    io.observe(el);
  }

  function buildMaps() {
    if (!window.L || !state.content) { return; }
    var loc = $('#locatorMap'), big = $('#islandMap');
    lazyInit(loc, function () {
      if (!state.maps.locator) {
        var m = L.map(loc, { scrollWheelZoom: false, dragging: !L.Browser.mobile, zoomControl: true, attributionControl: true }).setView([-12.4, 43.8], 4);
        tileLayer().addTo(m);
        marker([-12.2, 44.0], 'island pulse').addTo(m);
        state.maps.locator = m;
      }
    });
    lazyInit(big, function () {
      var maps = state.maps;
      if (!maps.islands) {
        maps.islands = L.map(big, { scrollWheelZoom: false }).setView([-12.1, 44.0], 8);
        tileLayer().addTo(maps.islands);
        var toggle = L.control({ position: 'topright' });
        toggle.onAdd = function () {
          var label = document.createElement('label'); label.className = 'map-toggle';
          var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = true; cb.id = 'mapPlacesToggle';
          var span = document.createElement('span'); span.id = 'mapPlacesLabel';
          cb.addEventListener('change', function () {
            maps.showPlaces = cb.checked;
            if (cb.checked) { maps.placeLayer.addTo(maps.islands); } else { maps.islands.removeLayer(maps.placeLayer); }
          });
          label.appendChild(cb); label.appendChild(span);
          L.DomEvent.disableClickPropagation(label);
          return label;
        };
        toggle.addTo(maps.islands);
      }
      refreshIslandMarkers();
    });
    if (state.maps.islands) { refreshIslandMarkers(); }
  }

  function popupNode(title, text, onOpen) {
    var n = h('div', null, h('p', { class: 'popup-title', text: title }), h('p', { class: 'popup-text', text: text }));
    if (onOpen) { n.appendChild(h('button', { class: 'popup-btn', type: 'button', onclick: onOpen, text: t('islands.explore') })); }
    return n;
  }

  function refreshIslandMarkers() {
    var maps = state.maps;
    if (!maps.islands || !state.content) { return; }
    if (maps.layer) { maps.islands.removeLayer(maps.layer); }
    if (maps.placeLayer) { maps.islands.removeLayer(maps.placeLayer); }
    maps.layer = L.layerGroup(); maps.placeLayer = L.layerGroup(); maps.placeMarkers = {};
    var pts = [];
    state.content.islands.forEach(function (isl) {
      var ll = [isl.lat, isl.lng]; pts.push(ll);
      marker(ll, 'island').bindPopup(popupNode(isl.name, isl.tagline, function () { openIsland(isl.slug); })).addTo(maps.layer);
      isl.places.forEach(function (p) {
        var pm = marker([p.lat, p.lng], 'poi').bindPopup(popupNode(p.name, p.description));
        pm.addTo(maps.placeLayer);
        maps.placeMarkers[isl.slug + '/' + p.slug] = pm;
      });
    });
    maps.layer.addTo(maps.islands);
    if (maps.showPlaces) { maps.placeLayer.addTo(maps.islands); }
    var lbl = $('#mapPlacesLabel'); if (lbl) { lbl.textContent = t('islands.mustsee'); }
    if (!maps.fitted) { maps.islands.fitBounds(L.latLngBounds(pts), { padding: [60, 60] }); maps.fitted = true; }
    setTimeout(function () { maps.islands.invalidateSize(); }, 200);
  }

  /* ------------------------------------------------------------------ visionneuse */
  function openLightbox(list, current, opener) {
    var lb = state.lightbox;
    lb.list = list; lb.index = Math.max(0, list.indexOf(current)); lb.opener = opener || document.activeElement;
    $('#lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
    renderLightbox();
    $('#lbClose').focus();
  }

  function renderLightbox() {
    var lb = state.lightbox, it = lb.list[lb.index];
    if (!it) { return; }
    var stage = clear($('#lbStage'));
    var m = it.imageKey ? state.media[it.imageKey] : null;
    if (m && m.video) {
      var v = h('video', { controls: true, autoplay: true, playsinline: true, preload: 'metadata', 'aria-label': it.title });
      v.src = '/media/' + encodeURIComponent(m.video);
      stage.appendChild(h('div', { class: 'vis' }, h('div', { class: 'vis-art', html: ART.render(it.category, it.id) }), v));
    } else {
      stage.appendChild(visual(it.category, it.id, it.imageKey, it.title));
    }
    var cap = clear($('#lbCaption'));
    cap.appendChild(h('strong', { text: it.title }));
    if (it.subtitle) { cap.appendChild(h('span', { text: it.subtitle })); }
    $('#lbPrev').hidden = $('#lbNext').hidden = lb.list.length < 2;
  }

  function stepLightbox(d) {
    var lb = state.lightbox;
    if (!lb.list.length) { return; }
    lb.index = (lb.index + d + lb.list.length) % lb.list.length;
    renderLightbox();
  }

  function closeLightbox() {
    $('#lightbox').hidden = true;
    clear($('#lbStage'));
    document.body.style.overflow = '';
    if (state.lightbox.opener && state.lightbox.opener.focus) { state.lightbox.opener.focus(); }
  }

  /* ------------------------------------------------------------------ recherche */
  var searchTimer = null;

  function openSearch() {
    $('#searchOverlay').hidden = false;
    document.body.style.overflow = 'hidden';
    var input = $('#searchInput'); input.value = ''; input.focus();
    renderSearch(null);
  }

  function closeSearch() {
    $('#searchOverlay').hidden = true;
    document.body.style.overflow = '';
    $('#searchOpen').focus();
  }

  function renderSearch(hits) {
    var ul = clear($('#searchResults'));
    if (hits === null) { ul.appendChild(h('li', { class: 'search-msg', text: t('search.hint') })); return; }
    if (!hits.length) { ul.appendChild(h('li', { class: 'search-msg', text: t('search.none') })); return; }
    hits.forEach(function (hit) {
      ul.appendChild(h('li', null, h('button', { type: 'button', onclick: function () { goToHit(hit); } },
        h('strong', { text: hit.title }), h('small', { text: hit.snippet || '' }))));
    });
  }

  function goToHit(hit) {
    closeSearch();
    if ((hit.type === 'island' || hit.type === 'place') && hit.ref) {
      document.getElementById('iles').scrollIntoView({ behavior: 'smooth' });
      setTimeout(function () { openIsland(hit.ref); }, 400);
    } else {
      var target = document.getElementById(hit.section);
      if (target) { target.scrollIntoView({ behavior: 'smooth' }); }
    }
  }

  function onSearchInput() {
    var q = $('#searchInput').value.trim();
    clearTimeout(searchTimer);
    if (q.length < 2) { renderSearch(null); return; }
    searchTimer = setTimeout(function () {
      api('/api/search?q=' + encodeURIComponent(q) + '&lang=' + state.lang)
        .then(renderSearch).catch(function () { renderSearch([]); });
    }, 250);
  }

  /* ------------------------------------------------------------------ formulaires */
  function setStatus(node, kind, text) {
    node.className = 'form-status' + (kind ? ' ' + kind : '');
    node.textContent = text || '';
  }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  function initContactForm() {
    var form = $('#contactForm'), status = $('#contactStatus');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var payload = { name: f.name.value.trim(), email: f.email.value.trim(), subject: f.subject.value.trim(),
        message: f.message.value.trim(), lang: state.lang, website: f.website.value };
      ['name', 'email', 'subject', 'message'].forEach(function (k) { f[k].removeAttribute('aria-invalid'); });
      var bad = [];
      if (!payload.name) { bad.push('name'); }
      if (!validEmail(payload.email)) { bad.push('email'); }
      if (!payload.subject) { bad.push('subject'); }
      if (payload.message.length < 10) { bad.push('message'); }
      if (bad.length) {
        bad.forEach(function (k) { f[k].setAttribute('aria-invalid', 'true'); });
        f[bad[0]].focus();
        setStatus(status, 'err', t('err.validation'));
        return;
      }
      var btn = $('button[type="submit"]', form); btn.disabled = true; setStatus(status, '', t('loading'));
      api('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function () { form.reset(); setStatus(status, 'ok', t('contact.ok')); })
        .catch(function (err) { setStatus(status, 'err', errorText(err)); })
        .then(function () { btn.disabled = false; });
    });
  }

  function initTestimonialForm() {
    var form = $('#testiForm'), status = $('#testiStatus'), preview = $('#testiPreview');
    form.elements.photo.addEventListener('change', function () {
      var file = this.files && this.files[0];
      if (preview.src && preview.src.indexOf('blob:') === 0) { URL.revokeObjectURL(preview.src); }
      if (!file) { preview.hidden = true; return; }
      if (file.size > MAX_PHOTO) { setStatus(status, 'err', t('err.photo_too_large')); this.value = ''; preview.hidden = true; return; }
      if (['image/jpeg', 'image/png', 'image/gif', 'image/webp'].indexOf(file.type) < 0) { setStatus(status, 'err', t('err.invalid_photo')); this.value = ''; preview.hidden = true; return; }
      setStatus(status, '', '');
      preview.src = URL.createObjectURL(file); preview.hidden = false;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, name = f.name.value.trim(), msg = f.message.value.trim();
      ['name', 'message'].forEach(function (k) { f[k].removeAttribute('aria-invalid'); });
      if (!name) { f.name.setAttribute('aria-invalid', 'true'); f.name.focus(); setStatus(status, 'err', t('err.invalid_name')); return; }
      if (msg.length < 10 || msg.length > 1000) { f.message.setAttribute('aria-invalid', 'true'); f.message.focus(); setStatus(status, 'err', t('err.invalid_message')); return; }
      var data = new FormData(form); data.set('lang', state.lang);
      var btn = $('button[type="submit"]', form); btn.disabled = true; setStatus(status, '', t('loading'));
      api('/api/testimonials', { method: 'POST', body: data })
        .then(function () { form.reset(); preview.hidden = true; setStatus(status, 'ok', t('testi.ok')); })
        .catch(function (err) { setStatus(status, 'err', errorText(err)); })
        .then(function () { btn.disabled = false; });
    });
  }

  function loadTestimonials() {
    api('/api/testimonials').then(function (list) {
      var box = clear($('#testiList'));
      if (!list || !list.length) { box.appendChild(h('p', { class: 'empty', text: t('testi.empty') })); return; }
      list.forEach(function (x) {
        box.appendChild(h('article', { class: 'testi' },
          x.hasPhoto ? h('img', { src: '/api/testimonials/' + x.id + '/photo', alt: x.author, loading: 'lazy', width: '84', height: '84' }) : null,
          h('div', null, h('blockquote', { text: x.message }), h('cite', { text: x.author }), x.origin ? h('small', { text: x.origin }) : null)));
      });
    }).catch(function () { clear($('#testiList')).appendChild(h('p', { class: 'empty', text: t('loadError') })); });
  }

  function renderShare() {
    var box = clear($('#shareLinks'));
    var url = encodeURIComponent(window.location.origin + window.location.pathname);
    var text = encodeURIComponent(t('meta.title'));
    [['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + url],
     ['X', 'https://twitter.com/intent/tweet?url=' + url + '&text=' + text],
     ['WhatsApp', 'https://wa.me/?text=' + text + '%20' + url]].forEach(function (s) {
      box.appendChild(h('a', { href: s[1], target: '_blank', rel: 'noopener noreferrer' }, icon('share', 16), s[0]));
    });
  }

  /* ------------------------------------------------------------------ comportements de page */
  function observeReveals(root) {
    var nodes = $$('.reveal:not(.in)', root);
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (n) { n.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function initNav() {
    var nav = $('#siteNav'), top = $('#toTop'), menu = $('#navMenu');
    function onScroll() {
      nav.classList.toggle('scrolled', window.scrollY > 40);
      top.hidden = window.scrollY < 700;
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    menu.addEventListener('show.bs.collapse', function () { nav.classList.add('menu-open'); });
    menu.addEventListener('hidden.bs.collapse', function () { nav.classList.remove('menu-open'); });
    $$('.navbar-nav .nav-link').forEach(function (a) {
      a.addEventListener('click', function () {
        var inst = bootstrap.Collapse.getInstance(menu);
        if (inst && menu.classList.contains('show')) { inst.hide(); }
      });
    });
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var map = { accueil: 'accueil', bienvenue: 'bienvenue', iles: 'iles', merveilles: 'bienvenue', culture: 'culture', gastronomie: 'gastronomie',
      histoire: 'histoire', tourisme: 'tourisme', economie: 'economie', galerie: 'galerie', identite: 'galerie', temoignages: 'contact', decouverte: 'contact', contact: 'contact' };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) { return; }
          var target = map[en.target.id];
          $$('.navbar-nav .nav-link').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + target); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) { io.observe(s); } });
    }
  }

  function initHero() {
    var layers = ART.hero();
    function put(id, svg) { $(id).innerHTML = '<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + svg + '</svg>'; }
    put('#heroSky', layers.sky); put('#heroFar', layers.far); put('#heroSea', layers.sea); put('#heroFore', layers.fore);

    var els = $$('.hero-layer'), hero = $('#accueil'), ticking = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    window.addEventListener('scroll', function () {
      if (ticking) { return; }
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < hero.offsetHeight) {
          els.forEach(function (n) { n.style.transform = 'translate3d(0,' + (y * parseFloat(n.getAttribute('data-speed'))).toFixed(1) + 'px,0)'; });
        }
        ticking = false;
      });
    }, { passive: true });
  }

  function applyHeroMedia() {
    var box = clear($('#heroMedia')), m = state.media.hero;
    if (!m) { return; }
    if (m.video) {
      var v = h('video', { autoplay: true, muted: true, loop: true, playsinline: true, 'aria-hidden': 'true' });
      v.muted = true; v.src = '/media/' + encodeURIComponent(m.video); box.appendChild(v);
    } else if (m.image) {
      var img = new Image(); img.alt = ''; img.decoding = 'async';
      img.addEventListener('error', function () { img.remove(); });
      img.src = '/media/' + encodeURIComponent(m.image); box.appendChild(img);
    }
  }

  function initKeyboard() {
    document.addEventListener('keydown', function (e) {
      var lbOpen = !$('#lightbox').hidden, searchOpen = !$('#searchOverlay').hidden;
      if (lbOpen) {
        var rtl = document.documentElement.dir === 'rtl';
        if (e.key === 'Escape') { closeLightbox(); }
        else if (e.key === 'ArrowRight') { stepLightbox(rtl ? -1 : 1); }
        else if (e.key === 'ArrowLeft') { stepLightbox(rtl ? 1 : -1); }
        else if (e.key === 'Tab') {
          var f = $$('#lightbox button:not([hidden]), #lightbox video').filter(function (n) { return n.offsetParent !== null; });
          if (f.length) {
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
            else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
          }
        }
      } else if (searchOpen && e.key === 'Escape') { closeSearch(); }
    });
  }

  function initStaticIcons() {
    $$('[data-icon]').forEach(function (n) { n.innerHTML = ART.icon(n.getAttribute('data-icon'), 22); });
    $('#logoMark').innerHTML = ART.logoMark();
    $('#logoMarkFooter').innerHTML = ART.logoMark();
    $('#year').textContent = String(new Date().getFullYear());
  }

  function init() {
    initStaticIcons();
    initHero();
    initNav();
    initKeyboard();
    initContactForm();
    initTestimonialForm();
    $$('.lang-switch button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
    $('#searchOpen').addEventListener('click', openSearch);
    $('#searchClose').addEventListener('click', closeSearch);
    $('#searchOverlay').addEventListener('click', function (e) { if (e.target === this) { closeSearch(); } });
    $('#searchInput').addEventListener('input', onSearchInput);
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', function () { stepLightbox(-1); });
    $('#lbNext').addEventListener('click', function () { stepLightbox(1); });
    $('#lightbox').addEventListener('click', function (e) { if (e.target === this) { closeLightbox(); } });
    $('#ctaButton').addEventListener('click', function () { prefillContact(t('cta.subject')); });
    observeReveals(document);
    setLang(detectLang(), true);
    loadMedia().then(function () { applyHeroMedia(); return loadContent(); });
    loadTestimonials();
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
}());
