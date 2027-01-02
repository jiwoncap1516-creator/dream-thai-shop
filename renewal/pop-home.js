/* 카톡 미니샵 첫 화면 세 가지 : 톡으로 찾기 · 가격으로 찾기 · 골라 떼기
   app.js 가 상품 · 품절 · 장바구니 · 상세를 맡고, 이 파일은 첫 화면만 그린다.
   배경을 딴 사진은 ../pop/cut · ../pop/stk 에 있고 목록은 ../pop/size.json. 목록에 없는 새 상품은 원래 사진으로 나온다 */
(function () {
  var Z = {}, X = null, el = null, S = { m: 1, log: '', open: {} }, KEY = 'dts_pop_mode', busy = 0, used = 0;
  try { S.m = +localStorage.getItem(KEY) || 1; } catch (e) {} if (S.m < 1 || S.m > 3) S.m = 1;
  var BAR = { 1: ['#ffe21f', '#141414'], 2: ['#f3200f', '#ffe600'], 3: ['#2f45ff', '#fff'] }, TAB = ['톡으로 찾기', '가격으로 찾기', '골라 떼기'];
  function esc(s) { return X.esc(s); }
  function cat(p) { var n = p.nameKo; return /조끼|베스트/.test(n) ? '조끼' : /코트|무스탕|가죽|스웨이드/.test(n) ? '코트' : /플리스|후리스|보아|뽀글|양털|퍼 |밍크|셰르파/.test(n) ? '뽀글이' : /패딩|다운|구스|퀼팅|누빔/.test(n) ? '패딩' : '자켓'; }
  function pic(k, p, lazy) { var z = Z[p.code], i = k === 'stk' ? 0 : 2, at = ' alt="' + esc(p.brandKo + ' ' + p.nameKo) + '"' + (lazy ? ' loading="lazy"' : ''); return z ? '<img src="' + X.root + 'pop/' + k + '/' + encodeURIComponent(p.code) + '.webp" width="' + z[i] + '" height="' + z[i + 1] + '"' + at + '>' : '<img class="raw" src="' + esc(p.img) + '" data-fb="' + esc(p.imageUrl) + '" width="825" height="1100"' + at + '>'; }
  function won(n) { return Number(n).toLocaleString('ko-KR'); }
  function price(p) { return won(p.price) + '<span class="p-won">원</span>'; }
  function tag(p) { return ' data-po="' + esc(p.code) + '"'; }
  function pick(a) { var m = {}; X.list.forEach(function (p) { m[p.code] = p; }); return a.map(function (c) { return m[c]; }).filter(Boolean); }
  function vivid(a) { return a.slice().sort(function (x, y) { return ((Z[y.code] || [])[4] || 0) - ((Z[x.code] || [])[4] || 0); }); }
  /* 오늘의 옷 : 날짜가 바뀌거나 새 상품이 올라오면 저절로 바뀐다. 가장 새로 올라온 옷 3벌이 먼저 */
  function daily(salt) {
    var a = Object.keys(X.by).map(function (c) { return X.by[c]; }).sort(function (x, y) { return (y.seq || 0) - (x.seq || 0); }), s = 7, d = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date());
    (d + salt + a.length + '|' + ((a[0] || {}).seq || '')).split('').forEach(function (c) { s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; });
    var sc = {}; a.forEach(function (p) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; sc[p.code] = (s >>> 8) / 16777216 - ((Z[p.code] || [])[4] || 0) / 260; });
    var on = a.filter(function (p) { return !x0(p); }), top = on.slice(0, 3); return top.concat(on.slice(3).sort(function (x, y) { return sc[x.code] - sc[y.code]; }));
  }
  function x0(p) { return X.sold[p.code]; }
  function fits() { return X.list.map(function (p) { var f = (p.gallery || []).filter(function (g) { return g.kind === 'fit'; })[0]; return f ? { p: p, s: f.src } : null; }).filter(Boolean); }
  function look() { return '<div class="p-look">' + fits().map(function (f) { return '<button type="button"' + tag(f.p) + '><img src="' + esc(f.s) + '" alt="' + esc(f.p.brandKo + ' 입은 사진') + '" loading="lazy"><b>' + esc(f.p.brandKo) + '</b><span data-pr>' + price(f.p) + '</span></button>'; }).join('') + '</div>'; }

  /* ── 1 톡으로 찾기 ── */
  var C1 = [['#ff4f9a', '#fff'], ['#2b62ff', '#fff'], ['#00a86b', '#fff'], ['#ff5a1f', '#fff'], ['#fff', '#141414']], R1 = [-5, 4, -3, 6, -6];
  function card1(p, i) { var c = C1[i % 5]; return '<button type="button" class="p-it"' + tag(p) + ' style="--c:' + c[0] + ';--k:' + c[1] + ';--r:' + R1[i % 5] + 'deg">' + pic('cut', p, i > 3) + '<b>' + esc(p.brandKo) + '</b><span>' + esc(p.nameKo) + '</span><strong data-pr>' + price(p) + '</strong></button>'; }
  function row1(a, n, off) { return '<div class="p-row">' + a.slice(0, n).map(function (p, i) { return card1(p, i + (off || 0)); }).join('') + (a.length > n ? '<button type="button" class="p-more" data-more="' + esc(a.slice(n).map(function (p) { return p.code; }).join(',')) + '">' + (a.length - n) + '벌<br>더 보기</button>' : '') + '</div>'; }
  var COL = { 핑크: /핑크/, 분홍: /핑크/, 블랙: /블랙/, 검정: /블랙/, 검은: /블랙/, 까만: /블랙/, 아이보리: /아이보리|화이트/, 흰: /아이보리|화이트/, 하얀: /아이보리|화이트/, 화이트: /아이보리|화이트/, 네이비: /네이비/, 남색: /네이비/, 브라운: /브라운/, 갈색: /브라운/, 베이지: /베이지/, 카키: /카키|올리브/, 초록: /카키|올리브|민트/, 그레이: /그레이/, 회색: /그레이/, 빨강: /레드/, 빨간: /레드/, 레드: /레드/, 파란: /블루/, 파랑: /블루/, 블루: /블루/, 보라: /퍼플/, 민트: /민트/, 노란: /옐로우|머스타드/, 노랑: /옐로우|머스타드/ };
  var KIND = [['키즈', /키즈/], ['아동', /키즈/], ['아기', /키즈/], ['롱', /롱/], ['숏', /숏|크롭/], ['조끼', /조끼|베스트/], ['뽀글', 0, '뽀글이'], ['플리스', 0, '뽀글이'], ['후리스', 0, '뽀글이'], ['코트', /코트/], ['무스탕', /무스탕/], ['패딩', 0, '패딩'], ['자켓', /자켓|재킷|점퍼/], ['점퍼', /점퍼|자켓/], ['바지', /팬츠|바지/], ['후드', /후드/]];
  function find(q) {
    var a = X.list.slice(), hit = 0, m, k, left = q;
    if (/입은|착용|착샷|모델/.test(q)) return { look: 1, say: '모델이 입은 사진이에요.' };
    if (/아무|추천|골라/.test(q)) { a.sort(function () { return Math.random() - .5; }); return { a: a.slice(0, 6), say: '제가 여섯 벌 골라 봤어요.' }; }
    if ((m = /(\d+)\s*만\s*원?\s*(대|밑|이하|아래|미만|안)?/.exec(q)) || (m = /(\d{2,3}),?000\s*원?\s*(대|밑|이하|아래|미만|안)?/.exec(q))) { var n = (/만/.test(m[0]) ? +m[1] * 10 : +m[1]) * 1000; left = left.replace(m[0], ' '); hit++; a = a.filter(function (p) { return m[2] === '대' ? p.price >= n && p.price < n + 10000 : m[2] === '미만' ? p.price < n : p.price <= n; }).sort(function (x, y) { return x.price - y.price; }); }
    for (k in COL) if (q.indexOf(k) >= 0) { a = a.filter(function (p) { return COL[k].test(p.colorKo); }); left = left.replace(k, ' '); hit++; break; }
    KIND.forEach(function (t) { if (left.indexOf(t[0]) < 0) return; a = a.filter(function (p) { return t[1] ? t[1].test(p.nameKo) : cat(p) === t[2]; }); left = left.replace(t[0], ' '); hit++; });
    var lo = left.toLowerCase(), b = X.list.reduce(function (r, p) { [p.brandKo, p.brand, p.code].concat(String(p.brandKo).split('·')).forEach(function (w) { if (w && w.length > 1 && lo.indexOf(w.toLowerCase()) >= 0 && (!r || w.length > r.length)) r = w; }); return r; }, '');
    if (b) { a = a.filter(function (p) { return p.code === b || String(p.brandKo + '|' + p.brand).toLowerCase().indexOf(b.toLowerCase()) >= 0; }); hit++; }
    if (!hit) return { a: [], say: '잘 못 알아들었어요. 색, 브랜드, 가격으로 물어봐 주세요.' };
    return a.length ? { a: a, say: a.length + '벌 있어요.' } : { a: [], say: '그건 지금 없어요. 다른 걸로 물어봐 주세요.' };
  }
  var ASK = ['3만원 밑으로요', '롱패딩이요', '뽀글이요', '입은 사진이요'];
  function d1() {
    var hot = daily('a').slice(0, 10);
    if (!S.log) S.log = '<p class="p-you">어서 오세요. 지금 ' + X.list.length + '벌 걸려 있어요.</p>' + row1(hot, 10);
    return '<h1>뭐 찾아요?</h1><div class="p-log" id="pLog" aria-live="polite">' + S.log + '</div><div class="p-ask"><div class="p-chips">' + ASK.map(function (x) { return '<button type="button" data-ask="' + x + '">' + x + '</button>'; }).join('') + '</div><form id="pF"><input id="pQ" autocomplete="off" enterkeyhint="send" placeholder="검정 롱패딩 4만원 이하" aria-label="찾는 옷"><button>묻기</button></form></div>';
  }
  function keep() { var l = el && el.querySelector('#pLog'); if (l && !busy) S.log = l.innerHTML; }
  function say(q) {
    var log = el.querySelector('#pLog'); q = String(q || '').trim(); if (!log || !q || busy) return; var r = find(q), me = document.createElement('p'), w = document.createElement('p'); busy = 1;
    me.className = 'p-me'; me.textContent = q; w.className = 'p-you p-dots'; w.innerHTML = '<i></i><i></i><i></i>'; log.append(me, w); me.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { busy = 0; if (!w.isConnected) return; w.className = 'p-you'; w.textContent = r.say; w.insertAdjacentHTML('afterend', r.look ? look() : r.a.length ? row1(r.a, 8, Math.floor(Math.random() * 5)) : ''); me.scrollIntoView({ behavior: 'smooth', block: 'start' }); keep(); }, 600);
  }

  /* ── 2 가격으로 찾기 ── */
  function d2() {
    var s = X.list.slice().sort(function (a, b) { return a.price - b.price; }), h = s[0], t = new Date(), day = (t.getMonth() + 1) + '월 ' + t.getDate() + '일 ' + '일월화수목금토'[t.getDay()] + '요일', pts = '', i; if (!h) return '';
    for (i = 0; i < 36; i++) { var r = i % 2 ? 50 : 41, g = i * Math.PI / 18; pts += (50 + r * Math.cos(g)).toFixed(1) + ',' + (50 + r * Math.sin(g)).toFixed(1) + ' '; }
    var G = [[0, 20000, '만원대', '#0b2fe0'], [20000, 30000, '2만원대', '#0b2fe0'], [30000, 40000, '3만원대', '#f3200f'], [40000, 50000, '4만원대', '#0b2fe0'], [50000, 1e9, '5만원부터', '#f3200f']].map(function (x) { return { k: x[2], c: x[3], a: vivid(s.filter(function (p) { return p.price >= x[0] && p.price < x[1]; })) }; }).filter(function (x) { return x.a.length; });
    return '<header><p><span>드림스튜디오빈티지</span><span>' + day + '</span></p><h1>오늘의 전단</h1></header><div class="p-zig" style="--zc:#f3200f"></div><div class="p-wrap"><div class="p-hero">' + pic('cut', h) + '<button type="button" class="p-burst"' + tag(h) + '><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + pts + '" fill="#0b2fe0"/></svg><em>' + esc(h.brandKo) + '</em><strong data-pr>' + price(h) + '</strong><small>' + esc(h.nameKo) + '</small></button></div></div>'
      + '<div class="p-tabs">' + G.map(function (g, i) { return '<button type="button" data-jump="' + i + '">' + g.k + '</button>'; }).join('') + '</div><div class="p-wrap">' + G.map(function (g, i) { return '<h2 id="pg' + i + '" style="--hc:' + g.c + '">' + g.k + '<small>' + g.a.length + '벌</small></h2><div class="p-grid" style="--bc:' + g.c + '">' + g.a.map(function (p, n) { return '<button type="button" class="p-it' + (n % 9 === 0 && g.a.length > 2 ? ' p-big' : '') + '"' + tag(p) + '>' + pic('cut', p, 1) + '<b>' + esc(p.brandKo) + '</b><span>' + esc(p.nameKo) + '</span><strong data-pr>' + price(p) + '</strong></button>'; }).join('') + '</div>'; }).join('') + (fits().length ? '<h2 style="--hc:#141414">입은 사진</h2></div>' + look() : '</div>');
  }

  /* ── 3 골라 떼기 ── */
  var ROT = [-5, 3, 6, -3, 4, -6, 2, -2], POS = [[86, 22, 30, 9], [14, 24, 31, -9], [50, 17, 35, 3], [18, 53, 39, -7], [83, 52, 38, 8], [50, 47, 42, -2], [17, 83, 36, 7], [84, 82, 38, -8], [51, 80, 36, 4]];
  var DW = 'w', DC = '';
  function dollOn() { return !!window.Doll && X.list.some(function (p) { return Doll.has(p); }); }
  function dres() { var a = daily('b').filter(function (p) { return Doll.has(p) && Doll.kid(p) === (DW === 'k'); }), c = X.by[DC]; if (!c || X.sold[DC] || !Doll.has(c) || Doll.kid(c) !== (DW === 'k')) DC = (a[0] || {}).code || ''; return a; }
  function dInfo(p) { return '<div><b>' + esc(p.brandKo + ' ' + p.nameKo) + '</b><strong data-pr>' + price(p) + '</strong><span>사이즈 ' + esc(p.size) + ' · 길이 ' + Doll.cm(p) + 'cm</span></div><button type="button" class="p-go"' + tag(p) + '>자세히 보기</button>'; }
  function dHtml() {
    var a = dres(), p = X.by[DC];
    return '<div class="p-stage" id="pSt"><div class="p-who" role="group" aria-label="모델">' + [['w', '여자'], ['m', '남자'], ['k', '아이']].filter(function (w) { return w[0] !== 'm' || Doll.man(); }).map(function (w) { return '<button type="button" data-who="' + w[0] + '" aria-pressed="' + (w[0] === DW) + '">' + w[1] + '</button>'; }).join('') + '</div><div id="pDl">' + (p ? Doll.svg(p, DW, p.brandKo + ' ' + p.nameKo) : '') + '</div><button type="button" class="p-rnd" data-rnd>아무거나</button></div><div class="p-info" id="pIn">' + (p ? dInfo(p) : '') + '</div>'
      + (window.Rack && Rack.html(a.filter(Rack.has), p, { data: 'data-wear', cls: 'p-rack', name: function (q) { return q.nameKo; }, price: function (q) { return won(q.price); } }) || '');
  }
  function drawDoll() { el.querySelector('#pDoll').innerHTML = dHtml(); if (window.Rack) Rack.sway(el.querySelector('.p-rack')); }
  function wear(c, up) {
    var p = X.by[c]; if (!p || X.sold[c]) return; if (!window.Doll || !Doll.has(p)) { X.open(c); return; }
    var k = Doll.kid(p), w = k ? 'k' : DW === 'k' ? 'w' : DW; DC = c; if (w !== DW) { DW = w; drawDoll(); }
    else { el.querySelector('#pDl').innerHTML = Doll.svg(p, DW, p.brandKo + ' ' + p.nameKo); el.querySelector('#pIn').innerHTML = dInfo(p); el.querySelectorAll('.p-rack button').forEach(function (b) { b.classList.toggle('on', b.dataset.wear === c); if (b.dataset.wear === c && up) { var sc = b.closest('.p-rack'); sc.scrollLeft = b.offsetLeft - 130; } }); }
    if (up) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function d3() {
    var pile = daily('b').filter(function (p) { return Z[p.code]; }).slice(0, 9);
    var T = [['패딩', '#ff6a13', '#1a0b00'], ['뽀글이', '#ff82c8', '#3a0020'], ['자켓', '#ffd400', '#1c1700'], ['코트', '#00a862', '#fff'], ['조끼', '#8d5bff', '#fff']];
    return '<section style="--g:#2f45ff;--i:#fff">' + (dollOn() ? '<h1 class="p-h1">골라 떼기</h1><p class="p-sub">옷을 떼면 바로 입어 봐요. ' + X.list.length + '벌 있어요.</p><div id="pDoll">' + dHtml() + '</div></section>' : '<h1>골라<br>떼기</h1><p class="p-sub">' + X.list.length + '벌, 똑같은 건 하나도 없어요.</p><div class="p-pile">' + pile.map(function (p, i) { var x = POS[i]; return '<button type="button"' + tag(p) + ' style="--x:' + x[0] + '%;--t:' + x[1] + '%;--w:' + x[2] + '%;--r:' + x[3] + 'deg">' + pic('stk', p) + '</button>'; }).join('') + '</div></section>')
      + T.map(function (s) { var a = vivid(X.list.filter(function (p) { return cat(p) === s[0]; })); if (!a.length) return ''; var n = S.open[s[0]] ? a.length : 8; return '<section style="--g:' + s[1] + ';--i:' + s[2] + '"><h2>' + s[0] + '</h2><div class="p-stk">' + a.slice(0, n).map(function (p, i) { return '<button type="button" class="p-it"' + (dollOn() && Doll.has(p) ? ' data-wear="' + esc(p.code) + '"' : tag(p)) + ' style="--r:' + ROT[i % 8] + 'deg">' + pic('stk', p, 1) + '<strong data-n>' + won(p.price) + '</strong><b>' + esc(p.brandKo) + '</b></button>'; }).join('') + '</div>' + (a.length > n ? '<button type="button" class="p-all" data-all="' + s[0] + '">' + s[0] + ' ' + a.length + '벌 모두 보기</button>' : '') + '</section>'; }).join('')
      + (fits().length ? '<section style="--g:#2f45ff;--i:#fff"><h2>입은 사진</h2>' + look() + '</section>' : '');
  }

  function html(x) {
    X = x; var b = BAR[S.m];
    return '<section class="pop d' + S.m + (x.cartN ? ' has-cart' : '') + '" id="scr-home" style="--top:' + b[0] + ';--topi:' + b[1] + '">' + x.head + '<nav class="p-sw" aria-label="찾는 방법">' + TAB.map(function (t, i) { return '<button type="button" data-mode="' + (i + 1) + '"' + (i + 1 === S.m ? ' class="on" aria-current="page"' : '') + '>' + t + '</button>'; }).join('') + '</nav>' + [d1, d2, d3][S.m - 1]() + x.notice + x.foot + '<div id="cartwrap">' + x.cart + '</div></section>';
  }
  function bind(root, x) {
    X = x; el = root.querySelector('.pop'); if (!el) return; busy = 0;
    el.addEventListener('input', function () { used = 1; });
    el.addEventListener('click', function (e) {
      used = 1;
      var b = e.target.closest('[data-po],[data-wear],[data-who],[data-rnd],[data-mode],[data-ask],[data-more],[data-all],[data-jump]'); if (!b) return; var v = b.dataset, y;
      if (v.po) { keep(); X.open(v.po); }
      else if (v.wear && b.closest('.p-rack')) { if (window.Rack) Rack.fly(b, el.querySelector('#pSt'), function () { wear(v.wear); }); else wear(v.wear); }
      else if (v.wear) wear(v.wear, 1);
      else if (v.who) { DW = v.who; DC = Doll.kid(X.by[DC] || {}) === (DW === 'k') ? DC : ''; drawDoll(); }
      else if ('rnd' in v) { var ra = dres().filter(function (p) { return p.code !== DC; }); if (ra.length) wear(ra[Math.floor(Math.random() * ra.length)].code); }
      else if (v.mode) { keep(); S.m = +v.mode; try { localStorage.setItem(KEY, S.m); } catch (q) {} X.again(); window.scrollTo(0, 0); }
      else if (v.ask) say(v.ask);
      else if (v.more) { var a = pick(v.more.split(',')), r = b.parentNode; b.remove(); r.insertAdjacentHTML('beforeend', a.map(card1).join('')); keep(); }
      else if (v.all) { y = window.scrollY; S.open[v.all] = 1; X.again(); window.scrollTo(0, y); }
      else if (v.jump) { var h = document.getElementById('pg' + v.jump); if (h) window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 104, behavior: 'smooth' }); }
    });
    var f = el.querySelector('#pF'); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); var q = el.querySelector('#pQ'); say(q.value); q.value = ''; q.blur(); });
    if (window.Rack) Rack.sway(el.querySelector('.p-rack'));
    refresh(x);
  }
  /* 보는 중에 팔리거나 값이 바뀌면 그 옷만 고쳐 그린다 */
  function refresh(x) {
    X = x; if (!el || !el.isConnected) return;
    el.querySelectorAll('[data-po],[data-wear]').forEach(function (b) { var c = b.dataset.po || b.dataset.wear, p = x.by[c], g = !p || x.sold[c], t = b.querySelector('[data-pr],[data-n]'); b.classList.toggle('gone', !!g); b.disabled = !!g; if (t && p && !b.classList.contains('hg')) { var w = g ? '판매완료' : t.hasAttribute('data-n') ? won(p.price) : price(p); if (t.innerHTML !== w) t.innerHTML = w; } });
    var c = el.querySelector('#cartwrap'); if (c && c.innerHTML !== x.cart) { c.innerHTML = x.cart; } keep();
  }
  /* 아직 아무것도 안 눌렀으면 품절이 도착했을 때 통째로 다시 그린다(팔린 옷이 처음부터 안 보이게) */
  function fresh() { if (used || window.scrollY > 200) return false; S.log = ''; return true; }
  window.PopHome = { fresh: fresh, chatting: function () { return S.m === 1 && !!used; }, html: html, bind: bind, refresh: refresh, load: function (root) { return Promise.all([window.Doll ? Doll.load(root) : 0, window.Rack ? Rack.load(root) : 0, fetch(root + 'pop/size.json?v=1').then(function (r) { return r.json(); }).then(function (z) { Z = z; }).catch(function () {})]); } };
})();
