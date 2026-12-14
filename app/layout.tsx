import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import PageFrame from "./components/PageFrame";
import "./portfolio.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";

const newsreader = localFont({src:"./news.woff2",variable:"--font-newsreader",weight:"100 900"});
const geistSans = localFont({src:"./geist.woff2",variable:"--font-geist-sans",weight:"100 900"});
const geistMono = localFont({src:"./mono.woff2",variable:"--font-geist-mono",weight:"100 900"});
const socialImage = {
  url: "https://yash-sikarwar.vercel.app/og-meadow.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Yash Sikarwar — Full Stack Developer & AI Builder. A vintage computer in a moonless meadow.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yash-sikarwar.vercel.app"),
  title: "Yash Sikarwar — Full Stack Developer & AI Builder",
  description:
    "Portfolio of Yash Sikarwar, Full Stack Developer and AI Practitioner. Building products with React, Next.js, Node.js and AI.",
  keywords: [
    "Yash Sikarwar",
    "Full Stack Developer",
    "AI Developer",
    "Next.js Developer",
    "React Developer",
    "HexagonDigitalServices",
  ],
  authors: [{ name: "Yash Sikarwar" }],
  creator: "Yash Sikarwar",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Yash Sikarwar — Full Stack Developer & AI Builder",
    description:
      "Full Stack Developer and AI Practitioner building real products.",
    url: "https://yash-sikarwar.vercel.app/",
    siteName: "Yash Sikarwar Portfolio",
    images: [socialImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Sikarwar — Full Stack Developer & AI Builder",
    description:
      "Full Stack Developer and AI Practitioner building real products.",
    images: [socialImage],
    creator: "@YashzzTwt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{ overflowX: "hidden" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased`}
        style={{ overflowX: "hidden", maxWidth: "100vw" }}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <PageFrame>{children}</PageFrame>
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
