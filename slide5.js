/* SLIDE 5: Kenali Bencananya. Tahap 1 judul, tahap 2 kartu; klik kartu = membalik dan membesar di tengah, latar memburam */
(function () {
  'use strict';
  var D = [
    {
      name: 'Gempa Bumi', img: 'gempa-bumi.webp', vid: 'gempa.mp4', fx: 'gempa',
      def: 'Berguncangnya bumi akibat tumbukan lempeng, aktivitas sesar, aktivitas gunungapi, atau runtuhan batuan.',
      pts: ['Bisa terjadi kapan saja', 'Berlangsung singkat, tetapi dapat merusak bangunan, jalan, dan jembatan dalam sekejap']
    },
    {
      name: 'Gunung Meletus', img: 'gunung-meletus.webp', vid: 'gunung%20meletus.mp4', fx: 'gunung',
      def: 'Erupsi gunungapi membawa beberapa bahaya sekaligus.',
      pts: ['Awan panas: campuran gas dan batuan panas, bisa lebih dari 70 km/jam', 'Aliran lava yang merusak infrastruktur', 'Gas beracun, tak berwarna dan tak berbau', 'Lontaran material pijar dan hujan abu mengikuti arah angin', 'Lahar letusan pada gunung berdanau kawah']
    },
    {
      name: 'Banjir', img: 'banjir.webp', vid: 'banjir.mp4', fx: 'banjir',
      def: 'Air menggenangi wilayah yang biasanya tidak tergenang, umumnya karena hujan terus-menerus melebihi daya tampung sungai atau drainase.',
      pts: ['Faktor alami: curah hujan tinggi', 'Ulah manusia: alih fungsi lahan, hutan gundul, sampah di sungai, hunian di bantaran']
    },
    {
      name: 'Banjir Bandang', img: 'banjir-bandang.webp', vid: 'bandang.mp4', fx: 'bandang',
      def: 'Banjir yang datang tiba-tiba dengan debit air besar, akibat terbendungnya aliran sungai pada alur sungai.',
      pts: ['Arus deras dan sering tiba tanpa peringatan', 'Mengenali risiko di tempat tinggal sangat penting']
    },
    {
      name: 'Angin Puyuh', img: 'angin-puyuh.webp', vid: 'anginpuyuh.mp4', fx: 'angin',
      def: 'Puting beliung makin sering terjadi pada masa peralihan musim.',
      pts: ['Terkait pertumbuhan awan hujan akibat pemanasan intensif', 'Sulit diprediksi karena fenomena atmosfer skala lokal', 'Dampak: rumah rusak dan pohon tumbang']
    },
    {
      name: 'Tanah Longsor', img: 'longsor.webp', vid: 'longsor.mp4', fx: 'longsor',
      def: 'Dipicu hujan tinggi, lereng terjal, tanah kurang padat, berkurangnya vegetasi, dan getaran.',
      pts: ['Terjadi sangat cepat, waktu evakuasi mandiri terbatas', 'Material longsor menimbun apa pun di jalurnya']
    }
  ];

  var sec = document.getElementById('s5');
  var grid = sec.querySelector('.s5-grid');
  var ov = document.querySelector('.s5-overlay');
  var rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = null;

  function mediaHTML(d, cls) {
    return d.vid ? '<video class="' + cls + '" src="' + d.vid + '" poster="' + d.img + '" muted playsinline preload="none" aria-hidden="true"></video>' : '';
  }

  function front(d) {
    return '<span class="f-img" style="background-image:url(' + d.img + ')">' + mediaHTML(d, 'f-vid') + '</span><span class="f-shade"></span>' +
      (d.tag ? '<span class="f-tag">' + d.tag + '</span>' : '') + '<span class="f-name">' + d.name + '</span>';
  }

  function playVid(el) {
    if (rm || !el) return;
    el.currentTime = 0;
    var p = el.play();
    if (p && typeof p.catch === 'function') p.catch(function () { });
  }

  function stopVid(el) {
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  }

  D.forEach(function (d, i) {
    var li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 's5-card'; b.style.setProperty('--i', i);
    if (!d.vid) b.setAttribute('data-fx', d.fx);
    b.setAttribute('aria-label', d.name + '. Ketuk untuk membuka kartu.');
    b.innerHTML = front(d);
    if (d.vid) {
      var fv = b.querySelector('.f-vid');
      b.addEventListener('mouseenter', function () { playVid(fv); });
      b.addEventListener('focusin', function () { playVid(fv); });
      b.addEventListener('mouseleave', function () { stopVid(fv); });
      b.addEventListener('focusout', function () { stopVid(fv); });
    }
    b.addEventListener('click', function () { open(d, b); });
    li.appendChild(b); grid.appendChild(li);
  });

  function rect(r) { return { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }; }

  function backHTML(d) {
    return '<span class="b-bg" style="background-image:url(' + d.img + ')" aria-hidden="true">' + mediaHTML(d, 'b-vid') + '</span>' +
      '<div class="b-head"><h3>' + d.name + '</h3></div>' +
      '<div class="b-body"><p>' + d.def + '</p><ul>' + d.pts.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>' +
      '<div class="b-foot">' +
      '<a class="b-src" href="https://bnpb.go.id/storage/app/media/Buku%20BNPB/Buku%20Saku%20Bencana%20BNPB.pdf" target="_blank" rel="noopener noreferrer">Panduan BNPB &middot; ' + d.name + '</a>' +
      '</div>' +
      '<button type="button" class="b-close" aria-label="Tutup">&times;</button>';
  }

  function open(d, btn) {
    if (cur) return;
    var r = btn.getBoundingClientRect();
    var tw = Math.min(520, innerWidth * 0.92);
    var back = backHTML(d);
    var m = document.createElement('div');
    m.className = 'z-face z-back';
    m.style.cssText = 'position:fixed;inset:auto;left:-9999px;top:0;visibility:hidden;width:' + tw + 'px;height:auto;transform:none';
    m.innerHTML = back; document.body.appendChild(m);
    var minH = innerWidth <= 700 ? 360 : 420;
    var th = Math.max(minH, Math.min(innerHeight * 0.86, m.offsetHeight));
    m.remove();
    var to = { left: (innerWidth - tw) / 2 + 'px', top: (innerHeight - th) / 2 + 'px', width: tw + 'px', height: th + 'px' };
    var z = document.createElement('div');
    z.className = 's5-zoom'; if (!d.vid) z.setAttribute('data-fx', d.fx); z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); z.setAttribute('aria-label', d.name);
    z.innerHTML = '<div class="z-face z-front" style="position:absolute">' + front(d) + '</div>' +
      '<div class="z-face z-back">' + back + '</div>';
    Object.assign(z.style, rect(r));
    document.body.appendChild(z);
    if (d.vid) playVid(z.querySelector('.b-vid'));
    btn.style.visibility = 'hidden';
    ov.hidden = false; void ov.offsetWidth; ov.classList.add('on');
    document.body.style.overflow = 'hidden';
    var from = Object.assign({ transform: 'perspective(1500px) rotateY(0deg)' }, rect(r));
    var end = Object.assign({ transform: 'perspective(1500px) rotateY(180deg)' }, to);
    var a = z.animate([from, end], { duration: rm ? 1 : 780, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' });
    cur = { z: z, btn: btn, a: a };
    z.querySelector('.b-close').addEventListener('click', close);
    setTimeout(function () { var c = z.querySelector('.b-close'); if (c) c.focus(); }, rm ? 0 : 500);
  }

  function close() {
    if (!cur) return;
    var c = cur; cur = null;
    stopVid(c.z.querySelector('.b-vid'));
    ov.classList.remove('on');
    c.a.onfinish = function () {
      c.z.remove(); c.btn.style.visibility = ''; ov.hidden = true;
      document.body.style.overflow = ''; c.btn.focus();
    };
    c.a.reverse();
  }

  ov.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  /* tahap 1 (judul) lalu tahap 2 (kartu), keduanya bisa bolak-balik saat digulir */
  function upd() {
    var r = sec.getBoundingClientRect(), h = sec.offsetHeight - innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, -r.top / h)) : 1;
    sec.classList.toggle('in', r.top < innerHeight * 0.5);
    sec.classList.toggle('p2', p >= 0.42);
  }
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
})();
