# ดรีมห้องเสื้อ · DREAM STUDIO VINTAGE — 간이 웹샵

태국 고객용 간이 웹샵 (정적 사이트, GitHub Pages).
주소: https://jiwoncap1516-creator.github.io/dream-thai-shop/

- 언어: `ไทย`(기본) · `한국어` · `EN` — 오른쪽 위 토글
- 상품 96건 (구제핏 판매중 스냅샷 2027-01-01), 사진 전부 로컬 포함
- 바트 가격: `원 × 0.025627 × 1.10` 후 10฿ 단위 반올림 (`data/products.json`의 `thb`)
- 주문: 장바구니 → `คัดลอก & สั่งซื้อทาง Messenger` → 주문 메시지 자동 복사 + `https://m.me/61558480571860` 새 창

## 품절(판매완료) 표시 방법

### 1) 폰에서 바로 (관리자 품절 보드 · 실시간)
- 상단 헤더 오른쪽 **작은 자물쇠(`🔒`) 버튼 1탭** → **PIN `230016`(6자리)** → 품절 보드가 열립니다. (기존 `ดรีมห้องเสื้อ` 로고 3초 내 5번 탭도 같은 PIN 모달로 열립니다)
- 보드 상단 검색창에 품번·브랜드(예: `B116`)를 치면 바로 나오고, 오른쪽 큰 버튼 **`품절 처리 · ขายแล้ว`** 1탭 → 손님 화면에 즉시 빨간 `ขายแล้ว` 표시 + 담기 비활성.
- 잘못 눌렀으면 같은 보드에서 **`판매중 복구 · เปิดขาย`** 1탭으로 되돌립니다.
- 저장되는 곳 (Firebase Firestore `dream-karrot-shop` 프로젝트 · 새 전용 경로만 사용):
  - `shops/dream-thai-shop/config/sold` — `{ sold: [품번...], removed: [품번...], updatedAt }`
  - `shops/dream-thai-shop/sold_queue/{품번}` — `{ code, seq, name, brand, nameTh, price, status: "pending", source: "webshop_admin", requestedAt }` (5분 감시가 읽어 구제핏·타몰 정리)
- `?shop=dream-thai-shop-test` 를 붙이면 테스트 구역(`shops/dream-thai-shop-test/...`)에서 연습할 수 있습니다(운영 데이터에 안 씀).

### 2) 파일로 (배포 시드)
`data/sold.json` 파일도 그대로 동작합니다. 판매완료된 **품번**을 배열에 넣으세요.

```json
["B124", "B116"]
```

- 앱은 `data/sold.json` ∪ Firestore `sold` − `removed` 합집합으로 `ขายแล้ว` 를 표시합니다.
- 넣은 품번은 홈 카드에 `ขายแล้ว` 배지가 뜨고 `ใส่ตะกร้า` 버튼이 비활성화됩니다. 상세 페이지에서도 담기 불가.
- 장바구니에 이미 담겨 있던 품절 상품은 자동으로 빠집니다.
- 비우려면 `[]` 로 저장. 커밋·푸시 후 1분 안팎이면 반영됩니다. (파일을 불러올 때 캐시를 무시하도록 되어 있음)

## 파일

- `index.html` · `style.css` · `app.js` — 웹샵 본체 (해시 라우팅: `#/`, `#/p/품번`, `#/cart`)
- `data/products.json` — 상품 96건 (가격·사진·태국어/한국어/영어 이름)
- `data/sold.json` — 품절 품번 목록 (배포 시드 · 현재 `["B116","C050"]`)
- `img/p/{번호}.jpg` — 대표 사진 96장(각 상품 첫 사진)
- `img/d/{번호}/NN.jpg` — 상세 갤러리 사진 전부 (구제핏 상세 원본을 긴 변 900px·JPEG q78로 압축; 상품당 평균 약 10장, 96상품 총 967장)
- `img/b124/` — B124 상세 9장(기존 유지) / `img/fit/` — 착샷 (고정 모델)
- 상세 화면: 썸네일 클릭 + 메인 사진 탭/좌우 스와이프·드래그로 사진 넘김 (`B안`: 실물 정면 → 착샷 → 나머지 상세)
- `fonts/` — Pretendard, Noto Sans Thai

## 가격 바꾸기

`data/products.json`에서 해당 상품의 `price`(원)와 `thb`(바트)를 함께 고칩니다.
바트 = `round(price × 0.025627 × 1.10 / 10) × 10`.
