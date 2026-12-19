import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08090A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sandesh-tapase.vercel.app"
  ),
  title: "Sandesh Tapase — Software Engineer & AI Agent Developer",
  description:
    "5+ years building high-scale software, autonomous AI agent workflows, and full-stack platforms across Banking, Logistics, E-Commerce, and Startups.",
  keywords: [
    "Sandesh Tapase",
    "Software Engineer",
    "AI Agent Developer",
    "Full-Stack Developer",
    "Next.js",
    "LLM Engineering",
    "Banking Software",
    "Logistics Tech",
    "E-Commerce Developer",
    "Startup Engineer",
  ],
  openGraph: {
    title: "Sandesh Tapase — Software Engineer & AI Agent Developer",
    description:
      "5+ years engineering production software, autonomous AI agents, and scalable platforms across Banking, Logistics, E-Commerce, and Startups.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandesh Tapase — Software Engineer & AI Agent Developer",
    description:
      "5+ years engineering production software and autonomous AI agents across Banking, Logistics, E-Commerce, and Startups.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
