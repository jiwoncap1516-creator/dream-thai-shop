/* 방문수 · 옷 조회수 세기. 이름 · 번호 같은 손님 정보는 모으지 않고 숫자만 더한다.
   저장 자리 : shops/dream-thai-shop/stats/{날짜}_{th|kr}  { v:방문, u:사람(그날 처음), p:{품번:본 수}, s:{fb|kakao|…:방문} }
   정산 · 택배가 같은 무료 저장소를 쓰므로 한 번 방문에 저장은 많아야 두 번. 못 보낸 것은 폰에 두었다가 다음에 보낸다.
   직원 폰(사장모드를 켰거나 방문수 화면을 연 적이 있는 폰)과 자동 프로그램은 세지 않는다 */
(function () {
  var K = 'dts_cnt_v1', fs = null, db = null, shop = null, tag = '', sent = 0, seen = {}, timer = 0, busy = 0, test = /[?&]shop=dream-thai-shop-test/.test(location.search);
  function get(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function day() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); }   /* 한국 날짜 */
  function skip() { try { if (localStorage.getItem('dts_staff')) return true; } catch (e) { return true; } return !test && (navigator.webdriver || /bot|crawl|spider|facebookexternalhit|preview|Headless/i.test(navigator.userAgent)); }
  function from() { var u = navigator.userAgent, r = document.referrer; return /FBAN|FBAV|FB_IAB/.test(u) || /facebook\.|messenger\./.test(r) ? 'fb' : /KAKAOTALK/i.test(u) || /kakao/.test(r) ? 'kakao' : /Instagram/.test(u) || /instagram\./.test(r) ? 'insta' : /Line\//.test(u) ? 'line' : /TikTok|musical_ly|Bytedance/i.test(u) || /tiktok\./.test(r) ? 'tiktok' : 'etc'; }
  function add(f) { var a = get(K), d = day() + '_' + tag, o = (a.q = a.q || {})[d] = a.q[d] || {}; f(o, a); a.at = Date.now(); put(K, a); plan(); }
  function up(o, k) { o[k] = (o[k] || 0) + 1; }
  function inc(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = typeof o[k] === 'number' ? fs.increment(o[k]) : inc(o[k]); }); return r; }
  function plan() { if (fs && sent < 2 && !timer) timer = setTimeout(flush, sent ? 90000 : 6000); }
  function flush() {
    clearTimeout(timer); timer = 0; var a = get(K), q = a.q || {}, ds = Object.keys(q); if (!fs || busy || sent >= 2 || !ds.length) return;
    busy = 1; sent++; a.q = {}; put(K, a);   /* 먼저 비우고 보낸다. 실패하면 되돌려 놓는다 */
    Promise.all(ds.map(function (d) { return fs.setDoc(fs.doc(db, 'shops', shop, 'stats', d), inc(q[d]), { merge: true }).catch(function () { var b = get(K); b.q = b.q || {}; if (!b.q[d]) { b.q[d] = q[d]; put(K, b); } }); })).then(function () { busy = 0; if (Object.keys(get(K).q || {}).length) plan(); });
  }
  window.Count = {
    visit: function (t) { tag = t; if (skip()) return; var a = get(K), now = Date.now(), nw = !a.at || now - a.at > 18e5 || a.tag !== t;
      if (nw) add(function (o, x) { up(o, 'v'); if (x['d_' + t] !== day()) { x['d_' + t] = day(); up(o, 'u'); } up(o.s = o.s || {}, from()); x.tag = t; x.seen = {}; }); else { a.at = now; put(K, a); } seen = get(K).seen || {}; },
    item: function (c) { if (!tag || skip() || seen[c]) return; seen[c] = 1; add(function (o, x) { up(o.p = o.p || {}, c); x.seen = seen; }); },
    start: function (f, d, s) { fs = f; db = d; shop = s; if (!skip() && Object.keys(get(K).q || {}).length) plan(); },
    staff: function () { try { localStorage.setItem('dts_staff', '1'); } catch (e) {} put(K, {}); }
  };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
})();
