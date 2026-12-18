/* ==========================================================================
   JelajahNusa — main.js
   Navigasi, mobile menu, sticky header, back to top, reveal on scroll,
   statistik aktual dari data.js.
   ========================================================================== */
(function () {
  'use strict';

  var JN = (window.JN = window.JN || {});
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Reveal on scroll (Intersection Observer) ---------- */
  var observer = null;
  if ('IntersectionObserver' in window && !reduceMotion) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
  }

  function reveal(target) {
    if (!target) return;
    var list = target.classList && target.classList.contains('reveal')
      ? [target]
      : (target.querySelectorAll ? target.querySelectorAll('.reveal') : []);
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.classList.contains('is-visible')) continue;
      if (observer) observer.observe(el);
      else el.classList.add('is-visible');
    }
  }
  JN.reveal = reveal;

  /* ---------- Header, mobile menu, back to top ---------- */
  function initChrome() {
    var header = document.querySelector('.site-header');
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('mobileMenu');
    var backTop = document.getElementById('backToTop');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backTop) backTop.classList.toggle('is-visible', y > 520);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
      function setMenu(open) {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menu.classList.toggle('is-open', open);
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
        if (open) {
          var first = menu.querySelector('a');
          if (first) first.focus();
        }
      }

      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') !== 'true';
        setMenu(open);
      });

      menu.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenu(false);
      });

      document.addEventListener('click', function (event) {
        if (toggle.getAttribute('aria-expanded') !== 'true') return;
        if (menu.contains(event.target) || toggle.contains(event.target)) return;
        setMenu(false);
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setMenu(false);
          toggle.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 900 && toggle.getAttribute('aria-expanded') === 'true') {
          setMenu(false);
        }
      });
    }

    if (backTop) {
      backTop.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ---------- Active navigation state ---------- */
  function initActiveNav() {
    var page = document.body.getAttribute('data-page') || 'home';
    var links = document.querySelectorAll('.nav__link[data-nav], .mobile-menu a[data-nav]');
    for (var i = 0; i < links.length; i++) {
      var key = links[i].getAttribute('data-nav');
      if (key === page || (page === 'detail' && key === 'explore')) {
        links[i].setAttribute('aria-current', 'page');
        links[i].classList.add('is-active');
      }
    }
  }

  /* ---------- Actual stats from data.js ---------- */
  function initStats() {
    var data = window.JN_DATA || { destinations: [], categories: [] };
    var dests = data.destinations || [];

    var yearEls = document.querySelectorAll('[data-year]');
    for (var y = 0; y < yearEls.length; y++) yearEls[y].textContent = String(new Date().getFullYear());

    var countEls = document.querySelectorAll('[data-category-count]');
    for (var i = 0; i < countEls.length; i++) {
      var slug = countEls[i].getAttribute('data-category-count');
      var cat = (data.categories || []).filter(function (c) { return c.slug === slug; })[0];
      var total = dests.filter(function (d) { return d.category === (cat ? cat.name : ''); }).length;
      countEls[i].textContent = total + ' destinasi';
    }

    var provinces = [];
    dests.forEach(function (d) { if (provinces.indexOf(d.province) === -1) provinces.push(d.province); });

    var statMap = {
      destinations: dests.length,
      provinces: provinces.length,
      categories: (data.categories || []).length,
      regions: provinces.length
    };
    var statEls = document.querySelectorAll('[data-stat]');
    for (var s = 0; s < statEls.length; s++) {
      var key = statEls[s].getAttribute('data-stat');
      if (Object.prototype.hasOwnProperty.call(statMap, key)) {
        var suffix = statEls[s].getAttribute('data-suffix') || '';
        statEls[s].textContent = statMap[key] + suffix;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initChrome();
    initActiveNav();
    initStats();
    reveal(document);
  });
})();
