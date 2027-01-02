/* 종이인형 : 여자는 C069 모델 사진에서 머리와 다리만 따고, 아이는 그림이다.
   옷은 펼쳐 찍은 사진을 입은 폭으로 모은 것(doll/wear)을 실제 cm 비율로 입힌다. work/pop/wear.py 로 만든다 */
(function () {
  var F = {}, R = '', who = 'w';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  /* ── 인형 그림 (단위 cm, 어깨 높이가 0, 가운데가 0) ── */
  var HB = [419, 308, 317, 383], LB = [242, 575, 324, 425];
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
  /* 옷 자리. 값 = [너비, 높이, 가운데, 옷깃, 밑단, 길이cm, 조끼, 아이, 1cm 칸 수]. g 는 입었을 때 부피 */
  function at(p, top, g, e) { var f = F[p.code], s = g / f[8]; return ' x="' + (-f[2] - e) * s + '" y="' + (top - (f[3] + e) * s) + '" width="' + (f[0] + 2 * e) * s + '" height="' + (f[1] + 2 * e) * s + '"/>'; }
  function edge(p, top, g) { return '<image href="' + R + 'doll/wear/' + encodeURIComponent(p.code) + '-o.webp?v=2"' + at(p, top, g, 11); }
  function cloth(p, top, g) { return '<g class="cloth"><image href="' + R + 'doll/wear/' + encodeURIComponent(p.code) + '.webp?v=2"' + at(p, top, g, 0) + '</g>'; }
  /* 사진 모델 : 머리 · 다리만 사진에서 따고 옷은 실제 cm 로 입힌다.
     k 사진 1cm 칸 수 · o 어깨 가운데 · c 목(머리를 키우는 중심) · z 머리 크기 · y 옷깃 높이 · h 머리 자리 · l 다리 자리 */
  var M = {
    /* 긴 옷을 입어도 치마가 보이게 옷 속 몸통을 10cm 늘려 두었다 */
    /* 한국 메인 모델. 지원님이 고른 정면 사진(female_model_kr_pleated_exact_0102) */
    w: { f: 'kw', k: 6.69, o: [379, 397], h: [262, 168, 207, 349], l: [261, 344, 234, 986], b: 1, a: 4.5, ay: -3.2, d: 1, v: [229, 344, 297, 920] },
    /* 얼굴은 지원님이 정한 원본(MASTER_FEMALE_REAL_ORIG_FRAME) 그대로. 다른 얼굴로 바꾸지 않는다 */
    w0: { f: 'main', k: 5.7, o: [400, 262], hk: 8.57, ho: [596, 635], h: HB, l: [LB[0], LB[1] - 16, LB[2], LB[3]] },
    /* 남자 : 피클이 만든 정면 전신(2027-01-02). b = 흰 티 몸통까지 있어 속옷을 따로 안 그린다 · v = 팔까지(조끼용) */
    m: { f: 'man', k: 5.78, o: [432, 288], h: [375, 70, 115, 187], l: [321, 239, 223, 860], b: 1, a: 2, ax: 18.5, d: 3, v: [271, 235, 323, 864] }
  };
  /* 소매 끝으로 나오는 손. fit.json 끝 칸 = [왼쪽, 오른쪽] 소매 끝 [x, y, 기울기] */
  var HD = {"kwl": [74, 150, 27.5, 30], "kwr": [72, 150, 40.5, 30], "manl": [62, 134, 19.5, 26], "manr": [70, 134, 45.5, 26]};
  function hands(p, m, top, g) {
    var f = F[p.code], s = g / f[8]; if (!f[9] || !HD[m.f + 'l']) return '';
    return ['l', 'r'].map(function (k, i) { var c = f[9][i], b = HD[m.f + k]; if (!c) return ''; var q = .94 / m.k; return '<image href="' + R + 'doll/' + m.f + '-hand-' + k + '.webp?v=3" width="' + b[0] * q + '" height="' + b[1] * q + '" transform="translate(' + (c[0] - f[2]) * s + ' ' + (top + (c[1] - f[3]) * s) + ') rotate(' + -c[2] * .7 + ') translate(' + -b[2] * q + ' ' + -b[3] * q + ')"/>'; }).join('');
  }
  function photo(p, m, lb, room) {
    function im(n, b, e, hd) { var k = hd && m.hk || m.k, o = hd && m.ho || m.o; return '<image href="' + R + 'doll/' + n + '.webp?v=6" x="' + (b[0] - e - o[0]) / k + '" y="' + (b[1] - e - o[1]) / k + '" width="' + (b[2] + 2 * e) / k + '" height="' + (b[3] + 2 * e) / k + '"/>'; }
    /* 종이인형 비율 : 머리 HS 배(목을 중심으로) · 옷 G 배 · 몸과 다리 세로 LS 배. 신발까지 한 화면에 다 보인다 */
    var X = window.DollP || {}, AY = m.ay || -20, AX = m.ax || 14, TW = AX + (m.a || 0), T = -9.5, G = room ? X.g || 1 : 1.09, HS = X.h || 1.25, LS = X.l || .83, VB = X.v || '-82 -49 164 167', V = F[p.code][6];
    /* 조끼 : 팔만 사진에서 오려 조끼 밖으로 조금 벌린다 */
    function arm(d) { return '<g transform="translate(' + d * (m.a || 0) + ' 0)"><svg x="' + (d < 0 ? -47 - AX : AX) + '" y="' + AY + '" width="47" height="110" viewBox="' + (d < 0 ? -47 - AX : AX) + ' ' + AY + ' 47 110">' + im(m.f + '-full', m.v, 0) + '</svg></g>'; }
    var torso = V && m.b ? '<svg x="' + -TW + '" y="-20" width="' + 2 * TW + '" height="60" viewBox="' + -TW + ' -20 ' + 2 * TW + ' 60">' + im(m.f + '-full', m.v, 0) + '</svg>' : '';
    if (room) return '<svg class="doll real" viewBox="' + VB + '" preserveAspectRatio="xMidYMin slice" role="img" aria-label="' + esc(lb) + '">'
      + '<g transform="scale(1 ' + LS + ')">' + (m.b ? '' : under(p)) + im(m.f + '-legs', m.l, 0) + (m.b && V ? arm(-1) + arm(1) + torso : '') + '</g>' + hands(p, m, T, G) + (V ? '<g transform="scale(.88 1)">' + cloth(p, T, G) + '</g>' : cloth(p, T, G))
      + '<g transform="translate(0 ' + (-7 + (m.d || 0)) + ') scale(' + HS + ') translate(0 7)">' + (m.b ? im(m.f + '-head-s', m.h, 20, 1) : '') + im(m.f + '-head', m.h, 0, 1) + '</g></svg>';
    return '<svg class="doll" viewBox="-56 -41 112 138" preserveAspectRatio="xMidYMin slice" role="img" aria-label="' + esc(lb) + '">' + im(m.f + '-legs-o', m.l, 11) + im(m.f + '-head-o', m.h, 11, 1) + edge(p, T, G) + under(p) + im(m.f + '-legs', m.l, 0) + cloth(p, T, G) + im(m.f + '-head', m.h, 0, 1) + '</svg>';
  }
  /* 속에 입은 검은 옷 : 짧은 옷 아래 · 조끼 팔 */
  function under(p) {
    return (F[p.code][6] ? '<path d="M-6 -6 Q-17 -3 -18 9 L-20 48 Q-18 51 -15 48 L-13 18 L13 18 L15 48 Q18 51 20 48 L18 9 Q17 -3 6 -6Z" fill="#23202A" stroke="#fff" stroke-width="3" paint-order="stroke"/>' : '')
      + '<path d="M-6 -7 Q-13 -3 -14 6 L-13 34 L-14 56 L15 56 L13 34 L14 6 Q13 -3 6 -7Z" fill="#23202A"/>';
  }
  function doll(p, w, lb, room) {
    if (w === 'w' && /[?&]face=1/.test(location.search)) w = 'w0';   /* 주소에 ?face=1 을 붙이면 원본 거울 사진 얼굴로 견줘 볼 수 있다 */
    who = w; if (M[w]) return photo(p, M[w], lb, room);
    var q = Q[who], L = q.leg;
    return '<svg class="doll" viewBox="-72 -56 144 ' + (L + 68) + '" role="img" aria-label="' + esc(lb) + '"><path d="M-46 ' + (L + 9) + ' Q0 ' + (L - 9) + ' 46 ' + (L + 9) + 'Z" fill="#fff"/>'
      + '<g stroke="#fff" stroke-width="5" stroke-linejoin="round"><path transform="translate(0 -5) scale(.8) translate(0 5)" d="' + BACK[who] + '" fill="#fff"/><path d="' + pathBody(q) + '" fill="#fff"/></g><path transform="translate(0 -5) scale(.8) translate(0 5)" d="' + BACK[who] + '" fill="' + HR + '"/><path d="' + pathBody(q) + '" fill="' + SK + '"/>' + base(q) + edge(p, -5, 1) + cloth(p, -5, 1) + '<g transform="translate(0 -5) scale(.8) translate(0 5)">' + face(who) + FRONT[who] + '</g></svg>';
  }
  window.Doll = {
    load: function (root) { R = root; return (window.getj || fetch)(root + 'doll/fit.json?v=4').then(function (r) { return r.json(); }).then(function (f) { F = f; }).catch(function () {}); },
    has: function (p) { return !!F[p.code]; }, kid: function (p) { return !!(F[p.code] || [])[7]; }, cm: function (p) { return (F[p.code] || [])[5]; }, man: function () { return !!M.m; }, svg: doll
  };
})();
