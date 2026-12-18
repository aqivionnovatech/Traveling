/* ==========================================================================
   JelajahNusa — masonry-gallery.js
   Layout galeri foto destinasi bergaya Masonry Portfolio Gallery.
   Menggunakan library Masonry (masonry.desandro.com) + imagesLoaded.
   ========================================================================== */
(function () {
  'use strict';

  var JN = (window.JN = window.JN || {});
  var instances = [];
  var resizeTimer = null;

  function getCols() {
    var w = window.innerWidth || document.documentElement.clientWidth;
    if (w <= 640) return 1;
    if (w <= 1024) return 2;
    return 3;
  }

  function getGap(grid) {
    var cs = window.getComputedStyle(grid);
    var gap = parseFloat(cs.columnGap || cs.gap);
    if (isNaN(gap)) {
      var w = window.innerWidth;
      gap = w <= 640 ? 18 : w <= 1024 ? 22 : 26;
    }
    return gap;
  }

  /* Atur lebar tiap kartu sesuai jumlah kolom dan gap grid. */
  function sizeItems(grid, gap) {
    var cols = getCols();
    var items = grid.querySelectorAll('.destination-card');
    var total = grid.clientWidth;
    var colWidth = Math.floor(((total - gap * (cols - 1)) / cols) * 100) / 100;
    if (!total || colWidth <= 0) return 0;
    for (var i = 0; i < items.length; i++) {
      items[i].style.width = colWidth + 'px';
    }
    return colWidth;
  }

  function destroy(grid) {
    if (!grid) return;
    for (var i = instances.length - 1; i >= 0; i--) {
      if (instances[i].grid === grid) {
        try { instances[i].msnry.destroy(); } catch (err) { /* ignore */ }
        instances.splice(i, 1);
      }
    }
    grid.style.height = '';
    grid.classList.remove('is-masonry');
  }

  /* Bangun ulang layout Masonry setelah kartu dirender / difilter. */
  function refresh(grid) {
    if (!grid) return;
    var items = grid.querySelectorAll('.destination-card');
    destroy(grid);
    if (!window.Masonry || !items.length || grid.hidden) return;

    var gap = getGap(grid);
    var colWidth = sizeItems(grid, gap);
    if (!colWidth) return;

    grid.classList.add('is-masonry');
    var msnry = new window.Masonry(grid, {
      itemSelector: '.destination-card',
      columnWidth: colWidth,
      gutter: gap,
      initLayout: false,
      transitionDuration: '0.35s',
      resize: false
    });
    instances.push({ grid: grid, msnry: msnry });
    msnry.layout();

    /* Hitung ulang tinggi setelah semua gambar selesai dimuat. */
    if (window.imagesLoaded) {
      window.imagesLoaded(grid, function () {
        msnry.layout();
      });
    }
  }

  function relayoutAll() {
    for (var i = 0; i < instances.length; i++) {
      var entry = instances[i];
      var grid = entry.grid;
      if (!grid || !document.body.contains(grid)) continue;
      if (grid.hidden || !grid.querySelector('.destination-card')) continue;
      var gap = getGap(grid);
      var colWidth = sizeItems(grid, gap);
      if (!colWidth) continue;
      /* Pindah breakpoint = susun ulang tanpa animasi agar tidak ada posisi antara yang bertumpuk. */
      entry.msnry.option({ columnWidth: colWidth, gutter: gap, transitionDuration: 0 });
      entry.msnry.layout();
      entry.msnry.option({ transitionDuration: '0.35s' });
    }
  }

  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(relayoutAll, 100);
  }

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('orientationchange', onResize);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { relayoutAll(); });
  }

  JN.masonry = {
    refresh: refresh,
    destroy: destroy,
    layoutAll: relayoutAll
  };
})();
