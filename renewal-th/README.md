# 태국 미니샵 리뉴얼 시안

- 주소: `/dream-thai-shop/renewal-th/` (ไทย·한국어·EN, ₩/฿ 병기). 한국 미니샵 시안은 `renewal/` 로 따로 간다.
- 첫 화면: 채널 주인 사진에서 옷을 누르면 그 옷으로 갈아입는다. 사진(`img/fit/`)은 그대로 쓰고, 거울 테두리가 안 보이게 화면에서만 당겨 보여 준다.
- 여자 / 남자 단추: 여자는 `img/fit/`, 남자는 `img/fit_m/` 사진을 쓴다. 사진이 둘 다 있는 옷은 입은 채로 모델만 바뀐다.
- 링크 미리보기: `img/share.jpg`. 적용할 때 `index.html` 의 og 주소를 루트 주소로 바꾼다.
- 상품 자료·사진·품절은 루트의 것을 그대로 읽는다.
- 이 폴더에서 누른 품절 처리는 연습 구역(`shops/dream-thai-shop-test-renewal-th`)에만 저장된다.
- 글꼴: Chonburi, Anuphan (SIL OFL, `fonts/LICENSE-*.txt`)
