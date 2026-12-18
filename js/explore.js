/* ==========================================================================
   JelajahNusa — explore.js
   Render kartu destinasi + katalog: search, filter kategori, filter lokasi,
   sorting, Load More, sinkronisasi URL, empty state.
   ========================================================================== */
(function () {
  'use strict';

  var JN = (window.JN = window.JN || {});
  var esc = function (s) {
    return JN.escapeHtml ? JN.escapeHtml(s) : String(s == null ? '' : s);
  };

  var ICON = {
    heart:
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-7.5-4.6-9.8-9.1C.7 8.7 2.4 5 6 5c2.1 0 3.6 1.2 4.5 2.5l1.5 2 1.5-2C14.4 6.2 15.9 5 18 5c3.6 0 5.3 3.7 3.8 6.9C19.5 16.4 12 21 12 21z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pin:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    star:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z"/></svg>',
    arrow:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  function shortText(text, max) {
    var t = String(text || '').trim();
    if (t.length <= max) return t;
    var cut = t.slice(0, max);
    var lastSpace = cut.lastIndexOf(' ');
    return cut.slice(0, lastSpace > 80 ? lastSpace : max).replace(/[,.;:\s]+$/, '') + '…';
  }

  function slugify(str) {
    return String(str || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  /* Variasi rasio foto per destinasi agar terbentuk ritme Masonry Portfolio Gallery. */
  var CARD_SHAPES = ['tall', 'wide', 'square', 'base', 'wide', 'tall', 'square', 'base', 'wide', 'tall', 'base', 'square'];

  function shapeFor(dest) {
    var id = Number(dest && dest.id) || 1;
    var idx = ((id - 1) % CARD_SHAPES.length + CARD_SHAPES.length) % CARD_SHAPES.length;
    return CARD_SHAPES[idx];
  }

  /** HTML satu kartu destinasi. */
  function renderCard(dest, index) {
    var href = 'detail.html?slug=' + encodeURIComponent(dest.slug);
    var name = esc(dest.name);
    var desc = shortText(dest.description, 128);
    var shape = shapeFor(dest);
    return (
      '<article class="destination-card destination-card--' + shape + '" style="--i:' + (index || 0) + '">' +
        '<div class="destination-card__media">' +
          '<a href="' + href + '" aria-label="Lihat detail ' + name + '">' +
            '<img src="' + esc(dest.image) + '" alt="Pemandangan ' + name + ' di ' + esc(dest.location) + ', ' + esc(dest.province) + '" width="1400" height="960" loading="lazy">' +
          '</a>' +
          '<span class="badge destination-card__badge">' + esc(dest.category) + '</span>' +
          '<button class="fav-btn destination-card__fav" type="button" data-id="' + dest.id + '" data-name="' + name + '" aria-pressed="false" aria-label="Tambahkan ' + name + ' ke favorit">' + ICON.heart + '</button>' +
        '</div>' +
        '<div class="destination-card__body">' +
          '<span class="destination-card__place">' + ICON.pin + esc(dest.location) + ', ' + esc(dest.province) + '</span>' +
          '<h3 class="destination-card__title"><a href="' + href + '">' + name + '</a></h3>' +
          '<p class="destination-card__desc">' + esc(desc) + '</p>' +
          '<div class="destination-card__footer">' +
            '<span class="destination-card__pop" title="Skor popularitas">' + ICON.star + 'Popularitas ' + esc(dest.popularity) + '</span>' +
            '<a class="text-link" href="' + href + '">View Details ' + ICON.arrow + '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  JN.renderCard = renderCard;

  /* ---------- Catalog controller ---------- */
  function initCatalog() {
    var root = document.getElementById('catalog');
    if (!root) return;
    var data = window.JN_DATA.destinations || [];
    var isExplorePage = root.getAttribute('data-page') === 'explore';
    var pageSize = Number(root.getAttribute('data-page-size')) || 6;

    var grid = document.getElementById('catalogGrid');
    var countEl = document.getElementById('catalogCount');
    var moreBtn = document.getElementById('catalogLoadMore');
    var moreWrap = document.getElementById('catalogFooter');
    var emptyEl = document.getElementById('catalogEmpty');
    var searchInput = document.getElementById('catalogSearch');
    var categoryBox = document.getElementById('catalogCategory');
    var locationSelect = document.getElementById('catalogLocation');
    var sortSelect = document.getElementById('catalogSort');
    var resetBtn = document.getElementById('catalogReset');
    if (!grid) return;

    var state = {
      q: '',
      category: 'all',
      location: 'all',
      sort: 'popular-desc',
      visible: pageSize
    };

    var categorySlugs = {};
    (window.JN_DATA.categories || []).forEach(function (c) {
      categorySlugs[c.name] = c.slug;
    });

    /* Build category chips with real counts */
    if (categoryBox) {
      var counts = {};
      data.forEach(function (d) {
        var slug = categorySlugs[d.category] || slugify(d.category);
        counts[slug] = (counts[slug] || 0) + 1;
      });
      var html = '<button class="chip is-active" type="button" data-category="all" aria-pressed="true">Semua <span class="chip__count">' + data.length + '</span></button>';
      (window.JN_DATA.categories || []).forEach(function (c) {
        html +=
          '<button class="chip" type="button" data-category="' + c.slug + '" aria-pressed="false">' +
          esc(c.name) + ' <span class="chip__count">' + (counts[c.slug] || 0) + '</span></button>';
      });
      categoryBox.innerHTML = html;
    }

    /* Build province options */
    if (locationSelect) {
      var provinces = [];
      data.forEach(function (d) {
        if (provinces.indexOf(d.province) === -1) provinces.push(d.province);
      });
      provinces.sort(function (a, b) { return a.localeCompare(b, 'id'); });
      var opts = '<option value="all">Semua Lokasi</option>';
      provinces.forEach(function (p) {
        opts += '<option value="' + esc(p) + '">' + esc(p) + '</option>';
      });
      locationSelect.innerHTML = opts;
    }

    /* Read initial state from URL on explore page */
    if (isExplorePage) {
      var params = new URLSearchParams(window.location.search);
      if (params.get('q')) state.q = params.get('q');
      if (params.get('category')) state.category = params.get('category');
      if (params.get('location')) state.location = params.get('location');
      if (params.get('sort')) state.sort = params.get('sort');
    }

    function syncControls() {
      if (searchInput && searchInput.value !== state.q) searchInput.value = state.q;
      if (locationSelect) locationSelect.value = state.location;
      if (sortSelect) sortSelect.value = state.sort;
      if (categoryBox) {
        var chips = categoryBox.querySelectorAll('.chip');
        for (var i = 0; i < chips.length; i++) {
          var active = chips[i].getAttribute('data-category') === state.category;
          chips[i].classList.toggle('is-active', active);
          chips[i].setAttribute('aria-pressed', active ? 'true' : 'false');
        }
      }
    }

    function syncUrl() {
      if (!isExplorePage || !window.history.replaceState) return;
      var params = new URLSearchParams();
      if (state.q.trim()) params.set('q', state.q.trim());
      if (state.category !== 'all') params.set('category', state.category);
      if (state.location !== 'all') params.set('location', state.location);
      if (state.sort !== 'popular-desc') params.set('sort', state.sort);
      var qs = params.toString();
      var url = window.location.pathname + (qs ? '?' + qs : '');
      window.history.replaceState(null, '', url);
    }

    function getFiltered() {
      var list = JN.searchDestinations ? JN.searchDestinations(state.q, data) : data.slice();
      if (state.category !== 'all') {
        list = list.filter(function (d) {
          return (categorySlugs[d.category] || slugify(d.category)) === state.category;
        });
      }
      if (state.location !== 'all') {
        list = list.filter(function (d) { return d.province === state.location; });
      }
      var sorted = list.slice();
      switch (state.sort) {
        case 'popular-asc':
          sorted.sort(function (a, b) { return a.popularity - b.popularity; });
          break;
        case 'name-asc':
          sorted.sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
          break;
        case 'name-desc':
          sorted.sort(function (a, b) { return b.name.localeCompare(a.name, 'id'); });
          break;
        case 'popular-desc':
        default:
          sorted.sort(function (a, b) { return b.popularity - a.popularity; });
      }
      return sorted;
    }

    function render() {
      var results = getFiltered();
      var shown = results.slice(0, state.visible);

      if (countEl) {
        if (results.length) {
          countEl.innerHTML = 'Menampilkan <strong>' + shown.length + '</strong> dari <strong>' + results.length + '</strong> destinasi';
        } else {
          countEl.innerHTML = 'Tidak ada destinasi yang cocok';
        }
      }

      if (!results.length) {
        if (JN.masonry) JN.masonry.destroy(grid);
        grid.innerHTML = '';
        grid.className = '';
        grid.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
        if (moreWrap) moreWrap.hidden = true;
        return;
      }

      grid.hidden = false;
      grid.className = 'destination-grid';
      if (emptyEl) emptyEl.hidden = true;

      grid.innerHTML = shown.map(function (dest, i) { return renderCard(dest, i); }).join('');
      if (JN.masonry) JN.masonry.refresh(grid);
      if (JN.fav && JN.fav.sync) JN.fav.sync();

      if (moreWrap && moreBtn) {
        var remaining = results.length - shown.length;
        moreWrap.hidden = remaining <= 0;
        moreBtn.textContent = 'Tampilkan Lebih Banyak (' + remaining + ' lagi)';
      }
    }

    function apply(resetVisible) {
      if (resetVisible !== false) state.visible = pageSize;
      syncControls();
      syncUrl();
      render();
    }

    if (categoryBox) {
      categoryBox.addEventListener('click', function (event) {
        var chip = event.target.closest('.chip');
        if (!chip) return;
        state.category = chip.getAttribute('data-category') || 'all';
        apply();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = searchInput.value;
        apply();
      });
    }

    if (locationSelect) {
      locationSelect.addEventListener('change', function () {
        state.location = locationSelect.value;
        apply();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        apply();
      });
    }

    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        state.visible += pageSize;
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.q = '';
        state.category = 'all';
        state.location = 'all';
        state.sort = 'popular-desc';
        state.visible = pageSize;
        apply();
      });
    }

    // Validate initial category / location / sort from URL
    if (state.category !== 'all' && !(window.JN_DATA.categories || []).some(function (c) { return c.slug === state.category; })) {
      state.category = 'all';
    }
    if (state.location !== 'all' && !data.some(function (d) { return d.province === state.location; })) {
      state.location = 'all';
    }
    var validSorts = ['popular-desc', 'popular-asc', 'name-asc', 'name-desc'];
    if (validSorts.indexOf(state.sort) === -1) state.sort = 'popular-desc';

    syncControls();
    render();
  }

  document.addEventListener('DOMContentLoaded', initCatalog);
})();
