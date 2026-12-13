import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import PageFrame from "./components/PageFrame";
import "./portfolio.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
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
    images: [
      {
        url: "https://yash-sikarwar.vercel.app/og-image-v2.png",
        width: 1200,
        height: 630,
        alt: "Yash Sikarwar Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Sikarwar — Full Stack Developer & AI Builder",
    description:
      "Full Stack Developer and AI Practitioner building real products.",
    images: ["https://yash-sikarwar.vercel.app/og-image-v2.png"],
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
