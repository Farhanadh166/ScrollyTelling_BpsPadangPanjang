/* SLIDE 7: Bagaimana Perubahan Iklim Dirasakan Masyarakat? (grafik sticky + 6 batang muncul berurutan per scroll) */
(function () {
  'use strict';

  var D = [
    {
      name: 'Kelangkaan air',
      val: 3,
      barat: 3,
      timur: 0,
      note: 'Berkurangnya ketersediaan air bersih akibat kemarau panjang dan perubahan pola hujan.'
    },
    {
      name: 'Kesulitan bertani',
      val: 2,
      barat: 2,
      timur: 0,
      note: 'Aktivitas pertanian dapat terganggu akibat hama, kekeringan, perubahan musim, atau cuaca ekstrem.'
    },
    {
      name: 'Kehilangan mata pencaharian',
      val: 2,
      barat: 1,
      timur: 1,
      note: 'Hilangnya pekerjaan atau penghasilan yang bergantung pada sumber daya alam.'
    },
    {
      name: 'Gangguan kesehatan',
      val: 11,
      barat: 7,
      timur: 4,
      note: 'Peningkatan kasus pneumonia, malaria, atau DBD dalam lima tahun terakhir yang dikaitkan dengan perubahan iklim.'
    },
    {
      name: 'Kerusakan rumah dan harta benda',
      val: 10,
      barat: 4,
      timur: 6,
      note: 'Kerusakan fisik akibat bencana terkait iklim.'
    },
    {
      name: 'Gagal panen',
      val: 3,
      barat: 1,
      timur: 2,
      note: 'Penurunan atau hilangnya hasil pertanian maupun peternakan akibat kondisi cuaca dan iklim.'
    }
  ];

  var sec = document.getElementById('s7');
  var dataEl = document.getElementById('s7-data');
  var barsEl = document.getElementById('s7-bars');
  var infoEl = document.getElementById('s7-info');
  var steps = sec.querySelectorAll('.s7-step');
  var stepCards = sec.querySelectorAll('.s7-step-card');

  var selected = 0;
  var btns = [];
  var items = [];
  var shownCount = 0;
  var lastStep = 0;

  D.forEach(function (d, i) {
    var li = document.createElement('li');
    li.className = 's7-bar-item';

    var b = document.createElement('button');
    b.type = 'button';
    b.className = 's7-bar';
    b.setAttribute('aria-pressed', 'false');
    var wb = Math.round((d.barat / 16) * 100);
    var wt = Math.round((d.timur / 16) * 100);
    var fills = '';
    if (d.barat > 0) fills += '<span class="s7-fill s7-fill-barat' + (d.timur === 0 ? ' s7-fill-only' : '') + '" style="--w:' + wb + '%"></span>';
    if (d.timur > 0) fills += '<span class="s7-fill s7-fill-timur' + (d.barat === 0 ? ' s7-fill-only' : '') + '" style="--w:' + wt + '%"></span>';
    b.innerHTML =
      '<span class="s7-bar-label">' + d.name + '</span>' +
      '<strong class="s7-bar-val">' + d.val + '</strong>' +
      '<span class="s7-track" aria-hidden="true">' + fills + '</span>';
    b.addEventListener('click', function () { onBarClick(i); });
    li.appendChild(b);
    barsEl.appendChild(li);
    items.push(li);
    btns.push(b);
  });

  function setShownCount(count) {
    count = Math.max(1, Math.min(D.length, count));
    if (count === shownCount) return;
    shownCount = count;
    items.forEach(function (li, idx) {
      li.classList.toggle('is-shown', idx < shownCount);
    });
    if (selected >= shownCount) {
      selected = -1;
      syncPressed();
      renderInfo();
    }
  }

  function syncPressed() {
    btns.forEach(function (b, i) {
      b.setAttribute('aria-pressed', i === selected ? 'true' : 'false');
    });
    stepCards.forEach(function (sc) {
      sc.classList.toggle('is-selected', Number(sc.getAttribute('data-bar')) === selected);
    });
  }

  function renderInfo() {
    if (selected < 0) {
      infoEl.textContent = 'Ketuk batang untuk membaca penjelasan tiap dampak.';
      return;
    }
    var item = D[selected];
    var tb = item.barat === 0 ? '–' : item.barat;
    var tt = item.timur === 0 ? '–' : item.timur;
    infoEl.textContent = item.name + ' (' + item.val + ' kel. · Barat: ' + tb + ', Timur: ' + tt + '): ' + item.note;
  }

  function onBarClick(i) {
    if (i + 1 > shownCount) setShownCount(i + 1);
    selected = selected === i ? -1 : i;
    syncPressed();
    renderInfo();
  }

  stepCards.forEach(function (sc) {
    sc.setAttribute('tabindex', '0');
    sc.setAttribute('role', 'button');
    sc.addEventListener('click', function () {
      onBarClick(Number(sc.getAttribute('data-bar')));
    });
    sc.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onBarClick(Number(sc.getAttribute('data-bar')));
      }
    });
  });

  function syncByScroll() {
    var inData = dataEl.getBoundingClientRect().top <= innerHeight * 0.62;
    sec.classList.toggle('is-data', inData);

    var isMob = innerWidth <= 900;
    var triggerY = innerHeight * (isMob ? 0.8 : 0.72);
    var count = 1;
    stepCards.forEach(function (sc) {
      if (sc.getBoundingClientRect().top <= triggerY) {
        var idx = Number(sc.getAttribute('data-bar'));
        if (idx + 1 > count) count = idx + 1;
      }
    });
    setShownCount(count);

    var activeStep = 1;
    var activeBar = 0;
    var stepLine = innerHeight * (isMob ? 0.65 : 0.55);
    steps.forEach(function (st) {
      if (st.getBoundingClientRect().top <= stepLine) {
        activeStep = Number(st.getAttribute('data-step'));
        var b = st.getAttribute('data-bar');
        activeBar = b !== null ? Number(b) : -1;
      }
    });
    steps.forEach(function (st) {
      st.classList.toggle('is-active', Number(st.getAttribute('data-step')) === activeStep);
    });
    if (activeStep !== lastStep) {
      lastStep = activeStep;
      selected = activeBar;
      syncPressed();
      renderInfo();
    }
  }

  addEventListener('scroll', syncByScroll, { passive: true });
  addEventListener('resize', syncByScroll);
  syncByScroll();
})();
