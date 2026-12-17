# christmas-card

가족에게 전하는 크리스마스 카드 사이트입니다. 사진 카드 2장과 움직이는 카드 2장을 크게 보고 원본으로 저장할 수 있습니다.

**캐럴 듣기**를 누르면 Jingle Bells, Joy to the World, We Wish You a Merry Christmas의 빠른 스테레오 합주가 무작위 순서로 재생됩니다. 트럼펫, 색소폰, 현악기, 기타, 베이스, 드럼과 종 소리를 편곡에 사용했습니다. 연주 파일은 `public/carols`에 있습니다.

각 카드를 열면 그 카드의 캐럴 세 곡을 무작위 순서로 재생합니다. Silver Bells, Santa Claus Is Comin’ to Town, Rudolph the Red-Nosed Reindeer의 빅밴드 연주는 YouTube에서, White Christmas의 사중주 연주는 Vimeo에서 재생합니다. 자동 재생이 차단되면 영상의 재생 버튼을 누릅니다. 카드를 닫으면 재생이 멈춥니다. 곡 목록은 `app/carols.js`에서 수정할 수 있습니다.

‘성탄의 기쁨과 사랑’ 카드에는 플루트, 클라리넷, 현악기, 하프를 중심으로 차분하게 편곡한 고요한 밤 거룩한 밤, 저 들 밖에 한밤중에, 그 어린 주 예수가 들어 있습니다.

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
