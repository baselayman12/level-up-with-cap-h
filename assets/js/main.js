/* ==========================================================================
   LEVEL UP WITH CAP. H
   Small, dependency-free progressive enhancement.
   Everything works without this file: the nav is a normal anchor list, the
   FAQ is native <details>, and all content is visible.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: solid once the page scrolls ---------- */
  var header = doc.getElementById('site-header');
  var mobileCta = doc.getElementById('mobile-cta');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-stuck', y > 12);
    if (mobileCta) mobileCta.classList.toggle('is-visible', y > 420);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = doc.getElementById('nav-toggle');
  var nav = doc.getElementById('primary-nav');

  function setNav(open) {
    if (!toggle || !nav) return;
    body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    // Stop the page behind the full-screen menu from scrolling.
    doc.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      var first = nav.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab' || !body.classList.contains('nav-open')) return;
    var items = Array.prototype.slice.call(nav.querySelectorAll('a[href], button'));
    items.push(toggle);
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('nav-open')) {
        setNav(false);
        toggle.focus({ preventScroll: true });
      }
      trapFocus(e);
    });

    // Keep the menu from staying open when the viewport grows to desktop.
    var mq = window.matchMedia('(min-width: 980px)');
    var onMq = function (ev) { if (ev.matches) setNav(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq);
    else if (mq.addListener) mq.addListener(onMq);
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  if (!reduceMotion && 'IntersectionObserver' in window && revealables.length) {
    body.classList.add('reveal-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { io.observe(el); });

    // Safety net: anything still hidden after a while gets shown.
    window.setTimeout(function () {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    }, 4000);
  }

  /* ---------- FAQ: one open at a time, native <details> underneath ---------- */
  var faqItems = Array.prototype.slice.call(doc.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------- Year ---------- */
  var year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
