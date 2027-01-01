# 한국 미니샵 리뉴얼 시안

- 주소: `/dream-thai-shop/renewal/` (한국 미니샵으로 열림 · `?lang=th` 는 태국 화면 미리보기)
- 바뀌는 것은 한국 미니샵(`?lang=ko&mode=kr`)뿐이다. 태국 미니샵과 기존 루트 파일은 바꾸지 않았다.
- 상품 자료와 사진은 루트의 것을 그대로 읽는다.
- 이 폴더에서 누른 품절 처리는 연습 구역(`shops/dream-thai-shop-test-renewal`)에만 저장된다. 실제 품절은 읽기만 한다.
- 적용할 때: 루트 `index.html` 에서 `mode=kr` 일 때만 이 폴더의 `app.js`·`style.css` 를 불러오게 한다. 루트 주소에서는 `TRIAL` 이 저절로 꺼져 기존 실제 경로(`config/sold`·`sold_queue`)를 쓴다.
