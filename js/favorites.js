/* ==========================================================================
   JelajahNusa — favorites.js
   Sistem favorit berbasis LocalStorage + toast + render halaman Favorites.
   ========================================================================== */
(function () {
  'use strict';

  var JN = (window.JN = window.JN || {});
  var KEY = 'jelajahnusa:favorites';

  function readStore() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.map(Number).filter(function (n) { return !isNaN(n); });
    } catch (err) {
      return [];
    }
  }

  function writeStore(list) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(list));
    } catch (err) {
      /* LocalStorage can be blocked (private mode); keep in-memory state. */
    }
  }

  var ids = readStore();
  var listeners = [];

  function getAll() {
    return ids.slice();
  }

  function has(id) {
    return ids.indexOf(Number(id)) !== -1;
  }

  function count() {
    return ids.length;
  }

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(getAll()); } catch (err) { /* ignore listener errors */ }
    });
  }

  function onChange(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function labelFor(btn, active) {
    var name = btn.getAttribute('data-name') || '';
    if (btn.classList.contains('detail-hero__fav')) {
      var span = btn.querySelector('span');
      if (span) span.textContent = active ? 'Tersimpan di Favorit' : 'Tambah ke Favorit';
    }
    var text = active
      ? 'Hapus ' + (name || 'destinasi ini') + ' dari favorit'
      : 'Tambahkan ' + (name || 'destinasi ini') + ' ke favorit';
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
  }

  function syncButtons() {
    var buttons = document.querySelectorAll('.fav-btn');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var active = has(btn.getAttribute('data-id'));
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      labelFor(btn, active);
    }
  }

  function pop(btn) {
    if (!btn) return;
    btn.classList.remove('is-pop');
    // force reflow so the animation can replay
    void btn.offsetWidth;
    btn.classList.add('is-pop');
    window.setTimeout(function () { btn.classList.remove('is-pop'); }, 500);
  }

  function toggle(id) {
    id = Number(id);
    var active;
    if (has(id)) {
      ids = ids.filter(function (n) { return n !== id; });
      active = false;
    } else {
      ids.push(id);
      active = true;
    }
    writeStore(ids);
    syncButtons();
    notify();
    return active;
  }

  function remove(id) {
    id = Number(id);
    if (!has(id)) return;
    ids = ids.filter(function (n) { return n !== id; });
    writeStore(ids);
    syncButtons();
    notify();
  }

  /* ---------- Toast ---------- */
  var toastEl = null;
  var toastTimer = null;

  function ensureToast() {
    if (toastEl) return toastEl;
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.id = 'jnToast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
    return toastEl;
  }

  function toast(message) {
    var el = ensureToast();
    el.textContent = message;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2400);
  }

  JN.toast = toast;

  /* ---------- Click delegation ---------- */
  document.addEventListener('click', function (event) {
    var btn = event.target.closest ? event.target.closest('.fav-btn') : null;
    if (!btn) return;
    event.preventDefault();
    var id = Number(btn.getAttribute('data-id'));
    if (isNaN(id)) return;
    var dest = (JN_DATA.destinations || []).filter(function (d) { return d.id === id; })[0];
    var active = toggle(id);
    pop(btn);
    var name = dest ? dest.name : (btn.getAttribute('data-name') || 'Destinasi');
    toast(active ? name + ' ditambahkan ke favorit.' : name + ' dihapus dari favorit.');
  });

  /* ---------- Favorites page ---------- */
  function renderFavoritesPage() {
    var grid = document.getElementById('favoritesGrid');
    if (!grid) return;
    var summary = document.getElementById('favoritesSummary');
    var list = (JN_DATA.destinations || []).filter(function (d) { return has(d.id); });
    grid.innerHTML = '';

    if (!list.length) {
      if (JN.masonry) JN.masonry.destroy(grid);
      if (summary) summary.innerHTML = '';
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML =
        '<span class="empty-state__icon" aria-hidden="true">' +
        '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7.5-4.6-9.8-9.1C.7 8.7 2.4 5 6 5c2.1 0 3.6 1.2 4.5 2.5l1.5 2 1.5-2C14.4 6.2 15.9 5 18 5c3.6 0 5.3 3.7 3.8 6.9C19.5 16.4 12 21 12 21z"/></svg>' +
        '</span>' +
        '<h3>Belum ada destinasi favorit.</h3>' +
        '<p>Simpan destinasi impian Anda dengan menekan ikon hati pada kartu destinasi. Favorit tetap tersimpan meskipun halaman di-refresh.</p>' +
        '<a class="btn btn--dark" href="explore.html">Mulai Jelajahi</a>';
      grid.appendChild(empty);
      grid.className = '';
      return;
    }

    grid.className = 'destination-grid';
    if (summary) {
      summary.innerHTML =
        '<p>Kamu menyimpan <strong>' + list.length + '</strong> destinasi favorit. Siap dijadikan rencana perjalanan berikutnya.</p>' +
        '<a class="btn btn--ghost btn--sm" href="explore.html">Tambah Destinasi Lain</a>';
    }
    list.forEach(function (dest, i) {
      grid.insertAdjacentHTML('beforeend', JN.renderCard(dest, i));
    });
    if (JN.masonry) JN.masonry.refresh(grid);
    syncButtons();
  }

  onChange(renderFavoritesPage);

  document.addEventListener('DOMContentLoaded', function () {
    syncButtons();
    renderFavoritesPage();
  });

  window.addEventListener('storage', function (event) {
    if (event.key !== KEY) return;
    ids = readStore();
    syncButtons();
    notify();
  });

  JN.fav = {
    getAll: getAll,
    has: has,
    count: count,
    toggle: toggle,
    remove: remove,
    sync: syncButtons,
    onChange: onChange
  };
})();
