import type { Metadata } from "next";
import { JetBrains_Mono, Instrument_Serif, Newsreader } from "next/font/google";
import "./globals.css";
import "./header.css";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "../lib/site";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-mono",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const news = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-news",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2997245545539223"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${mono.variable} ${serif.variable} ${news.variable}`}>
        {children}
      </body>
    </html>
  );
}
