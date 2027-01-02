/* 종이인형 : 여자(C069 모델) · 남자(B041 거울 사진) 는 머리와 다리만 사진에서 따고, 아이는 그림이다.
   옷은 오려 둔 사진(pop/stk)을 실제 cm 비율로 입힌다. 옷마다 잰 값은 fit.json (work/pop/measure.py 로 만든다) */
(function () {
  var F = {}, R = '', who = 'w';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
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
    return '<g class="cloth">' + tab(-1) + tab(1) + '<image href="' + R + 'pop/stk/' + encodeURIComponent(p.code) + '.webp' + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></g>';
  }
  /* 사진 모델 : 머리 · 다리만 사진에서 따고 옷은 실제 cm 로 입힌다.
     k 사진 1cm 칸 수 · o 어깨 가운데 · c 목(머리를 키우는 중심) · z 머리 크기 · y 옷깃 높이 · h 머리 자리 · l 다리 자리 */
  var M = {
    w: { f: 'main', k: 5.7, o: [404, 262], c: [410, 232], z: 1.16, y: -12, h: HB, l: [LB[0], LB[1] - 14, LB[2], LB[3]], t: -45 },
    m: { f: 'man', k: 6.86, o: [218, 292], c: [212, 250], z: 1.2, y: -11, h: MH, l: ML, t: -49 }
  };
  function photo(p, m, lb) {
    function im(n, b, e, z) { z = z || 1; var c = m.c, x = b[0] - e, y = b[1] - e; return '<image href="' + R + 'doll/' + n + '.webp" x="' + (c[0] + (x - c[0]) * z - m.o[0]) / m.k + '" y="' + (c[1] + (y - c[1]) * z - m.o[1]) / m.k + '" width="' + (b[2] + 2 * e) * z / m.k + '" height="' + (b[3] + 2 * e) * z / m.k + '"/>'; }
    return '<svg class="doll" viewBox="-64 ' + m.t + ' 128 158" preserveAspectRatio="xMidYMin slice" role="img" aria-label="' + esc(lb) + '">' + im(m.f + '-legs-o', m.l, 11) + im(m.f + '-head-o', m.h, 11, m.z)
      /* 속에 입은 검은 옷 : 짧은 옷 아래 · 조끼 팔 */
      + (F[p.code][8] ? '<path d="M-7 -7 Q-19 -3 -20 10 L-22 48 Q-19 52 -16 48 L-14 18 L14 18 L16 48 Q19 52 22 48 L20 10 Q19 -3 7 -7Z" fill="#23202A" stroke="#fff" stroke-width="1.6"/>' : '')
      + '<path d="M-7 -7 Q-15 -3 -16 6 L-14 34 L-16 62 L17 62 L15 34 L16 6 Q15 -3 7 -7Z" fill="#23202A"/>' + im(m.f + '-legs', m.l, 0) + cloth(p, m.y) + im(m.f + '-head', m.h, 0, m.z) + '</svg>';
  }
  function doll(p, w, lb) {
    who = w; if (M[w]) return photo(p, M[w], lb);
    var q = Q[who], L = q.leg;
    return '<svg class="doll" viewBox="-72 -56 144 ' + (L + 68) + '" role="img" aria-label="' + esc(lb) + '"><path d="M-46 ' + (L + 9) + ' Q0 ' + (L - 9) + ' 46 ' + (L + 9) + 'Z" fill="#fff"/>'
      + '<g stroke="#fff" stroke-width="5" stroke-linejoin="round"><path d="' + BACK[who] + '" fill="#fff"/><path d="' + pathBody(q) + '" fill="#fff"/></g><path d="' + BACK[who] + '" fill="' + HR + '"/><path d="' + pathBody(q) + '" fill="' + SK + '"/>' + base(q) + cloth(p) + '<g>' + face(who) + FRONT[who] + '</g></svg>';
  }
  window.Doll = {
    load: function (root) { R = root; return fetch(root + 'doll/fit.json?v=1').then(function (r) { return r.json(); }).then(function (f) { F = f; }).catch(function () {}); },
    has: function (p) { return !!F[p.code]; }, kid: function (p) { return !!(F[p.code] || [])[9]; }, cm: function (p) { return (F[p.code] || [])[6]; }, svg: doll
  };
})();
