import type { Metadata } from "next";
import "./globals.css";
import { Agentation } from "./agentation";

export const metadata: Metadata = {
  title: "SEN배지 — 서울시교육청 공식 디지털 배지",
  description:
    "교원·학생·교직원의 성장을 한곳에 모으고, 서울시교육청이 공식 인증합니다. (제안 시연용 프로토타입)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-canvas text-foreground">
        {children}
        <Agentation />
      </body>
    </html>
  );
}
