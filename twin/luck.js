/* 행운 택 (시안, 테스트 주소에서만 부른다)
   옷 NEED 벌을 입어 보면 옷걸이에 택 세 장이 걸리고, 한 장을 골라 뒤집는다. 꽝은 없다. 하루 한 번.
   상품과 확률은 아래 PRIZE 만 고치면 된다. 화면에 적히는 확률도 여기서 그대로 나온다(w 의 합이 100).
   ※ 정식으로 쓰려면 : 쿠폰을 장부(Firebase)에 적어 한 번만 쓰이게 해야 한다. 지금은 이 폰에만 기억한다 */
(function () {
  var NEED = 3, PRIZE = [{ w: 65, k: 'won', v: 1000 }, { w: 25, k: 'won', v: 2000 }, { w: 8, k: 'won', v: 5000 }, { w: 2, k: 'ship' }];
  var T = {
    ko: { go: function (n) { return n + '벌 더 입어 보면 행운 택'; }, ready: '행운 택이 나왔어요. 눌러 보세요', h: '한 장만 골라 보세요', won: function (n) { return n.toLocaleString() + '원 할인'; }, ship: '배송비 무료', got: '오늘 안에 주문할 때 쓸 수 있어요', code: '쿠폰 번호', ok: '옷 더 보기', odds: '뽑힐 확률', one: '하루 한 번 · 꽝 없음', done: '오늘 쿠폰' },
    th: { go: function (n) { return 'ลองอีก ' + n + ' ตัว รับป้ายนำโชค'; }, ready: 'ได้ป้ายนำโชคแล้ว แตะเลย', h: 'เลือกได้ 1 ใบ', won: function (n) { return 'ลด ₩' + n.toLocaleString(); }, ship: 'ส่งฟรี', got: 'ใช้ได้เมื่อสั่งซื้อภายในวันนี้', code: 'รหัสคูปอง', ok: 'ดูเสื้อต่อ', odds: 'โอกาสที่จะได้', one: 'วันละ 1 ครั้ง · ได้ทุกคน', done: 'คูปองวันนี้' },
    en: { go: function (n) { return 'Try ' + n + ' more for a lucky tag'; }, ready: 'You got a lucky tag. Tap it', h: 'Pick one', won: function (n) { return '₩' + n.toLocaleString() + ' off'; }, ship: 'Free shipping', got: 'Use it on an order placed today', code: 'Coupon', ok: 'Keep browsing', odds: 'Chances', one: 'Once a day · everyone wins', done: "Today's coupon" }
  };
  var day = new Date(Date.now() + 324e5).toISOString().slice(0, 10), seen = {}, n = 0, last = '', win = null, KEY = 'dream-luck';
  try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.day === day && !/[?&]again/.test(location.search)) win = s; } catch (e) {}
  function t() { return T[document.documentElement.lang] || T.th; }
  function name(p) { return p.k === 'ship' ? t().ship : t().won(p.v); }
  function rnd() { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }
  function draw() { var r = rnd() * 100, i = 0; while (i < PRIZE.length - 1 && (r -= PRIZE[i].w) >= 0) i++; return PRIZE[i]; }
  var HG = '<svg viewBox="0 0 40 26" aria-hidden="true"><path d="M20 9c0-3 3-3 3-5.4A3 3 0 0 0 17 3.6M20 9 4.5 19.5c-2 1.6-1 3.5 1 3.5h29c2 0 3-1.9 1-3.5z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function bar() {
    var tag = document.getElementById('tag'); if (!tag) return; var b = document.getElementById('luck');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'luck'; b.className = 'luck'; tag.insertAdjacentElement('afterend', b); b.addEventListener('click', function () { if (win) show(win); else if (n >= NEED) pick(); }); }
    var k = Math.min(n, NEED), h = win ? '<b>' + t().done + '</b><strong>' + name(win.p) + '</strong>' : '<i>' + [0, 1, 2, 3, 4].slice(0, NEED).map(function (i) { return '<u class="' + (i < k ? 'on' : '') + '">' + HG + '</u>'; }).join('') + '</i><b>' + (k >= NEED ? t().ready : t().go(NEED - k)) + '</b>';
    var c = 'luck' + (!win && k >= NEED ? ' go' : win ? ' won' : ''); if (b.className !== c) b.className = c; if (b.__h !== h) { b.__h = h; b.innerHTML = h; }
  }
  function sheet(h) { var o = document.getElementById('luckBox'); if (o) o.remove(); o = document.createElement('div'); o.id = 'luckBox'; o.className = 'luck-box'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.innerHTML = '<div class="luck-in">' + h + '</div>'; document.body.appendChild(o); o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('[data-x]')) { o.remove(); bar(); } }); return o; }
  function odds() { return '<p class="luck-odds">' + t().odds + ' : ' + PRIZE.map(function (p) { return name(p) + ' ' + p.w + '%'; }).join(', ') + '<br>' + t().one + '</p>'; }
  function pick() {
    var o = sheet('<h2>' + t().h + '</h2><div class="luck-rail">' + [0, 1, 2].map(function (i) { return '<button type="button" class="lt" data-i="' + i + '" aria-label="' + (i + 1) + '"><span class="lt-c"><span class="lt-f">' + HG + '<em>DREAM<br>STUDIO</em></span><span class="lt-b"></span></span></button>'; }).join('') + '</div><div class="luck-after"></div>' + odds()), used = 0;
    o.querySelector('.luck-rail').addEventListener('click', function (e) {
      var b = e.target.closest('.lt'); if (!b || used) return; used = 1;
      var p = draw(); win = { day: day, p: p, code: 'DS' + day.slice(5).replace('-', '') + '-' + Math.floor(1000 + rnd() * 9000) };
      try { localStorage.setItem(KEY, JSON.stringify(win)); } catch (x) {}
      b.querySelector('.lt-b').innerHTML = '<strong>' + name(p) + '</strong>'; b.classList.add('flip'); o.querySelectorAll('.lt').forEach(function (x) { if (x !== b) x.classList.add('bye'); });
      setTimeout(function () { if (o.isConnected) { o.querySelector('h2').textContent = name(p); o.querySelector('.luck-after').innerHTML = after(win); bar(); } }, 900);
    });
  }
  function after(w) { return '<p>' + t().got + '</p><p class="luck-code">' + t().code + ' <b>' + w.code + '</b></p><button type="button" class="luck-ok" data-x>' + t().ok + '</button>'; }
  function show(w) { sheet('<h2>' + name(w.p) + '</h2><div class="luck-after">' + after(w) + '</div>' + odds()); }
  function look() { var g = document.querySelector('#tag [data-open]'); if (g) { var c = g.dataset.open; if (c !== last) { if (last && !seen[c]) { seen[c] = 1; n++; } last = c; } } bar(); }
  new MutationObserver(look).observe(document.getElementById('view'), { childList: true, subtree: true, attributes: true, attributeFilter: ['data-open'] }); look();
})();
