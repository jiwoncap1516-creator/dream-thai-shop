/* 쌍둥이 샵의 2 · 3번 화면 : 톡으로 찾기 · 오늘의 전단. 값은 두 샵 모두 원. 말은 th · ko · en
   app.js 가 상품 · 품절 · 장바구니 · 상세를 맡고 여기서는 화면만 그린다 */
(function () {
  var Z = {}, X = null, el = null, S = { log: '', key: '' }, busy = 0, used = 0;
  var T = {
    ko: { tabs: ['입어 보기', '톡으로 찾기', '오늘의 전단'], h: '뭐 찾아요?', hi: function (n) { return '어서 오세요. 지금 ' + n + '벌 걸려 있어요.'; }, ask: ['3만원 밑으로요', '롱패딩이요', '뽀글이요', '아이 옷이요'], ph: '검정 롱패딩 4만원 이하', go: '묻기', lab: '찾는 옷', more: '더 보기', n: function (n) { return n + '벌'; }, has: function (n) { return n + '벌 있어요.'; }, no: '그건 지금 없어요. 다른 걸로 물어봐 주세요.', what: '잘 못 알아들었어요. 색, 브랜드, 가격으로 물어봐 주세요.', six: '제가 여섯 벌 골라 봤어요.', worn: '모델이 입은 사진이에요.', fly: '오늘의 전단', sold: '판매완료' },
    th: { tabs: ['ลองใส่', 'ถามหาเสื้อ', 'ใบปลิววันนี้'], h: 'หาตัวไหนอยู่คะ', hi: function (n) { return 'ยินดีต้อนรับค่ะ ตอนนี้มีเสื้อ ' + n + ' ตัว'; }, ask: ['ไม่เกิน 30,000 วอน', 'เสื้อตัวยาว', 'เสื้อขนฟู', 'เสื้อเด็ก'], ph: 'เสื้อขนเป็ดสีดำ ไม่เกิน 40,000', go: 'ถาม', lab: 'เสื้อที่หา', more: 'ดูเพิ่ม', n: function (n) { return n + ' ตัว'; }, has: function (n) { return 'มี ' + n + ' ตัวค่ะ'; }, no: 'ตอนนี้ไม่มีค่ะ ลองถามแบบอื่นดูนะคะ', what: 'ไม่ค่อยเข้าใจค่ะ ลองบอกสี แบรนด์ หรือราคาดูนะคะ', six: 'เลือกมาให้ 6 ตัวค่ะ', worn: 'รูปที่ใส่จริงค่ะ', fly: 'ใบปลิววันนี้', sold: 'ขายแล้ว' },
    en: { tabs: ['Try on', 'Ask', 'Today’s flyer'], h: 'What are you after?', hi: function (n) { return 'Welcome. ' + n + ' pieces are on the rack.'; }, ask: ['Under ₩30,000', 'Long coats', 'Fleece', 'Kids'], ph: 'black puffer under 40,000', go: 'Ask', lab: 'What you want', more: 'more', n: function (n) { return n + ' pcs'; }, has: function (n) { return n + ' found.'; }, no: 'None right now. Try asking for something else.', what: 'Sorry, I missed that. Try a colour, brand or price.', six: 'Here are six picks.', worn: 'Photos of it being worn.', fly: 'Today’s flyer', sold: 'Sold' }
  };
  function t(k) { var o = T[X.lang] || T.th; return (!X.kr && o[k + 'B']) || o[k]; }
  function esc(s) { return X.esc(s); }
  function brand(p) { return X.lang === 'ko' ? p.brandKo : p.brand; }
  function len(p) { return +(String(p.realSize || '').match(/[\d.]+/g) || [])[1] || 0; }
  function num(n) { return Number(n).toLocaleString('en-US'); }
  function val(p) { return p.price; }
  function price(p) { return X.kr ? num(p.price) + '<span class="p-won">원</span>' : '<span class="p-won">₩</span>' + num(p.price); }
  function pic(p, lazy) { var z = Z[p.code], at = ' alt="' + esc(brand(p) + ' ' + X.name(p)) + '"' + (lazy ? ' loading="lazy"' : ''); return z ? '<img src="' + X.root + 'pop/cut/' + encodeURIComponent(p.code) + '.webp" width="' + z[2] + '" height="' + z[3] + '"' + at + '>' : '<img class="raw" src="' + esc(p.img) + '" data-fb="' + esc(p.imageUrl) + '" width="825" height="1100"' + at + '>'; }
  function tag(p) { return ' data-po="' + esc(p.code) + '"'; }
  function vivid(a) { return a.slice().sort(function (x, y) { return ((Z[y.code] || [])[4] || 0) - ((Z[x.code] || [])[4] || 0); }); }
  /* 오늘의 옷 : 날짜가 바뀌거나 새 상품이 올라오면 저절로 바뀐다. 가장 새로 올라온 옷 3벌이 먼저 */
  function daily() {
    var a = Object.keys(X.by).map(function (c) { return X.by[c]; }).sort(function (x, y) { return (y.seq || 0) - (x.seq || 0); }), s = 7, d = new Intl.DateTimeFormat('en-CA', { timeZone: X.kr ? 'Asia/Seoul' : 'Asia/Bangkok' }).format(new Date()), sc = {};
    (d + 'a' + a.length + '|' + ((a[0] || {}).seq || '')).split('').forEach(function (c) { s = (Math.imul(s, 31) + c.charCodeAt(0)) >>> 0; });
    a.forEach(function (p) { s = (Math.imul(s, 1103515245) + 12345) >>> 0; sc[p.code] = (s >>> 8) / 16777216 - ((Z[p.code] || [])[4] || 0) / 260; });
    a = a.filter(function (p) { return !X.sold[p.code]; }); return a.slice(0, 3).concat(a.slice(3).sort(function (x, y) { return sc[x.code] - sc[y.code]; }));
  }
  function look() { return '<div class="p-look">' + X.list.map(function (p) { var f = (p.gallery || []).filter(function (g) { return g.kind === 'fit'; })[0]; return f ? '<button type="button"' + tag(p) + '><img src="' + esc(f.src) + '" alt="' + esc(brand(p)) + '" loading="lazy"><b>' + esc(brand(p)) + '</b><span data-pr>' + price(p) + '</span></button>' : ''; }).slice(0, 60).join('') + '</div>'; }

  /* ── 톡으로 찾기 ── */
  var C = [['var(--pc1,#C0105A)', '#fff'], ['#fff', 'var(--pc2,#2B1020)'], ['var(--pc3,#0F7B6C)', '#fff'], ['var(--pc4,#F78FB3)', 'var(--pc2,#2B1020)'], ['var(--pc5,#5B0B35)', '#fff']], RT = [-5, 4, -3, 6, -6];
  function card(p, i) { var c = C[i % 5]; return '<button type="button" class="p-it"' + tag(p) + ' style="--c:' + c[0] + ';--k:' + c[1] + ';--r:' + RT[i % 5] + 'deg">' + pic(p, i > 3) + '<b>' + esc(brand(p)) + '</b><span>' + esc(X.name(p)) + '</span><strong data-pr>' + price(p) + '</strong></button>'; }
  function row(a, n, off) { return '<div class="p-row">' + a.slice(0, n).map(function (p, i) { return card(p, i + (off || 0)); }).join('') + (a.length > n ? '<button type="button" class="p-more" data-more="' + esc(a.slice(n).map(function (p) { return p.code; }).join(',')) + '">' + t('n')(a.length - n) + '<br>' + t('more') + '</button>' : '') + '</div>'; }
  var COL = [[/핑크|분홍|ชมพู|pink/i, /핑크/], [/블랙|검정|검은|까만|ดำ|black/i, /블랙/], [/아이보리|흰|하얀|화이트|ขาว|ครีม|งาช้าง|ivory|white|cream/i, /아이보리|화이트/], [/네이비|남색|กรม|navy/i, /네이비/], [/브라운|갈색|น้ำตาล|brown/i, /브라운/], [/베이지|เบจ|beige/i, /베이지/], [/카키|초록|올리브|กากี|คากิ|เขียว|มะกอก|khaki|green|olive/i, /카키|올리브|민트/], [/그레이|회색|เทา|gr[ae]y/i, /그레이/], [/빨강|빨간|레드|แดง|\bred\b/i, /레드/], [/파란|파랑|블루|น้ำเงิน|ฟ้า|blue/i, /블루/], [/보라|퍼플|ม่วง|purple|lavender/i, /퍼플|라벤더/], [/민트|มินต์|mint/i, /민트/], [/노란|노랑|옐로|เหลือง|yellow|mustard/i, /옐로우|머스타드/]];
  var KIND = [[/키즈|아동|아기|아이 ?옷|เด็ก|kids?|child/i, function (p) { return X.kind(p) === 'kid'; }], [/롱|긴 ?옷|ยาว|long/i, function (p) { return /롱/.test(p.nameKo) || len(p) >= 90; }], [/숏|짧|크롭|สั้น|short|crop/i, function (p) { return /숏|크롭/.test(p.nameKo) || (len(p) > 0 && len(p) <= 60); }], [/조끼|베스트|กั๊ก|vest/i, function (p) { return /조끼|베스트/.test(p.nameKo); }], [/뽀글이?|플리스|후리스|ฟลีซ|ขนฟู|fleece|sherpa/i, function (p) { return /플리스|후리스|보아|뽀글|양털|퍼 |밍크|셰르파/.test(p.nameKo); }], [/무스탕|가죽|หนัง|มัสแตง|leather|shearling/i, function (p) { return /무스탕|가죽|스웨이드/.test(p.nameKo); }], [/코트|โค้ท|โค้ต|coats?/i, function (p) { return /코트/.test(p.nameKo) || (X.lang === 'en' && len(p) >= 90); }], [/패딩|다운|แพดดิ้ง|ขนเป็ด|ขนห่าน|ดาวน์|puffers?|down|padding/i, function (p) { return /패딩|다운|구스|퀼팅|누빔/.test(p.nameKo); }], [/자켓|재킷|점퍼|แจ็[กค]เก็[ตท]|jackets?/i, function (p) { return /자켓|재킷|점퍼/.test(p.nameKo); }], [/바지|팬츠|กางเกง|pants|jeans/i, function (p) { return /팬츠|바지/.test(p.nameKo); }], [/후드|ฮู้ด|hood/i, function (p) { return /후드/.test(p.nameKo); }]];
  function find(q) {
    var a = X.list.slice(), hit = 0, m, left = q, up = /이상|ขึ้นไป|มากกว่า|over|above|more than/i.test(q);
    if (/입은|착용|착샷|모델|ใส่จริง|นางแบบ|worn|model/i.test(q)) return { look: 1, say: t('worn') };
    if (/아무|추천|골라|สุ่ม|แนะนำ|อะไรก็ได้|surprise|recommend|anything/i.test(q)) { a.sort(function () { return Math.random() - .5; }); return { a: a.slice(0, 6), say: t('six') }; }
    /* 태국말 3 หมื่น · สามหมื่น · 30k 도 원으로 읽는다. 바트라고 적거나 5,000 밑의 숫자면 바트로 본다 */
    if (!X.kr) q = left = q.replace(/(\d+|หนึ่ง|สอง|สาม|สี่|ห้า|หก|เจ็ด|แปด|เก้า)\s*หมื่น/g, function (s, n) { return (+n || ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'].indexOf(n)) + '만'; }).replace(/(\d+)\s*k(?![a-z])/gi, '$1,000');
    if (!X.kr && ((m = /(\d[\d,]*)\s*(?:บาท|baht|thb|฿|바트)/i.exec(q)) || (X.lang !== 'ko' && (m = /(\d[\d,]{2,})/.exec(q)) && +m[1].replace(/,/g, '') >= 200 && +m[1].replace(/,/g, '') < 5000))) { var b = +m[1].replace(/,/g, ''); left = left.replace(m[0], ' '); hit++; a = a.filter(function (p) { return up ? p.thb >= b : p.thb <= b; }).sort(function (x, y) { return x.thb - y.thb; }); }
    else if ((m = /(\d+)\s*만\s*원?\s*(대|미만)?/.exec(q)) || (m = /(\d{2,3}),?000\s*원?\s*(대|미만)?/.exec(q))) { var n = (/만/.test(m[0]) ? +m[1] * 10 : +m[1]) * 1000; left = left.replace(m[0], ' '); hit++; a = a.filter(function (p) { return m[2] === '대' ? p.price >= n && p.price < n + 10000 : up ? p.price >= n : m[2] === '미만' ? p.price < n : p.price <= n; }).sort(function (x, y) { return x.price - y.price; }); }
    else if (!X.kr && (m = /(\d[\d,]{3,})/.exec(q))) { var v = +m[1].replace(/,/g, ''); left = left.replace(m[0], ' '); hit++; a = a.filter(function (p) { return up ? p.price >= v : p.price <= v; }).sort(function (x, y) { return x.price - y.price; }); }
    COL.some(function (c) { if (!c[0].test(left)) return false; a = a.filter(function (p) { return c[1].test(p.colorKo); }); left = left.replace(c[0], ' '); return ++hit; });
    KIND.forEach(function (k) { if (!k[0].test(left)) return; a = a.filter(k[1]); left = left.replace(k[0], ' '); hit++; });
    var lo = left.toLowerCase(), w = X.list.reduce(function (r, p) { [p.brandKo, p.brand, String(p.brand).replace(/^The /i, ''), p.code].concat(String(p.brandKo).split('·'), String(p.brand).split('·')).forEach(function (v) { if (v && v.length > 1 && lo.indexOf(v.toLowerCase()) >= 0 && (!r || v.length > r.length)) r = v; }); return r; }, '');
    if (w) { a = a.filter(function (p) { return p.code === w || String(p.brandKo + '|' + p.brand).toLowerCase().indexOf(w.toLowerCase()) >= 0; }); hit++; }
    if (!hit) return { a: [], say: t('what') };
    return { a: a, say: a.length ? t('has')(a.length) : t('no') };
  }
  function talk() {
    var k = X.lang + (X.kr ? 'k' : 't'); if (S.key !== k) { S.key = k; S.log = ''; }
    if (!S.log) S.log = '<p class="p-you">' + t('hi')(X.list.length) + '</p>' + row(daily(), 10);
    return '<h1>' + t('h') + '</h1><div class="p-log" id="pLog" aria-live="polite">' + S.log + '</div><div class="p-ask"><div class="p-chips">' + t('ask').map(function (x) { return '<button type="button" data-ask="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div><form id="pF"><input id="pQ" autocomplete="off" enterkeyhint="send" placeholder="' + esc(t('ph')) + '" aria-label="' + esc(t('lab')) + '"><button>' + t('go') + '</button></form></div>';
  }
  function keep() { var l = el && el.querySelector('#pLog'); if (l && !busy) S.log = l.innerHTML; }
  function show(e) { var y = e.getBoundingClientRect().top + window.scrollY - 92; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
  function say(q) {
    var log = el.querySelector('#pLog'); q = String(q || '').trim(); if (!log || !q || busy) return; var r = find(q), me = document.createElement('p'), w = document.createElement('p'); busy = 1;
    me.className = 'p-me'; me.textContent = q; w.className = 'p-you p-dots'; w.innerHTML = '<i></i><i></i><i></i>'; log.append(me, w); show(me);
    setTimeout(function () { busy = 0; if (!w.isConnected) return; w.className = 'p-you'; w.textContent = r.say; w.insertAdjacentHTML('afterend', r.look ? look() : r.a.length ? row(r.a, 8, Math.floor(Math.random() * 5)) : ''); show(me); keep(); }, 600);
  }

  /* ── 오늘의 전단 ── */
  function groups(s) {
    var R = X.kr ? [[0, 20000, '만원대'], [20000, 30000, '2만원대'], [30000, 40000, '3만원대'], [40000, 50000, '4만원대'], [50000, 1e9, '5만원부터']]
      : [[0, 20000], [20000, 30000], [30000, 40000], [40000, 50000], [50000, 1e9]].map(function (r) { return [r[0], r[1], !r[0] ? { th: 'ไม่ถึง ₩20,000', ko: '1만원대', en: 'Under ₩20,000' }[X.lang] : r[1] > 1e8 ? { th: '₩50,000 ขึ้นไป', ko: '5만원부터', en: '₩50,000 and up' }[X.lang] : X.lang === 'ko' ? r[0] / 10000 + '만원대' : '₩' + num(r[0]) + '–' + num(r[1] - 1)]; });
    return R.map(function (r, i) { return { k: r[2], c: i % 2 ? 'var(--pc3,#0F7B6C)' : 'var(--pc1,#C0105A)', a: vivid(s.filter(function (p) { return val(p) >= r[0] && val(p) < r[1]; })) }; }).filter(function (g) { return g.a.length; });
  }
  function flyer() {
    var s = X.list.slice().sort(function (a, b) { return val(a) - val(b); }), h = s[0], pts = '', i; if (!h) return '';
    for (i = 0; i < 36; i++) { var r = i % 2 ? 50 : 41, g = i * Math.PI / 18; pts += (50 + r * Math.cos(g)).toFixed(1) + ',' + (50 + r * Math.sin(g)).toFixed(1) + ' '; }
    var G = groups(s), day = new Intl.DateTimeFormat(X.lang === 'ko' ? 'ko-KR' : X.lang === 'en' ? 'en-GB' : 'th-TH', { timeZone: X.kr ? 'Asia/Seoul' : 'Asia/Bangkok', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    return '<header class="p-top"><p>' + day + '</p><h1>' + t('fly') + '</h1></header><div class="p-zig"></div><div class="p-wrap"><div class="p-hero">' + pic(h) + '<button type="button" class="p-burst"' + tag(h) + '><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="' + pts + '" style="fill:var(--pc3,#0F7B6C)"/></svg><em>' + esc(brand(h)) + '</em><strong data-pr>' + price(h) + '</strong><small>' + esc(X.name(h)) + '</small></button></div></div>'
      + '<div class="p-tabs">' + G.map(function (g, i) { return '<button type="button" data-jump="' + i + '">' + g.k + '</button>'; }).join('') + '</div><div class="p-wrap">' + G.map(function (g, i) { return '<h2 id="pg' + i + '" style="--hc:' + g.c + '">' + g.k + '<small>' + t('n')(g.a.length) + '</small></h2><div class="p-grid" style="--bc:' + g.c + '">' + g.a.map(function (p, n) { return '<button type="button" class="p-it' + (n % 9 === 0 && g.a.length > 2 ? ' p-big' : '') + '"' + tag(p) + '>' + pic(p, 1) + '<b>' + esc(brand(p)) + '</b><span>' + esc(X.name(p)) + '</span><strong data-pr>' + price(p) + '</strong></button>'; }).join('') + '</div>'; }).join('') + '</div>';
  }

  function bind(root, x) {
    X = x; el = root.querySelector('.pop'); busy = 0; if (!el) return;
    el.addEventListener('input', function () { used = 1; });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-po],[data-ask],[data-more],[data-jump]'); if (!b) return; var v = b.dataset; used = 1;
      if (v.po) { keep(); X.open(v.po); }
      else if (v.ask) say(v.ask);
      else if (v.more) { var a = v.more.split(',').map(function (c) { return X.by[c]; }).filter(function (p) { return p && !X.sold[p.code]; }), r = b.parentNode; b.remove(); r.insertAdjacentHTML('beforeend', a.map(card).join('')); keep(); }
      else if (v.jump) { var h = document.getElementById('pg' + v.jump); if (h) window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 112, behavior: 'smooth' }); }
    });
    var f = el.querySelector('#pF'); if (f) f.addEventListener('submit', function (e) { e.preventDefault(); var q = el.querySelector('#pQ'); say(q.value); q.value = ''; q.blur(); });
    refresh(x);
  }
  /* 보는 중에 팔리거나 값이 바뀌면 그 옷만 고쳐 그린다 */
  function refresh(x) {
    X = x; if (!el || !el.isConnected) return;
    el.querySelectorAll('[data-po]').forEach(function (b) { var p = x.by[b.dataset.po], g = !p || x.sold[b.dataset.po], t0 = b.querySelector('[data-pr]'); b.classList.toggle('gone', !!g); b.disabled = !!g; if (t0 && p) { var w = g ? t('sold') : price(p); if (t0.innerHTML !== w) t0.innerHTML = w; } }); keep();
  }
  window.Pages = {
    tabs: function (x) { X = x; return t('tabs'); }, html: function (x, n) { X = x; return '<div class="pop d' + (n - 1) + ' l-' + X.lang + '">' + (n === 2 ? talk() : flyer()) + '</div>'; }, bind: bind, refresh: refresh,
    fresh: function () { if (used || window.scrollY > 200) return false; S.log = ''; return true; }, chatting: function () { return !!used; },
    load: function (root) { return (window.getj || fetch)(root + 'pop/size.json?t=' + Math.floor(Date.now() / 300000)).then(function (r) { return r.json(); }).then(function (z) { Z = z; }).catch(function () {}); }
  };
})();
