# 미니샵 리뉴얼 시안

- 태국: `/dream-thai-shop/renewal/` · 한국: `/dream-thai-shop/renewal/?lang=ko&mode=kr`
- 기존 루트(`index.html`·`app.js`·`style.css`)는 바꾸지 않았다. 상품 자료와 사진은 루트의 것을 그대로 읽는다.
- 이 폴더에서 누른 품절 처리는 연습 구역(`shops/dream-thai-shop-test-renewal`)에만 저장된다. 실제 품절은 읽기만 한다.
- 적용할 때: `index.html`·`app.js`·`style.css`·`fonts/` 를 루트로 옮기고, `index.html` 의 `../img/` 를 `img/` 로 바꾸고 `noindex` 줄을 지운다. 루트에서는 기존 실제 경로(`config/sold`·`sold_queue`)를 그대로 쓴다.
