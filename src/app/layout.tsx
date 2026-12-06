import type { Metadata } from "next";
import {
  Anton,
  Cinzel,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Inter,
  Shippori_Mincho,
} from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-impact",
  display: "swap",
});

const shipporiMincho = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-jp",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yatin-khandelwal-portfolio.pages.dev"),
  title: "Yatin Khandelwal (agent-47-cyber) — Ghost of Tsushima Portfolio",
  description:
    "Fluid top-to-bottom Ghost of Tsushima portfolio of Yatin Khandelwal: UI Designer, AI/ML Engineer, Full-Stack Architect. Featuring SHADOW-6, CityPulse, DevScope AI, and Wisdom Computers.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    url: "https://yatin-khandelwal-portfolio.pages.dev",
    siteName: "Yatin Khandelwal — Portfolio",
    title: "Yatin Khandelwal (agent-47-cyber) — Ghost of Tsushima Portfolio",
    description:
      "UI Designer, AI/ML Engineer & Full-Stack Architect. Fluid Ghost of Tsushima showcase featuring SHADOW-6, CityPulse, DevScope AI, and Wisdom Computers.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yatin Khandelwal — Ghost of Tsushima Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yatin Khandelwal (agent-47-cyber) — Ghost of Tsushima Portfolio",
    description:
      "UI Designer, AI/ML Engineer & Full-Stack Architect. Fluid Ghost of Tsushima showcase featuring SHADOW-6, CityPulse, DevScope AI, and Wisdom Computers.",
    images: ["/og-image.jpg"],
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
      className={`${anton.variable} ${shipporiMincho.variable} ${cormorant.variable} ${cinzel.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#110E0D] text-[#1A1614] selection:bg-[#B52328] selection:text-[#F8F2EA]">
        {children}
      </body>
    </html>
  );
}
