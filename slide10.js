/* SLIDE 10: Penutup Scrollytelling */
(function () {
  'use strict';

  var sec = document.getElementById('s10');
  var topBtn = document.getElementById('s10-top');
  var rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  topBtn.addEventListener('click', function () {
    scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' });
  });

  if (!('IntersectionObserver' in window)) {
    sec.classList.add('in');
  } else {
    new IntersectionObserver(function (entries) {
      if (entries[0].intersectionRatio >= 0.06) sec.classList.add('in');
    }, { threshold: [0, 0.06, 0.25] }).observe(sec);
  }
})();
