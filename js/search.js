/* ==========================================================================
   JelajahNusa — search.js
   Pencarian destinasi real-time (nama, kota/provinsi, kategori).
   Dipakai di hero beranda, overlay pencarian navbar, dan katalog.
   ========================================================================== */
(function () {
  'use strict';

  var JN = (window.JN = window.JN || {});

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function haystack(dest) {
    return normalize([
      dest.name,
      dest.slug,
      dest.location,
      dest.province,
      dest.category,
      (dest.keywords || []).join(' ')
    ].join(' '));
  }

  /**
   * Filter destinasi berdasarkan kata kunci.
   * Semua kata pada query harus ditemukan di nama/lokasi/provinsi/kategori/keywords.
   */
  function searchDestinations(query, list) {
    var source = list || (window.JN_DATA ? JN_DATA.destinations : []);
    var tokens = normalize(query).split(' ').filter(Boolean);
    if (!tokens.length) return source.slice();
    return source.filter(function (dest) {
      var text = haystack(dest);
      return tokens.every(function (token) {
        return text.indexOf(token) !== -1;
      });
    });
  }

  JN.searchDestinations = searchDestinations;
  JN.normalize = normalize;
  JN.escapeHtml = escapeHtml;

  function suggestionHtml(dest) {
    return (
      '<a class="search-suggest__item" href="detail.html?slug=' + encodeURIComponent(dest.slug) + '">' +
      '<img src="' + escapeHtml(dest.image) + '" alt="" width="52" height="52" loading="lazy">' +
      '<span><strong>' + escapeHtml(dest.name) + '</strong>' +
      '<span>' + escapeHtml(dest.location) + ' &middot; ' + escapeHtml(dest.category) + '</span></span>' +
      '</a>'
    );
  }

  function renderSuggestions(box, query) {
    if (!box) return;
    var q = String(query || '').trim();
    if (!q) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    var results = searchDestinations(q);
    var top = results.slice(0, 5);
    if (!top.length) {
      box.innerHTML =
        '<div class="search-suggest__empty">Tidak ada destinasi yang cocok dengan &ldquo;' + escapeHtml(q) + '&rdquo;.<br>Coba kata kunci lain seperti <strong>Bali</strong>, <strong>pantai</strong>, atau <strong>Jawa Timur</strong>.</div>';
      box.hidden = false;
      return;
    }
    box.innerHTML =
      top.map(suggestionHtml).join('') +
      '<a class="search-suggest__all" href="explore.html?q=' + encodeURIComponent(q) + '">' +
      '<span>Lihat semua hasil untuk &ldquo;' + escapeHtml(q) + '&rdquo;</span>' +
      '<span aria-hidden="true">&rarr;</span></a>';
    box.hidden = false;
  }

  /* Batasi tinggi dropdown saran agar selalu muat di viewport (termasuk saat keyboard mobile terbuka). */
  function fitSuggestions(box) {
    if (!box || box.hidden) return;
    var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    var top = box.getBoundingClientRect().top;
    var available = vh - top - 16;
    if (available < 160) available = 160;
    box.style.maxHeight = Math.min(360, Math.floor(available)) + 'px';
  }

  /* Saat dropdown baru terbuka dan ruang di bawah input sempit (layar kecil / keyboard terbuka),
     geser halaman sedikit agar input + dropdown muat di viewport. */
  function revealSuggestions(input, box) {
    if (!box || box.hidden) return;
    window.requestAnimationFrame(function () {
      if (box.hidden) return;
      var vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
      var header = document.querySelector('.site-header');
      var headerBottom = header ? header.getBoundingClientRect().bottom : 80;
      var inputTop = input.getBoundingClientRect().top;
      var boxTop = box.getBoundingClientRect().top;
      var desired = Math.min(300, Math.max(200, vh * 0.42));
      var deficit = boxTop + desired - (vh - 12);
      if (deficit > 0) {
        var shift = Math.min(deficit, Math.max(0, inputTop - (headerBottom + 16)));
        if (shift > 0) window.scrollBy({ top: shift, left: 0, behavior: 'instant' });
      }
      fitSuggestions(box);
    });
  }

  /* Scroll snap dinonaktifkan sementara saat dropdown saran terbuka agar halaman bisa digeser
     untuk menampilkan seluruh saran tanpa "ditarik" kembali ke awal slide. */
  function setSnapPaused(paused) {
    document.documentElement.classList.toggle('snap-paused', !!paused);
  }

  function bindSearchForm(formId, inputId, boxId) {
    var form = document.getElementById(formId);
    var input = document.getElementById(inputId);
    var box = document.getElementById(boxId);
    if (!form || !input) return;

    function refreshSuggestions() {
      var wasHidden = !box || box.hidden;
      renderSuggestions(box, input.value);
      if (box) {
        if (box.hidden) {
          box.style.maxHeight = '';
          setSnapPaused(false);
        } else {
          setSnapPaused(true);
          if (wasHidden && formId !== 'navSearchForm') {
            revealSuggestions(input, box);
          } else {
            window.requestAnimationFrame(function () { fitSuggestions(box); });
          }
        }
      }
    }

    input.addEventListener('input', refreshSuggestions);

    input.addEventListener('focus', function () {
      if (input.value.trim()) refreshSuggestions();
    });

    if (box) {
      var refit = function () { fitSuggestions(box); };
      window.addEventListener('scroll', refit, { passive: true });
      window.addEventListener('resize', refit);
      window.addEventListener('orientationchange', refit);
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', refit);
        window.visualViewport.addEventListener('scroll', refit);
      }
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var q = input.value.trim();
      window.location.href = q ? 'explore.html?q=' + encodeURIComponent(q) : 'explore.html';
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && box) {
        box.hidden = true;
        box.style.maxHeight = '';
        setSnapPaused(false);
      }
      if (event.key === 'Enter') {
        // Let the form submit handler run.
      }
    });

    document.addEventListener('click', function (event) {
      if (!box || box.hidden) return;
      if (form.contains(event.target) || box.contains(event.target)) return;
      box.hidden = true;
      box.style.maxHeight = '';
      setSnapPaused(false);
    });
  }

  /* ---------- Navbar search overlay ---------- */
  function initNavSearch() {
    var openBtn = document.getElementById('navSearchBtn');
    var overlay = document.getElementById('navSearch');
    if (!openBtn || !overlay) return;
    var closeBtn = overlay.querySelector('[data-close-search]');
    var input = overlay.querySelector('#navSearchInput');

    function open() {
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      window.setTimeout(function () { if (input) input.focus(); }, 60);
    }

    function close() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      var box = overlay.querySelector('.search-suggest');
      if (box) box.hidden = true;
      setSnapPaused(false);
      openBtn.focus();
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && overlay.classList.contains('is-open')) close();
    });
  }

  /* ---------- Custom clear buttons (replaces native search cancel) ---------- */
  function initClearButtons() {
    var buttons = document.querySelectorAll('[data-clear-target]');
    for (var i = 0; i < buttons.length; i++) {
      (function (btn) {
        var input = document.getElementById(btn.getAttribute('data-clear-target'));
        if (!input) {
          btn.hidden = true;
          return;
        }
        function sync() {
          btn.hidden = !input.value;
        }
        input.addEventListener('input', sync);
        btn.addEventListener('click', function () {
          input.value = '';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.focus();
        });
        sync();
      })(buttons[i]);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindSearchForm('heroSearchForm', 'heroSearch', 'heroSuggestions');
    bindSearchForm('navSearchForm', 'navSearchInput', 'navSuggestions');
    initNavSearch();
    initClearButtons();

    // Quick keyword chips in hero
    var hint = document.querySelector('.hero__search-hint');
    if (hint) {
      hint.addEventListener('click', function (event) {
        var btn = event.target.closest('[data-query]');
        if (!btn) return;
        var input = document.getElementById('heroSearch');
        var form = document.getElementById('heroSearchForm');
        if (input && form) {
          input.value = btn.getAttribute('data-query');
          input.focus();
          renderSuggestions(document.getElementById('heroSuggestions'), input.value);
        }
      });
    }
  });
})();
