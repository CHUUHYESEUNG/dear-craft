import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DearCraft - 프리미엄 모바일 청첩장",
  description: "3D + 게임 + 인터랙티브 요소로 차별화된 프리미엄 모바일 청첩장",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
