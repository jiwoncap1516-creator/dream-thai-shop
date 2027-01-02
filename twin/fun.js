/* 태국샵 재미 기능 : ① 아무거나 입혀 보기 ② 둘 중에 고르기 (8벌 → 1벌) ③ 오늘의 옷 순서
   app.js 가 상품 · 품절 · 상세를 맡는다. 옷 사진은 ../pop/cut (배경을 딴 사진) 을 쓴다 */
(function () {
  var Z = {}, X = null, G = null, root = '';
  var T = {
    th: { rand: 'สุ่มชุด', h: 'ตัวไหนใช่กว่า?', sub: 'แตะตัวที่ชอบ เลือกจนเหลือตัวเดียว', win: 'ตัวที่ใช่ของคุณ', go: 'ดูตัวนี้', again: 'เล่นอีกครั้ง', r8: 'รอบ 8 ตัว', r4: 'รอบ 4 ตัว', r2: 'รอบชิง' },
    ko: { rand: '아무거나 입어 보기', h: '둘 중에 뭐가 좋아요?', sub: '마음에 드는 옷을 눌러요. 한 벌이 남아요.', win: '내 옷은 이거!', go: '이 옷 보기', again: '다시 하기', r8: '8강', r4: '4강', r2: '결승' },
    en: { rand: 'Surprise me', h: 'Which one is you?', sub: 'Tap the one you like until one is left.', win: 'This one is you', go: 'See this piece', again: 'Play again', r8: 'Round of 8', r4: 'Semi-final', r2: 'Final' }
  };
  function t(k) { return (T[X.lang] || T.th)[k]; }
  function seed(str) { var s = 7; String(str).split('').forEach(function (c) { s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; }); return function () { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 8) / 16777216; }; }
  function day() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date()); }
  function mix(a, r) { return a.map(function (p) { return [r(), p]; }).sort(function (x, y) { return x[0] - y[0]; }).map(function (x) { return x[1]; }); }
  /* 날짜가 바뀌거나 새 상품이 올라오면 순서가 바뀐다. 가장 새로 올라온 옷이 맨 앞 */
  function daily(a, all) { var top = a.slice().sort(function (x, y) { return (y.seq || 0) - (x.seq || 0); }).slice(0, 1), last = all.reduce(function (m, p) { return Math.max(m, p.seq || 0); }, 0); return top.concat(mix(a.filter(function (p) { return top.indexOf(p) < 0; }), seed(day() + all.length + '|' + last))); }
  function pool() { return X.list.filter(function (p) { return Z[p.code] && !X.sold[p.code]; }); }
  function start() { var a = mix(pool(), Math.random).slice(0, 8); if (a.length < 8) { G = null; return; } G = { now: a.map(function (p) { return p.code; }), next: [], i: 0 }; }
  function side(c, n) { var p = X.by[c], z = Z[c]; return '<button type="button" class="vs-c vs-' + n + '" data-vs="' + X.esc(c) + '"><img src="' + root + 'pop/cut/' + encodeURIComponent(c) + '.webp" width="' + z[2] + '" height="' + z[3] + '" alt="' + X.esc(p.brand + ' ' + X.name(p)) + '"><b>' + X.esc(p.brand) + '</b><span>' + X.cash(p) + '</span></button>'; }
  function inner() {
    if (!G) return '';
    if (G.win) { var p = X.by[G.win], z = Z[G.win]; return '<h2>' + t('win') + '</h2><div class="vs-win"><img src="' + root + 'pop/cut/' + encodeURIComponent(G.win) + '.webp" width="' + z[2] + '" height="' + z[3] + '" alt=""><b>' + X.esc(p.brand) + '</b><p>' + X.esc(X.name(p)) + '</p><div class="vs-p">' + X.price(p) + '</div><button type="button" class="vs-go" data-vsgo="' + X.esc(G.win) + '">' + t('go') + '</button><button type="button" class="vs-re" data-vsre>' + t('again') + '</button></div>'; }
    return '<h2>' + t('h') + '</h2><p class="vs-s">' + t('sub') + '</p><div class="vs-pair">' + side(G.now[G.i], 'a') + side(G.now[G.i + 1], 'b') + '<i aria-hidden="true">VS</i></div><p class="vs-r">' + t('r' + G.now.length) + ' · ' + (G.i / 2 + 1) + '/' + (G.now.length / 2) + '</p>';
  }
  function html(x) { X = x; if (G && [].concat(G.now, G.next, G.win || []).some(function (c) { return !X.by[c] || X.sold[c]; })) G = null; if (!G) start(); return G ? '<section class="vs" id="vs">' + inner() + '</section>' : ''; }
  function paint() { var e = document.getElementById('vs'); if (e) e.innerHTML = inner(); }
  function pick(b) {
    var e = document.getElementById('vs'); if (!e || e.dataset.w) return; e.dataset.w = 1; b.classList.add('yes');
    setTimeout(function () { delete e.dataset.w; if (!G || !b.isConnected) return; G.next.push(b.dataset.vs); G.i += 2; if (G.i >= G.now.length) { if (G.next.length === 1) G.win = G.next[0]; else G = { now: G.next, next: [], i: 0 }; } paint(); }, 380);
  }
  function bind(x) {
    X = x; var e = document.getElementById('vs');
    if (e) e.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; if (b.dataset.vs) pick(b); else if (b.dataset.vsgo) X.open(b.dataset.vsgo); else if ('vsre' in b.dataset) { start(); paint(); } });
  }
  /* 게임 중인 옷이 팔리면 새로 시작한다 */
  function refresh(x) { X = x; var e = document.getElementById('vs'); if (!e || !G) return; if ([].concat(G.now, G.next, G.win || []).some(function (c) { return !X.by[c] || X.sold[c]; })) { start(); paint(); } }
  var busy = 0;
  function randHtml(l) { X = X || {}; X.lang = l; return '<button type="button" class="rand" id="rand">' + t('rand') + '</button>'; }
  /* 옷이 한 벌씩 천천히 바뀌다가 마지막 한 벌에서 멈춘다(지원님 : "너무 빠름"). srcs(c) 미리 받을 그림 · paint(c) 입은 모습
     STEP = 한 벌을 보여 주는 시간(ms). 늘리면 더 느려진다 */
  var STEP = [480, 560, 660];
  function spin(codes, cur, srcs, paint, wear) {
    var a = codes.filter(function (c) { return c !== cur; }), room = document.getElementById('room'); if (busy || !a.length || !room) return; busy = 1;
    var last = a[Math.floor(Math.random() * a.length)], show = mix(a.filter(function (c) { return c !== last; }), Math.random).slice(0, STEP.length), o = document.createElement('div'), i = 0; o.className = 'spin';
    function layer(c) { var d = document.createElement('div'); d.className = 'sl'; d.innerHTML = paint(c); o.appendChild(d); while (o.children.length > 2) o.removeChild(o.firstChild); }
    Promise.all(show.concat(last).map(function (c) { return new Promise(function (ok) { var k = new Image(); k.onload = k.onerror = ok; k.src = srcs(c); setTimeout(ok, 2500); }); })).then(function () {
      if (!room.isConnected) { busy = 0; return; } room.appendChild(o);
      (function go() {
        if (!room.isConnected) { busy = 0; return; }
        if (i < show.length) { layer(show[i]); setTimeout(go, STEP[i++]); return; }
        layer(last); setTimeout(function () { if (!room.isConnected) { busy = 0; return; } wear(last); setTimeout(function () { o.remove(); busy = 0; }, 420); }, 320);
      })();
    });
  }
  window.ShopFun = { load: function (r) { root = r; return Promise.all([(window.getj || fetch)(r + 'pop/size.json?t=' + Math.floor(Date.now() / 300000)).then(function (x) { return x.json(); }).then(function (z) { Z = z; }).catch(function () {}), window.Rack ? Rack.load(r) : 0, window.Doll ? Doll.load(r) : 0]); }, setBusy: function (b) { busy = b; }, daily: daily, html: html, bind: bind, refresh: refresh, randHtml: randHtml, spin: spin, busy: function () { return !!busy; } };
})();
