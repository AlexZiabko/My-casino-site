import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import styles from "./body.module.scss";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Gameswiss - Ultimate Gaming Platform",
  description:
    "Discover a wide variety of games on Gameswiss, the ultimate gaming platform for everyone.",
  keywords: "Gameswiss, gaming, online games, play games, best games",
  openGraph: {
    title: "Gameswiss - Ultimate Gaming Platform",
    description: "Discover the best games on Gameswiss.",
    url: "https://gameswisssite.vercel.app/",
    type: "website",
    images: [
      {
        url: "https://gameswisssite.vercel.app/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2F9p6xbw1y%2Fproduction%2F0c0bf0c89ad40178953428027eff22b0d51773d0-481x96.png&w=640&q=75",
        width: 800,
        height: 600,
        alt: "Gameswiss logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,100..1000&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          href="/fonts/GeistVF.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/GeistMonoVF.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${styles.body}`}
      >
        {children}
      </body>
    </html>
  );
}
