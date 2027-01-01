/* ดรีมห้องเสื้อ · DREAM STUDIO VINTAGE — 간이 웹샵 (정적 SPA, hash routing) */
(function () {
  'use strict';

  var MME = 'https://m.me/61558480571860';
  var FBPAGE = 'https://www.facebook.com/profile.php?id=61558480571860';
  var LANG_KEY = 'dts_lang_v1';
  var CART_KEY = 'dts_cart_v1';

  var T = {
    th: {
      searchPh: 'ค้นหาแบรนด์ หรือรหัสสินค้า',
      chipAll: 'ทั้งหมด',
      add: 'ใส่ตะกร้า', inCart: 'อยู่ในตะกร้า', sold: 'ขายแล้ว',
      detail: 'รายละเอียดสินค้า', used: 'มือสอง', tryOn: 'ลองสวม',
      size: 'ไซส์', real: 'ขนาดจริง',
      notice: 'สินค้ามือสองมีอย่างละ 1 ตัว · ให้สิทธิ์ตามลำดับการโอนเงินนะคะ',
      measTop: ['อก (หน้าผ้า)', 'ยาว'], measPants: ['รอบเอว (วัดด้านเดียว)', 'ยาว'],
      cartTitle: 'ตะกร้าของคุณ', back: 'ย้อนกลับ', cart: 'ตะกร้า', qty: 'จำนวน',
      cartBar: function (n) { return 'ตะกร้า ' + n + ' ชิ้น'; },
      pieces: function (n) { return n + ' ชิ้น'; },
      sumLabel: function (n) { return 'ยอดรวม ' + n + ' ชิ้น'; },
      msgLabel: 'ข้อความสั่งซื้อที่จะส่ง', msgAuto: 'สร้างอัตโนมัติ',
      msgCount: function (n) { return n + ' รายการ'; },
      steps: ['ตรวจสอบตะกร้า', 'คัดลอกข้อความ', 'ส่งทาง Messenger'],
      chatnote: 'ส่งข้อความแล้ว ทางร้านจะยืนยันสินค้าและการจัดส่งทางแชท',
      ctaMs: 'Messenger',
      ctaFbBtn: 'Facebook',
      ctaCaption: 'คัดลอกแล้วเปิดแชท',
      toastFbCopied: 'คัดลอกข้อความแล้ว · กำลังเปิดเพจ Facebook',
      toastAdded: 'เพิ่มลงตะกร้าแล้ว',
      toastCopied: 'คัดลอกข้อความแล้ว · กำลังเปิด Messenger',
      toastCopyFail: 'คัดลอกไม่สำเร็จ กรุณาคัดลอกข้อความเอง',
      emptyTitle: 'ไม่พบสินค้า', emptySub: 'ลองค้นหาด้วยชื่อแบรนด์หรือรหัสสินค้า',
      emptyCartTitle: 'ตะกร้าว่าง', emptyCartSub: 'เลือกสินค้าที่ชอบแล้วเพิ่มลงตะกร้าได้เลย',
      goShop: 'เลือกสินค้า', removedToast: 'สินค้าที่ขายแล้วถูกนำออกจากตะกร้า',
      orderHeader: 'สั่งซื้อจากเว็บ ดรีมห้องเสื้อ',
      orderTotalPrefix: function (n) { return 'รวม ' + n + ' ชิ้น · '; },
      payTitle: 'ช่องทางโอนเงิน', acctHolder: 'ชื่อบัญชี', copy: 'คัดลอก',
      qrAlt: 'QR โอนเงิน ธนาคารกสิกรไทย', closeLabel: 'ปิด',
      toastAcctCopied: 'คัดลอกเลขที่บัญชีแล้ว',
      toastAcctCopyFail: 'คัดลอกไม่สำเร็จ กรุณาคัดลอกเลขที่บัญชีเอง'
    },
    ko: {
      searchPh: '브랜드·상품명·품번 검색',
      chipAll: '전체',
      add: '장바구니', inCart: '장바구니에 담김', sold: '판매완료',
      detail: '상품 상세', used: '중고', tryOn: '착샷',
      size: '사이즈', real: '실측',
      notice: '중고 단벌 상품 · 온라인몰 특성상 입금순 판매됩니다',
      measTop: ['가단(가슴단면)', '총장'], measPants: ['허리단면', '총장'],
      cartTitle: '장바구니', back: '뒤로', cart: '장바구니', qty: '수량',
      cartBar: function (n) { return '장바구니 ' + n + '개'; },
      pieces: function (n) { return n + '개'; },
      sumLabel: function (n) { return '합계 ' + n + '개'; },
      msgLabel: '주문 메시지 미리보기', msgAuto: '자동 생성',
      msgCount: function (n) { return n + '개 항목'; },
      steps: ['장바구니 확인', '메시지 복사', 'Messenger로 전송'],
      chatnote: '메시지를 보내면 매장에서 채팅으로 재고·배송을 확인해 드립니다',
      ctaMs: 'Messenger',
      ctaFbBtn: 'Facebook',
      ctaCaption: '복사 후 열기',
      toastFbCopied: '복사 완료 · Facebook 페이지를 엽니다',
      toastAdded: '장바구니에 담았습니다',
      toastCopied: '복사 완료 · Messenger를 엽니다',
      toastCopyFail: '복사에 실패했어요. 메시지를 직접 복사해 주세요',
      emptyTitle: '검색 결과가 없습니다', emptySub: '브랜드나 품번으로 다시 검색해 보세요',
      emptyCartTitle: '장바구니가 비어 있어요', emptyCartSub: '마음에 드는 상품을 담아 보세요',
      goShop: '상품 보기', removedToast: '판매완료된 상품은 장바구니에서 제외했습니다',
      orderHeader: 'ดรีมห้องเสื้อ 웹샵 주문',
      orderTotalPrefix: function (n) { return '합계 ' + n + '개 · '; },
      payTitle: '입금 계좌 안내', acctHolder: '예금주', copy: '복사',
      qrAlt: '카시콘은행 송금 QR', closeLabel: '닫기',
      toastAcctCopied: '계좌번호를 복사했습니다',
      toastAcctCopyFail: '복사에 실패했어요. 계좌번호를 직접 복사해 주세요'
    },
    en: {
      searchPh: 'Search brand or product code',
      chipAll: 'All',
      add: 'Add to cart', inCart: 'In cart', sold: 'Sold',
      detail: 'Product Details', used: 'Pre-owned', tryOn: 'Fit',
      size: 'Size', real: 'Measure',
      notice: 'Pre-owned single piece · Sold strictly on a first-paid basis',
      measTop: ['Chest (flat)', 'Length'], measPants: ['Waist (flat)', 'Length'],
      cartTitle: 'Your Cart', back: 'Back', cart: 'Cart', qty: 'Qty',
      cartBar: function (n) { return 'Cart · ' + n + ' item' + (n === 1 ? '' : 's'); },
      pieces: function (n) { return n + ' item' + (n === 1 ? '' : 's'); },
      sumLabel: function (n) { return 'Total · ' + n + ' item' + (n === 1 ? '' : 's'); },
      msgLabel: 'Order message preview', msgAuto: 'Auto-generated',
      msgCount: function (n) { return n + ' item' + (n === 1 ? '' : 's'); },
      steps: ['Review cart', 'Copy message', 'Send on Messenger'],
      chatnote: 'Once you send, we will confirm the item and shipping in chat',
      ctaMs: 'Messenger',
      ctaFbBtn: 'Facebook',
      ctaCaption: 'Auto-copy & open',
      toastFbCopied: 'Copied · Opening Facebook page',
      toastAdded: 'Added to cart',
      toastCopied: 'Copied · Opening Messenger',
      toastCopyFail: 'Copy failed. Please copy the message manually.',
      emptyTitle: 'No products found', emptySub: 'Try another brand or product code',
      emptyCartTitle: 'Your cart is empty', emptyCartSub: 'Add items you like and order them via Messenger',
      goShop: 'Browse items', removedToast: 'Sold items were removed from your cart',
      orderHeader: 'Order from ดรีมห้องเสื้อ web shop',
      orderTotalPrefix: function (n) { return 'Total ' + n + ' item' + (n === 1 ? '' : 's') + ' · '; },
      payTitle: 'Payment Info', acctHolder: 'Account holder', copy: 'Copy',
      qrAlt: 'Kasikornbank transfer QR', closeLabel: 'Close',
      toastAcctCopied: 'Account number copied',
      toastAcctCopyFail: 'Copy failed. Please copy the account number manually.'
    }
  };

  var PAY = [
    {
      key: 'kakao', num: '3333287949518', holder: '박지원(드림DREAM STUDIO VINTAGE)',
      mark: '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="9" fill="#FEE500"/><text x="16" y="22.6" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18.5" font-weight="900" fill="#111111">B</text></svg>',
      label: {
        th: 'โอนเงินวอน · KakaoBank (카카오뱅크)',
        ko: '원화 입금 · 카카오뱅크 (KakaoBank)',
        en: 'KRW Transfer · KakaoBank'
      }
    },
    {
      key: 'kbank', num: '2258031582', holder: 'ธนพร สุนรกุมภ์',
      mark: '<svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="9" fill="#138F2D"/><text x="16" y="22.6" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18.5" font-weight="900" fill="#FFFFFF">K</text></svg>',
      label: {
        th: 'โอนเงินบาท · ธนาคารกสิกรไทย (KBank)',
        ko: '바트 입금 · 카시콘은행 (KBank)',
        en: 'THB Transfer · Kasikornbank (KBank)'
      },
      qr: 'img/kbank_qr.jpg'
    }
  ];

  var SVG = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 8.5h14.4l-1.2 11.5H6L4.8 8.5z"/><path d="M8.8 8.5V6.6a3.2 3.2 0 0 1 6.4 0v1.9"/></svg>',
    bagDark: '<svg viewBox="0 0 24 24" fill="none" stroke="#052218" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 8.5h14.4l-1.2 11.5H6L4.8 8.5z"/><path d="M8.8 8.5V6.6a3.2 3.2 0 0 1 6.4 0v1.9"/></svg>',
    bagGrey: '<svg viewBox="0 0 24 24" fill="none" stroke="#5E6763" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 8.5h14.4l-1.2 11.5H6L4.8 8.5z"/><path d="M8.8 8.5V6.6a3.2 3.2 0 0 1 6.4 0v1.9"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="#8A928E" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="#0B0D0C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="#052218" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13"/><path d="M12 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="#052218" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#075E43" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="#5E6763" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="#052218" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.6"/><path d="M5.6 15H5a1.6 1.6 0 0 1-1.6-1.6V5A1.6 1.6 0 0 1 5 3.4h8.4A1.6 1.6 0 0 1 15 5v.6"/></svg>',
    messenger: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.6C6.6 2.6 2.2 6.6 2.2 11.6c0 2.8 1.4 5.3 3.6 6.9v3.2l3.2-1.8c1 .3 2 .4 3 .4 5.4 0 9.8-4 9.8-8.9S17.4 2.6 12 2.6z" fill="#052218"/><path d="M6.6 14.6l4.6-4.9 2.6 2.4 3.9-2.6-4.6 4.9-2.6-2.4-3.9 2.6z" fill="#2EE6A4"/></svg>',
    messengerBlue: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.6C6.6 2.6 2.2 6.6 2.2 11.6c0 2.8 1.4 5.3 3.6 6.9v3.2l3.2-1.8c1 .3 2 .4 3 .4 5.4 0 9.8-4 9.8-8.9S17.4 2.6 12 2.6z" fill="#0084FF"/><path d="M6.6 14.6l4.6-4.9 2.6 2.4 3.9-2.6-4.6 4.9-2.6-2.4-3.9 2.6z" fill="#FFFFFF"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z" fill="#052218"/></svg>'
  };

  var viewEl, toastEl, toastTimer;
  var data = null, PRODUCTS = [], BY_CODE = {}, CHIPS = [];
  var sold = {};
  var lang = 'th';
  var cart = [];
  var activeChip = 'all', query = '';
  var galleryIdx = 0, currentCode = null;
  var currentView = { name: 'home', code: null };
  var homeScroll = 0, removedNotice = false;
  var copiedOnce = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function L() { return T[lang]; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pname(p) { return p['name' + cap(lang)]; }
  function pcolor(p) { return p['color' + cap(lang)]; }
  function pdesc(p) { return p['desc' + cap(lang)]; }
  function chipLabel(c) { return c.key === 'all' ? L().chipAll : c['label' + cap(lang)]; }

  /* ── 저장 ─────────────────────────────────── */
  function loadState() {
    try {
      var l = localStorage.getItem(LANG_KEY);
      if (l === 'th' || l === 'ko' || l === 'en') lang = l;
    } catch (e) {}
    try {
      var c = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (Array.isArray(c)) cart = c.filter(function (x) { return typeof x === 'string'; });
    } catch (e) { cart = []; }
  }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function saveLang() { try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} }

  /* ── 토스트 ───────────────────────────────── */
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ── 이미지 폴백 ──────────────────────────── */
  function bindImgFallback() {
    if (viewEl._fbBound) return;
    viewEl._fbBound = true;
    viewEl.addEventListener('error', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && t.dataset && t.dataset.fb && t.src !== t.dataset.fb) {
        t.src = t.dataset.fb;
        delete t.dataset.fb;
      }
    }, true);
  }

  /* ── 홈 ───────────────────────────────────── */
  function langToggleHtml() {
    var b = [['th', 'ไทย'], ['ko', '한국어'], ['en', 'EN']].map(function (x) {
      return '<button type="button" class="lg' + (lang === x[0] ? ' on' : '') + '" data-lang="' + x[0] + '">' + x[1] + '</button>';
    }).join('');
    return '<div class="lang" role="group" aria-label="Language">' + b + '</div>';
  }
  function headerCartHtml() {
    return '<button type="button" class="cartbtn" data-go="cart" aria-label="' + esc(L().cart) + '">' + SVG.bag + '<b>' + cart.length + '</b></button>';
  }
  function chipsHtml() {
    return CHIPS.map(function (c) {
      return '<button type="button" class="chip' + (activeChip === c.key ? ' on' : '') + '" data-chip="' + esc(c.key) + '">' +
        esc(chipLabel(c)) + ' <i>(' + c.count + ')</i></button>';
    }).join('');
  }
  function matchQuery(p, q) {
    if (!q) return true;
    var hay = [p.code, p.seqLabel, String(p.seq), p.brand, p.brandKo, p.nameKo, p.nameTh, p.nameEn,
      p.colorKo, p.colorTh, p.colorEn].join(' ').toLowerCase();
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    for (var i = 0; i < toks.length; i++) { if (hay.indexOf(toks[i]) < 0) return false; }
    return true;
  }
  function filteredProducts() {
    return PRODUCTS.filter(function (p) {
      if (activeChip !== 'all' && p.group !== activeChip) return false;
      return matchQuery(p, query.trim());
    });
  }
  function cardsHtml(list) {
    if (!list.length) {
      return '<div class="emptymsg"><div class="et">' + esc(L().emptyTitle) + '</div><div class="es">' + esc(L().emptySub) + '</div></div>';
    }
    return list.map(function (p) {
      var inCart = cart.indexOf(p.code) >= 0;
      var isSold = !!sold[p.code];
      var btn = isSold
        ? '<button type="button" class="padd soldb" disabled>' + esc(L().sold) + '</button>'
        : inCart
          ? '<button type="button" class="padd in" data-add="' + p.code + '"><b>✓</b> ' + esc(L().inCart) + '</button>'
          : '<button type="button" class="padd" data-add="' + p.code + '"><b>+</b> ' + esc(L().add) + '</button>';
      return '<article class="card' + (isSold ? ' sold' : '') + '" data-code="' + p.code + '">' +
        '<div class="pimg" data-open="' + p.code + '" role="button" tabindex="0" aria-label="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '">' +
          '<img src="' + p.img + '" data-fb="' + esc(p.imageUrl) + '" alt="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '" loading="lazy" width="176" height="220">' +
          '<span class="pcode">' + esc(p.code) + '</span>' +
          '<span class="psize">' + esc(p.size) + '</span>' +
          (isSold ? '<span class="psold">' + esc(L().sold) + '</span>' : '') +
        '</div>' +
        '<div class="pinfo">' +
          '<div class="pname" data-open="' + p.code + '"><b>' + esc(p.brand) + '</b> ' + esc(pname(p)) + '</div>' +
          '<div class="pprice">₩' + fmt(p.price) + '<i>/</i><span class="thb">฿' + fmt(p.thb) + '</span></div>' +
          btn +
        '</div>' +
      '</article>';
    }).join('');
  }
  function cartTotals() {
    var krw = 0, thb = 0;
    cart.forEach(function (c) { var p = BY_CODE[c]; if (p) { krw += p.price; thb += p.thb; } });
    return { krw: krw, thb: thb };
  }
  function cartBarHtml() {
    if (!cart.length) return '';
    var t = cartTotals();
    return '<div class="cartwrap"><button type="button" class="cartpill" data-go="cart">' +
      '<span class="cico">' + SVG.bagDark + '</span>' +
      '<div class="ctxt"><div class="l1">' + esc(L().cartBar(cart.length)) + '</div>' +
      '<div class="l2">₩' + fmt(t.krw) + '<i>/</i><span class="thb">฿' + fmt(t.thb) + '</span></div></div>' +
      '<span class="go">' + SVG.arrow + '</span></button></div>';
  }
  function updateHomeGrid() {
    var grid = $('grid');
    if (!grid) return;
    grid.innerHTML = cardsHtml(filteredProducts());
    var scr = $('scr-home');
    if (scr) scr.classList.toggle('has-cart', cart.length > 0);
    var cw = $('cartwrap');
    if (cw) cw.innerHTML = cartBarHtml();
    var hc = viewEl.querySelector('.cartbtn b');
    if (hc) hc.textContent = cart.length;
    bindGrid();
  }
  function bindGrid() {
    var grid = $('grid');
    if (grid) {
      grid.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', onOpenClick); });
      grid.querySelectorAll('[data-add]').forEach(function (b) { b.addEventListener('click', onAddClick); });
    }
    var cw = $('cartwrap');
    if (cw) cw.querySelectorAll('[data-go="cart"]').forEach(function (b) { b.addEventListener('click', onGoCart); });
  }
  function coverHtml() {
    return '<div class="cover"><img src="img/cover_banner.jpg" width="1120" height="419" alt="ดรีมห้องเสื้อ · DREAM STUDIO VINTAGE" decoding="async"></div>';
  }
  function noticeHtml(extra) {
    return '<div class="noticebar' + (extra ? ' ' + extra : '') + '" role="note"><span class="ni" aria-hidden="true">📌</span><span class="nt">' + esc(L().notice) + '</span></div>';
  }
  function measChips(p) {
    if (!p.mChestTxt || !p.mLenTxt) {
      return p.realSize ? '<span class="spec hi">' + esc(L().real) + ' <b>' + esc(p.realSize) + '</b></span>' : '';
    }
    var lb = p.mKind === 'pants' ? L().measPants : L().measTop;
    return '<span class="spec hi">' + esc(lb[0]) + ' <b>' + esc(p.mChestCm + ' cm') + '</b><i>' + esc(p.mChestIn + '"') + '</i></span>' +
      '<span class="spec hi">' + esc(lb[1]) + ' <b>' + esc(p.mLenCm + ' cm') + '</b><i>' + esc(p.mLenIn + '"') + '</i></span>';
  }
  function renderHome() {
    bindImgFallback();
    viewEl.innerHTML =
      '<section class="screen s1' + (cart.length ? ' has-cart' : '') + '" id="scr-home">' +
        '<header class="hd">' +
          '<div class="brand"><div class="b-th">ดรีมห้องเสื้อ</div><div class="b-en">DREAM STUDIO VINTAGE</div></div>' +
          '<div class="hd-r">' + langToggleHtml() + headerCartHtml() + '</div>' +
        '</header>' +
        coverHtml() +
        noticeHtml('') +
        '<div class="search">' + SVG.search +
          '<input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + esc(L().searchPh) + '" aria-label="' + esc(L().searchPh) + '" value="' + esc(query) + '">' +
        '</div>' +
        '<div class="chipwrap"><div class="chips" id="chips">' + chipsHtml() + '</div></div>' +
        '<div class="gridwrap"><div class="grid" id="grid">' + cardsHtml(filteredProducts()) + '</div></div>' +
        '<div id="cartwrap">' + cartBarHtml() + '</div>' +
      '</section>';

    var q = $('q');
    q.addEventListener('input', function () { query = q.value; updateHomeGrid(); });

    viewEl.querySelectorAll('[data-chip]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeChip = b.dataset.chip;
        viewEl.querySelectorAll('[data-chip]').forEach(function (x) { x.classList.toggle('on', x.dataset.chip === activeChip); });
        var chipwrap = viewEl.querySelector('.chipwrap');
        if (chipwrap) b.scrollIntoView({ inline: 'center', block: 'nearest' });
        updateHomeGrid();
      });
    });
    bindCommon();
  }

  /* ── 상세 ─────────────────────────────────── */
  function renderDetail(code) {
    bindImgFallback();
    var p = BY_CODE[code];
    if (!p) { renderHome(); return; }
    currentCode = code;
    var gal = p.gallery;
    if (galleryIdx >= gal.length) galleryIdx = 0;
    var g = gal[galleryIdx];
    var inCart = cart.indexOf(code) >= 0;
    var isSold = !!sold[code];
    var fitIdx = -1;
    for (var i = 0; i < gal.length; i++) if (gal[i].kind === 'fit') { fitIdx = i; break; }
    var showLook = fitIdx >= 0 && galleryIdx !== fitIdx;
    var addBtn = isSold
      ? '<button type="button" class="bigadd soldb" disabled>' + esc(L().sold) + '</button>'
      : inCart
        ? '<button type="button" class="bigadd in" data-add="' + code + '">' + SVG.check + esc(L().inCart) + '</button>'
        : '<button type="button" class="bigadd" data-add="' + code + '">' + SVG.plus + esc(L().add) + '</button>';

    viewEl.innerHTML =
      '<section class="screen s2" id="scr-detail">' +
        '<div class="appbar">' +
          '<button type="button" class="iconbtn" data-back aria-label="' + esc(L().back) + '">' + SVG.back + '</button>' +
          '<div class="atitle' + (lang === 'th' ? ' tha' : '') + '">' + esc(L().detail) + '</div>' +
          '<button type="button" class="mini-cart" data-go="cart" aria-label="' + esc(L().cart) + '">' + SVG.bag + '<b>' + cart.length + '</b></button>' +
        '</div>' +
        '<div class="photo' + (isSold ? ' sold' : '') + '" id="photo" role="button" tabindex="0" aria-label="' + esc(p.code) + '">' +
          '<img id="mainimg" src="' + g.src + '" data-fb="' + (gal.length === 1 ? esc(p.imageUrl) : '') + '" alt="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '">' +
          '<span class="ov code">' + esc(p.seqLabel) + ' <span>·</span> ' + esc(p.code) + '</span>' +
          (gal.length > 1 ? '<span class="ov slide">' + (galleryIdx + 1) + '<i>/</i>' + gal.length + '</span>' : '') +
          (isSold ? '<span class="ov sold">' + esc(L().sold) + '</span>' : '') +
          (showLook ? '<div class="lookcard" data-idx="' + fitIdx + '" role="button" tabindex="0"><img src="' + gal[fitIdx].src + '" alt="' + esc(L().tryOn) + '"><span class="lt">' + esc(L().tryOn) + '</span></div>' : '') +
        '</div>' +
        (gal.length > 1 ? '<div class="thumbwrap"><div class="thumbs">' + gal.map(function (gg, i) {
          return '<div class="th' + (i === galleryIdx ? ' on' : '') + (gg.kind === 'fit' ? ' fit' : '') + '" data-idx="' + i + '" role="button" tabindex="0" aria-label="' + (i + 1) + '"><img src="' + gg.src + '" loading="lazy" alt=""></div>';
        }).join('') + '</div></div>' : '') +
        '<div class="dinfo">' +
          '<div class="dmeta">' +
            '<span class="dcode">' + esc(p.seqLabel) + ' <span>·</span> ' + esc(p.code) + '</span>' +
            '<span class="dbrand">' + esc(p.brand.toUpperCase()) + '</span>' +
            '<span class="dtag">' + esc(L().used) + '</span>' +
          '</div>' +
          '<div class="dname' + (lang === 'en' ? ' en' : '') + '">' + esc(pname(p)) + '</div>' +
          '<div class="dspecs">' +
            '<span class="spec">' + esc(L().size) + ' <b>' + esc(p.size) + '</b></span>' +
            measChips(p) +
          '</div>' +
          '<div class="dprice"><b class="krw">₩' + fmt(p.price) + '</b><span class="sl">/</span><b class="thb">฿' + fmt(p.thb) + '</b></div>' +
          '<div class="ddesc">' + esc(pdesc(p)) + '</div>' +
        '</div>' +
        '<div class="dbar">' +
          '<div class="dp"><div class="k">₩' + fmt(p.price) + '</div><div class="t">฿' + fmt(p.thb) + '</div></div>' +
          addBtn +
        '</div>' +
      '</section>';

    var tOn = viewEl.querySelector('.th.on');
    var twrap = viewEl.querySelector('.thumbwrap');
    if (tOn && twrap) {
      twrap.scrollLeft = Math.max(0, tOn.offsetLeft - (twrap.clientWidth - tOn.offsetWidth) / 2);
    }
    var photo = $('photo');
    var mainImg = $('mainimg');
    var drag = null;
    var lastDragAt = 0;
    function changeSlide(dir) {
      if (gal.length < 2) return;
      galleryIdx = (galleryIdx + dir + gal.length) % gal.length;
      renderDetail(code);
    }
    photo.addEventListener('dragstart', function (ev) { ev.preventDefault(); });
    photo.addEventListener('click', function (ev) {
      if (ev.target.closest('.lookcard')) return;
      if (Date.now() - lastDragAt < 450) return;
      if (gal.length < 2) return;
      galleryIdx = (galleryIdx + 1) % gal.length;
      var y = window.scrollY;
      renderDetail(code);
      window.scrollTo(0, y);
    });
    photo.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest('.lookcard')) return;
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      if (gal.length < 2) return;
      drag = { id: ev.pointerId, sx: ev.clientX, sy: ev.clientY, dx: 0, t0: Date.now(), axis: null };
      try { photo.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    photo.addEventListener('pointermove', function (ev) {
      if (!drag || ev.pointerId !== drag.id) return;
      var dx = ev.clientX - drag.sx, dy = ev.clientY - drag.sy;
      if (!drag.axis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        drag.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
        if (drag.axis === 'x') { photo.classList.add('dragging'); mainImg.style.transition = 'none'; }
      }
      if (drag.axis !== 'x') return;
      var atEdge = (galleryIdx === 0 && dx > 0) || (galleryIdx === gal.length - 1 && dx < 0);
      drag.dx = atEdge ? dx * 0.28 : dx;
      mainImg.style.transform = 'translateX(' + drag.dx + 'px)';
    });
    function finishDrag(ev, cancelled) {
      if (!drag || (ev && ev.pointerId !== drag.id)) return;
      var d = drag; drag = null;
      if (d.axis !== 'x') return;
      photo.classList.remove('dragging');
      lastDragAt = Date.now();
      var w = photo.clientWidth || 390;
      var dx = d.dx, dt = Date.now() - d.t0;
      var far = !cancelled && (Math.abs(dx) > Math.min(64, w * 0.16) || (Math.abs(dx) > 20 && dt < 260));
      var dir = dx < 0 ? 1 : -1;
      var edge = (dir === 1 && galleryIdx === gal.length - 1) || (dir === -1 && galleryIdx === 0);
      if (far && !edge) {
        mainImg.style.transition = 'transform .16s ease-out';
        mainImg.style.transform = 'translateX(' + (dir === 1 ? -w : w) + 'px)';
        setTimeout(function () { changeSlide(dir); }, 160);
      } else {
        mainImg.style.transition = 'transform .18s ease';
        mainImg.style.transform = 'translateX(0)';
      }
    }
    photo.addEventListener('pointerup', function (ev) { finishDrag(ev, false); });
    photo.addEventListener('pointercancel', function (ev) { finishDrag(ev, true); });
    viewEl.querySelectorAll('.th').forEach(function (t) {
      t.addEventListener('click', function () {
        galleryIdx = parseInt(t.dataset.idx, 10) || 0;
        renderDetail(code);
      });
    });
    var lc = viewEl.querySelector('.lookcard');
    if (lc) lc.addEventListener('click', function (ev) {
      ev.stopPropagation();
      galleryIdx = parseInt(lc.dataset.idx, 10) || 0;
      renderDetail(code);
    });
    viewEl.querySelectorAll('.thumbs .th img').forEach(function (im) {
      im.addEventListener('error', function () { im.style.visibility = 'hidden'; });
    });
    bindCommon();
  }

  /* ── 장바구니 ─────────────────────────────── */
  function orderParts() {
    var l = L();
    var items = cart.map(function (c) { return BY_CODE[c]; }).filter(Boolean);
    var t = cartTotals();
    var blocks = [];
    var textLines = [l.orderHeader];
    blocks.push('<span class="ln hdr">' + esc(l.orderHeader) + '</span>');
    items.forEach(function (p, i) {
      var it = (i + 1) + ') ' + p.code + ' · ' + p.brand;
      var prText = pname(p) + ' (' + p.sizeMsg + ') — ₩' + fmt(p.price) + ' / ฿' + fmt(p.thb);
      blocks.push('<span class="ln it">' + esc(it) + '</span>');
      blocks.push('<span class="ln pr">' + esc(pname(p)) + ' (' + esc(p.sizeMsg) + ') — ₩' + fmt(p.price) + ' / <b>฿' + fmt(p.thb) + '</b></span>');
      textLines.push(it);
      textLines.push('   ' + prText);
    });
    var prefix = l.orderTotalPrefix(cart.length);
    blocks.push('<span class="ln tot">' + esc(prefix) + '₩' + fmt(t.krw) + ' / <span>฿' + fmt(t.thb) + '</span></span>');
    textLines.push(prefix + '₩' + fmt(t.krw) + ' / ฿' + fmt(t.thb));
    return { html: blocks.join(''), text: textLines.join('\n'), krw: t.krw, thb: t.thb };
  }

  function paySectionHtml() {
    var l = L();
    var cards = PAY.map(function (a) {
      var label = a.label[lang] || a.label.th;
      var qrAlt = l.qrAlt;
      return '<div class="paycard" data-pay="' + a.key + '">' +
        '<div class="pc-label">' + (a.mark ? '<span class="pc-mark">' + a.mark + '</span>' : '') + '<span class="pc-lname">' + esc(label) + '</span></div>' +
        (a.holder ? '<div class="pc-holder"><span>' + esc(l.acctHolder) + '</span><b>' + esc(a.holder) + '</b></div>' : '') +
        '<div class="pc-row">' +
          '<div class="pc-num">' + esc(a.num) + '</div>' +
          '<button type="button" class="pc-copy" data-copy="' + esc(a.num) + '" aria-label="' + esc(l.copy + ' ' + a.num) + '">' + SVG.copy + '<span>' + esc(l.copy) + '</span></button>' +
        '</div>' +
        (a.qr ? '<button type="button" class="pc-qr" data-qr aria-label="' + esc(qrAlt) + '"><img src="' + a.qr + '" width="1200" height="800" alt="' + esc(qrAlt) + '" decoding="async"></button>' : '') +
      '</div>';
    }).join('');
    return '<div class="paysection" id="paysection">' +
      '<div class="payhead"><span class="pi" aria-hidden="true">💳</span><span class="pt">' + esc(l.payTitle) + '</span></div>' +
      '<div class="paycards">' + cards + '</div>' +
    '</div>';
  }
  function qrModalHtml() {
    var l = L();
    return '<div class="qr-modal" id="qrModal" hidden role="dialog" aria-modal="true" aria-label="' + esc(l.qrAlt) + '">' +
      '<button type="button" class="qm-close" data-qr-close aria-label="' + esc(l.closeLabel) + '">' + SVG.close + '</button>' +
      '<img src="img/kbank_qr.jpg" width="1200" height="800" alt="' + esc(l.qrAlt) + '">' +
    '</div>';
  }

  function renderCart() {
    bindImgFallback();
    var l = L();
    var items = cart.map(function (c) { return BY_CODE[c]; }).filter(Boolean);
    if (!items.length) {
      viewEl.innerHTML =
        '<section class="screen s3" id="scr-cart">' +
          '<div class="appbar">' +
            '<button type="button" class="iconbtn" data-back aria-label="' + esc(l.back) + '">' + SVG.back + '</button>' +
            '<div class="atitle' + (lang === 'th' ? ' tha' : '') + '">' + esc(l.cartTitle) + '</div>' +
          '</div>' +
          '<div class="cartempty">' +
            '<div class="eic">' + SVG.bagGrey + '</div>' +
            '<div class="et">' + esc(l.emptyCartTitle) + '</div>' +
            '<div class="es">' + esc(l.emptyCartSub) + '</div>' +
            '<button type="button" class="gobtn" data-go="home">' + esc(l.goShop) + '</button>' +
          '</div>' +
        '</section>';
      bindCommon();
      return;
    }
    var parts = orderParts();
    var rows = items.map(function (p) {
      return '<div class="citem" data-code="' + p.code + '">' +
        '<div class="cthumb" data-open="' + p.code + '"><img src="' + p.img + '" data-fb="' + esc(p.imageUrl) + '" alt="' + esc(p.code) + '"></div>' +
        '<div class="cinfo">' +
          '<div class="crow1">' +
            '<span class="ccode">' + esc(p.code) + '</span>' +
            '<span class="cbrand">' + esc(p.brand.toUpperCase()) + '</span>' +
            '<button type="button" class="rm" data-rm="' + p.code + '" aria-label="Remove ' + esc(p.code) + '">' + SVG.close + '</button>' +
          '</div>' +
          '<div class="cname">' + esc(pname(p)) + '</div>' +
          '<div class="csize">' + esc(l.size) + ' <b>' + esc(p.size) + '</b>' + (pcolor(p) ? ' · ' + esc(pcolor(p)) : '') + '</div>' +
          '<div class="crow2">' +
            '<div class="cprice">₩' + fmt(p.price) + '<i>/</i><b>฿' + fmt(p.thb) + '</b></div>' +
            '<div class="qty" aria-label="' + esc(l.qty) + ' 1"><span>' + esc(l.qty) + '</span><em>1</em></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    viewEl.innerHTML =
      '<section class="screen s3" id="scr-cart">' +
        '<div class="appbar">' +
          '<button type="button" class="iconbtn" data-back aria-label="' + esc(l.back) + '">' + SVG.back + '</button>' +
          '<div class="atitle' + (lang === 'th' ? ' tha' : '') + '">' + esc(l.cartTitle) + '</div>' +
          '<span class="acount">' + esc(l.pieces(items.length)) + '</span>' +
        '</div>' +
        '<div class="cbox">' + rows + '</div>' +
        '<div class="sum">' +
          '<div class="sl">' + esc(l.sumLabel(items.length)) + '</div>' +
          '<div class="sv">₩' + fmt(parts.krw) + '<i>/</i><span class="thb">฿' + fmt(parts.thb) + '</span></div>' +
        '</div>' +
        '<div class="msglabel">' +
          '<span class="t">' + esc(l.msgLabel) + '</span>' +
          '<span class="auto">' + esc(l.msgAuto) + '</span>' +
          '<span class="cnt">' + esc(l.msgCount(items.length)) + '</span>' +
        '</div>' +
        '<div class="bubble" id="bubble">' + parts.html + '</div>' +
        '<div class="steps">' +
          '<div class="step"><b>1</b><span>' + esc(l.steps[0]) + '</span></div>' +
          '<i class="ar">›</i>' +
          '<div class="step on cur"><b>2</b><span>' + esc(l.steps[1]) + '</span></div>' +
          '<i class="ar">›</i>' +
          '<div class="step"><b>3</b><span>' + esc(l.steps[2]) + '</span></div>' +
        '</div>' +
        '<div class="chatnote"><i></i>' + esc(l.chatnote) + '</div>' +
        paySectionHtml() +
        '<div class="cartfoot">' +
          noticeHtml('incart') +
          '<div class="cta2">' +
            '<button type="button" class="cta cta-ms" id="ctaMs">' + SVG.messengerBlue + '<span>' + esc(l.ctaMs) + '</span></button>' +
            '<button type="button" class="cta cta-fb" id="ctaFb">' + SVG.facebook + '<span>' + esc(l.ctaFbBtn) + '</span></button>' +
          '</div>' +
          '<div class="cta-help">' + esc(l.ctaCaption) + '</div>' +
        '</div>' +
        qrModalHtml() +
      '</section>';

    viewEl.querySelectorAll('[data-rm]').forEach(function (b) {
      b.addEventListener('click', function () {
        var code = b.dataset.rm;
        cart = cart.filter(function (c) { return c !== code; });
        saveCart();
        renderCart();
        window.scrollTo(0, 0);
      });
    });
    var ctaMs = $('ctaMs');
    if (ctaMs) ctaMs.addEventListener('click', function () {
      var msg = orderParts().text;
      copyAndOpen(msg, MME);
    });
    var ctaFb = $('ctaFb');
    if (ctaFb) ctaFb.addEventListener('click', function () {
      var msg = orderParts().text;
      copyAndOpen(msg, FBPAGE);
    });
    viewEl.querySelectorAll('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () {
        copyText(b.dataset.copy).then(function (ok) {
          showToast(ok ? L().toastAcctCopied : L().toastAcctCopyFail);
        });
      });
    });
    var qrBtn = viewEl.querySelector('[data-qr]');
    var qrModal = $('qrModal');
    if (qrBtn && qrModal) {
      qrBtn.addEventListener('click', function () { qrModal.hidden = false; });
      qrModal.addEventListener('click', function () { qrModal.hidden = true; });
    }
    bindCommon();
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '0'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select(); ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return !!ok;
    } catch (e) { return false; }
  }
  function copyAndOpen(msg, url) {
    // 새 창 열기는 클릭 이벤트 안에서 동기로 (팝업 차단 방지)
    try { window.open(url || MME, '_blank', 'noopener,noreferrer'); } catch (e) {}
    copyText(msg).then(function (ok) {
      copiedOnce = !!ok;
      showToast(ok ? (url === FBPAGE ? L().toastFbCopied : L().toastCopied) : L().toastCopyFail);
    });
  }

  /* ── 공통 핸들러 ──────────────────────────── */
  function addToCart(code) {
    var p = BY_CODE[code];
    if (!p || sold[code]) return;
    if (cart.indexOf(code) >= 0) return;
    cart.push(code);
    saveCart();
  }
  function bindCommon() {
    viewEl.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });
    viewEl.querySelectorAll('[data-go="cart"]').forEach(function (b) { b.addEventListener('click', onGoCart); });
    viewEl.querySelectorAll('[data-go="home"]').forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/'; });
    });
    viewEl.querySelectorAll('[data-back]').forEach(function (b) {
      b.addEventListener('click', onBack);
    });
    viewEl.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', onOpenClick); });
    viewEl.querySelectorAll('[data-add]').forEach(function (b) { b.addEventListener('click', onAddClick); });
  }
  function onGoCart() { location.hash = '#/cart'; }
  function onBack() {
    if (window.history.length > 1) window.history.back();
    else location.hash = '#/';
  }
  function onOpenClick(ev) {
    ev.stopPropagation();
    openDetail(this.dataset.open);
  }
  function onAddClick(ev) {
    ev.stopPropagation();
    var b = this;
    var code = b.dataset.add;
    if (sold[code]) return;
    if (cart.indexOf(code) >= 0) { location.hash = '#/cart'; return; }
    addToCart(code);
    showToast(L().toastAdded);
    if (currentView.name === 'detail') renderDetail(code);
    else updateHomeGrid();
  }
  function openDetail(code) {
    if (currentView.name === 'home') homeScroll = window.scrollY;
    location.hash = '#/p/' + encodeURIComponent(code);
  }
  function setLang(nl) {
    if (nl === lang || !T[nl]) return;
    lang = nl;
    saveLang();
    document.documentElement.lang = nl;
    var y = window.scrollY;
    renderCurrent();
    window.scrollTo(0, y);
  }
  function renderCurrent() {
    if (currentView.name === 'detail') renderDetail(currentView.code);
    else if (currentView.name === 'cart') renderCart();
    else renderHome();
  }

  /* ── 라우터 ───────────────────────────────── */
  function route() {
    if (!data) return;
    var h = location.hash.replace(/^#\/?/, '');
    var name = 'home', code = null;
    if (h.indexOf('p/') === 0) {
      name = 'detail';
      code = decodeURIComponent(h.slice(2));
      if (!BY_CODE[code]) { name = 'home'; code = null; }
    } else if (h === 'cart') {
      name = 'cart';
    }
    var prev = currentView.name;
    currentView = { name: name, code: code };
    if (name === 'home') {
      renderHome();
      if (prev === 'detail') window.scrollTo(0, homeScroll); else window.scrollTo(0, 0);
    } else if (name === 'detail') {
      galleryIdx = 0;
      renderDetail(code);
      window.scrollTo(0, 0);
    } else {
      renderCart();
      window.scrollTo(0, 0);
      if (removedNotice) { removedNotice = false; showToast(L().removedToast); }
    }
  }

  /* ── 시작 ─────────────────────────────────── */
  function init() {
    viewEl = $('view');
    toastEl = $('toast');
    loadState();
    document.documentElement.lang = lang;
    Promise.all([
      fetch('data/products.json?v=4').then(function (r) { return r.json(); }),
      fetch('data/sold.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : []; })
        .catch(function () { return []; })
    ]).then(function (res) {
      data = res[0];
      PRODUCTS = data.products.slice().sort(function (a, b) { return a.order - b.order; });
      PRODUCTS.forEach(function (p) { BY_CODE[p.code] = p; });
      CHIPS = data.chips;
      var arr = Array.isArray(res[1]) ? res[1] : (res[1] && res[1].sold) || [];
      arr.forEach(function (x) {
        var c = typeof x === 'string' ? x : (x && x.code);
        if (c) sold[c] = true;
      });
      var before = cart.length;
      cart = cart.filter(function (c) { return BY_CODE[c] && !sold[c]; });
      if (cart.length !== before) { removedNotice = true; saveCart(); }
      route();
    }).catch(function (e) {
      viewEl.innerHTML = '<div class="emptymsg"><div class="et">Loading error</div><div class="es">' + esc(String(e)) + '</div></div>';
    });
    window.addEventListener('hashchange', route);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
