import type { Metadata } from "next";
import { Barlow_Condensed, Noto_Sans_JP } from "next/font/google";
import "@/styles/globals.scss";

const display = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const jp = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-jp",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "BOOZE Prototype — Hero to Music",
  description: "Booze Hands Brewing experience prototype.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${display.variable} ${jp.variable}`}>
      <body>{children}</body>
    </html>
  );
}
