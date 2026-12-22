function fmtDate(v) {
  // Les dates du serveur sont en UTC (sans fuseau) : on les affiche à l'heure locale du navigateur.
  if (!v) return '';
  var d = new Date(/(Z|[+-]\d\d:?\d\d)$/.test(v) ? v : v + 'Z');
  return isNaN(d) ? v : d.toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' });
}
/* Page de modération : les identifiants restent en mémoire (jamais stockés) et sont envoyés en HTTP Basic. */
(function () {
  'use strict';
  var auth = null, tab = 'PENDING';
  function $(s) { return document.querySelector(s); }
  function h(tag, props) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === 'text') { n.textContent = props[k]; } else if (k.indexOf('on') === 0) { n.addEventListener(k.slice(2), props[k]); } else { n.setAttribute(k, props[k]); }
    });
    for (var i = 2; i < arguments.length; i++) { if (arguments[i]) { n.appendChild(arguments[i]); } }
    return n;
  }
  function call(path, method) {
    return fetch(path, { method: method || 'GET', headers: { Authorization: auth } }).then(function (r) {
      if (!r.ok) { var e = new Error('http'); e.status = r.status; throw e; }
      return r.json();
    });
  }
  function photoUrl(id) { return '/api/admin/testimonials/' + id + '/photo'; }
  function loadPhoto(img, id) {
    fetch(photoUrl(id), { headers: { Authorization: auth } }).then(function (r) { return r.ok ? r.blob() : null; })
      .then(function (b) { if (b) { img.src = URL.createObjectURL(b); } });
  }
  function render() {
    var list = $('#list'); list.textContent = '';
    if (tab === 'MESSAGES') {
      call('/api/admin/messages').then(function (rows) {
        if (!rows.length) { list.appendChild(h('p', { text: 'Aucun message.' })); }
        rows.forEach(function (m) {
          list.appendChild(h('div', { class: 'adm-card' },
            h('strong', { text: m.subject }),
            h('div', { class: 'adm-meta', text: m.name + ' <' + m.email + '> — ' + fmtDate(m.createdAt) + (m.handled ? ' — traité' : '') }),
            h('p', { class: 'adm-msg mt-2 mb-2', text: m.message }),
            m.handled ? null : h('button', { class: 'btn btn-outline-dc btn-sm', type: 'button', text: 'Marquer comme traité', onclick: function () { call('/api/admin/messages/' + m.id + '/handled', 'POST').then(render); } })));
        });
      });
      return;
    }
    call('/api/admin/testimonials?status=' + tab).then(function (rows) {
      if (!rows.length) { list.appendChild(h('p', { text: 'Aucun témoignage.' })); }
      rows.forEach(function (x) {
        var img = x.hasPhoto ? h('img', { alt: 'Photo jointe' }) : null;
        if (img) { loadPhoto(img, x.id); }
        var actions = h('div', { class: 'd-flex gap-2 mt-2' });
        if (tab !== 'APPROVED') { actions.appendChild(h('button', { class: 'btn btn-gold btn-sm', type: 'button', text: 'Approuver', onclick: function () { call('/api/admin/testimonials/' + x.id + '/approve', 'POST').then(render); } })); }
        if (tab !== 'REJECTED') { actions.appendChild(h('button', { class: 'btn btn-outline-dc btn-sm', type: 'button', text: 'Refuser', onclick: function () { call('/api/admin/testimonials/' + x.id + '/reject', 'POST').then(render); } })); }
        list.appendChild(h('div', { class: 'adm-card' },
          h('strong', { text: x.author + (x.origin ? ' (' + x.origin + ')' : '') }),
          h('div', { class: 'adm-meta', text: fmtDate(x.createdAt) + ' — ' + x.lang }),
          h('p', { class: 'adm-msg mt-2 mb-0', text: x.message }), img, actions));
      });
    }).catch(function () { list.appendChild(h('p', { class: 'form-status err', text: 'Accès refusé ou erreur.' })); });
  }
  $('#login').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements;
    auth = 'Basic ' + btoa(unescape(encodeURIComponent(f.user.value + ':' + f.pass.value)));
    call('/api/admin/testimonials?status=PENDING').then(function () {
      $('#login').hidden = true; $('#panel').hidden = false; render();
    }).catch(function () { auth = null; var s = $('#loginStatus'); s.className = 'form-status err'; s.textContent = 'Identifiants invalides, ou compte administrateur non configuré (ADMIN_PASSWORD).'; });
  });
  document.querySelectorAll('#tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#tabs button').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active'); tab = b.getAttribute('data-tab'); render();
    });
  });
}());