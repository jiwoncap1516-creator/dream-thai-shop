/* 태국샵 시안 : 종이인형. 상품 · 품절 자료는 실제 샵 것을 읽기만 한다 */
(function () {
  var A = document.getElementById('app'), P = [], F = {}, B = {}, who = 'w', cur = '', lang = 'th', more = 0, spin = 0;
  var T = {
    th: { w: 'หญิง', m: 'ชาย', k: 'เด็ก', rand: 'สุ่มชุดให้หน่อย', day: 'ชุดวันนี้', new: 'ใหม่', go: 'ดูรายละเอียด', all: 'เสื้อทั้งหมด', left: 'ตัว', more: 'ดูเพิ่ม', size: 'ไซซ์', len: 'ยาว', cm: 'ซม.' },
    ko: { w: '여자', m: '남자', k: '아이', rand: '아무거나 입혀 줘', day: '오늘의 옷', new: '새 옷', go: '자세히 보기', all: '옷 전체', left: '벌', more: '더 보기', size: '사이즈', len: '길이', cm: 'cm' }
  };
  function t(k) { return T[lang][k]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function n(x) { return Number(x).toLocaleString('en-US'); }
  function kid(p) { return !!F[p.code][9]; }
  function list() { return P.filter(function (p) { return who === 'k' ? kid(p) : !kid(p); }); }
  /* 오늘의 옷 : 날짜가 바뀌거나 상품이 올라오면 저절로 바뀐다. 새로 올라온 옷 3벌이 맨 앞 */
  function today() {
    var d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date()), a = list().slice().sort(function (x, y) { return y.seq - x.seq; }), top = a.slice(0, 3), s = 7;
    (d + who + (a[0] || {}).seq).split('').forEach(function (c) { s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; });
    var r = a.slice(3).map(function (p) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return [s >>> 8, p]; }).sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; });
    return top.concat(r.slice(0, 9));
  }
  function src(p) { return '../pop/stk/' + encodeURIComponent(p.code) + '.webp'; }

  /* ── 인형 그림 (단위 cm, 어깨 높이가 0, 가운데가 0) ── */
  var HB = [286, 45, 239, 206], LB = [242, 575, 324, 425], MH = [162, 54, 152, 237], ML = [83, 679, 276, 625];
  var SK = '#F2BE98', SD = '#DF9F78', HR = '#22161A';
  var Q = { w: { leg: 112, sh: 18.5, hip: 15, head: 1 }, m: { leg: 122, sh: 22.5, hip: 15, head: 1.04 }, k: { leg: 92, sh: 15.5, hip: 13, head: 1 } };
  function pathBody(q) { return 'M-5 -8 L-5 -2 Q-' + q.sh + ' 0 -' + (q.sh + 1) + ' 10 L-' + (q.sh + 3) + ' 52 Q-' + (q.sh + 2) + ' 58 -' + (q.sh - 1) + ' 57 L-' + (q.sh - 5) + ' 16 L-' + q.hip + ' 50 L-' + (q.hip - 1) + ' ' + (q.leg - 4) + ' L-3 ' + (q.leg - 4) + ' L0 56 L3 ' + (q.leg - 4) + ' L' + (q.hip - 1) + ' ' + (q.leg - 4) + ' L' + q.hip + ' 50 L' + (q.sh - 5) + ' 16 L' + (q.sh - 1) + ' 57 Q' + (q.sh + 2) + ' 58 ' + (q.sh + 3) + ' 52 L' + (q.sh + 1) + ' 10 Q' + q.sh + ' 0 5 -2 L5 -8Z'; }
  function base(q) {
    var h = q.hip, s = q.sh, L = q.leg, shirt = '<path d="M-7 -3 Q-' + s + ' -1 -' + (s + 2) + ' 9 L-' + (s + 3) + ' 21 L-' + (s - 4) + ' 22 L-' + (h - .5) + ' 50 L' + (h - .5) + ' 50 L' + (s - 4) + ' 22 L' + (s + 3) + ' 21 L' + (s + 2) + ' 9 Q' + s + ' -1 7 -3 Q0 5 -7 -3Z" fill="#fff"/>';
    var low = who === 'w' ? '<path d="M-' + h + ' 44 L' + h + ' 44 L' + (h + 4) + ' 72 L-' + (h + 4) + ' 72Z" fill="#3D6FB6"/><path d="M-' + (h - .5) + ' ' + (L - 30) + ' H-2.5 V' + L + ' H-' + (h + 2) + ' Q-' + (h + 3) + ' ' + (L - 6) + ' -' + (h - 1) + ' ' + (L - 7) + 'Z M' + (h - .5) + ' ' + (L - 30) + ' H2.5 V' + L + ' H' + (h + 2) + ' Q' + (h + 3) + ' ' + (L - 6) + ' ' + (h - 1) + ' ' + (L - 7) + 'Z" fill="#8A4B2A"/>'
      : '<path d="M-' + (h + .5) + ' 44 H' + (h + .5) + ' L' + (h + 1.5) + ' ' + (who === 'k' ? 74 : L - 5) + ' H1.5 L0 62 L-1.5 ' + (who === 'k' ? 74 : L - 5) + ' H-' + (h + 1.5) + 'Z" fill="' + (who === 'k' ? '#2E9E6B' : '#33507E') + '"/><path d="M-' + (h + 4) + ' ' + L + ' Q-' + (h + 4) + ' ' + (L - 7) + ' -' + (h - 2) + ' ' + (L - 7) + ' H-2 V' + L + 'Z M' + (h + 4) + ' ' + L + ' Q' + (h + 4) + ' ' + (L - 7) + ' ' + (h - 2) + ' ' + (L - 7) + ' H2 V' + L + 'Z" fill="#fff" stroke="#2B1020" stroke-width=".8"/>';
    return shirt + low;
  }
  function face(k) { return '<path d="M-5 -14 L-5 -3 Q0 4 5 -3 L5 -14Z" fill="' + SD + '"/><path d="M-13.5 -30 Q-13.5 -9 0 -7.5 Q13.5 -9 13.5 -30 Q13 -45 0 -45 Q-13 -45 -13.5 -30Z" fill="' + SK + '"/><circle cx="-5.6" cy="-23" r="1.55" fill="' + HR + '"/><circle cx="5.6" cy="-23" r="1.55" fill="' + HR + '"/><ellipse cx="-8.6" cy="-18" rx="2.6" ry="1.5" fill="#F08A7C" opacity=".65"/><ellipse cx="8.6" cy="-18" rx="2.6" ry="1.5" fill="#F08A7C" opacity=".65"/><path d="M-2.8 -15.6 Q0 -12.8 2.8 -15.6" fill="none" stroke="' + (k === 'w' ? '#C0105A' : '#8A3B2A') + '" stroke-width="1.4" stroke-linecap="round"/>'; }
  var BACK = { w: 'M-16.5 -30 Q-17 -49 0 -49 Q17 -49 16.5 -30 L19 2 Q12 6 8 1 L-8 1 Q-12 6 -19 2Z', m: 'M-15 -26 Q-17 -49 0 -50 Q17 -49 15 -26Z', k: 'M-17 -22 Q-19 -49 0 -49 Q19 -49 17 -22 Q16 -13 11 -14 L-11 -14 Q-16 -13 -17 -22Z' };
  var FRONT = {
    w: '<path d="M-14 -25 Q-15.5 -46 0 -47 Q15.5 -46 14 -25 Q12.5 -34 9 -35.5 Q0 -33 -9 -35.5 Q-12.5 -34 -14 -25Z" fill="' + HR + '"/><path d="M-13 -30 Q-20 -10 -17.5 15 Q-13 19 -10.5 14 Q-13 -6 -12.3 -14Z M13 -30 Q20 -10 17.5 15 Q13 19 10.5 14 Q13 -6 12.3 -14Z" fill="' + HR + '"/>',
    m: '<path d="M-14.2 -26 Q-17 -47 -3 -49 Q16 -51 14.2 -26 Q13 -33 11 -36 Q3 -34 -4 -38 Q-9 -34 -11.5 -34 Q-13 -31 -14.2 -26Z" fill="' + HR + '"/>',
    k: '<path d="M-14 -24 Q-16 -47 0 -47.5 Q16 -47 14 -24 Q13.5 -30 12.5 -31.5 L-12.5 -31.5 Q-13.5 -30 -14 -24Z" fill="' + HR + '"/><path d="M7 -41 l5 -3 v6z M7 -41 l-5 -3 v6z" fill="#C0105A"/>'
  };
  function cloth(p, top) {
    var f = F[p.code], cm = f[6], k = cm / (f[5] - f[4]), w = f[0] * k, h = f[1] * k, x = -f[2] * k, y = (top == null ? -7 : top) - f[4] * k, hw = f[7] * .36, ty = y + f[3] * k;
    function tab(d) { return '<g transform="translate(' + d * hw + ' ' + (ty + 2) + ') rotate(' + d * 38 + ')"><rect x="-4" y="-9" width="8" height="12" fill="#fff"/><path d="M-4 -2.4H4" stroke="#2B1020" stroke-width=".5" stroke-dasharray="1.4 1.1"/></g>'; }
    return '<g class="cloth">' + tab(-1) + tab(1) + '<image href="' + src(p) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></g>';
  }
  /* 사진 모델 : 머리 · 다리만 사진에서 따고 옷은 실제 cm 로 입힌다.
     k 사진 1cm 칸 수 · o 어깨 가운데 · c 목(머리를 키우는 중심) · z 머리 크기 · y 옷깃 높이 · h 머리 자리 · l 다리 자리 */
  var M = {
    w: { f: 'main', k: 5.7, o: [404, 262], c: [410, 232], z: 1.16, y: -12, h: HB, l: [LB[0], LB[1] - 14, LB[2], LB[3]], t: -45 },
    m: { f: 'man', k: 6.86, o: [218, 292], c: [212, 250], z: 1.2, y: -11, h: MH, l: ML, t: -49 }
  };
  function photo(p, m) {
    function im(n, b, e, z) { z = z || 1; var c = m.c, x = b[0] - e, y = b[1] - e; return '<image href="' + n + '.webp" x="' + (c[0] + (x - c[0]) * z - m.o[0]) / m.k + '" y="' + (c[1] + (y - c[1]) * z - m.o[1]) / m.k + '" width="' + (b[2] + 2 * e) * z / m.k + '" height="' + (b[3] + 2 * e) * z / m.k + '"/>'; }
    return '<svg class="doll" viewBox="-64 ' + m.t + ' 128 158" preserveAspectRatio="xMidYMin slice" role="img" aria-label="' + esc(nm(p)) + '">' + im(m.f + '-legs-o', m.l, 11) + im(m.f + '-head-o', m.h, 11, m.z)
      /* 속에 입은 검은 옷 : 짧은 옷 아래 · 조끼 팔 */
      + (F[p.code][8] ? '<path d="M-7 -7 Q-19 -3 -20 10 L-22 48 Q-19 52 -16 48 L-14 18 L14 18 L16 48 Q19 52 22 48 L20 10 Q19 -3 7 -7Z" fill="#23202A" stroke="#fff" stroke-width="1.6"/>' : '')
      + '<path d="M-7 -7 Q-15 -3 -16 6 L-14 34 L-16 62 L17 62 L15 34 L16 6 Q15 -3 7 -7Z" fill="#23202A"/>' + im(m.f + '-legs', m.l, 0) + cloth(p, m.y) + im(m.f + '-head', m.h, 0, m.z) + '</svg>';
  }
  function doll(p) {
    if (M[who]) return photo(p, M[who]);
    var q = Q[who], L = q.leg;
    return '<svg class="doll" viewBox="-72 -56 144 ' + (L + 68) + '" role="img" aria-label="' + esc(nm(p)) + '"><path d="M-46 ' + (L + 9) + ' Q0 ' + (L - 9) + ' 46 ' + (L + 9) + 'Z" fill="#fff"/>'
      + '<g stroke="#fff" stroke-width="5" stroke-linejoin="round"><path d="' + BACK[who] + '" fill="#fff"/><path d="' + pathBody(q) + '" fill="#fff"/></g><path d="' + BACK[who] + '" fill="' + HR + '"/><path d="' + pathBody(q) + '" fill="' + SK + '"/>' + base(q) + cloth(p) + '<g>' + face(who) + FRONT[who] + '</g></svg>';
  }
  function nm(p) { return lang === 'th' ? p.brand + ' ' + p.nameTh : p.brandKo + ' ' + p.nameKo; }
  function tag(p) { return '<b>' + esc(nm(p)) + '</b><strong>฿' + n(p.thb) + '<small>₩' + n(p.price) + '</small></strong><span>' + t('size') + ' ' + esc(p.size) + ' · ' + t('len') + ' ' + F[p.code][6] + ' ' + t('cm') + '</span>'; }
  function it(p, i, nu) { return '<button type="button" class="it' + (p.code === cur ? ' on' : '') + '" data-c="' + esc(p.code) + '" aria-label="' + esc(nm(p)) + '"><img src="' + src(p) + '" alt="" width="' + F[p.code][0] + '" height="' + F[p.code][1] + '" loading="lazy" style="width:auto;height:auto">' + (nu ? '<i>' + t('new') + '</i>' : '') + (i < 0 ? '<b>฿' + n(p.thb) + '</b>' : '') + '</button>'; }
  function href(p) { return '../index.html' + (lang === 'ko' ? '?lang=ko' : '') + '#/p/' + encodeURIComponent(p.code); }
  function draw() {
    var d = today(), a = list(); if (!a.length) return; if (!B[cur] || a.indexOf(B[cur]) < 0) cur = d[0].code; var p = B[cur];
    document.documentElement.lang = lang; document.querySelectorAll('[data-l]').forEach(function (b) { b.classList.toggle('on', b.dataset.l === lang); });
    A.innerHTML = '<div class="main"><section class="stage" id="st"><div class="who" role="group">' + ['w', 'm', 'k'].map(function (k) { return '<button type="button" data-w="' + k + '"' + (k === who ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + t(k) + '</button>'; }).join('') + '</div><div id="dl">' + doll(p) + '</div><button type="button" class="rand" id="rd">' + t('rand') + '</button></section>'
      + '<section class="rack"><div class="info"><div id="tg">' + tag(p) + '</div><a class="go" id="go" href="' + href(p) + '">' + t('go') + '</a></div><h2>' + t('day') + '<small>' + new Intl.DateTimeFormat(lang === 'th' ? 'th-TH' : 'ko-KR', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'long' }).format(new Date()) + '</small></h2><div class="row">' + d.map(function (x, i) { return it(x, i, i < 3); }).join('') + '</div></section></div>'
      + '<section class="all"><h2>' + t('all') + ' ' + a.length + ' ' + t('left') + '</h2><div class="grid">' + a.slice(0, more ? 999 : 12).map(function (x) { return it(x, -1); }).join('') + '</div>' + (!more && a.length > 12 ? '<button type="button" class="more" id="mr">' + t('more') + '</button>' : '') + '</section>';
  }
  function wear(c) {
    var p = B[c]; if (!p) return; cur = c; document.getElementById('dl').innerHTML = doll(p); document.getElementById('tg').innerHTML = tag(p); document.getElementById('go').href = href(p);
    A.querySelectorAll('.it').forEach(function (b) { b.classList.toggle('on', b.dataset.c === c); });
  }
  function near(s) { var d = today().map(function (p) { return p.code; }), i = d.indexOf(cur); wear(d[(i + s + d.length) % d.length]); var b = A.querySelector('.row .on'); if (b) b.parentNode.scrollTo({ left: b.offsetLeft - 130, behavior: 'smooth' }); }
  function roll() {
    if (spin) return; var a = list().filter(function (p) { return p.code !== cur; }), i = 0, st = document.getElementById('st'); spin = 1; st.classList.add('spin');
    (function go() { if (!st.isConnected) { spin = 0; return; } var l = ++i >= 7; if (l) { st.classList.remove('spin'); spin = 0; } wear(a[Math.floor(Math.random() * a.length)].code); if (!l) setTimeout(go, 70 + i * 16); })();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var v = b.dataset;
    if (v.l) { lang = v.l; try { localStorage.setItem('dts_doll_lang', lang); } catch (x) {} draw(); } else if (v.w) { who = v.w; cur = ''; more = 0; draw(); } else if (b.id === 'rd') roll(); else if (b.id === 'mr') { more = 1; draw(); }
    else if (v.c && !spin) { wear(v.c); if (b.closest('.grid')) window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });
  var sx = null; A.addEventListener('pointerdown', function (e) { sx = e.target.closest('#st') && !e.target.closest('button') ? e.clientX : null; });
  A.addEventListener('pointerup', function (e) { if (sx == null || spin) return; var d = e.clientX - sx; sx = null; if (Math.abs(d) > 36) near(d < 0 ? 1 : -1); });
  try { lang = localStorage.getItem('dts_doll_lang') || 'th'; } catch (e) {} if (/[?&]lang=ko/.test(location.search)) lang = 'ko'; if (!T[lang]) lang = 'th';
  var day = new Date().toDateString(); document.addEventListener('visibilitychange', function () { if (!document.hidden && day !== new Date().toDateString()) location.reload(); });
  function get(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.json(); }); }
  Promise.all([get('../data/products.json'), get('fit.json'), get('../data/sold.json').catch(function () { return []; })]).then(function (r) {
    var s = JSON.stringify(r[2]); F = r[1]; P = (r[0].products || r[0]).filter(function (p) { return F[p.code] && s.indexOf('"' + p.code + '"') < 0; }); P.forEach(function (p) { B[p.code] = p; }); draw();
  });
})();
