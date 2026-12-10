(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var onScroll = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = document.getElementById('hamburger');
  var nav = document.getElementById('primary-nav');

  function closeNav() {
    nav.classList.remove('is-open');
    burger.classList.remove('is-active');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }

  burger.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-active', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('nav-open', isOpen);
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) closeNav();
    });
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1180) closeNav();
  });

  var dropdownWrap = document.querySelector('.has-dropdown');
  var dropdownBtn = dropdownWrap.querySelector('.dropdown-toggle');

  dropdownBtn.addEventListener('click', function (e) {
    e.preventDefault();
    var open = dropdownWrap.classList.toggle('open');
    dropdownBtn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', function (e) {
    if (!dropdownWrap.contains(e.target)) {
      dropdownWrap.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      dropdownWrap.classList.remove('open');
      dropdownBtn.setAttribute('aria-expanded', 'false');
      if (nav.classList.contains('is-open')) closeNav();
    }
  });

  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-list .nav-link[href^="#"]');

  if ('IntersectionObserver' in window && sections.length) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { spyObserver.observe(section); });
  }

  var track = document.getElementById('reviews-track');

  if (track) {
    document.querySelectorAll('[data-slide]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = track.querySelector('.review-card');
        if (!card) return;

        var styles = window.getComputedStyle(track);
        var gap = parseFloat(styles.columnGap || styles.gap || 0) || 0;
        var step = card.getBoundingClientRect().width + gap;
        var dir = btn.dataset.slide === 'next' ? 1 : -1;

        track.scrollBy({ left: step * dir, behavior: 'smooth' });
      });
    });
  }

  var preview = document.getElementById('area-preview');
  var areasList = document.getElementById('areas-list');
  var areaRows = document.querySelectorAll('.area-row');
  var canHover = window.matchMedia('(hover: hover) and (min-width: 981px)').matches;

  if (preview && areasList && areaRows.length && canHover) {
    var pointerActive = false;

    areaRows.forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        var img = row.getAttribute('data-img');
        if (img) preview.style.backgroundImage = "url('" + img + "')";
        preview.classList.add('is-visible');
        pointerActive = true;
      });

      row.addEventListener('mouseleave', function () {
        preview.classList.remove('is-visible');
        pointerActive = false;
      });
    });

    areasList.addEventListener('pointermove', function (e) {
      if (!pointerActive) return;
      var x = Math.min(e.clientX + 30, window.innerWidth - 300);
      var y = Math.max(16, Math.min(e.clientY - 88, window.innerHeight - 200));
      preview.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    });
  }

  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.querySelector('#name');
      var email = form.querySelector('#email');

      if (!name.value.trim() || !email.value.trim()) {
        status.textContent = 'Please add your name and email so we can reply to you.';
        return;
      }

      status.textContent = 'Thank you — your enquiry has been noted. This demo form is not yet connected, so please email us directly in the meantime.';
      form.reset();
    });
  }

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();