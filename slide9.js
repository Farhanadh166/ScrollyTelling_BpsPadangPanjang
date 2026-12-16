/* SLIDE 9: Kabar dari Sumatera Barat (Sorotan Wilayah & Periode Pengumuman) */
(function () {
  'use strict';

  var sec = document.getElementById('s9');
  var qBtns = sec.querySelectorAll('.s9-q');
  var facts = sec.querySelectorAll('.s9-fact');
  var active = 'region';

  function select(target) {
    active = target;
    qBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-target') === active ? 'true' : 'false');
    });
    facts.forEach(function (f) {
      f.classList.toggle('is-active', f.getAttribute('data-target') === active);
    });
  }

  qBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      select(b.getAttribute('data-target'));
    });
  });

  facts.forEach(function (f) {
    f.addEventListener('click', function () {
      select(f.getAttribute('data-target'));
    });
  });

  if (!('IntersectionObserver' in window)) {
    sec.classList.add('in');
  } else {
    new IntersectionObserver(function (entries) {
      if (entries[0].intersectionRatio >= 0.06) sec.classList.add('in');
    }, { threshold: [0, 0.06, 0.25] }).observe(sec);
  }
})();
