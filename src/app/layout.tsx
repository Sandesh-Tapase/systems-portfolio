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
  title: "Systems Engineer — Banking IT & Production Support Specialist",
  description:
    "Confidential portfolio showcasing 5+ years of MNC experience in Finacle core banking deployments, L1/L2 production support, release governance, and AI-assisted IT operations.",
  keywords: [
    "Systems Engineer",
    "Banking IT Support",
    "Finacle Deployment",
    "L1 L2 Production Support",
    "Incident Management",
    "Change Management",
    "Remote IT Operations",
  ],
  openGraph: {
    title: "Systems Engineer — Banking IT & Production Support",
    description:
      "5+ years across Tier-1 MNC environments delivering core banking deployments, SLA-driven production support, and zero-defect releases.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Systems Engineer — Banking IT & Production Support",
    description:
      "5+ years across Tier-1 MNC environments delivering core banking deployments and SLA-driven production support.",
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
