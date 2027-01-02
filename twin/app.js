/* ดรีมห้องเสื้อ · DREAM STUDIO VINTAGE — 간이 웹샵 (정적 SPA, hash routing) */
(function () {
  'use strict';

  /* 사진·상품 자료는 기존 미니샵 것을 그대로 쓴다 */
  /* 쌍둥이 샵 : 한국샵과 태국샵이 이 파일 하나를 같이 쓴다.
     한국샵(mode=kr) = 한국어 · 원 · 카카오뱅크 · 카톡 주문 · 한국 메인 모델(C069)
     태국샵          = ไทย·한국어·EN · 첫 화면은 원, 상세부터 바트도 같이 · 메신저 주문 · 채널 주인 사진 */
  var ROOT = /\/renewal(-th)?\//.test(location.pathname) ? '../' : '';

  /* 한국샵 전용 모델 사진(img/model/품번.jpg + list.json). 태국샵은 채널 주인 사진을 그대로 쓴다 */
  var MODEL_DIR = ROOT + 'shop-kr/img/model/';

  var MME = 'https://m.me/61558480571860';
  var FBPAGE = 'https://www.facebook.com/profile.php?id=61558480571860';
  /* v15: 공용 4벌(B041·B120·B088·B119) 남자 모델 착샷(img/fit_m) 추가 */
  /* v14: 한국 전용 모드(?lang=ko&mode=kr) 주문 → 드림스튜디오빈티지 카카오톡 채널 1:1 채팅 */
  var KAKAO_CHAT = 'http://pf.kakao.com/_xjJxeCn/chat';
  var LANG_KEY = /\/renewal-th\//.test(location.pathname) ? 'dts_lang_renewal_th' : 'dts_lang_v1';
  var CART_KEY = /\/renewal-th\//.test(location.pathname) ? 'dts_cart_renewal_th' : /\/renewal\//.test(location.pathname) ? 'dts_cart_renewal' : 'dts_cart_v1';

  var T = {
    th: {
      searchPh: 'ค้นหาแบรนด์ หรือรหัสสินค้า',
      chipAll: 'ทั้งหมด',
      add: 'ใส่ตะกร้า', inCart: 'อยู่ในตะกร้า', sold: 'ขายแล้ว',
      detail: 'รายละเอียดสินค้า', used: 'มือสอง', tryOn: 'ลองสวม',
      size: 'ไซส์', real: 'ขนาดจริง',
      orderGo: 'สั่งทางแชท', tryHead: 'แตะเสื้อตัวไหน ลองให้ดูตัวนั้น', sexW: 'ผู้หญิง', sexM: 'ผู้ชาย', sexK: 'เด็ก', sexLabel: 'เลือกนายแบบหรือนางแบบ', trySee: 'ดูรายละเอียด', shopBy: 'เลือกตามสไตล์', allHead: 'เสื้อทั้งหมด', tCrop: 'ตัวสั้น ไม่เกิน 65 ซม.',
      ntcT: 'แจ้งให้ทราบ', ntcX: 'ปิด', ntcEx: 'เช่น ค่าส่ง … วอน / ซื้อหลายตัวรวมกล่องเดียวกันได้',
      notice: 'สินค้ามือสองมีอย่างละ 1 ตัว · ให้สิทธิ์ตามลำดับการโอนเงินนะคะ',
      pickTitle: 'ลองสวม', pickHint: '', fitBadge: 'มีรูปสวม', heroA: 'เสื้อวินเทจ', heroB: 'มีแบบละตัวเดียว', left: function (n) { return 'พร้อมขาย ' + n + ' ตัว'; }, downBig: 'ไส้ขนเป็ด·ขนห่าน', downNote: 'ไส้ขนธรรมชาติ เบาและอุ่น', measTitle: 'ขนาดจริง', infoTitle: 'รายละเอียด', brandAll: 'ทุกแบรนด์',
      toastSold: 'ขายแล้ว · อัปเดตหน้าเว็บแล้ว', toastRestore: 'เปิดขายอีกครั้งแล้ว', toastSaveFail: 'บันทึกไม่สำเร็จ · ตรวจสอบอินเทอร์เน็ต',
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
      orderGo: '채팅으로 주문', tryHead: '옷을 누르면 입어 봐 드려요', sexW: '여자', sexM: '남자', sexK: '키즈', sexLabel: '모델 고르기', trySee: '자세히 보기', shopBy: '스타일로 찾기', allHead: '전체 상품', tCrop: '짧은 기장 65cm 이하',
      searchPh: '브랜드·상품명·품번 검색',
      chipAll: '전체',
      add: '장바구니 담기', inCart: '담았어요 · 보기', sold: '판매완료',
      detail: '상품 상세', used: '중고', tryOn: '착샷',
      size: '사이즈', real: '실측',
      ntcT: '배송 안내', ntcX: '닫기', ntcEx: '예: 배송비 …원 / 여러 벌은 한 상자로 묶어 보내드려요',
      notice: '중고 단벌 상품 · 온라인몰 특성상 입금순 판매됩니다',
      pickTitle: '거울 앞에서', pickHint: '', fitBadge: '착용', heroA: '한 벌뿐인', heroB: '빈티지', left: function (n) { return '지금 ' + n + '벌'; }, downBig: '충전재', downNote: '가볍고 따뜻한 천연 다운이에요', measTitle: '실측', infoTitle: '상품 정보', brandAll: '모든 브랜드',
      toastSold: '품절 처리 완료 · ขายแล้ว', toastRestore: '판매중 복구 완료', toastSaveFail: '저장 실패 · 인터넷 연결을 확인해 주세요',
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
      orderGo: 'Order by chat', tryHead: 'Tap a jacket to see it on', sexW: 'Women', sexM: 'Men', sexK: 'Kids', sexLabel: 'Choose a model', trySee: 'See details', shopBy: 'Shop by style', allHead: 'All items', tCrop: 'Short, 65 cm or less',
      searchPh: 'Search brand or product code',
      chipAll: 'All',
      add: 'Add to cart', inCart: 'In cart', sold: 'Sold',
      detail: 'Product Details', used: 'Pre-owned', tryOn: 'Fit',
      size: 'Size', real: 'Measure',
      ntcT: 'Shipping info', ntcX: 'Close', ntcEx: 'e.g. Shipping … won',
      notice: 'Pre-owned single piece · Sold strictly on a first-paid basis',
      pickTitle: 'In the mirror', pickHint: '', fitBadge: 'Worn', heroA: 'Vintage,', heroB: 'one of each', left: function (n) { return n + ' pieces available'; }, downBig: 'Filling', downNote: 'Natural down, light and warm', measTitle: 'Measurements', infoTitle: 'Details', brandAll: 'All brands',
      toastSold: 'Marked as sold · ขายแล้ว', toastRestore: 'Back on sale', toastSaveFail: 'Could not save · check your connection',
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

  /* v14: 한국 전용 모드(?lang=ko&mode=kr)에서만 T.ko 위에 덮어쓰는 문구.
     일반 `?lang=ko`(태국샵 한국어 화면)는 건드리지 않는다. */
  var TKR = (function () {
    var o = {};
    Object.keys(T.ko).forEach(function (k) { o[k] = T.ko[k]; });
    o.orderHeader = '드림스튜디오빈티지 카카오톡 주문'; o.orderGo = '카톡 주문';
    o.steps = ['장바구니 확인', '메시지 복사', '카카오톡 1:1 전송'];
    o.chatnote = '메시지를 보내면 매장에서 카카오톡으로 재고·배송을 확인해 드립니다';
    o.ctaKakao = '주문 복사하고 카톡으로 보내기';
    o.ctaCaption = '주문 메시지가 복사되고 카카오톡 1:1 채팅이 열립니다';
    o.toastCopied = '주문 메시지 복사 완료 · 카카오톡 1:1 채팅을 엽니다';
    o.toastCopyFail = '복사에 실패했어요. 주문 메시지를 직접 복사해 주세요';
    o.payTitle = '입금 계좌';
    return o;
  })();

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
      qr: ROOT + 'img/kbank_qr.jpg'
    }
  ];

  var SVG = {
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 8.5h14.4l-1.2 11.5H6L4.8 8.5z"/><path d="M8.8 8.5V6.6a3.2 3.2 0 0 1 6.4 0v1.9"/></svg>',
    bagDark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 8.5h14.4l-1.2 11.5H6L4.8 8.5z"/><path d="M8.8 8.5V6.6a3.2 3.2 0 0 1 6.4 0v1.9"/></svg>',
    bagGrey: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 8.5h14.4l-1.2 11.5H6L4.8 8.5z"/><path d="M8.8 8.5V6.6a3.2 3.2 0 0 1 6.4 0v1.9"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="#8A928E" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5 21 21"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="#0B0D0C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13"/><path d="M12 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.6"/><path d="M5.6 15H5a1.6 1.6 0 0 1-1.6-1.6V5A1.6 1.6 0 0 1 5 3.4h8.4A1.6 1.6 0 0 1 15 5v.6"/></svg>',
    messenger: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.6C6.6 2.6 2.2 6.6 2.2 11.6c0 2.8 1.4 5.3 3.6 6.9v3.2l3.2-1.8c1 .3 2 .4 3 .4 5.4 0 9.8-4 9.8-8.9S17.4 2.6 12 2.6z" fill="#052218"/><path d="M6.6 14.6l4.6-4.9 2.6 2.4 3.9-2.6-4.6 4.9-2.6-2.4-3.9 2.6z" fill="#2EE6A4"/></svg>',
    messengerBlue: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.6C6.6 2.6 2.2 6.6 2.2 11.6c0 2.8 1.4 5.3 3.6 6.9v3.2l3.2-1.8c1 .3 2 .4 3 .4 5.4 0 9.8-4 9.8-8.9S17.4 2.6 12 2.6z" fill="#0084FF"/><path d="M6.6 14.6l4.6-4.9 2.6 2.4 3.9-2.6-4.6 4.9-2.6-2.4-3.9 2.6z" fill="#FFFFFF"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z" fill="#052218"/></svg>',
    /* v2: 단색으로 깨지던 ✨ 이모지 대신 쓰는 선명한 민트 별(스파클) 인라인 SVG — 색은 currentColor 로 따라간다 */
    spark: '<svg class="spk-svg" viewBox="0 0 24 24" width="11" height="11" aria-hidden="true" focusable="false"><path d="M12 1.4c.6 6 4.6 10 10.6 10.6-6 .6-10 4.6-10.6 10.6C11.4 16.6 7.4 12.6 1.4 12 7.4 11.4 11.4 7.4 12 1.4Z" fill="currentColor"/></svg>',
    /* 상단 헤더의 작은 자물쇠(관리자 1탭 진입) — 색은 currentColor */
    lock: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.6" width="14" height="9.9" rx="2.2"/><path d="M8.3 10.6V8a3.7 3.7 0 0 1 7.4 0v2.6"/><circle cx="12" cy="15.5" r="1.15" fill="currentColor" stroke="none"/></svg>',
    /* v13: 사장모드(열림) 자물쇠 — 민트 강조 버튼 안에서 쓴다 */
    lockOpen: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.6" width="14" height="9.9" rx="2.2"/><path d="M8.3 10.6V7.4a3.7 3.7 0 0 1 6.9-1.6"/><circle cx="12" cy="15.5" r="1.15" fill="currentColor" stroke="none"/></svg>',
    /* v13: 사장모드 카드 사진 위 품절 체크박스 표시 */
    checkW: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.6l4.4 4.4L19 7.4"/></svg>'
  };

  var viewEl, toastEl, toastTimer, adminRoot;
  var data = null, PRODUCTS = [], BY_CODE = {}, CHIPS = [];
  /* 품절 = data/sold.json(배포 시드) ∪ Firestore sold − removed  (관리자 보드가 실시간으로 더하고 뺀다) */
  var fileSold = {}, remoteSold = {}, remoteRemoved = {}, sold = {};
  var lang = 'th';
  /* v14: ?mode=kr = 한국 손님 전용 미니샵 (한국어 고정 · 원화만 · 카카오뱅크만 · 카카오톡 1:1 주문)
     · ?lang=ko&mode=kr 로 열린다. mode 없이는 아무것도 바뀌지 않는다.
     · 품절은 기존 data/sold.json + Firestore shops/dream-thai-shop/config/sold 를 그대로 공유. */
  var KR = false, urlLang = '';
  (function () {
    try {
      var s = new URLSearchParams(location.search);
      KR = s.get('mode') === 'kr' || /\/renewal\//.test(location.pathname);
      var l = s.get('lang');
      if (l === 'th' || l === 'ko' || l === 'en') urlLang = l;
    } catch (e) {}
  })();
  var cart = [];
  var activeChip = 'all', query = '';
  var activeQuick = 'all';
  var QUICK = [
    { key: 'all', th: 'ทั้งหมด', ko: '전체', en: 'All' },
    { key: 'fit', th: 'มีรูปสวม', ko: '착용 사진', en: 'Worn' },
    { key: 'down', th: 'ขนเป็ด·ขนห่าน', ko: '오리털·구스', en: 'Duck·Goose down' },
    { key: 'padding', th: 'แพดดิ้ง', ko: '패딩', en: 'Padding' },
    { key: 'crop', th: 'ทรงสั้น', ko: '숏 기장', en: 'Short' },
    { key: 'brown', th: 'น้ำตาล·ครีม', ko: '브라운·아이보리', en: 'Brown·Ivory' },
    { key: 'bw', th: 'ดำ·ขาว', ko: '블랙·화이트', en: 'Black·White' }
  ];
  var PICK_CODES = ['B116', 'B124', 'B120', 'B088', 'C017'];
  var galleryIdx = 0, currentCode = null;
  var currentView = { name: 'home', code: null };
  /* v13 사장모드: PIN 통과 후 메인 페이지에서 인라인 품절(새로고침까지 유지 · 종료로 해제) */
  var adminMode = false, soldOnly = false;
  var homeScroll = 0, removedNotice = false;
  var copiedOnce = false;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function L() { return KR ? TKR : T[lang]; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function pname(p) { return p['name' + cap(lang)]; }
  function pcolor(p) { return p['color' + cap(lang)]; }
  function pdesc(p) { return p['desc' + cap(lang)]; }
  function chipLabel(c) { return c.key === 'all' ? L().chipAll : c['label' + cap(lang)]; }
  /* 첫 화면 가격은 두 샵 모두 원(₩)만(지원님 2027-01-02: 태국 손님도 거의 다 한국에서 일한다). 바트는 상세 · 장바구니 · 주문서에만 같이 적는다 */
  function priceHtml(p) { return '₩' + fmt(p.price); }

  /* ── 저장 ─────────────────────────────────── */
  function loadState() {
    try {
      var l = localStorage.getItem(LANG_KEY);
      if (l === 'th' || l === 'ko' || l === 'en') lang = l;
    } catch (e) {}
    if (KR) lang = 'ko';            /* 한국 전용 모드: 언어 고정 */
    else if (urlLang) lang = urlLang;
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
  function headerLockHtml() {
    return adminMode
      ? '<button type="button" class="lockbtn on" data-lock="1" aria-label="Admin" aria-pressed="true">' + SVG.lockOpen + '</button>'
      : '<button type="button" class="lockbtn" data-lock="1" aria-label="Admin">' + SVG.lock + '</button>';
  }
  /* v13: 메인 페이지 상단 고정 바(.hd) 아래 얇은 사장모드 바 — adminMode 일 때만 */
  function adminBarHtml() {
    if (!adminMode) return '';
    return '<div class="admbar" id="admbar" role="region" aria-label="사장모드">' +
      '<span class="admbar-t">사장모드' + (TRIAL ? '<small>연습 구역 · 실제 상품은 안 바뀌어요</small>' : '') + '</span>' +
      '<button type="button" class="admbar-chip' + (soldOnly ? ' on' : '') + '" id="admSoldChip" data-adm-only aria-pressed="' + (soldOnly ? 'true' : 'false') + '">품절만 (' + admSoldCount() + ')</button>' +
      '<button type="button" class="admbar-chip" data-adm-notice>공지' + (ntc().on ? ' 켜짐' : '') + '</button>' +
      '<button type="button" class="admbar-x" id="admExit" data-adm-exit>종료</button>' +
    '</div>';
  }
  function headerCartHtml() {
    return '<button type="button" class="cartbtn" data-go="cart" aria-label="' + esc(L().cart) + '">' + esc(L().cart) + ' <b>' + cart.length + '</b></button>';
  }
  function chipsHtml() {
    // v2 시안: 상단 퀵 필터 줄이 '전체' 선택을 담당하므로 브랜드 줄의 맨 앞 '전체' 칩은 중복이라 생략
    return CHIPS.filter(function (c) { return c.key !== 'all'; }).map(function (c) {
      return '<button type="button" class="chip' + (activeChip === c.key ? ' on' : '') + '" data-chip="' + esc(c.key) + '">' +
        esc(chipLabel(c)) + ' <i>(' + c.count + ')</i></button>';
    }).join('');
  }
  function qlabel(q) { return q[lang] || q.th; }
  function quickHtml() {
    return QUICK.map(function (q) {
      return '<button type="button" class="qchip' + (activeQuick === q.key ? ' on' : '') + '" data-quick="' + q.key + '">' + esc(qlabel(q)) + '</button>';
    }).join('');
  }
  function downOf(p) {
    var m = /소재:\s*(.+)/.exec(p.descKo); m = (m ? m[1] : '').replace(/다운백[^,]*/g, '');
    if (!/솜털|다운|오리털|거위털/.test(m) || /폴리솜/.test(m)) return null;
    var body = m;
    var q = /솜털(?:\([^)]*\))?\s*(\d+)%/.exec(body) || /(?:오리털|거위털|다운)\s*(\d+)%/.exec(body);
    return { k: /거위/.test(body) ? 'goose' : (/오리|덕다운/.test(body) ? 'duck' : 'down'), pct: q ? +q[1] : 0 };
  }
  function downLabel(p) {
    if (!p.down) return '';
    var n = { goose: ['ขนอ่อนห่าน', '거위 솜털', 'Goose down'], duck: ['ขนอ่อนเป็ด', '오리 솜털', 'Duck down'], down: ['ขนอ่อน', '다운 솜털', 'Down'] }[p.down.k];
    return n[lang === 'ko' ? 1 : lang === 'en' ? 2 : 0] + (p.down.pct ? ' ' + p.down.pct + '%' : '');
  }
  function measLine(p) {
    if (!p.mChestTxt || !p.mLenTxt) return p.realSize || '';
    var lb = p.mKind === 'pants' ? L().measPants : L().measTop;
    return [lb[0].replace(/^가단\(가슴단면\)$/, '가슴').replace(/\s*\(.*\)/, '') + ' ' + p.mChestCm, lb[1] + ' ' + p.mLenCm].join(' / ') + ' cm';
  }
  function availCount() { return PRODUCTS.filter(function (p) { return !sold[p.code]; }).length; }
  function matchQuick(p, key) {
    if (key === 'all') return true;
    if (key === 'fit') return !!p.hasFit;
    if (key === 'down') return !!p.down;
    if (key === 'padding') return /패딩|다운|푸퍼|파카|puffer|down|padding|ดาวน์/.test(p.nameKo + ' ' + p.nameTh + ' ' + p.nameEn);
    /* 크롭·숏: 상의 총장 65cm 이하 (지원님 기준 '크롭(≤65cm)') 또는 이름에 크롭/숏 */
    if (key === 'crop') return (p.mKind === 'top' && p.mLenCm > 0 && p.mLenCm <= 65) || /크롭|숏/.test(p.nameKo + ' ' + p.nameEn);
    if (key === 'brown') return /브라운|아이보리|베이지|크림/.test(p.colorKo);
    if (key === 'bw') return /블랙|화이트/.test(p.colorKo);
    return true;
  }
  /* 착용 사진은 거울 테두리가 안 보이게 사람 쪽으로 당겨 보여 준다 */
  /* gallery 의 who(m 남 · k 아이 · w 여) = 피클이 만든 흰 배경 전신 사진. 거울 사진처럼 확대하지 않는다 */
  function fitCls(g) { var src = g.src; return g.who ? '' : /fit_m\//.test(src) ? ' class="cut m"' : /\/fit\/(?!C069)/.test(src) ? ' class="cut"' : ''; }
  function pickFitSrc(p) {
    for (var i = 0; i < p.gallery.length; i++) if (p.gallery[i].kind === 'fit') return p.gallery[i].src;
    return '';
  }
  /* 모델 사진 줄에는 여자 모델 착용 사진만 쓴다 */
  function womenFits(p) { return p.gallery.filter(function (g) { return g.kind === 'fit' && !/^[mk]$/.test(g.who) && !/fit_m\//.test(g.src); }); }
  /* ── 입어보기: 채널 주인 사진은 모두 같은 자리에서 찍혀, 사진만 바꾸면 옷이 갈아입혀진다 ── */
  var kind = 'all', KINDS = [['all', 'ทั้งหมด', '전체', 'All'], ['down', 'เสื้อขนเป็ด', '패딩', 'Puffers'], ['fleece', 'เสื้อขนฟู', '뽀글이', 'Fleece'], ['jacket', 'แจ็กเก็ต', '자켓', 'Jackets'], ['coat', 'โค้ท·หนัง', '코트·가죽', 'Coats'], ['vest', 'เสื้อกั๊ก', '조끼', 'Vests']];
  function dollOn() { return !!(window.Doll && window.Rack); }
  /* 한국 카톡샵과 같은 갈래 */
  function kindOf(p) { var n = p.nameKo; return /키즈|아동/.test(n) ? 'kid' : /조끼|베스트/.test(n) ? 'vest' : /코트|무스탕|가죽|스웨이드/.test(n) ? 'coat' : /플리스|후리스|보아|뽀글|양털|퍼 |밍크|셰르파/.test(n) ? 'fleece' : /패딩|다운|구스|퀼팅|누빔/.test(n) ? 'down' : 'jacket'; }
  /* 단추로 거를 때는 아이 옷도 옷 종류로만 본다(지원님 2027-01-02 : 남 · 여 · 아이 선택지 없이) */
  function kindF(p) { return kindOf({ nameKo: p.nameKo.replace(/키즈|아동/g, '') }); }
  function isKid(p) { return kindOf(p) === 'kid'; }
  function kindsHtml() {
    if (!window.ShopFun || !dollOn()) return ''; var k = kind, l = lang === 'ko' ? 2 : lang === 'en' ? 3 : 1, all; kind = 'all'; all = tryItems(); kind = k; if (all.length < 12) return '';
    return '<div class="kinds" role="group">' + KINDS.filter(function (x) { return x[0] === 'all' || all.some(function (p) { return kindF(p) === x[0]; }); }).map(function (x) { return '<button type="button" data-kind="' + x[0] + '" aria-pressed="' + (kind === x[0]) + '">' + esc(x[l]) + '</button>'; }).join('') + '</div>';
  }
  /* 태국샵 여자는 채널 주인이다. 사진을 그대로 쓰고 손대지 않는다. 주인 사진이 없는 옷만 한국샵 모델 사진을 같이 쓴다
     (지원님 2027-01-02 : "페북도 없는 사진들은 모델샷 공유해서 쓰자"). 그래도 입은 사진이 없는 옷은 사람 없이 매장에 크게 걸어 보여 준다 */
  function hungHtml(p) { return Rack.big(p, p.brand + ' ' + pname(p)); }
  function dollHtml(p) { if (!Doll.kid(p)) return hungHtml(p);   /* 오려 붙인 모델은 어느 샵에서도 안 쓴다 */ return Doll.svg(p, 'k', p.brand + ' ' + pname(p), 1); }
  function cash(p) { return '₩' + fmt(p.price); }
  /* 입은 모습 한 겹 : 사진이 있으면 사진, 없으면 매장에 선 종이인형 */
  function layerHtml(p) { var f = ownerFit(p); return f ? '<img fetchpriority="high" class="room-i' + fitKind(p, f) + ' on" src="' + f + '" alt="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '" width="823" height="1000">' : '<div class="room-i dl on">' + dollHtml(p) + '</div>'; }
  var krFit = {};
  var tryCode = '', sex = 'w';   /* w 여자(태국샵은 채널 주인) · m 남자 · k 키즈 */
  /* 단추 셋 : 여자 · 남자 · 키즈(남녀를 안 나눈다). 그 모델이 입은 사진이 있는 옷이 앞, 아직 사진이 없는 옷은 여자 · 남자 뒤쪽에 걸어 둔다.
     다른 모델만 입은 옷은 그 모델 단추에서 나온다 */
  /* 첫 화면 하루 로테이션(지원님 2027-01-02 "지금 상품 내에서 하루 정도씩 로테이션") : 한국 시각 자정마다 앞줄 6벌이 다음 옷으로 바뀐다.
     첫날(frontFrom)은 list.json 의 front 부터, 그 뒤로는 파는 옷 전체를 골고루 섞은 순서로 돌고 끝나면 처음으로. 팔린 옷은 빠지고 새 옷은 저절로 끼어든다 */
  function frontCodes(a) {
    if (!krFit.frontFrom) return [];
    var N = 6, want = krFit.front || [], h = function (c) { var n = 7; c.split('').forEach(function (x) { n = (Math.imul(n ^ x.charCodeAt(0), 16777619)) >>> 0; }); n = Math.imul(n ^ (n >>> 15), 2246822507); n = Math.imul(n ^ (n >>> 13), 3266489909); return (n ^ (n >>> 16)) >>> 0; };
    var rank = function (p) { var i = want.indexOf(p.code); return i < 0 ? 100 + h(p.code) : i; };
    var all = a.slice().sort(function (x, y) { return rank(x) - rank(y); });
    var day = Math.max(0, Math.floor((Date.now() - Date.parse(krFit.frontFrom + 'T00:00:00+09:00')) / 864e5)), n = all.length ? day % Math.ceil(all.length / N) * N : 0;
    return all.slice(n, n + N);
  }
  function tryItems() {
    var live = PICK_CODES.map(function (c) { return BY_CODE[c]; }).concat(PRODUCTS).filter(function (p, i, a) { return p && a.indexOf(p) === i && !sold[p.code] && isKid(p) === (sex === 'k'); });
    var a = live.filter(ownerFit);
    if (!window.ShopFun) return a;
    a = ShopFun.daily(a, PRODUCTS);
    var up = function (f) { a = a.filter(f).concat(a.filter(function (p) { return !f(p); })); };
    if (KR) up(function (p) { return /\/?fit\//.test(ownerFit(p)); });
    if (!KR && sex === 'w') up(function (p) { return ownerFit(p) !== shared(p); });   /* 태국샵은 채널 주인 사진이 먼저 */
    if (sex === 'w') { var fr = frontCodes(a); if (fr.length) a = fr.concat(a.filter(function (p) { return fr.indexOf(p) < 0; })); else if (KR) up(function (p) { return p.code === krFit.first; }); }
    if (dollOn()) a = a.concat(ShopFun.daily(live.filter(function (p) { return a.indexOf(p) < 0 && (sex === 'k' || !fitOf(p, sex === 'w' ? 'm' : 'w')) && Doll.has(p) && Rack.has(p); }), PRODUCTS));
    if (kind !== 'all' && a.some(function (p) { return kindF(p) === kind; })) a = a.filter(function (p) { return kindF(p) === kind; }); else kind = 'all';
    return a;
  }
  /* 다른 데서 찍은 사진(C069 · C025 · B015)은 자리가 안 맞아 여기서만 뺀다. 상세에는 그대로 나온다 */
  function fitOf(p, x) {
    if (isKid(p) || x === 'k') return isKid(p) && p.fitK || '';   /* 아이 옷 : 아이 모델 사진(who k) */
    /* 한국샵 : 한국 모델이 입은 사진(img/fit_kr)만 쓴다. 목록은 img/fit_kr/list.json = {"w":[품번],"m":[품번]}. 오려 붙인 모델은 쓰지 않는다 */
    if (KR) return (krFit[x] || []).indexOf(p.code) < 0 ? ((krFit.hold || []).indexOf(p.code) >= 0 ? '' : (x === 'm' ? p.fitM : p.fitW) || '') : ROOT + 'img/fit_kr/' + x + '/' + encodeURIComponent(p.code) + '.jpg';
    var f = /^(C069|C025|B015)$/.test(p.code) ? null : p.gallery.filter(function (g) { return g.kind === 'fit' && !g.who && /fit_m\//.test(g.src) === (x === 'm'); })[0] || (x === 'm' ? p.gallery.filter(function (g) { return g.who === 'm'; })[0] : null);
    return f ? f.src : x === 'w' ? shared(p) : '';
  }
  /* 두 샵이 같이 쓰는 여자 모델 사진 */
  function shared(p) { return (krFit.hold || []).indexOf(p.code) >= 0 || mirror(p) ? '' : (krFit.w || []).indexOf(p.code) >= 0 ? ROOT + 'img/fit_kr/w/' + encodeURIComponent(p.code) + '.jpg' : p.fitW || ''; }
  function ownerFit(p) { return fitOf(p, sex); }
  /* 사진마다 찍은 자리가 달라 당기는 정도가 다르다 : kd 아이 · mm 남자 거울 · ms 남자 흰 배경 · wm 한국 여자 거울 */
  function fitKind(p, f) { return f === p.fitK ? ' kd' : /\/?fit_m\//.test(f) && !(p.fitMs && f === p.fitM) ? ' mm' : /fit_kr\//.test(f) ? '' : f === p.fitM ? ' ms' : f === p.fitW ? (/^P/.test(p.code) ? ' pt' : mirror(p) ? ' wm' : ' ws') : ''; }
  /* 어두운 거울 사진(지원님 "사납다"). 새 사진이 오면 list.json 의 mirror 에서 품번을 뺀다 */
  function mirror(p) { return (krFit.mirror || []).indexOf(p.code) >= 0; }
  function hasSex(x) { return x === 'w' || PRODUCTS.some(function (p) { return !sold[p.code] && isKid(p) === (x === 'k') && fitOf(p, x); }); }
  function sexHtml() {
    var v = [['w', L().sexW], ['m', L().sexM], ['k', L().sexK]].filter(function (x) { return hasSex(x[0]); }); if (v.length < 2) return '';
    return '<div class="sex" role="group" aria-label="' + esc(L().sexLabel) + '">' + v.map(function (x) {
      return '<button type="button" data-sex="' + x[0] + '" aria-pressed="' + (sex === x[0]) + '">' + esc(x[1]) + '</button>';
    }).join('') + '</div>';
  }
  /* 단추마다 마지막에 입은 옷을 기억한다 → 키즈를 보다 여자 · 남자를 누르면 보던 어른 옷으로 바로 돌아온다 */
  var lastTry = {};
  function setSex(x) {
    if (x === sex || (window.ShopFun && ShopFun.busy())) return;
    lastTry[sex] = tryCode; var was = BY_CODE[tryCode]; sex = x; kind = 'all';
    tryCode = lastTry[x] || (was && !isKid(was) && fitOf(was, x) ? was.code : '');
    viewEl.querySelector('.picks').outerHTML = pickHtml();
    bindHomePicks();
    var sc = viewEl.querySelector('.picks-scroll'), on = viewEl.querySelector('.hang.on');
    if (sc && on) sc.scrollLeft = midOf(sc, on);
  }
  function tagHtml(p) {
    return '<div class="tag-t"><b>' + esc(p.brand) + '</b><span>' + esc(pname(p)) + '</span><em>' + esc(L().size) + ' ' + esc(p.size) + (p.down ? ' · ' + esc(downLabel(p)) : '') + '</em></div>' +
      '<div class="tag-p">' + priceHtml(p) + '</div>' +
      '<button type="button" class="tag-go" data-open="' + p.code + '">' + esc(L().trySee) + '</button>';
  }
  function pickHtml() {
    if (!hasSex(sex)) sex = 'w';
    var items = tryItems();
    if (!items.length) return '<section class="picks" hidden></section>';
    var cur = items.filter(function (p) { return p.code === tryCode; })[0] || items[0];
    tryCode = cur.code;
    return '<section class="picks" aria-label="' + esc(L().tryHead) + '">' +
      '<div class="room' + (KR ? ' full krp' : '') + '" id="room">' + layerHtml(cur) + '</div>' + sexHtml() + (window.ShopFun && items.length > 3 ? ShopFun.randHtml(lang) : '') +
      '<div class="tag" id="tag" aria-live="polite">' + tagHtml(cur) + '</div>' +
      '<h1>' + esc(L().tryHead) + '</h1>' +
      kindsHtml() + (window.Rack && Rack.html(items, cur, { data: 'data-try', cls: 'picks-scroll', name: pname, price: cash }) || '<div class="picks-scroll"><div class="rail">' + items.map(function (p) {
        return '<button type="button" class="hang' + (p === cur ? ' on' : '') + '" data-try="' + p.code + '" aria-pressed="' + (p === cur) + '" aria-label="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '"><img src="' + p.img + '" alt="" loading="lazy" width="825" height="1100"></button>';
      }).join('') + '</div></div>') + '</section>';
  }
  /* 그 옷을 행거 가운데로 (행거를 줄여 그려도 맞게, 보이는 자리로 잰다) */
  function midOf(sc, b) { var r = b.getBoundingClientRect(), s = sc.getBoundingClientRect(); return sc.scrollLeft + r.left - s.left - (s.width - r.width) / 2; }
  function wear(code) {
    var p = BY_CODE[code], room = $('room'), tag = $('tag');
    if (!p || !room || code === tryCode) return;
    tryCode = code;
    viewEl.querySelectorAll('[data-try]').forEach(function (b) {
      var on = b.dataset.try === code;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
      if (on) {
        var sc = viewEl.querySelector('.picks-scroll');
        sc.scrollTo({ left: midOf(sc, b), behavior: 'smooth' });
      }
    });
    tag.innerHTML = tagHtml(p);
    tag.querySelector('[data-open]').addEventListener('click', onOpenClick);
    var fs = ownerFit(p), im = fs ? new Image() : document.createElement('div');
    im.className = fs ? 'room-i' + fitKind(p, fs) : 'room-i dl'; if (fs) im.alt = p.code + ' ' + p.brand + ' ' + pname(p); else im.innerHTML = dollHtml(p);
    im.onload = function () {
      if (tryCode !== code) return;
      room.appendChild(im); void im.offsetWidth; im.classList.add('on');
      setTimeout(function () { while (room.children.length > 1 && room.lastChild === im) room.removeChild(room.firstChild); }, 320);
    };
    if (fs) im.src = fs; else im.onload();
  }
  /* 재미 기능(fun.js)에 넘겨 주는 것 */
  function funCtx() { return { lang: lang, list: PRODUCTS, by: BY_CODE, sold: sold, esc: esc, name: pname, price: priceHtml, cash: cash, open: openDetail, kr: KR, root: ROOT, kind: kindOf }; }
  /* 1 입어 보기 · 2 톡으로 찾기 · 3 오늘의 전단. 사장모드에서는 품절 · 가격을 고치기 쉬운 1번만 쓴다 */
  var page = 1; try { page = +localStorage.getItem('dts_page' + (KR ? '_kr' : '')) || 1; } catch (e) {} if (page < 1 || page > 3) page = 1;
  function pageNow() { return adminMode || !window.Pages ? 1 : page; }
  function pageCtx() { var x = funCtx(); x.list = PRODUCTS.filter(function (p) { return !sold[p.code]; }); return x; }
  function tabsHtml() { if (!window.Pages || adminMode) return ''; return '<nav class="pgs">' + Pages.tabs(pageCtx()).map(function (t, i) { return '<button type="button" data-page="' + (i + 1) + '"' + (i + 1 === page ? ' aria-current="page"' : '') + '>' + esc(t) + '</button>'; }).join('') + '</nav>'; }
  function wearStep(d) {
    if (window.ShopFun && ShopFun.busy()) return;
    var it = tryItems(), i = it.map(function (p) { return p.code; }).indexOf(tryCode);
    if (it.length) wear(it[(i + d + it.length) % it.length].code);
  }
  /* 스타일 바로가기: 누르면 아래 목록이 걸러지고 그 자리로 내려간다 */
  function tilesHtml() {
    var used = {};
    return '<section class="tiles"><h2>' + esc(L().shopBy) + '</h2><div class="tilegrid">' + ['down', 'crop', 'brown', 'bw'].map(function (k) {
      var q = QUICK.filter(function (x) { return x.key === k; })[0];
      var list = PRODUCTS.filter(function (p) { return !sold[p.code] && matchQuick(p, k); });
      var p = list.filter(function (x) { return !used[x.code]; })[0] || list[0];
      if (!p) return '';
      used[p.code] = 1;
      return '<button type="button" class="tile" data-tile="' + k + '"><span>' + (k === 'crop' ? esc(L().tCrop) : qlabel(q).split('·').map(esc).join('·<wbr>')) + '</span><img src="' + p.img + '" alt="" loading="lazy" width="825" height="1100"></button>';
    }).join('') + '</div></section>';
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
      if (soldOnly && !sold[p.code]) return false;
      if (activeChip !== 'all' && p.group !== activeChip) return false;
      if (!matchQuick(p, activeQuick)) return false;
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
      var busy = !!adm.busy[p.code];
      var btn;
      if (adminMode) {
        /* v13 사장모드: 카드 하단 버튼이 품절 처리/판매중 복구로 전환 */
        btn = isSold
          ? '<button type="button" class="padd admback" data-adm-toggle="' + p.code + '" data-act="back"' + (busy ? ' disabled' : '') + '>판매중 복구 · เปิดขาย</button>'
          : '<button type="button" class="padd admsell" data-adm-toggle="' + p.code + '" data-act="sell"' + (busy ? ' disabled' : '') + '>품절 처리 · ขายแล้ว</button>';
      } else {
        btn = isSold
          ? '<button type="button" class="padd soldb" disabled>' + esc(L().sold) + '</button>'
          : inCart
            ? '<button type="button" class="padd in" data-add="' + p.code + '">' + esc(L().inCart) + '</button>'
            : '<button type="button" class="padd" data-add="' + p.code + '">' + esc(L().add) + '</button>';
      }
      /* v13 사장모드: 사진 오른쪽 아래 원탭 품절 체크박스(28×28) — 판매중=흰 박스, 품절=빨간 ✓ */
      var chk = adminMode
        ? '<button type="button" class="pchk' + (isSold ? ' on' : '') + '" data-adm-toggle="' + p.code + '" data-act="' + (isSold ? 'back' : 'sell') + '" role="checkbox" aria-checked="' + (isSold ? 'true' : 'false') + '" aria-label="' + esc((isSold ? '판매중 복구 ' : '품절 처리 ') + p.code) + '"' + (busy ? ' disabled' : '') + '>' + SVG.checkW + '</button>'
        : '';
      return '<article class="card' + (isSold ? ' sold' : '') + (adminMode ? ' admcard' : '') + '" data-code="' + p.code + '">' +
        '<div class="pimg" data-open="' + p.code + '" role="button" tabindex="0" aria-label="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '">' +
          '<img src="' + p.img + '" data-fb="' + esc(p.imageUrl) + '" alt="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '" loading="lazy" width="825" height="1100">' +
          (p.hasFit && !isSold ? '<span class="pfit">' + esc(L().fitBadge) + '</span>' : '') +
          (isSold ? '<span class="psold">' + esc(L().sold) + '</span>' : '') +
          chk +
        '</div>' +
        '<div class="pinfo">' +
          '<div class="pname" data-open="' + p.code + '"><b>' + esc(p.brand) + '</b><span>' + esc(pname(p)) + '</span></div>' +
          '<div class="pmeta"><span>' + esc(p.size) + '</span><span>' + esc(measLine(p)) + '</span></div>' +
          (p.down ? '<div class="pdown">' + esc(downLabel(p)) + '</div>' : '') +
          (adminMode ? '<button type="button" class="pprice pedit" data-adm-price="' + p.code + '">' + priceHtml(p) + '<em>수정</em></button>' : '<div class="pprice">' + priceHtml(p) + '</div>') +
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
      '<div class="l2">' + '₩' + fmt(t.krw) + '</div></div>' +
      '<span class="go">' + esc(L().orderGo) + SVG.arrow + '</span></button></div>';
  }
  function updateHomeGrid() {
    var grid = $('grid');
    if (!grid) {
      if (currentView.name !== 'home' || pageNow() === 1) return;
      if (Pages.fresh()) { renderHome(); return; }
      Pages.refresh(pageCtx());
      var s2 = $('scr-home'), c2 = $('cartwrap'), h2 = viewEl.querySelector('.cartbtn b');
      if (s2) s2.classList.toggle('has-cart', cart.length > 0);
      if (c2) { c2.innerHTML = cartBarHtml(); c2.querySelectorAll('[data-go="cart"]').forEach(function (b) { b.addEventListener('click', onGoCart); }); }
      if (h2) h2.textContent = cart.length;
      return;
    }
    grid.innerHTML = cardsHtml(filteredProducts());
    /* 오늘의 픽도 품절 상태를 같이 그린다 (스크롤 위치는 유지) */
    var ps = viewEl.querySelector('.picks-scroll');
    var psx = ps ? ps.scrollLeft : 0;
    var picks = viewEl.querySelector('.picks');
    if (picks) { picks.outerHTML = pickHtml(); bindHomePicks(); }
    var ns = viewEl.querySelector('.picks-scroll');
    if (ns && psx) ns.scrollLeft = psx;
    var scr = $('scr-home');
    if (scr) scr.classList.toggle('has-cart', cart.length > 0);
    var cw = $('cartwrap');
    if (cw) cw.innerHTML = cartBarHtml();
    var an = $('availN');
    if (an) an.textContent = L().left(availCount());
    var hc = viewEl.querySelector('.cartbtn b');
    if (hc) hc.textContent = cart.length;
    var sc = $('admSoldChip');
    if (sc) sc.textContent = '품절만 (' + admSoldCount() + ')';
    bindGrid();
    if (window.ShopFun) ShopFun.refresh(funCtx());
    paintNotice();
  }
  function bindHomePicks() {
    viewEl.querySelectorAll('[data-try]').forEach(function (b) { b.addEventListener('click', function () { if (window.Rack) Rack.fly(b, $('room'), function () { wear(b.dataset.try); }); else wear(b.dataset.try); }); });
    viewEl.querySelectorAll('[data-sex]').forEach(function (b) { b.addEventListener('click', function () { setSex(b.dataset.sex); }); });
    var go = viewEl.querySelector('#tag [data-open]');
    if (go) go.addEventListener('click', onOpenClick);
    if (window.Rack) Rack.sway(viewEl.querySelector('.picks-scroll'));
    viewEl.querySelectorAll('[data-kind]').forEach(function (b) { b.addEventListener('click', function () { var ks = viewEl.querySelector('.kinds'), x = ks ? ks.scrollLeft : 0; kind = b.dataset.kind; viewEl.querySelector('.picks').outerHTML = pickHtml(); bindHomePicks(); ks = viewEl.querySelector('.kinds'); if (ks) ks.scrollLeft = x; }); });
    var rd = $('rand');
    if (rd) rd.addEventListener('click', function () { ShopFun.spin(tryItems().filter(function (p) { return ownerFit(p) || KR; }).map(function (p) { return p.code; }), tryCode, function (c) { return ownerFit(BY_CODE[c]) || ROOT + 'doll/wear/' + encodeURIComponent(c) + '.webp'; }, function (c) { return layerHtml(BY_CODE[c]); }, wear); });
    var room = $('room'), x0 = null, y0 = 0;
    if (room) {
      room.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
      room.addEventListener('pointerup', function (e) {
        if (x0 === null) return;
        var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) wearStep(dx < 0 ? 1 : -1);
        else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) openDetail(tryCode);
      });
      room.addEventListener('pointercancel', function () { x0 = null; });
    }
  }
  function bindGrid() {
    var grid = $('grid');
    if (grid) {
      grid.querySelectorAll('[data-open]').forEach(function (b) { b.addEventListener('click', onOpenClick); });
      grid.querySelectorAll('[data-add]').forEach(function (b) { b.addEventListener('click', onAddClick); });
      grid.querySelectorAll('[data-adm-price]').forEach(function (b) { b.addEventListener('click', function (ev) { ev.stopPropagation(); openPriceBox(b.dataset.admPrice); }); });
      grid.querySelectorAll('[data-adm-toggle]').forEach(function (b) { b.addEventListener('click', onAdmToggleClick); });
    }
    var cw = $('cartwrap');
    if (cw) cw.querySelectorAll('[data-go="cart"]').forEach(function (b) { b.addEventListener('click', onGoCart); });
  }
  /* v14 한국 전용 모드 하단 사업자 정보 */
  function krFooterHtml() {
    return '<footer class="krfoot">' +
      '<div class="kf-b">드림DREAM STUDIO VINTAGE</div>' +
      '<div class="kf-l">사업자 557-16-02316 · 통신판매업 2025-경기송탄-0003</div>' +
      '<div class="kf-l">경기도 평택시 목천로 74-24 1층 (12:00~19:00, 월·화 휴무)</div>' +
    '</footer>';
  }
  function noticeHtml(extra) { return '<p class="noticebar' + (extra ? ' ' + extra : '') + '">' + esc(L().notice) + '</p>'; }
  function measRows(p) {
    var r = [[L().size, esc(p.size), '']], lb = p.mKind === 'pants' ? L().measPants : L().measTop;
    if (p.mChestTxt && p.mLenTxt) { r.push([lb[0], esc(p.mChestCm) + ' cm', esc(p.mChestIn) + ' inch']); r.push([lb[1], esc(p.mLenCm) + ' cm', esc(p.mLenIn) + ' inch']); }
    else if (p.realSize) r.push([L().real, esc(p.realSize), '']);
    return r.map(function (x) { return '<div><span>' + esc(x[0]) + '</span><b>' + x[1] + '</b><i>' + x[2] + '</i></div>'; }).join('');
  }
  /* 설명 첫 묶음(품번·소재·컨디션)은 표로, 나머지는 글로. 사이즈·실측 줄은 위 실측표와 겹쳐 뺀다 */
  function descHtml(p) {
    var t = String(pdesc(p) || '').split(/\n\s*\n/), lb = p.mKind === 'pants' ? L().measPants : L().measTop;
    var rows = t[0].split('\n').map(function (l) { var i = l.indexOf(':'); return i < 0 ? ['', l] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; })
      .filter(function (r) { return r[1] && !(p.mChestTxt && (r[0] === lb[0] || r[0] === lb[1] || /^(가단|총장|อก|ยาว|Chest|Length|허리|Waist|รอบเอว)/.test(r[0]))); })
      .map(function (r, i) { return i === 0 ? [r[0], r[1].split(' · ')[0]] : r; });
    return '<dl class="dl">' + rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (t.slice(1).join('\n\n').trim() ? '<div class="ddesc">' + esc(t.slice(1).join('\n\n').trim()) + '</div>' : '');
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
    var pg = pageNow();
    viewEl.innerHTML =
      '<section class="screen s1' + (adminMode ? '' : ' home') + ' pg' + pg + (cart.length ? ' has-cart' : '') + (adminMode ? ' has-adm' : '') + '" id="scr-home">' +
        '<header class="hd">' +
          (KR ? '<div class="brand"><div class="b-th">Dream Studio</div><div class="b-en">드림스튜디오빈티지</div></div>' : '<div class="brand"><div class="b-th">ดรีมห้องเสื้อ</div><div class="b-en">Dream Studio Vintage</div></div>') +
          '<div class="hd-r">' + (KR ? '' : langToggleHtml()) + headerLockHtml() + headerCartHtml() + '</div>' +
        '</header>' +
        adminBarHtml() + tabsHtml() +
        (pg > 1 ? Pages.html(pageCtx(), pg) + noticeHtml('') :
        pickHtml() +
        tilesHtml() +
        (window.ShopFun && !adminMode ? ShopFun.html(funCtx()) : '') +
        '<div class="allhead" id="all"><h2>' + esc(L().allHead) + '</h2><p id="availN">' + esc(L().left(availCount())) + '</p></div>' +
        '<div class="search">' + SVG.search +
          '<input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + esc(L().searchPh) + '" aria-label="' + esc(L().searchPh) + '" value="' + esc(query) + '">' +
        '</div>' +
        '<div class="qwrap"><div class="qchips" id="qchips">' + quickHtml() + '</div></div>' +
        '<div class="chipwrap"><div class="chips" id="chips">' + chipsHtml() + '</div></div>' +
        noticeHtml('') +
        '<div class="gridwrap"><div class="grid" id="grid">' + cardsHtml(filteredProducts()) + '</div></div>') +
        (pg > 1 && KR ? krFooterHtml() : '') +
        '<div id="cartwrap">' + cartBarHtml() + '</div>' +
        (KR && pg === 1 ? krFooterHtml() : '') +
      '</section>';

    viewEl.querySelectorAll('[data-page]').forEach(function (b) { b.addEventListener('click', function () { page = +b.dataset.page; try { localStorage.setItem('dts_page' + (KR ? '_kr' : ''), page); } catch (e) {} renderHome(); paintNotice(); window.scrollTo(0, 0); }); });
    if (pg > 1) {
      Pages.bind(viewEl, pageCtx());
      var b2 = viewEl.querySelector('.brand'); if (b2) b2.addEventListener('click', onBrandTap);
      bindCommon(); return;
    }
    var q = $('q');
    q.addEventListener('input', function () { query = q.value; updateHomeGrid(); });

    var admChip = $('admSoldChip');
    if (admChip) admChip.addEventListener('click', function () {
      soldOnly = !soldOnly;
      admChip.classList.toggle('on', soldOnly);
      admChip.setAttribute('aria-pressed', soldOnly ? 'true' : 'false');
      updateHomeGrid();
    });
    var admExit = $('admExit');
    if (admExit) admExit.addEventListener('click', exitAdminMode);

    viewEl.querySelectorAll('[data-chip]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeChip = b.dataset.chip;
        viewEl.querySelectorAll('[data-chip]').forEach(function (x) { x.classList.toggle('on', x.dataset.chip === activeChip); });
        var chipwrap = viewEl.querySelector('.chipwrap');
        if (chipwrap) b.scrollIntoView({ inline: 'center', block: 'nearest' });
        updateHomeGrid();
      });
    });
    viewEl.querySelectorAll('[data-quick]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeQuick = b.dataset.quick;
        /* 브랜드 챁 줄에는 이제 '전체'가 없다 — 퀵 줄의 '전체'가 모든 필터를 함께 해제 */
        if (activeQuick === 'all') activeChip = 'all';
        viewEl.querySelectorAll('[data-quick]').forEach(function (x) { x.classList.toggle('on', x.dataset.quick === activeQuick); });
        viewEl.querySelectorAll('[data-chip]').forEach(function (x) { x.classList.toggle('on', x.dataset.chip === activeChip); });
        var qwrap = viewEl.querySelector('.qwrap');
        if (qwrap) b.scrollIntoView({ inline: 'center', block: 'nearest' });
        updateHomeGrid();
      });
    });
    viewEl.querySelectorAll('[data-tile]').forEach(function (b) {
      b.addEventListener('click', function () {
        var q = viewEl.querySelector('[data-quick="' + b.dataset.tile + '"]');
        if (q) q.click();
        window.scrollTo({ top: $('all').getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
      });
    });
    bindHomePicks();
    if (window.ShopFun) ShopFun.bind(funCtx());
    var br = viewEl.querySelector('.brand');
    if (br) br.addEventListener('click', onBrandTap);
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
    detailSoldSnap = isSold;
    var fitIdx = -1;
    for (var i = 0; i < gal.length; i++) if (gal[i].kind === 'fit') { fitIdx = i; break; }
    var showLook = fitIdx >= 0 && galleryIdx !== fitIdx;
    var addBtn;
    if (adminMode) {
      /* v13 사장모드: 상세 하단 CTA도 품절 처리/판매중 복구로 전환 */
      var busyD = !!adm.busy[code];
      addBtn = isSold
        ? '<button type="button" class="bigadd admback" data-adm-toggle="' + code + '" data-act="back"' + (busyD ? ' disabled' : '') + '>판매중 복구 · เปิดขาย</button>'
        : '<button type="button" class="bigadd admsell" data-adm-toggle="' + code + '" data-act="sell"' + (busyD ? ' disabled' : '') + '>품절 처리 · ขายแล้ว</button>';
    } else {
      addBtn = isSold
        ? '<button type="button" class="bigadd soldb" disabled>' + esc(L().sold) + '</button>'
        : inCart
          ? '<button type="button" class="bigadd in" data-add="' + code + '">' + SVG.check + esc(L().inCart) + '</button>'
          : '<button type="button" class="bigadd" data-add="' + code + '">' + SVG.plus + esc(L().add) + '</button>';
    }

    viewEl.innerHTML =
      '<section class="screen s2" id="scr-detail">' +
        '<div class="appbar">' +
          '<button type="button" class="iconbtn" data-back aria-label="' + esc(L().back) + '">' + SVG.back + '</button>' +
          '<div class="atitle' + (lang === 'th' ? ' tha' : '') + '">' + esc(L().detail) + '</div>' +
          '<button type="button" class="mini-cart" data-go="cart" aria-label="' + esc(L().cart) + '">' + esc(L().cart) + ' <b>' + cart.length + '</b></button>' +
        '</div>' +
        '<div class="photo' + (isSold ? ' sold' : '') + '" id="photo" role="button" tabindex="0" aria-label="' + esc(p.code) + '">' +
          '<img id="mainimg" fetchpriority="high"' + fitCls(g) + ' src="' + g.src + '" data-fb="' + (gal.length === 1 ? esc(p.imageUrl) : '') + '" alt="' + esc(p.code + ' ' + p.brand + ' ' + pname(p)) + '">' +
          '<span class="ov code">' + esc(p.code) + '</span>' +
          (gal.length > 1 ? '<span class="ov slide">' + (galleryIdx + 1) + '<i>/</i>' + gal.length + '</span>' : '') +
          (isSold ? '<span class="ov sold">' + esc(L().sold) + '</span>' : '') +
          (showLook ? '<div class="lookcard" data-idx="' + fitIdx + '" role="button" tabindex="0"><img fetchpriority="low"' + fitCls(gal[fitIdx]) + ' src="' + gal[fitIdx].src + '" alt="' + esc(L().tryOn) + '"><span class="lt">' + esc(L().tryOn) + '</span></div>' : '') +
        '</div>' +
        (gal.length > 1 ? '<div class="thumbwrap"><div class="thumbs">' + gal.map(function (gg, i) {
          return '<div class="th' + (i === galleryIdx ? ' on' : '') + (gg.kind === 'fit' ? ' fit' : '') + '" data-idx="' + i + '" role="button" tabindex="0" aria-label="' + (i + 1) + '"><img fetchpriority="low"' + fitCls(gg) + ' src="' + gg.src + '" loading="lazy" alt=""></div>';
        }).join('') + '</div></div>' : '') +
        '<div class="dinfo">' +
          '<div class="dbrand">' + esc(p.brand) + '</div>' +
          '<h1 class="dname">' + esc(pname(p)) + '</h1>' +
          '<div class="dprice"><b class="krw">₩' + fmt(p.price) + '</b>' + (KR ? '' : '<b class="thb">฿' + fmt(p.thb) + '</b>') + '</div>' +
          (adminMode ? '<button type="button" class="pedit dedit" data-adm-price="' + p.code + '"><em>가격 수정</em></button>' : '') +
          '<button type="button" class="dshare" id="dshare">' + shareTx(0) + '</button>' +
          (p.down ? '<div class="ddown"><span>' + esc(L().downBig) + '</span><b>' + esc(downLabel(p)) + '</b><em>' + esc(L().downNote) + '</em></div>' : '') +
          '<h2>' + esc(L().measTitle) + '</h2><div class="dspecs">' + measRows(p) + '</div>' +
          '<h2>' + esc(L().infoTitle) + '</h2>' + descHtml(p) +
          noticeHtml('') +
        '</div>' +
        '<div class="dbar">' +
          '<div class="dp"><div class="k">₩' + fmt(p.price) + '</div>' + (KR ? '' : '<div class="t">฿' + fmt(p.thb) + '</div>') + '</div>' +
          addBtn +
        '</div>' +
      '</section>';

    $('dshare').addEventListener('click', function () { shareItem(p); });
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
      var prText = KR
        ? (pname(p) + ' (' + p.sizeMsg + ') — ₩' + fmt(p.price))
        : (pname(p) + ' (' + p.sizeMsg + ') — ₩' + fmt(p.price) + ' / ฿' + fmt(p.thb));
      blocks.push('<span class="ln it">' + esc(it) + '</span>');
      blocks.push('<span class="ln pr">' + esc(pname(p)) + ' (' + esc(p.sizeMsg) + ') — ₩' + fmt(p.price) + (KR ? '' : ' / <b>฿' + fmt(p.thb) + '</b>') + '</span>');
      textLines.push(it);
      textLines.push('   ' + prText);
    });
    var prefix = l.orderTotalPrefix(cart.length);
    blocks.push('<span class="ln tot">' + esc(prefix) + '₩' + fmt(t.krw) + (KR ? '' : ' / <span>฿' + fmt(t.thb) + '</span>') + '</span>');
    textLines.push(prefix + '₩' + fmt(t.krw) + (KR ? '' : ' / ฿' + fmt(t.thb)));
    return { html: blocks.join(''), text: textLines.join('\n'), krw: t.krw, thb: t.thb };
  }

  function paySectionHtml() {
    var l = L();
    /* v14 한국 전용 모드: 카카오뱅크 계좌 카드만 (카시콘은행·QR 숨김) */
    var pays = KR ? PAY.filter(function (a) { return a.key === 'kakao'; }) : PAY;
    var cards = pays.map(function (a) {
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
      '<div class="payhead"><span class="pt">' + esc(l.payTitle) + '</span></div>' +
      '<div class="paycards">' + cards + '</div>' +
    '</div>';
  }
  function qrModalHtml() {
    if (KR) return '';          /* v14 한국 전용 모드: 카시콘 QR 모달 없음 */
    var l = L();
    return '<div class="qr-modal" id="qrModal" hidden role="dialog" aria-modal="true" aria-label="' + esc(l.qrAlt) + '">' +
      '<button type="button" class="qm-close" data-qr-close aria-label="' + esc(l.closeLabel) + '">' + SVG.close + '</button>' +
      '<img src="' + ROOT + 'img/kbank_qr.jpg" width="1200" height="800" alt="' + esc(l.qrAlt) + '">' +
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
            '<div class="cprice">₩' + fmt(p.price) + (KR ? '' : '<i>/</i><b>฿' + fmt(p.thb) + '</b>') + '</div>' +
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
          '<div class="sv">₩' + fmt(parts.krw) + (KR ? '' : '<i>/</i><span class="thb">฿' + fmt(parts.thb) + '</span>') + '</div>' +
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
          (KR
            ? '<button type="button" class="cta cta-kakao" id="ctaKakao">' + esc(l.ctaKakao) + '</button>'
            : '<div class="cta2">' +
                '<button type="button" class="cta cta-ms" id="ctaMs">' + SVG.messengerBlue + '<span>' + esc(l.ctaMs) + '</span></button>' +
                '<button type="button" class="cta cta-fb" id="ctaFb">' + SVG.facebook + '<span>' + esc(l.ctaFbBtn) + '</span></button>' +
              '</div>') +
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
    /* v14 한국 전용 모드: 주문 메시지 복사 → 카카오톡 채널 1:1 채팅 열기 */
    var ctaKakao = $('ctaKakao');
    if (ctaKakao) ctaKakao.addEventListener('click', function () {
      var msg = orderParts().text;
      copyAndOpen(msg, KAKAO_CHAT);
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

  /* 링크 보내기 : 받는 사람에게 그 옷 사진이 뜨는 주소(한국 s/품번 · 태국 t/품번, tools/make_links.py 가 만든다) */
  function shareTx(i) { return ({ ko: ['링크 보내기', '링크를 복사했어요', '복사하지 못했어요'], en: ['Share link', 'Link copied', 'Could not copy the link'] }[lang] || ['ส่งลิงก์', 'คัดลอกลิงก์แล้ว', 'คัดลอกลิงก์ไม่สำเร็จ'])[i]; }
  function shareItem(p) {
    var url = new URL(ROOT + (KR ? 's/' : 't/') + encodeURIComponent(p.code) + '.html', location.href.split(/[?#]/)[0]).href;
    var copy = function () { copyText(url).then(function (ok) { showToast(shareTx(ok ? 1 : 2)); }); };
    if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ title: p.brand + ' ' + pname(p), url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
    else copy();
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
    viewEl.querySelectorAll('[data-lock]').forEach(function (b) {
      b.addEventListener('click', function () { if (adminMode) exitAdminMode(); else openPinModal(); });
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
    viewEl.querySelectorAll('[data-adm-price]').forEach(function (b) { b.addEventListener('click', function (ev) { ev.stopPropagation(); openPriceBox(b.dataset.admPrice); }); });
    viewEl.querySelectorAll('[data-adm-notice]').forEach(function (b) { b.addEventListener('click', openNoticeBox); });
    viewEl.querySelectorAll('[data-adm-toggle]').forEach(function (b) { b.addEventListener('click', onAdmToggleClick); });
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
    if (KR) return;                 /* 한국 전용 모드: 언어 전환 불가 */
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

  /* ── 품절 상태 (파일 시드 ∪ Firestore) ─────── */
  var detailSoldSnap = false;
  function cloneMap(o) { var n = {}; Object.keys(o).forEach(function (k) { n[k] = o[k]; }); return n; }
  function sameMap(a, b) {
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) { if (!b[ka[i]]) return false; }
    return true;
  }
  function recomputeSold() {
    var o = {};
    Object.keys(fileSold).forEach(function (c) { o[c] = 1; });
    Object.keys(remoteSold).forEach(function (c) { o[c] = 1; });
    Object.keys(remoteRemoved).forEach(function (c) { delete o[c]; });
    sold = o;
  }
  function pruneCart() {
    var before = cart.length;
    cart = cart.filter(function (c) { return BY_CODE[c] && !sold[c]; });
    if (cart.length !== before) { saveCart(); return true; }
    return false;
  }
  function applySoldChange() {
    var was = sold; recomputeSold();
    var pruned = pruneCart();
    if (!adminMode && !pruned && sameMap(was, sold)) return;   /* 팔린 옷이 그대로면 다시 그리지 않는다(연결될 때마다 첫 화면이 깜빡이던 것) */
    if (pruned) showToast(L().removedToast);
    if (currentView.name === 'home') updateHomeGrid();
    else if (currentView.name === 'detail') {
      if (!!sold[currentView.code] !== detailSoldSnap) renderDetail(currentView.code);
    } else if (currentView.name === 'cart' && pruned) renderCart();
  }

  /* ── Firebase 실시간 품절 (dream-karrot-shop · shops/dream-thai-shop 전용) ──
     · config/sold       { sold: [품번...], removed: [품번...], updatedAt }
     · sold_queue/{품번}  { code, seq, name, brand, nameTh, price, status:'pending', source:'webshop_admin', requestedAt }
       → 5분 감시가 이 큐를 읽어 구제핏·네이버·번장을 자동 정리한다.
     · 기존 dream-sales · dream-delivery 컬렉션은 절대 건드리지 않는다. */
  var FB = {
    conf: {
      apiKey: 'AIzaSyBCHp7YWGhFD3lV7tHjDM5MMXDvDSv_nP4',
      authDomain: 'dream-karrot-shop.firebaseapp.com',
      projectId: 'dream-karrot-shop',
      storageBucket: 'dream-karrot-shop.firebasestorage.app',
      messagingSenderId: '388518468471',
      appId: '1:388518468471:web:f8d5f901ca38d6f3369f72'
    },
    shop: ['shops', 'dream-thai-shop'],
    started: false, state: 'idle', fs: null, db: null, ref: null,
    snapSold: {}, snapRemoved: {}, unsub: null
  };
  (function () {
    try {
      var s = new URLSearchParams(location.search).get('shop') || '';
      if (/^dream-thai-shop-test[0-9a-z-]*$/.test(s)) FB.shop = ['shops', s]; /* 테스트 구역 전용 */
    } catch (e) {}
  })();
  /* 태국 리뉴얼 시안(/renewal-th/)에서는 품절 처리를 연습 구역에만 쓴다. 실제 품절은 읽기만 한다.
     루트로 옮기면 TRIAL 이 저절로 꺼지고 기존 경로(shops/dream-thai-shop)를 그대로 쓴다. */
  var TRIAL = /\/renewal(-th)?\//.test(location.pathname);
  if (TRIAL) FB.shop = ['shops', /-th\//.test(location.pathname) ? 'dream-thai-shop-test-renewal-th' : 'dream-thai-shop-test-renewal'];
  function readLiveSold() {
    if (!TRIAL) return;
    FB.fs.getDoc(FB.fs.doc(FB.db, 'shops', 'dream-thai-shop', 'config', 'sold')).then(function (snap) {
      var d = (snap.exists() && snap.data()) || {};
      (Array.isArray(d.sold) ? d.sold : []).forEach(function (c) { if (c) fileSold[c] = true; });
      (Array.isArray(d.removed) ? d.removed : []).forEach(function (c) { delete fileSold[c]; });
      applySoldChange();
    }).catch(function () {});
  }
  function fbDoc(parts) { return FB.fs.doc.apply(null, [FB.db].concat(FB.shop, parts)); }
  function cloudState(st) { FB.state = st; }

  function cloudStart() {
    if (FB.started) return;
    FB.started = true;
    cloudState('connecting');
    Promise.all([
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js')
    ]).then(function (m) {
      var appMod = m[0], authMod = m[1], fsMod = m[2];
      var app = (appMod.getApps && appMod.getApps().length) ? appMod.getApp() : appMod.initializeApp(FB.conf);
      FB.fs = fsMod;
      FB.db = fsMod.getFirestore(app);
      var auth = authMod.getAuth(app);
      var signed = auth.currentUser ? Promise.resolve(auth.currentUser)
        : authMod.signInAnonymously(auth).then(function (c) { return c.user; });
      return signed.then(function () {
        if (window.Count && !TRIAL) Count.start(fsMod, FB.db, FB.shop[1]);
        readLiveSold();
        FB.live = fbDoc(['config', 'live']);
        if (TRIAL) fsMod.getDoc(fsMod.doc(FB.db, 'shops', 'dream-thai-shop', 'config', 'live')).then(function (s) { baseLive = (s.exists() && s.data()) || {}; applyLive(); }).catch(function () {});
        fsMod.onSnapshot(FB.live, function (s) { liveDoc = (s.exists() && s.data()) || {}; liveOn = true; applyLive(); }, function (e) { console.warn('[dts] live listen failed', e && e.message); });
        FB.ref = fbDoc(['config', 'sold']);
        FB.unsub = fsMod.onSnapshot(FB.ref, function (snap) {
          var d = (snap.exists() && snap.data()) || {};
          var s = {}, r = {};
          (Array.isArray(d.sold) ? d.sold : []).forEach(function (c) { if (c) s[c] = 1; });
          (Array.isArray(d.removed) ? d.removed : []).forEach(function (c) { if (c) r[c] = 1; });
          var unchanged = sameMap(s, remoteSold) && sameMap(r, remoteRemoved);
          FB.snapSold = s; FB.snapRemoved = r;
          remoteSold = cloneMap(s); remoteRemoved = cloneMap(r);
          cloudState('live');
          if (!unchanged) applySoldChange();
        }, function (err) {
          console.warn('[dts] firestore listen failed', err && err.message);
          cloudState('error');
        });
      });
    }).catch(function (e) {
      console.warn('[dts] firebase load failed', e && e.message);
      cloudState('error');
    });
  }

  /* 품절 처리 → sold 에 추가 + sold_queue/{품번} pending (한 트랜잭션) */
  function fbSetSold(code) {
    if (!FB.db || !FB.ref) return Promise.reject(new Error('not connected'));
    var fs = FB.fs, ref = FB.ref, now = Date.now(), p = BY_CODE[code] || {};
    return fs.runTransaction(FB.db, function (tx) {
      return tx.get(ref).then(function (snap) {
        var d = (snap.exists() && snap.data()) || {};
        var arr = (Array.isArray(d.sold) ? d.sold : []).slice();
        if (arr.indexOf(code) < 0) arr.push(code);
        var rem = (Array.isArray(d.removed) ? d.removed : []).filter(function (c) { return c !== code; });
        tx.set(ref, { sold: arr, removed: rem, updatedAt: now }, { merge: true });
        tx.set(fbDoc(['sold_queue', code]), {
          code: code, seq: p.seq != null ? p.seq : null,
          name: p.nameKo || p.nameEn || p.nameTh || '',
          brand: p.brand || '', nameTh: p.nameTh || '', price: p.price != null ? p.price : null,
          status: 'pending', source: 'webshop_admin', requestedAt: now
        });
        return true;
      });
    });
  }
  /* 판매중 복구 → sold 에서 제거 + 아직 pending 인 큐 문서 삭제 (감시가 처리하지 않게) */
  function fbRestore(code) {
    if (!FB.db || !FB.ref) return Promise.reject(new Error('not connected'));
    var fs = FB.fs, ref = FB.ref, now = Date.now();
    return fs.runTransaction(FB.db, function (tx) {
      return tx.get(ref).then(function (snap) {
        var d = (snap.exists() && snap.data()) || {};
        var arr = (Array.isArray(d.sold) ? d.sold : []).filter(function (c) { return c !== code; });
        var rem = (Array.isArray(d.removed) ? d.removed : []).slice();
        if (fileSold[code] && rem.indexOf(code) < 0) rem.push(code);
        tx.set(ref, { sold: arr, removed: rem, updatedAt: now }, { merge: true });
        tx.delete(fbDoc(['sold_queue', code]));
        return true;
      });
    });
  }

  /* ── 숨은 관리자: 상단 자물쇠 1탭(또는 로고 5번 탭) → PIN 230016(6자리) → 메인 페이지 사장모드(인라인 품절) ── */
  var ADMIN_PIN = '230016';
  var PIN_LEN = ADMIN_PIN.length;
  var tapTimes = [];
  var adm = { busy: {}, pin: '' };

  function onBrandTap() {
    var now = Date.now();
    tapTimes = tapTimes.filter(function (t) { return now - t <= 3000; });
    tapTimes.push(now);
    if (tapTimes.length >= 5) { tapTimes = []; openPinModal(); }
  }
  function admRoot() { return adminRoot || (adminRoot = $('adminRoot')); }
  function closeAdminRoot() {
    adm.pin = '';
    var r = admRoot(); if (r) r.innerHTML = '';
  }
  /* PIN 통과 → 별도 모달 대신 메인 페이지 그대로 사장모드(adminMode) 활성화 */
  function enterAdminMode() {
    if (window.Count) Count.staff();   /* 직원 폰은 방문수에서 뺀다 */
    closeAdminRoot();
    adminMode = true; soldOnly = false; adm.busy = {}; paintNotice();
    var y = window.scrollY;
    renderCurrent();
    window.scrollTo(0, y);
    showToast('사장모드 · 사진 체크 또는 품절 버튼으로 처리');
  }
  function exitAdminMode() {
    if (!adminMode) return;
    adminMode = false; soldOnly = false; adm.busy = {}; paintNotice();
    var y = window.scrollY;
    renderCurrent();
    window.scrollTo(0, y);
  }
  function paintPin() {
    var d = $('pinDots'); if (!d) return;
    d.querySelectorAll('i').forEach(function (el, i) { el.classList.toggle('on', i < adm.pin.length); });
    /* 오입력 안내는 다음 숫자를 누를 때까지 남아 있게 한다 */
    if (adm.pin.length > 0) { var e = $('pinErr'); if (e) e.textContent = ''; }
  }
  function onPinKey(k) {
    if (k === 'cancel') { closeAdminRoot(); return; }
    if (k === 'del') { adm.pin = adm.pin.slice(0, -1); paintPin(); return; }
    if (adm.pin.length >= PIN_LEN) return;
    adm.pin += k;
    paintPin();
    if (adm.pin.length === PIN_LEN) {
      if (adm.pin === ADMIN_PIN) { adm.pin = ''; enterAdminMode(); }
      else {
        var err = $('pinErr'); if (err) err.textContent = 'PIN ไม่ถูกต้อง · PIN이 맞지 않아요';
        var box = admRoot().querySelector('.pinbox');
        if (box) { box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); }
        adm.pin = '';
        setTimeout(paintPin, 360);
      }
    }
  }
  function openPinModal() {
    if (adminMode || $('pinOvl')) return;
    adm.pin = '';
    var r = admRoot();
    var dots = '';
    for (var di = 0; di < PIN_LEN; di++) dots += '<i></i>';
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'cancel'].map(function (k) {
      if (k === 'del') return '<button type="button" class="pin-k pin-alt" data-pin="del" aria-label="backspace">⌫</button>';
      if (k === 'cancel') return '<button type="button" class="pin-k pin-alt pin-x" data-pin="cancel">닫기</button>';
      return '<button type="button" class="pin-k" data-pin="' + k + '">' + k + '</button>';
    }).join('');
    r.innerHTML =
      '<div class="ovl" id="pinOvl">' +
        '<div class="pinbox" role="dialog" aria-modal="true" aria-label="관리자 PIN">' +
          '<div class="pin-t">관리자 PIN <span>รหัสผู้ดูแล</span></div>' +
          '<div class="pin-dots" id="pinDots">' + dots + '</div>' +
          '<div class="pin-err" id="pinErr"></div>' +
          '<div class="pin-pad">' + keys + '</div>' +
        '</div>' +
      '</div>';
    r.querySelector('#pinOvl').addEventListener('click', function (ev) { if (ev.target.id === 'pinOvl') closeAdminRoot(); });
    r.querySelectorAll('[data-pin]').forEach(function (b) {
      b.addEventListener('click', function () { onPinKey(b.dataset.pin); });
    });
  }

  function admSoldCount() {
    var n = 0; PRODUCTS.forEach(function (p) { if (sold[p.code]) n++; }); return n;
  }
  /* v13 사장모드 인라인 품절 토글: 카드 체크박스·하단 버튼·상세 CTA 모두 여기로 (즉시 반영 → Firebase 저장) */
  function onAdmToggleClick(ev) {
    ev.stopPropagation();
    var code = this.dataset.admToggle, act = this.dataset.act;
    if (!code || adm.busy[code]) return;
    if (!FB.db || FB.state === 'error') { showToast(L().toastSaveFail); return; }
    adm.busy[code] = true;
    /* 즉시 화면에 반영 — 저장 실패하면 마지막 스냅샷으로 되돌림 */
    if (act === 'sell') { remoteSold[code] = 1; delete remoteRemoved[code]; }
    else { delete remoteSold[code]; if (fileSold[code]) remoteRemoved[code] = 1; }
    applySoldChange();
    (act === 'sell' ? fbSetSold(code) : fbRestore(code)).then(function () {
      delete adm.busy[code];
      showToast(act === 'sell' ? L().toastSold : L().toastRestore);
      refreshAfterAdm();
    }).catch(function (e) {
      console.warn('[dts] save failed', e && e.message);
      delete adm.busy[code];
      remoteSold = cloneMap(FB.snapSold); remoteRemoved = cloneMap(FB.snapRemoved);
      applySoldChange();
      refreshAfterAdm();
      showToast(L().toastSaveFail);
    });
  }
  function refreshAfterAdm() {
    if (currentView.name === 'home') updateHomeGrid();
    else if (currentView.name === 'detail') renderDetail(currentView.code);
  }

  /* ── 가격 수정 · 공지 (config/live 한 문서) ─────────
     prices.{품번} = { krw, thb, base, at }   base = 고칠 때의 상품 파일 가격. 파일 가격이 그 뒤에 바뀌면 파일이 이긴다
     notice.{kr|th} = { on, title, body, at }
     두 샵이 같은 옷을 팔기 때문에 가격은 함께 바뀌고, 공지는 샵마다 따로다 */
  var liveDoc = {}, baseLive = {}, liveOn = false, SHOPKEY = KR ? 'kr' : 'th', ntcShut = '';
  function thbOf(krw) { return Math.floor(krw * 0.0282 / 10 + 0.5) * 10; }
  function ntc() { var a = (liveDoc.notice || {})[SHOPKEY] || (baseLive.notice || {})[SHOPKEY]; return a && typeof a === 'object' ? a : {}; }
  function applyLive() {
    var pr = Object.assign({}, baseLive.prices || {}, liveDoc.prices || {}), ch = false;
    PRODUCTS.forEach(function (p) {
      var o = pr[p.code], ok = o && Number(o.krw) >= 1000 && Number(o.base) === p.krw0, k = ok ? Number(o.krw) : p.krw0, t = ok ? (Number(o.thb) || thbOf(k)) : p.thb0;
      if (p.price !== k || p.thb !== t) { p.price = k; p.thb = t; ch = true; }
    });
    if (ch) { var y = window.scrollY, f = (document.activeElement && document.activeElement.id === 'q') || (currentView.name === 'home' && pageNow() > 1 && Pages.chatting()); if (f) updateHomeGrid(); else { renderCurrent(); window.scrollTo(0, y); } }
    else if (adminMode && currentView.name === 'home') { var b = viewEl.querySelector('[data-adm-notice]'); if (b) b.textContent = '공지' + (ntc().on ? ' 켜짐' : ''); }
    paintNotice();
  }
  /* 손님에게 보이는 작은 공지창 : 닫으면 그날은 다시 안 뜬다. 내용을 바꾸면 다시 뜬다 */
  function paintNotice() {
    var el = $('ntc'), n = ntc(), day = new Date().toDateString(), key = SHOPKEY + '|' + (n.at || 0) + '|' + day, seen = ntcShut;
    try { seen = localStorage.getItem('dts_ntc_' + SHOPKEY) || ntcShut; } catch (e) {}
    var show = n.on && String(n.body || '').trim() && !adminMode && currentView.name === 'home' && seen !== key;
    if (!show) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('aside'); el.id = 'ntc'; el.className = 'ntc'; $('app').appendChild(el); }
    el.setAttribute('aria-label', n.title || L().ntcT); el.classList.toggle('up', cart.length > 0);
    el.innerHTML = '<div><b>' + esc(n.title || L().ntcT) + '</b><p>' + esc(n.body) + '</p></div><button type="button" aria-label="' + esc(L().ntcX) + '">×</button>';
    el.querySelector('button').onclick = function () { ntcShut = key; try { localStorage.setItem('dts_ntc_' + SHOPKEY, key); } catch (e) {} el.remove(); };
  }
  function admBox(html) {
    var r = admRoot();
    r.innerHTML = '<div class="ovl" id="admOvl"><div class="pinbox edbox" role="dialog" aria-modal="true">' + html + '</div></div>';
    r.querySelector('#admOvl').addEventListener('click', function (ev) { if (ev.target.id === 'admOvl') closeAdminRoot(); });
    r.querySelector('[data-x]').addEventListener('click', closeAdminRoot);
  }
  function saveLive(d, btn, done) {
    if (!FB.db || !FB.live || !liveOn) { $('edErr').textContent = '아직 연결 중이에요. 잠시 뒤 다시 눌러 주세요 · รอสักครู่'; return; }
    btn.disabled = true;
    FB.fs.setDoc(FB.live, Object.assign({ updatedAt: Date.now() }, d), { merge: true }).then(function () { closeAdminRoot(); showToast(done); }).catch(function (e) {
      console.warn('[dts] live save failed', e && e.message); btn.disabled = false; var x = $('edErr'); if (x) x.textContent = '저장이 안 됐어요. 다시 눌러 주세요 · บันทึกไม่สำเร็จ';
    });
  }
  function openPriceBox(code) {
    var p = BY_CODE[code]; if (!p || !adminMode) return;
    var chg = p.price !== p.krw0, warn = false;
    admBox('<div class="pin-t">가격 수정 <span>แก้ราคา</span></div><div class="ed-n">' + esc(p.code + ' · ' + p.brand) + '<br>' + esc(p.nameKo || '') + '</div>' +
      '<label class="ed-l" for="edKrw">원 (₩)</label><input class="ed-i" id="edKrw" inputmode="numeric" autocomplete="off" value="' + fmt(p.price) + '"><div class="ed-b" id="edThb"></div>' +
      '<div class="pin-err" id="edErr" role="alert"></div><button type="button" class="ed-ok" id="edSave">저장 · บันทึก</button>' +
      (chg ? '<button type="button" class="ed-re" id="edBack">원래 가격 ₩' + fmt(p.krw0) + '</button>' : '') + '<button type="button" class="ed-re" data-x>닫기 · ปิด</button>');
    var i = $('edKrw'), val = function () { return parseInt(i.value.replace(/[^0-9]/g, '') || '0', 10); };
    var show = function () { var v = val(); i.value = v ? fmt(v) : ''; $('edThb').textContent = v ? '฿' + fmt(v === p.krw0 ? p.thb0 : thbOf(v)) + ' (바트는 저절로 계산돼요)' : ''; };
    show(); i.addEventListener('input', function () { warn = false; $('edErr').textContent = ''; show(); });
    i.focus(); i.select();
    var put = function (v, btn) { var o = {}; o[code] = v === p.krw0 ? FB.fs.deleteField() : { krw: v, thb: thbOf(v), base: p.krw0, at: Date.now() }; saveLive({ prices: o }, btn, code + ' ₩' + fmt(v) + ' 저장했어요'); };
    $('edSave').addEventListener('click', function () {
      var v = val();
      if (v < 1000 || v > 3000000 || v % 100) { $('edErr').textContent = '가격을 다시 확인해 주세요 (1,000원 이상, 100원 단위)'; return; }
      if (!warn && (v < p.price / 2 || v > p.price * 2)) { warn = true; $('edErr').textContent = '지금 ₩' + fmt(p.price) + '과 많이 달라요. 맞으면 저장을 한 번 더 눌러 주세요'; return; }
      if (v === p.price) { closeAdminRoot(); return; }
      if (FB.fs) put(v, $('edSave')); else saveLive({}, $('edSave'), '');
    });
    if ($('edBack')) $('edBack').addEventListener('click', function () { put(p.krw0, $('edBack')); });
  }
  function openNoticeBox() {
    var n = ntc();
    admBox('<div class="pin-t">공지창 <span>ประกาศ</span></div><div class="ed-n">' + (KR ? '한국샵' : '태국샵') + ' 첫 화면 아래에 작게 떠요' + (KR ? '' : '<br>태국 손님이 보니 태국어로 적어 주세요') + '</div>' +
      '<label class="ed-l" for="edT">제목</label><input class="ed-i sm" id="edT" maxlength="30" autocomplete="off" value="' + esc(n.title || L().ntcT) + '">' +
      '<label class="ed-l" for="edB">내용</label><textarea class="ed-i sm" id="edB" rows="4" maxlength="200" placeholder="' + esc(L().ntcEx) + '">' + esc(n.body || '') + '</textarea>' +
      '<div class="pin-err" id="edErr" role="alert"></div><button type="button" class="ed-ok" id="edOn">저장하고 손님에게 보이기</button>' +
      (n.on ? '<button type="button" class="ed-re" id="edOff">공지 끄기</button>' : '') + '<button type="button" class="ed-re" data-x>닫기 · ปิด</button>');
    var put = function (on, btn, msg) { var o = {}; o[SHOPKEY] = { on: on, title: $('edT').value.trim(), body: $('edB').value.trim(), at: Date.now() }; saveLive({ notice: o }, btn, msg); };
    $('edOn').addEventListener('click', function () { if (!$('edB').value.trim()) { $('edErr').textContent = '내용을 적어 주세요'; return; } put(true, $('edOn'), '공지를 켰어요. 종료를 누르면 보여요'); });
    if ($('edOff')) $('edOff').addEventListener('click', function () { put(false, $('edOff'), '공지를 껐어요'); });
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
      else if (window.Count && !TRIAL) Count.item(code);
    } else if (h === 'cart') {
      name = 'cart';
    }
    var prev = currentView.name;
    currentView = { name: name, code: code };
    setTimeout(paintNotice, 0);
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

  /* ── 뒤로 가기 지킴이 ─────────────────────────
     첫 화면에서 뒤로 가기를 한 번 누르면 안내만 하고 그대로 있는다. 이어서 한 번 더 누르면 나간다(가두지 않는다).
     상품 링크로 바로 들어온 손님은 뒤로 가기를 누르면 첫 화면으로 간다.
     기록 순서 : 바닥(dg 0) → 첫 화면(dg 1) → 상품·장바구니 */
  var BG = { t: 0, skip: false };
  function bgState() { var s = history.state; return s && typeof s.dg === 'number' ? s.dg : -1; }
  function bgArm() { clearTimeout(BG.t); if (bgState() === 0) { try { history.pushState({ dg: 1 }, '', '#/'); } catch (e) {} } }
  function bgStart() {
    try {
      var h = location.hash, s = bgState();
      if (s === 0) { bgArm(); return; }
      var n = (performance.getEntriesByType('navigation')[0] || {}).type;
      if (s === 1 || n === 'reload' || n === 'back_forward') return;   /* 새로고침 : 기록은 이미 쌓여 있다 */
      history.replaceState({ dg: 0 }, '', '#/');
      history.pushState({ dg: 1 }, '', '#/');
      if (h && h !== '#/' && h !== '#') history.pushState(null, '', h);
    } catch (e) {}
  }
  function bgPop() {
    if (bgState() !== 0) return;
    if (bgModal()) { bgArm(); return; }
    if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true) {   /* 설치한 앱은 뒤로 가기로 꺼지지 않는다 */
      showToast(lang === 'th' ? 'กดปุ่มโฮมเพื่อออกจากแอป' : lang === 'en' ? 'Use the home button to leave' : '앱을 닫으려면 홈 버튼을 눌러 주세요'); bgArm(); return;
    }
    showToast(lang === 'th' ? 'กดย้อนกลับอีกครั้งเพื่อออก' : lang === 'en' ? 'Press back again to leave' : '한 번 더 누르면 샵이 닫혀요');
    clearTimeout(BG.t); BG.t = setTimeout(bgArm, 1800);
  }
  /* 창이 떠 있을 때의 뒤로 가기는 그 창만 닫는다 */
  function bgModal() {
    var q = $('qrModal'), a = $('adminRoot');
    if (q && !q.hidden) { q.hidden = true; return true; }
    if (a && a.firstElementChild) { closeAdminRoot(); return true; }
    return false;
  }
  function onHash() {
    if (BG.skip) { BG.skip = false; return; }
    if (bgModal()) { BG.skip = true; history.forward(); return; }
    route();
  }

  /* ── 시작 ─────────────────────────────────── */
  /* 상품 자료 : 인터넷이 잠깐 끊겨 못 받으면 오류를 띄우지 않고 1 · 2 · 4 · 8초 뒤에 다시 받는다 */
  function getGoods(n) {
    var u = ROOT + 'data/products.json?t=' + Math.floor(Date.now() / 300000);
    return (n ? fetch(u + '&r=' + n) : (window.getj || fetch)(u)).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function (e) { if (n > 3) throw e; return new Promise(function (ok) { setTimeout(ok, 1000 << n); }).then(function () { return getGoods(n + 1); }); });
  }
  function init() {
    viewEl = $('view');
    toastEl = $('toast');
    if (KR) {
      document.documentElement.classList.add('krmode');
      document.title = '드림스튜디오빈티지 · DREAM STUDIO VINTAGE';
      var md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute('content', '드림스튜디오빈티지 · DREAM STUDIO VINTAGE — 매일 선별하는 정품 빈티지 · 단벌 입금순 · 실측 cm/inch');
    }
    loadState();
    document.documentElement.lang = lang;
    Promise.all([
      getGoods(0),
      ((window.PRE && !ROOT && PRE.sold) || fetch(ROOT + 'data/sold.json?t=' + Date.now(), { cache: 'no-store' }))
        .then(function (r) { return r.ok ? r.json() : []; })
        .catch(function () { return []; }),
      !KR ? [] : fetch(MODEL_DIR + 'list.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : []; })
        .catch(function () { return []; }),
      window.ShopFun ? ShopFun.load(ROOT) : 0,
      window.Pages ? Pages.load(ROOT) : 0,
      ((window.PRE && !ROOT && PRE.fit) || fetch(ROOT + 'img/fit_kr/list.json?t=' + Date.now(), { cache: 'no-store' })).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
    ]).then(function (res) {
      krFit = res[5] || {};
      data = res[0];
      /* thOnly = 태국샵에만 파는 옷 */
      PRODUCTS = data.products.filter(function (p) { return !(KR && p.thOnly); }).sort(function (a, b) { return a.order - b.order; });
      PRODUCTS.forEach(function (p) {
        BY_CODE[p.code] = p;
        p.img = ROOT + p.img;
        p.gallery.forEach(function (g) { g.src = ROOT + g.src; });
        /* 보관만 하는 거울 샷(list.json 의 mirror) : 두 샵 어디에도 안 보인다. 새 샷으로 덮어쓰고 목록에서 품번을 빼면 나온다 */
        if ((krFit.mirror || []).indexOf(p.code) >= 0) { p.gallery = p.gallery.filter(function (g) { return !(g.kind === 'fit' && /\/fit\//.test(g.src)); }); p.hasFit = p.gallery.some(function (g) { return g.kind === 'fit'; }); }
        var fk = p.gallery.filter(function (g) { return g.who === 'k'; })[0]; p.fitK = fk ? fk.src : '';
        var fw = p.gallery.filter(function (g) { return g.who === 'w'; })[0]; p.fitW = fw ? fw.src : '';   /* 여자 : 메인 모델 거울 사진(img/fit, who w) */
        var fm = p.gallery.filter(function (g) { return g.who === 'm'; })[0] || p.gallery.filter(function (g) { return g.kind === 'fit' && /fit_m\//.test(g.src); })[0]; p.fitM = fm ? fm.src : ''; p.fitMs = !!(fm && fm.who === 'm');   /* 흰 배경 전신이면 fit_m 폴더에 있어도 거울 사진처럼 당기지 않는다 */   /* 남자 : 흰 배경 전신 사진이 먼저, 없으면 거울 사진 */
        if (KR && Array.isArray(res[2]) && res[2].indexOf(p.code) >= 0) {
          /* 새 모델 사진이 있으면 기존 착용 사진(여·남) 대신 쓴다 */
          var at = 0;
          p.gallery.some(function (g, i) { if (g.kind === 'fit') { at = i; return true; } return false; });
          p.gallery = p.gallery.filter(function (g) { return g.kind !== 'fit'; });
          p.gallery.splice(at || 1, 0, { src: MODEL_DIR + p.code + '.jpg', kind: 'fit' });
          p.hasFit = true;
        }
        if (KR) {
          /* 한국샵 상세에는 메인 모델(C069)과 화보(shop-kr/img/model)만 남긴다. */
          p.gallery = p.gallery.filter(function (g) { return g.kind !== 'fit' || /\/model\/|fit\/C069/.test(g.src); });
          var ks = (p.fitK ? ['k'] : ['w', 'm']).map(function (x) { var f = fitOf(p, x); return f ? { src: f, kind: 'fit', who: /\/fit\//.test(f) ? x : '' } : null; }).filter(Boolean);
          if (ks.length) p.gallery = p.gallery.slice(0, 1).concat(ks, p.gallery.slice(1).filter(function (g) { return g.kind !== 'fit'; }));
          p.hasFit = p.gallery.some(function (g) { return g.kind === 'fit'; });
        }
        p.descKo = p.descKo.replace(/거울솜털|거깃솜털/g, '거위솜털').replace(/거울깃털|거깃깃털/g, '거위깃털');   /* 표기 오류 바로잡기 */
        p.down = downOf(p);
        p.krw0 = p.price; p.thb0 = p.thb;
      });
      CHIPS = data.chips;
      var arr = Array.isArray(res[1]) ? res[1] : (res[1] && res[1].sold) || [];
      arr.forEach(function (x) {
        var c = typeof x === 'string' ? x : (x && x.code);
        if (c) fileSold[c] = true;
      });
      recomputeSold();
      var before = cart.length;
      pruneCart();
      if (cart.length !== before) removedNotice = true;
      if (window.Count && !TRIAL) Count.visit(KR ? 'kr' : 'th');
      route();
      cloudStart();
    }).catch(function (e) {
      viewEl.innerHTML = '<div class="emptymsg"><div class="et">Loading error</div><div class="es">' + esc(String(e)) + '</div></div>';
    });
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', bgPop);
    document.addEventListener('pointerdown', bgArm, true);
    bgStart();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
