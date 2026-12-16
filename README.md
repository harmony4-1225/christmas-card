# christmas-card

가족에게 전하는 크리스마스 카드 사이트입니다. 사진 카드 2장과 움직이는 카드 2장을 크게 보고 원본으로 저장할 수 있습니다.

**캐럴 듣기**를 누르면 징글벨, 고요한 밤 거룩한 밤, Deck the Halls의 벨 연주가 무작위 순서로 재생됩니다. 세 곡을 한 번씩 들으면 재생 순서를 다시 섞습니다. 음원은 `public/carols`에 있습니다.

각 카드를 열면 그 카드에 배정한 벨 연주 세 곡을 무작위 순서로 재생합니다. 카드를 닫으면 재생이 멈춥니다. 카드별 곡 목록은 `app/carols.js`에서 수정할 수 있습니다.

## 로컬 실행

Node.js 20.9 이상과 npm이 필요합니다.

```sh
npm ci
npm run dev
```

브라우저에서 [localhost:3000](http://localhost:3000)을 엽니다. 배포용 빌드는 `npm run build`로 확인할 수 있습니다.

## 카드 수정

`app/cards.js`에서 카드 제목과 문구, 대체 텍스트를 수정합니다. 원본 이미지와 GIF 미리보기는 `public/cards`에 있습니다.

## Vercel 배포

Vercel에서 `harmony4-1225/christmas-card`를 가져옵니다. 기본 Root Directory와 Next.js 프리셋으로 배포할 수 있습니다. 별도 환경 변수는 필요 없습니다.
