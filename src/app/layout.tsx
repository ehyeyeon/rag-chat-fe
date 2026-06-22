import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "문서 검색 AI",
  description: "RAG 기반 사내 문서 검색 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
