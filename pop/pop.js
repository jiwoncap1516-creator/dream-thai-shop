/* 카톡 미니샵 시안 3가지 — 상품 자료는 실제 샵 것을 읽기만 한다 (저장·주문 없음) */
(function () {
  var P = [], Z = {}, BY = {}, app = document.getElementById('app'), sw = document.getElementById('sw'), sheet = document.getElementById('sheet');
  var D = { 1: ['톡방', '#ffe21f', '#141414'], 2: ['전단지', '#f3200f', '#fff'], 3: ['스티커', '#2f45ff', '#fff'] };
  var d = +(new URLSearchParams(location.search).get('d')) || 1; if (!D[d]) d = 1;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function won(n) { return Number(n).toLocaleString('ko-KR'); }
  function cat(p) { var n = p.nameKo; return /조끼|베스트/.test(n) ? '조끼' : /코트|무스탕|가죽|스웨이드/.test(n) ? '코트' : /플리스|후리스|보아|뽀글|양털|퍼 |밍크|셰르파/.test(n) ? '뽀글이' : /패딩|다운|구스|덕다운|퀼팅|누빔/.test(n) ? '패딩' : '자켓'; }
  function img(k, p) { return k + '/' + encodeURIComponent(p.code) + '.webp'; }
  function pic(k, p, lazy) { var z = Z[p.code] || [1, 1, 1, 1], i = k === 'stk' ? 0 : 2; return '<img src="' + img(k, p) + '" width="' + z[i] + '" height="' + z[i + 1] + '" alt="' + esc(p.brandKo + ' ' + p.nameKo) + '"' + (lazy ? ' loading="lazy"' : '') + '>'; }
  function price(p) { return won(p.price) + '<span class="won">원</span>'; }
  function pick(codes) { return codes.map(function (c) { return BY[c]; }).filter(Boolean); }
  function vivid(a) { return a.slice().sort(function (x, y) { return ((Z[y.code] || [])[4] || 0) - ((Z[x.code] || [])[4] || 0); }); }

  /* ── 1 톡방 : 말로 찾는 샵 ── */
  var C1 = [['#ff4f9a', '#fff'], ['#2b62ff', '#fff'], ['#00a86b', '#fff'], ['#ff5a1f', '#fff'], ['#fff', '#141414']];
  var ASK = ['핑크 있어요?', '롱패딩 보여 주세요', '3만원 밑으로요', '뽀글이요', '노스페이스 있어요?', '조끼 찾아요', '아무거나 골라 주세요'];
  function card1(p, i) { var c = C1[i % C1.length]; return '<button class="it" data-p="' + esc(p.code) + '" style="--c:' + c[0] + ';--k:' + c[1] + ';--r:' + [-5, 4, -3, 6, -6][i % 5] + 'deg">' + pic('cut', p, i > 3) + '<b>' + esc(p.brandKo) + '</b><span>' + esc(p.nameKo) + '</span><strong>' + price(p) + '</strong></button>'; }
  function row1(a, n, off) { var s = a.slice(0, n); return '<div class="row">' + s.map(function (p, i) { return card1(p, i + (off || 0)); }).join('') + (a.length > n ? '<button class="more" data-more="' + esc(a.slice(n).map(function (p) { return p.code; }).join(',')) + '">' + (a.length - n) + '벌<br>더 보기</button>' : '') + '</div>'; }
  var COL = { 핑크: /핑크/, 블랙: /블랙/, 검정: /블랙/, 검은: /블랙/, 아이보리: /아이보리|화이트/, 흰: /아이보리|화이트/, 화이트: /아이보리|화이트/, 네이비: /네이비/, 남색: /네이비/, 브라운: /브라운/, 갈색: /브라운/, 베이지: /베이지/, 카키: /카키|올리브/, 초록: /카키|올리브|민트/, 그레이: /그레이/, 회색: /그레이/, 빨강: /레드/, 빨간: /레드/, 레드: /레드/, 파란: /블루/, 파랑: /블루/, 블루: /블루/, 보라: /퍼플/, 민트: /민트/, 노란: /옐로우|머스타드/ };
  function find(q) {
    var a = P.slice(), why = [], m, k, left = q;
    function take(w) { left = left.replace(w, ' '); }
    if (/아무|추천|골라/.test(q)) { a.sort(function () { return Math.random() - .5; }); return { a: a.slice(0, 6), say: '제가 여섯 벌 골라 봤어요.' }; }
    if ((m = /(\d+)\s*만\s*원?\s*(대|밑|이하|아래|미만|안)?/.exec(q))) { var n = +m[1] * 10000; take(m[0]); if (m[2] === '대') { a = a.filter(function (p) { return p.price >= n && p.price < n + 10000; }); why.push(m[1] + '만원대'); } else { a = a.filter(function (p) { return m[2] === '미만' ? p.price < n : p.price <= n; }); why.push(m[1] + '만원 이하'); } a.sort(function (x, y) { return x.price - y.price; }); }
    for (k in COL) if (q.indexOf(k) >= 0) { a = a.filter(function (p) { return COL[k].test(p.colorKo); }); why.push(k); take(k); break; }
    [['롱', /롱/], ['숏', /숏|크롭/], ['조끼', /조끼|베스트/], ['뽀글', 0, '뽀글이'], ['플리스', 0, '뽀글이'], ['코트', /코트/], ['무스탕', /무스탕/], ['패딩', 0, '패딩'], ['자켓', /자켓|재킷|점퍼/], ['점퍼', /점퍼|자켓/], ['바지', /팬츠|바지/], ['후드', /후드/]].forEach(function (t) { if (q.indexOf(t[0]) < 0) return; a = a.filter(function (p) { return t[1] ? t[1].test(p.nameKo) : cat(p) === t[2]; }); why.push(t[0]); take(t[0]); });
    var b = P.map(function (p) { return p.brandKo; }).concat(P.map(function (p) { return p.brand; })).filter(function (x) { return x && left.toLowerCase().indexOf(x.toLowerCase()) >= 0; })[0];
    if (b) { a = a.filter(function (p) { return p.brandKo === b || p.brand === b; }); why.push(b); }
    if (!why.length) return { a: [], say: '잘 못 알아들었어요. 색, 브랜드, 가격으로 물어봐 주세요.' };
    return a.length ? { a: a, say: a.length + '벌 있어요.' } : { a: [], say: '그건 지금 없어요. 다른 것도 보여 드릴까요?' };
  }
  function draw1() {
    app.className = 'd1'; var hot = pick(['C055', 'B119', 'C059', 'C063', 'C042', 'C066', 'C047', 'B128', 'C036', 'C078']), pk = find('핑크').a;
    app.innerHTML = '<h1>뭐 찾아요?</h1><div class="log" id="log" aria-live="polite"><p class="you">어서 오세요. 지금 ' + P.length + '벌 걸려 있어요.</p>' + row1(hot, 10) + '<p class="me">핑크 있어요?</p><p class="you">' + pk.length + '벌 있어요.</p>' + row1(pk, 8, 1) + '</div>'
      + '<div class="ask"><div class="chips">' + ASK.slice(1).concat(ASK[0]).map(function (x) { return '<button data-ask="' + x + '">' + x + '</button>'; }).join('') + '</div><form id="f1"><input id="q1" autocomplete="off" placeholder="검정 롱패딩 4만원 이하" aria-label="찾는 옷"><button>묻기</button></form></div>';
  }
  function say(q) {
    var log = document.getElementById('log'); if (!log || !q.trim()) return; var r = find(q), me = document.createElement('p'), w = document.createElement('p');
    me.className = 'me'; me.textContent = q; w.className = 'you dots'; w.innerHTML = '<i></i><i></i><i></i>'; log.append(me, w); me.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { w.className = 'you'; w.textContent = r.say; if (r.a.length) w.insertAdjacentHTML('afterend', row1(r.a, 8, Math.floor(Math.random() * 5))); me.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 650);
  }

  /* ── 2 전단지 : 값으로 고르는 샵 ── */
  function draw2() {
    app.className = 'd2'; var s = P.slice().sort(function (a, b) { return a.price - b.price; }), h = s[0], t = new Date(), day = (t.getMonth() + 1) + '월 ' + t.getDate() + '일 ' + '일월화수목금토'[t.getDay()] + '요일', pts = '', i;
    for (i = 0; i < 36; i++) { var r = i % 2 ? 50 : 41, g = i * Math.PI / 18; pts += (50 + r * Math.cos(g)).toFixed(1) + ',' + (50 + r * Math.sin(g)).toFixed(1) + ' '; }
    var G = [[0, 20000, '만원대', '#0b2fe0'], [20000, 30000, '2만원대', '#0b2fe0'], [30000, 40000, '3만원대', '#f3200f'], [40000, 50000, '4만원대', '#0b2fe0'], [50000, 1e9, '5만원부터', '#f3200f']].map(function (x) { return { k: x[2], c: x[3], a: vivid(P.filter(function (p) { return p.price >= x[0] && p.price < x[1]; })) }; }).filter(function (x) { return x.a.length; });
    app.innerHTML = '<header><p><span>드림스튜디오빈티지</span><span>' + day + '</span></p><h1>오늘의 전단</h1></header><div class="zig" style="--zc:#f3200f"></div>'
      + '<div class="wrap"><div class="hero">' + pic('cut', h) + '<button class="burst" data-p="' + esc(h.code) + '"><svg viewBox="0 0 100 100"><polygon points="' + pts + '" fill="#0b2fe0"/></svg><em>' + esc(h.brandKo) + '</em><strong>' + price(h) + '</strong><small>' + esc(h.nameKo.replace(h.brandKo, '').trim()) + '</small></button></div></div>'
      + '<div class="tabs">' + G.map(function (g, i) { return '<a href="#g' + i + '">' + g.k + '</a>'; }).join('') + '</div><div class="wrap">'
      + G.map(function (g, i) { return '<h2 id="g' + i + '" style="--hc:' + g.c + '">' + g.k + '<small>' + g.a.length + '벌</small></h2><div class="grid" style="--bc:' + g.c + '">' + g.a.map(function (p, n) { return '<button class="it' + (n % 9 === 0 && g.a.length > 2 ? ' big' : '') + '" data-p="' + esc(p.code) + '">' + pic('cut', p, 1) + '<b>' + esc(p.brandKo) + '</b><span>' + esc(p.nameKo) + '</span><strong>' + price(p) + '</strong></button>'; }).join('') + '</div>'; }).join('') + '</div>';
  }

  /* ── 3 스티커 : 떼어 가는 샵 ── */
  var ROT = [-5, 3, 6, -3, 4, -6, 2, -2], OPEN = {};
  function draw3() {
    app.className = 'd3';
    var pile = [['C033', 86, 22, 30, 9], ['B032', 14, 24, 31, -9], ['C036', 50, 17, 35, 3], ['B119', 18, 53, 39, -7], ['C059', 83, 52, 38, 8], ['C055', 50, 47, 42, -2], ['C066', 17, 83, 36, 7], ['C063', 84, 82, 38, -8], ['C042', 51, 80, 36, 4]].filter(function (x) { return BY[x[0]]; });
    var S = [['패딩', '#ff6a13', '#1a0b00'], ['뽀글이', '#ff82c8', '#3a0020'], ['자켓', '#ffd400', '#1c1700'], ['코트', '#00a862', '#fff'], ['조끼', '#8d5bff', '#fff']];
    app.innerHTML = '<section style="--g:#2f45ff;--i:#fff"><h1>골라<br>떼기</h1><p class="sub">' + P.length + '벌, 똑같은 건 하나도 없어요.</p><div class="pile">' + pile.map(function (x) { return '<button data-p="' + x[0] + '" style="--x:' + x[1] + '%;--t:' + x[2] + '%;--w:' + x[3] + '%;--r:' + x[4] + 'deg">' + pic('stk', BY[x[0]]) + '</button>'; }).join('') + '</div></section>'
      + S.map(function (s) { var a = vivid(P.filter(function (p) { return cat(p) === s[0]; })); if (!a.length) return ''; var n = OPEN[s[0]] ? a.length : 8; return '<section style="--g:' + s[1] + ';--i:' + s[2] + '"><h2>' + s[0] + '</h2><div class="stk">' + a.slice(0, n).map(function (p, i) { return '<button class="it" data-p="' + esc(p.code) + '" style="--r:' + ROT[i % 8] + 'deg">' + pic('stk', p, 1) + '<strong>' + won(p.price) + '</strong><b>' + esc(p.brandKo) + '</b></button>'; }).join('') + '</div>' + (a.length > n ? '<button class="all" data-all="' + s[0] + '">' + s[0] + ' ' + a.length + '벌 모두 보기</button>' : '') + '</section>'; }).join('');
  }

  /* ── 자세히 : 뒤로 가기를 누르면 이 창만 닫힌다 ── */
  var SK = { 1: ['#ffe21f', '#141414', "'Bagel Fat One'"], 2: ['#fff', '#f3200f', "'Black Han Sans'"], 3: ['#2f45ff', '#fff', "'Gasoek One'"] };
  function open(c) {
    var p = BY[c], k = SK[d]; if (!p) return; var ph = [p.img].concat((p.gallery || []).filter(function (g) { return g.kind === 'real' && g.src !== p.img; }).map(function (g) { return g.src; })).slice(0, 8);
    sheet.innerHTML = '<div class="sh" role="dialog" aria-modal="true" aria-label="' + esc(p.nameKo) + '" style="--sb:' + k[0] + ';--si:' + k[1] + ';--sf:' + k[2] + '"><div class="ph">' + ph.map(function (s) { return '<img src="../' + esc(s) + '" alt="" loading="lazy">'; }).join('') + '</div><div class="in"><h3>' + esc(p.brandKo) + '<br>' + esc(p.nameKo) + '</h3><p class="pr">' + price(p) + '</p><dl><dt>사이즈</dt><dd>' + esc(p.size) + '</dd>' + (p.mChestCm ? '<dt>가슴</dt><dd>' + esc(p.mChestCm) + 'cm</dd>' : '') + (p.mLenCm ? '<dt>총장</dt><dd>' + esc(p.mLenCm) + 'cm</dd>' : '') + '<dt>색</dt><dd>' + esc(p.colorKo) + '</dd><dt>품번</dt><dd>' + esc(p.code) + '</dd></dl><div class="bt"><a class="go" href="../kr.html?lang=ko&amp;mode=kr#/p/' + encodeURIComponent(p.code) + '">지금 샵에서 보기</a><button class="no" data-x>닫기</button></div></div></div>';
    sheet.hidden = false; document.body.style.overflow = 'hidden'; history.pushState({ s: 1 }, ''); sheet.querySelector('.no').focus({ preventScroll: true });
  }
  function shut() { sheet.hidden = true; sheet.innerHTML = ''; document.body.style.overflow = ''; }
  window.addEventListener('popstate', function () { if (!sheet.hidden) shut(); });
  function go(n) { d = n; try { history.replaceState(history.state, '', '?d=' + n); } catch (e) {} sw.innerHTML = [1, 2, 3].map(function (i) { return '<button data-d="' + i + '"' + (i === d ? ' class="on" aria-current="page"' : '') + ' style="--sw:' + D[i][1] + ';--swi:' + D[i][2] + '">' + i + ' ' + D[i][0] + '</button>'; }).join(''); [draw1, draw2, draw3][d - 1](); window.scrollTo(0, 0); }
  document.addEventListener('click', function (e) {
    var t = e.target; if (t === sheet || t.closest('[data-x]')) { history.back(); return; }
    var b = t.closest('[data-d],[data-p],[data-ask],[data-more],[data-all]'); if (!b) return; var v = b.dataset;
    if (v.d) go(+v.d); else if (v.p) open(v.p); else if (v.ask) say(v.ask); else if (v.more) { var a = pick(v.more.split(',')), r = b.parentNode; b.remove(); r.insertAdjacentHTML('beforeend', a.map(card1).join('')); } else if (v.all) { var y = scrollY; OPEN[v.all] = 1; draw3(); scrollTo(0, y); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !sheet.hidden) history.back(); });
  document.addEventListener('submit', function (e) { e.preventDefault(); var q = document.getElementById('q1'); say(q.value); q.value = ''; q.blur(); });
  Promise.all([fetch('../data/products.json').then(function (r) { return r.json(); }), fetch('../data/sold.json?t=' + Date.now()).then(function (r) { return r.json(); }).catch(function () { return []; }), fetch('size.json').then(function (r) { return r.json(); })]).then(function (r) {
    var s = Array.isArray(r[1]) ? r[1] : r[1].sold || []; Z = r[2]; P = r[0].products.filter(function (p) { return s.indexOf(p.code) < 0; }).sort(function (a, b) { return a.order - b.order; }); P.forEach(function (p) { BY[p.code] = p; }); go(d);
  }).catch(function () { app.innerHTML = '<p style="padding:40px 20px">상품을 불러오지 못했어요. 인터넷을 확인하고 새로고침해 주세요.</p>'; });
})();
