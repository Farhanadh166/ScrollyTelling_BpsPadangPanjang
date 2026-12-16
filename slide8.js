/* SLIDE 8: Rambu Itu Muncul Lagi (Pembuka Beranimasi + 4 Sarana Mitigasi Interaktif) */
(function () {
  'use strict';

  var D = [
    {
      title: 'Sistem peringatan dini',
      desc: 'Sarana untuk meneruskan peringatan kepada warga, misalnya melalui pengeras suara.',
      tip: 'Menjawab pertanyaan Rani: peringatan dari kelurahan diteruskan cepat lewat pengeras suara atau sirine agar warga segera bersiap sebelum bahaya mendekat.',
      q: 'Refleksi warga: Apakah pengeras suara peringatan di lingkunganmu terdengar jelas?',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>',
      art: '<svg viewBox="0 0 240 150" fill="none"><circle class="svg-wave" cx="120" cy="75" r="46" stroke="#e5a044" stroke-width="3"/><circle class="svg-wave svg-wave-2" cx="120" cy="75" r="46" stroke="#28626a" stroke-width="2.5"/><rect x="74" y="48" width="24" height="54" rx="6" fill="#28626a"/><path d="M98 54l44-22v86l-44-22V54z" fill="#28626a"/><path d="M154 55c9 11 9 29 0 40M168 42c15 18 15 48 0 66" stroke="#e5a044" stroke-width="4.5" stroke-linecap="round"/></svg>'
    },
    {
      title: 'Perlengkapan keselamatan',
      desc: 'Peralatan yang membantu perlindungan dan evakuasi warga, seperti masker atau perahu karet.',
      tip: 'Disiapkan untuk melindungi warga saat kejadian berlangsung — misalnya masker ketika hujan abu gunungapi dan perahu karet saat banjir menggenang.',
      q: 'Refleksi warga: Perlengkapan darurat apa yang paling dibutuhkan di keluargamu?',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
      art: '<svg viewBox="0 0 240 150" fill="none"><g class="svg-float"><path d="M120 20l54 20v38c0 33-23 53-54 62-31-9-54-29-54-62V40l54-20z" fill="#28626a"/><path d="M120 32l42 15v31c0 26-18 43-42 50-24-7-42-24-42-50V47l42-15z" fill="#00945e"/><path d="M100 76l14 14 28-30" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'
    },
    {
      title: 'Rambu dan jalur evakuasi',
      desc: 'Petunjuk untuk mengenali arah evakuasi dan lokasi berkumpul yang ditetapkan setempat.',
      tip: 'Inilah rambu yang dilihat Rani dan adiknya di simpang pasar di awal cerita — penunjuk arah aman agar warga tidak bingung menentukan tujuan saat evakuasi.',
      q: 'Refleksi warga: Tahukah kamu ke mana arah panah rambu evakuasi terdekat dari rumah?',
      featured: true,
      tag: 'Dikenali Rani',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      art: '<svg viewBox="0 0 240 150" fill="none"><rect x="46" y="24" width="148" height="92" rx="16" fill="#00945e"/><rect x="54" y="32" width="132" height="76" rx="11" stroke="#fff" stroke-width="3" stroke-opacity=".85"/><path class="svg-arrow" d="M84 70h68m0 0l-20-20m20 20l-20 20" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="114" y="116" width="12" height="24" rx="4" fill="#28626a"/></svg>'
    },
    {
      title: 'Pemeliharaan sungai dan tanggul',
      desc: 'Kegiatan merawat alur sungai, kanal, atau tanggul sebagai bagian dari upaya mitigasi.',
      tip: 'Upaya pencegahan jangka panjang agar aliran air tidak tersumbat sampah atau sedimen dan tanggul tetap kuat menahan debit air tinggi.',
      q: 'Refleksi warga: Apakah saluran air di sekitar tempat tinggalmu rutin dibersihkan?',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M4 7h16"/></svg>',
      art: '<svg viewBox="0 0 240 150" fill="none"><path d="M24 96h192v26H24z" fill="#28626a" opacity=".2"/><path d="M24 50l42 46H24V50zM216 50l-42 46h42V50z" fill="#28626a"/><path class="svg-flow" d="M48 86c18-10 34-10 52 0s34 10 52 0 34-10 40-6" stroke="#28626a" stroke-width="5" stroke-linecap="round"/><path class="svg-flow" d="M56 106c18-10 34-10 52 0s34 10 52 0 24-6 30-4" stroke="#e5a044" stroke-width="4" stroke-linecap="round"/></svg>'
    }
  ];

  var sec = document.getElementById('s8');
  var bodyEl = document.getElementById('s8-body');
  var grid = document.getElementById('s8-grid');
  var spotArt = document.getElementById('s8-spot-art');
  var spotBody = document.getElementById('s8-spot-body');
  var spotStep = document.getElementById('s8-spot-step');
  var spotTitle = document.getElementById('s8-spot-title');
  var spotTip = document.getElementById('s8-spot-tip');
  var spotQ = document.getElementById('s8-spot-q');
  var dotsEl = document.getElementById('s8-spot-dots');
  var nextBtn = document.getElementById('s8-next');
  var rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var btns = [];
  var dots = [];
  var active = 2;
  var tm = null;

  D.forEach(function (d, i) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 's8-card' + (d.featured ? ' is-featured' : '');
    b.style.setProperty('--o', i + 2);
    b.setAttribute('aria-pressed', i === active ? 'true' : 'false');
    b.innerHTML =
      '<div class="s8-card-top">' +
      '<span class="s8-ico">' + d.icon + '</span>' +
      (d.tag ? '<span class="s8-tag">' + d.tag + '</span>' : '') +
      '</div>' +
      '<h4>' + d.title + '</h4>' +
      '<p>' + d.desc + '</p>';
    b.addEventListener('click', function () { show(i); });
    li.appendChild(b);
    grid.appendChild(li);
    btns.push(b);

    var dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 's8-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-selected', i === active ? 'true' : 'false');
    dot.setAttribute('aria-label', d.title);
    dot.addEventListener('click', function () { show(i); });
    dotsEl.appendChild(dot);
    dots.push(dot);
  });

  function apply(i) {
    var item = D[i];
    spotArt.innerHTML = item.art;
    spotStep.textContent = 'Sarana ' + (i + 1) + ' dari ' + D.length;
    spotTitle.textContent = item.title;
    spotTip.textContent = item.tip;
    spotQ.textContent = item.q;
    btns.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    dots.forEach(function (d, j) { d.setAttribute('aria-selected', j === i ? 'true' : 'false'); });
  }

  function show(i) {
    if (i === active) return;
    active = i;
    clearTimeout(tm);
    if (rm) {
      apply(i);
      return;
    }
    if (spotArt) spotArt.classList.add('swapping');
    if (spotBody) spotBody.classList.add('swapping');
    tm = setTimeout(function () {
      apply(i);
      if (spotArt) spotArt.classList.remove('swapping');
      if (spotBody) spotBody.classList.remove('swapping');
    }, 150);
  }

  apply(active);

  nextBtn.addEventListener('click', function () {
    show((active + 1) % D.length);
  });

  if (!('IntersectionObserver' in window)) {
    sec.classList.add('in', 'in-body');
  } else {
    new IntersectionObserver(function (entries) {
      if (entries[0].intersectionRatio >= 0.06) sec.classList.add('in');
    }, { threshold: [0, 0.06, 0.25] }).observe(sec);

    new IntersectionObserver(function (entries) {
      if (entries[0].intersectionRatio >= 0.06) sec.classList.add('in-body');
    }, { threshold: [0, 0.06, 0.25] }).observe(bodyEl);
  }
})();
