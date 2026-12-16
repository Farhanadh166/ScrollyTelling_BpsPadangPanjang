/* SLIDE 6: Aktivitas Manusia (BPS Kota Padang Panjang, Podes 2025 Tabel 7.3) */
(function () {
  'use strict';

  var D = [
    {
      total: 14,
      barat: '7',
      timur: '7',
      unit: 'Kelurahan',
      img: 'slide6-1.webp',
      alt: 'Ilustrasi peningkatan kepemilikan kendaraan roda empat atau lebih',
      desc: 'mencatat peningkatan kepemilikan kendaraan bermotor roda empat atau lebih.',
      p1: 'Tabel berikutnya mengingatkan Rani pada jalan pulang dari pasar. Kali ini ia membaca tentang perubahan yang tercatat di lingkungan warga.',
      p2: 'Ia berhenti pada temuan tentang bertambahnya kepemilikan kendaraan roda empat atau lebih — merata di Padang Panjang Barat dan Timur.'
    },
    {
      total: 4,
      barat: '3',
      timur: '1',
      unit: 'Kelurahan',
      img: 'slide6-2.webp',
      alt: 'Ilustrasi peningkatan penggunaan pupuk kimia dan pestisida',
      desc: 'mencatat peningkatan penggunaan pupuk kimia dan pestisida.',
      p1: 'Di luar jalan raya, aktivitas pertanian warga juga ikut tercatat dalam lima tahun terakhir.',
      p2: 'Sebanyak 4 kelurahan — terutama di Padang Panjang Barat — melaporkan naiknya pemakaian pupuk kimia dan pestisida.'
    },
    {
      total: 1,
      barat: '1',
      timur: '–',
      unit: 'Kelurahan',
      img: 'slide6-3.webp',
      alt: 'Ilustrasi peningkatan pembakaran dan pembuangan sampah di tempat ilegal',
      desc: 'mencatat peningkatan pembakaran dan pembuangan sampah di tempat ilegal.',
      p1: 'Soal pengelolaan sampah, angkanya memang kecil, tetapi tetap menjadi perhatian penting di tingkat kelurahan.',
      p2: 'Tercatat 1 kelurahan di Padang Panjang Barat mengalami peningkatan pembakaran dan pembuangan sampah di tempat ilegal.'
    },
    {
      total: 1,
      barat: '1',
      timur: '–',
      unit: 'Kelurahan',
      img: 'slide6-4.webp',
      alt: 'Ilustrasi peningkatan jumlah pabrik dan industri',
      desc: 'mencatat peningkatan jumlah pabrik dan industri.',
      p1: 'Rani juga memeriksa apakah pertumbuhan industri di kotanya banyak bertambah.',
      p2: 'Dalam lima tahun terakhir, hanya 1 kelurahan di Padang Panjang Barat yang mencatat peningkatan jumlah pabrik dan industri.'
    },
    {
      total: 0,
      barat: '–',
      timur: '–',
      unit: 'Kelurahan (–)',
      img: 'slide6-5.webp',
      alt: 'Ilustrasi kelestarian hutan tanpa penggundulan hutan',
      desc: 'mencatat penggundulan hutan untuk permukiman, kebun, tambang, dan lainnya.',
      p1: 'Satu kolom lainnya membuat adik Rani lega saat membacanya bersama.',
      p2: 'Tidak ada kelurahan di Padang Panjang Barat maupun Timur yang mencatat penggundulan hutan dalam lima tahun terakhir.'
    }
  ];

  var sec = document.getElementById('s6');
  var storyEl = document.getElementById('s6-story');
  var statEl = document.getElementById('s6-stat');
  var numEl = document.getElementById('s6-num');
  var unitEl = document.getElementById('s6-unit');
  var descEl = document.getElementById('s6-desc');
  var distEl = document.getElementById('s6-districts');
  var visualEl = document.getElementById('s6-visual');
  var imgEl = document.getElementById('s6-img');
  var nextBtn = document.getElementById('s6-next');
  var dotsEl = document.getElementById('s6-dots');
  var countEl = document.getElementById('s6-count');
  var rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = 0;
  var tm = null;
  var preloaded = false;

  D.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 's6-dot';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.setAttribute('aria-label', 'Aktivitas ' + (i + 1) + ' dari ' + D.length);
    b.addEventListener('click', function () { show(i); });
    dotsEl.appendChild(b);
  });

  var dots = dotsEl.querySelectorAll('.s6-dot');

  function apply(i) {
    var item = D[i];
    numEl.textContent = item.total;
    unitEl.textContent = item.unit;
    descEl.textContent = item.desc;
    distEl.innerHTML = '<span>Barat: <b>' + item.barat + '</b></span><span>Timur: <b>' + item.timur + '</b></span>';
    imgEl.src = item.img;
    imgEl.alt = item.alt;
    storyEl.innerHTML = '<p class="s6-p">' + item.p1 + '</p><p class="s6-p">' + item.p2 + '</p>';
    countEl.textContent = (i + 1) + ' / ' + D.length;
    dots.forEach(function (d, j) { d.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
  }

  function show(i) {
    if (i === cur) return;
    cur = i;
    clearTimeout(tm);
    if (rm) {
      apply(i);
      return;
    }
    storyEl.classList.add('swapping');
    statEl.classList.add('swapping');
    visualEl.classList.add('swapping');
    tm = setTimeout(function () {
      apply(i);
      storyEl.classList.remove('swapping');
      statEl.classList.remove('swapping');
      visualEl.classList.remove('swapping');
    }, 170);
  }

  nextBtn.addEventListener('click', function () {
    show((cur + 1) % D.length);
  });

  function enter() {
    sec.classList.add('in');
    if (!preloaded) {
      preloaded = true;
      D.forEach(function (item) { var im = new Image(); im.src = item.img; });
    }
  }
  function leave() { sec.classList.remove('in'); }

  if (!('IntersectionObserver' in window)) {
    enter();
  } else {
    new IntersectionObserver(function (entries) {
      var r = entries[0].intersectionRatio;
      if (r >= 0.15) enter();
      else if (r < 0.03) leave();
    }, { threshold: [0, 0.03, 0.15, 0.35, 0.8] }).observe(sec);
  }
})();
