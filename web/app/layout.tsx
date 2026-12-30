import type { Metadata, Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo Pocket",
  description: "할 일 하나씩, 친구와 한 뼘씩",
};

export const viewport: Viewport = { themeColor: "#bcd9fb" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
