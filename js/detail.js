/* ==========================================================================
   JelajahNusa — detail.js
   Halaman detail destinasi berbasis URL parameter (?slug=...).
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
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    tag:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    star:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z"/></svg>',
    map:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    ticket:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M14 6v12" stroke-dasharray="2 3"/></svg>',
    back:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
  };

  function listItems(items, cls) {
    return (
      '<ul class="detail-list ' + (cls || '') + '">' +
      (items || []).map(function (item, i) {
        return '<li><span class="detail-list__mark" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(item) + '</span></li>';
      }).join('') +
      '</ul>'
    );
  }

  function splitDescription(text) {
    var s = String(text || '').trim();
    var mid = Math.floor(s.length / 2);
    var idx = s.indexOf('. ', mid - 120);
    if (s.length < 260 || idx === -1) return '<p>' + esc(s) + '</p>';
    return '<p>' + esc(s.slice(0, idx + 1)) + '</p><p>' + esc(s.slice(idx + 2)) + '</p>';
  }

  function renderNotFound(root) {
    document.title = 'Destinasi Tidak Ditemukan — JelajahNusa';
    root.innerHTML =
      '<div class="not-found container">' +
        '<h1>Halaman yang kamu cari tidak ada.</h1>' +
        '<p>Destinasi mungkin sudah dipindahkan atau tautannya tidak lengkap. Mari kembali menjelajah pilihan destinasi Indonesia lainnya.</p>' +
        '<a class="btn btn--dark" href="explore.html">Kembali ke Explore</a>' +
      '</div>';
  }

  function updateMeta(dest) {
    document.title = dest.name + ' — ' + dest.province + ' | JelajahNusa';
    var desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', dest.description.slice(0, 156).trim() + '…');
    }
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dest.name + ' — JelajahNusa');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dest.description.slice(0, 156).trim() + '…');
  }

  function renderDetail(root, dest) {
    updateMeta(dest);
    var name = esc(dest.name);
    var mapUrl = esc(dest.mapUrl);
    var gallery = dest.gallery && dest.gallery.length ? dest.gallery : [dest.image];
    var ctaMap =
      '<a class="btn btn--primary" href="' + mapUrl + '" target="_blank" rel="noopener noreferrer">' + ICON.map + ' <span>Open Google Maps</span></a>';

    root.innerHTML =
      '<article>' +
        '<header class="detail-hero">' +
          '<img class="detail-hero__bg" src="' + esc(dest.image) + '" alt="Pemandangan ' + name + ' di ' + esc(dest.location) + ', ' + esc(dest.province) + '" width="1400" height="960">' +
          '<div class="container">' +
            '<nav class="detail-hero__breadcrumb" aria-label="Breadcrumb">' +
              '<a href="index.html">Home</a><span aria-hidden="true">/</span>' +
              '<a href="explore.html">Explore</a><span aria-hidden="true">/</span>' +
              '<a href="explore.html?category=' + encodeURIComponent((window.JN_DATA.categories.filter(function (c) { return c.name === dest.category; })[0] || {}).slug || '') + '">' + esc(dest.category) + '</a><span aria-hidden="true">/</span>' +
              '<span aria-current="page">' + name + '</span>' +
            '</nav>' +
            '<div class="detail-hero__meta">' +
              '<span>' + ICON.pin + esc(dest.location) + ', ' + esc(dest.province) + '</span>' +
              '<span>' + ICON.tag + esc(dest.category) + '</span>' +
              '<span>' + ICON.star + 'Popularitas ' + esc(dest.popularity) + '</span>' +
            '</div>' +
            '<h1>' + name + '</h1>' +
            '<p class="detail-hero__lead">' + esc(dest.description.split(/(?<=\.)\s/)[0]) + '</p>' +
            '<div class="detail-hero__actions">' +
              '<button class="fav-btn detail-hero__fav" type="button" data-id="' + dest.id + '" data-name="' + name + '" aria-pressed="false">' + ICON.heart + '<span>Tambah ke Favorit</span></button>' +
              ctaMap +
              '<a class="btn btn--light" href="explore.html">' + ICON.back + ' <span>Back to Explore</span></a>' +
            '</div>' +
          '</div>' +
        '</header>' +

        '<div class="container detail-body">' +
          '<div class="detail-main">' +
            '<section class="detail-gallery" aria-label="Galeri foto ' + name + '">' +
              '<div class="detail-gallery__main">' +
                '<img id="galleryMain" src="' + esc(gallery[0]) + '" alt="' + name + ' — foto 1" width="1400" height="875">' +
              '</div>' +
              '<div class="detail-gallery__thumbs" role="group" aria-label="Pilih foto galeri">' +
                gallery.map(function (src, i) {
                  return '<button class="detail-gallery__thumb' + (i === 0 ? ' is-active' : '') + '" type="button" data-src="' + esc(src) + '" data-index="' + i + '" aria-label="Tampilkan foto ' + (i + 1) + ' dari ' + gallery.length + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' +
                    '<img src="' + esc(src) + '" alt="" width="280" height="210" loading="lazy"></button>';
                }).join('') +
              '</div>' +
            '</section>' +

            '<section class="detail-block">' +
              '<h2>Tentang ' + name + '</h2>' +
              splitDescription(dest.description) +
            '</section>' +

            '<section class="detail-block">' +
              '<h2>Daya Tarik Utama</h2>' +
              listItems(dest.highlights, 'detail-list--highlights') +
            '</section>' +

            '<section class="detail-block">' +
              '<h2>Aktivitas yang Dapat Dilakukan</h2>' +
              listItems(dest.activities, 'detail-list--activities') +
            '</section>' +

            '<section class="detail-block">' +
              '<h2>Tips Berkunjung</h2>' +
              listItems(dest.tips, 'detail-list--tips') +
            '</section>' +
          '</div>' +

          '<aside class="detail-aside" aria-label="Informasi kunjungan">' +
            '<div class="info-card">' +
              '<h2>Informasi Destinasi</h2>' +
              '<ul class="info-card__list">' +
                '<li>' + ICON.pin + '<div><span class="info-card__label">Lokasi</span>' + esc(dest.location) + ', ' + esc(dest.province) + '</div></li>' +
                '<li>' + ICON.tag + '<div><span class="info-card__label">Kategori</span>' + esc(dest.category) + '</div></li>' +
                '<li>' + ICON.star + '<div><span class="info-card__label">Popularitas</span>' + esc(dest.popularity) + ' / 100</div></li>' +
                '<li>' + ICON.ticket + '<div><span class="info-card__label">Harga Tiket</span>' + (dest.ticket ? esc(dest.ticket) : 'Belum tersedia') + '</div></li>' +
              '</ul>' +
              '<p class="info-card__note">Informasi harga tiket dan jam operasional belum diverifikasi. Periksa sumber resmi pengelola sebelum berkunjung.</p>' +
              '<a class="btn btn--dark btn--block" href="' + mapUrl + '" target="_blank" rel="noopener noreferrer">' + ICON.map + ' <span>Open Google Maps</span></a>' +
            '</div>' +
            '<div class="info-card info-card--green">' +
              '<h2>Simpan Destinasi Ini</h2>' +
              '<p>Tambahkan ' + name + ' ke daftar favorit agar mudah ditemukan kembali saat menyusun rencana perjalanan.</p>' +
              '<div class="detail-cta">' +
                '<a class="btn btn--primary btn--block" href="favorites.html">Lihat Favorit Saya</a>' +
                '<a class="btn btn--light btn--block" href="explore.html">Jelajahi Destinasi Lain</a>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</article>';

    // Gallery interaction
    var mainImg = document.getElementById('galleryMain');
    var thumbs = root.querySelectorAll('.detail-gallery__thumb');
    thumbs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-src');
        var idx = Number(btn.getAttribute('data-index'));
        if (!mainImg || !src) return;
        mainImg.style.animation = 'none';
        void mainImg.offsetWidth;
        mainImg.src = src;
        mainImg.alt = dest.name + ' — foto ' + (idx + 1);
        mainImg.style.animation = '';
        thumbs.forEach(function (t) {
          var active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
    });

    if (JN.fav && JN.fav.sync) JN.fav.sync();
    if (JN.reveal) JN.reveal(root);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('detailRoot');
    if (!root) return;
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug');
    var dest = (window.JN_DATA.destinations || []).filter(function (d) { return d.slug === slug; })[0];
    if (!dest) {
      renderNotFound(root);
      return;
    }
    renderDetail(root, dest);
  });
})();
