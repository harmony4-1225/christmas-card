import './globals.css';

export const metadata = {
  title: '우리의 성탄 카드',
  description: '함께 웃었던 순간과 가족을 위한 기도를 담은 크리스마스 카드 모음',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
