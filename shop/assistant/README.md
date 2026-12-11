# 라노마켓 · 실사 누끼 AI 쇼핑 비서 (shop/assistant/)

`llanomarket.com` 오른쪽 아래 **AI 쇼핑 비서** 버튼에서 요술 램프처럼 줌인해 나오는
실사 누끼 비서입니다. 라노(llano.co.kr) 스튜디오의 누끼 실장과 같은 구조입니다.

- **네모 창 없음** — u2net 투명 누끼 WebM(`cut_female`·`cut_male`)만 화면에 섭니다.
- **요술 램프 줌인** — 부르기 버튼 좌표에서 `scale(.06) → 1` 0.55초 등장.
- **한 번에 사라짐** — 눈에 띄는 `[비서 숨기기 ✕]` 버튼. 20초 무입력이면 자동 수납.
- **목소리** — 일레븐랩스 성우 **미리(여성 기본)·올드트리(남성)** `/ai/tts-el`.
  대화는 OpenAI `gpt-realtime`(`/ai/realtime-session`) 직결, OpenAI 음성은 3중 잠금
  (muted·volume 0·수신 트랙 off)으로 성우 목소리와 겹치지 않게 합니다.
- **상품 안내** — `/shop/products` + `shop/catalog-winter.json`(사이트와 동일 42종)을 읽어
  `search_products` 도구로 실제 상품·가격만 말하고, 말풍선에 상품 카드를 띄웁니다.
  카드를 누르면 라노마켓 상품 상세가 열립니다.
- **도구** — `search_products` · `get_cart`(장바구니) · `order_status`(주문번호+연락처4자리).
- **매출 안내** — 무통장 입금, 배송비 포함·1~3영업일 출고, 주문마다 라노 리포트 1건 무료 쿠폰
  (`LLANO-VIP-FREE`)과 명운사주 50% 쿠폰(`SAJU-VIP-50`).

## 붙는 방법 (index.html)

```html
<script src="shop/assistant/assistant.js?v=20261211m3" defer></script>
```

이 한 줄뿐입니다. 위젯은 **shadow DOM** 안에서만 그리므로 라노마켓의 기존 화면·기능·CSS를
건드리지 않습니다. 기존 텍스트 상담창(`#aiPanel`)은 그대로 살아 있고, 히어로의 `AI 쇼핑 비서`
버튼과 비서 말풍선의 `채팅 창으로 크게 보기`로 열립니다. (같은 자리를 쓰던 `#aiFab`만 숨깁니다.)

## 파일

| 경로 | 내용 |
|---|---|
| `assistant.js` | 위젯 본체(마크업 주입 · 미리/올드트리 · 실시간 음성 · 도구 · 상품 카드) |
| `assistant.css` | 위젯 전용 스타일(`:host`·`.mk` 아래에서만) |
| `img/cut_female.webm`, `cut_male.webm` | 투명 배경(알파) VP9 4초 루프 누끼 |
| `img/cut_*.png` | 첫 프레임 포스터(알파 PNG) |
| `img/face_*.jpg` | 전환 버튼·말풍선 얼굴 |

## 바꿀 때

1. `assistant.js`의 `WHO`(미리·올드트리), `CHIPS`, `GREET`, `instructions()`를 고칩니다.
2. 배포 후 `index.html`의 `assistant.js?v=` 를 올립니다.
3. 검수: `work/_qa_market_clerk.py` (PC 1440×900 · 모바일 390×844 ·
   인사 줌인 · 숨기기 · 여성 기본 · 남성 전환 · 상품 카드 · 기존 상담창 · 콘솔 오류).
   실시간 대화는 `work/_qa_market_clerk_talk.py`.
