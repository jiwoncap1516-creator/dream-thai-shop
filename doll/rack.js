/* 행거 : 한국 · 태국 샵이 같이 쓴다. 색은 rack.css 의 --rk-* 로 샵마다 다르게 */
(function () {
  var Z = {}, H = {}, root = '', busy = 0;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  /* ── 행거 : 옷이 진짜 길이 비율로 걸려 있다. 밀면 흔들리고, 누르면 날아가서 입혀진다. 입은 옷 자리는 빈 옷걸이가 된다 ── */
  var HOOK = '<svg class="hk" viewBox="0 0 20 34" aria-hidden="true"><path d="M10 34V21c0-4 6-5 6-11a6 6 0 0 0-12 0" fill="none" stroke="#2B1020" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var BARE = '<svg class="bare" viewBox="0 0 120 50" aria-hidden="true"><path d="M60 4 Q62 12 74 16 L112 38 Q116 46 106 46 L14 46 Q4 46 8 38 L46 16 Q58 12 60 4Z" fill="none" stroke="#C08A4E" stroke-width="7" stroke-linejoin="round"/></svg>';
  function html(items, cur, o) {
    if (!items.length) return '';   /* 배경 딴 그림이 아직 없는 새 옷은 상품 사진을 그대로 건다. 한 벌 때문에 행거 전체가 사라지면 안 된다 */
    return '<div class="' + (o.cls || '') + ' rack"><div class="rail">' + items.map(function (p) {
      var ok = Z[p.code] && H[p.code], z = ok ? Z[p.code] : [0, 0, 3, 4], h = ok ? H[p.code] : [.5, Math.max(56, Math.min(92, (p.mLenCm || 66) * 1.1))], ph = Math.round(h[1] * 2.05), pw = Math.round(ph * z[2] / z[3]);
      return '<button type="button" class="hang hg' + (p === cur ? ' on' : '') + '" ' + o.data + '="' + esc(p.code) + '" aria-pressed="' + (p === cur) + '" aria-label="' + esc(p.code + ' ' + p.brand + ' ' + o.name(p)) + '" style="width:' + pw + 'px;--cx:' + h[0] * 100 + '%">' + HOOK + BARE
        + '<img src="' + (ok ? root + 'pop/cut/' + encodeURIComponent(p.code) + '.webp' : esc(p.img)) + '" alt="" width="' + pw + '" height="' + ph + '" loading="lazy"><b>' + o.price(p) + '</b></button>';
    }).join('') + '</div></div>';
  }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sway(sc) {
    if (!sc || !sc.classList.contains('rack') || still) return;
    /* 보이는 옷만 흔든다. 백 벌 넘는 옷을 다 움직이면 폰에서 끊긴다 */
    var vis = new Set(), all = sc.querySelectorAll('.hg'), a = 0, v = 0, last = sc.scrollLeft, on = 0;
    if (window.IntersectionObserver) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) vis.add(e.target); else { vis.delete(e.target); e.target.style.removeProperty('--a'); } }); }, { root: sc, rootMargin: '0px 60px' }); all.forEach(function (b) { io.observe(b); }); } else all.forEach(function (b) { vis.add(b); });
    function set(x) { vis.forEach(function (b) { if (x) b.style.setProperty('--a', x); else b.style.removeProperty('--a'); }); }
    function step() { v += -a * .055; v *= .955; a += v; if (!sc.isConnected || (Math.abs(a) < .12 && Math.abs(v) < .05)) { a = v = 0; on = 0; set(0); sc.classList.remove('mv'); return; } set(a.toFixed(2)); requestAnimationFrame(step); }
    function push(f) { v = Math.max(-1.6, Math.min(1.6, v + f)); if (!on) { on = 1; sc.classList.add('mv'); requestAnimationFrame(step); } }
    sc.addEventListener('scroll', function () { var d = sc.scrollLeft - last; last = sc.scrollLeft; push(d * .03); }, { passive: true });
    sc.__push = push; if (!sway.hi) { sway.hi = 1; setTimeout(function () { push(1.3); }, 500); }
  }
  function fly(b, room, done) {
    var i = b.querySelector('img'); if (!b.classList.contains('hg') || still || !room || !i.animate || b.classList.contains('on')) return done();
    if (busy) return; busy = 1; var f = i.getBoundingClientRect(), t = room.getBoundingClientRect(), c = i.cloneNode(), k = Math.min(1.5, t.width * .5 / f.width);
    c.className = 'flyc'; c.style.cssText = 'left:' + f.left + 'px;top:' + f.top + 'px;width:' + f.width + 'px;height:' + f.height + 'px'; document.body.appendChild(c); b.classList.add('off');
    if (t.top < -t.height * .35) window.scrollTo({ top: 0, behavior: 'smooth' });
    var sc = b.closest('.rack'), dx = t.left + t.width * .5 - f.left - f.width / 2, dy = Math.max(t.top, 0) + t.height * .55 - f.top - f.height / 2; if (sc && sc.__push) sc.__push(1.2);
    var an = c.animate([{ transform: 'none' }, { transform: 'translate(' + dx * .35 + 'px,' + (dy * .55 - 40) + 'px) rotate(-14deg) scale(' + (1 + k) / 2 + ')', offset: .5 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(0) scale(' + k + ')', opacity: 1, offset: .86 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')', opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.3,.1,.3,1)' });
    var end = 0; function fin() { if (end) return; end = 1; busy = 0; c.remove(); b.classList.remove('off'); } setTimeout(function () { busy = 0; done(); busy = end ? 0 : 1; }, 400); an.onfinish = an.oncancel = fin; setTimeout(fin, 900);
  }
  /* 사람 없이 옷 한 벌을 크게 건다 */
  function big(p, lb) { var z = Z[p.code], h = H[p.code], k = Math.min(300 / z[3], 300 / z[2]), w = z[2] * k, t = z[3] * k; return '<svg class="doll real hung" viewBox="0 0 390 398" preserveAspectRatio="xMidYMin slice" role="img" aria-label="' + esc(lb) + '"><path d="M-10 38H400" stroke="#2B1020" stroke-width="9"/><path d="M195 70V56c0-5 8-7 8-15a8 8 0 0 0-16 0" fill="none" stroke="#2B1020" stroke-width="3.4" stroke-linecap="round"/><g class="cloth"><image href="' + root + 'pop/cut/' + encodeURIComponent(p.code) + '.webp" x="' + (195 - w * h[0]) + '" y="62" width="' + w + '" height="' + t + '"/></g></svg>'; }
  function J(u) { return (window.getj || fetch)(u).then(function (x) { return x.json(); }).catch(function () { return {}; }); }
  window.Rack = { html: html, big: big, sway: sway, fly: fly, has: function (p) { return !!(Z[p.code] && H[p.code]); }, busy: function () { return !!busy; }, load: function (r) { root = r; return Promise.all([J(r + 'pop/size.json?t=' + Math.floor(Date.now() / 300000)), J(r + 'doll/hang.json?t=' + Math.floor(Date.now() / 300000))]).then(function (a) { Z = a[0]; H = a[1]; }); } };
})();
