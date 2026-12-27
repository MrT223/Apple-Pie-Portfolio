import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FallingApples, FloatingLeaves } from "@/components/AppleAnimations";
import { SettingsProvider } from "@/lib/useSettings";
import AppShell from "@/components/AppShell";
import { Analytics } from "@vercel/analytics/react";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#C0392B",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nihon-oss.vercel.app"),
  title: "🍎 Táo Trái Mùa 🍏 — Commission Portfolio",
  description: "Digital artist portfolio & commission information. Illustrations, OC, fanart, chibi and more! ✿",
  keywords: ["digital art", "commission", "illustration", "chibi", "fanart", "artist portfolio"],
  openGraph: {
    title: "🍎 Táo Trái Mùa 🍏 — Commission Portfolio",
    description: "Digital artist portfolio & commission information ✿",
    url: "https://nihon-oss.vercel.app",
    siteName: "🍎 Táo Trái Mùa 🍏 — Commission Portfolio",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "🍎 Táo Trái Mùa 🍏 — Commission Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "🍎 Táo Trái Mùa 🍏 — Commission Portfolio",
    description: "Digital artist portfolio & commission information ✿",
    images: ["/og-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body className="antialiased min-h-dvh bg-[#FAF4EB] max-w-full overflow-x-hidden">
        {/* Global ambient animations in background */}
        <FallingApples count={12} />
        <FloatingLeaves count={8} />

        <SettingsProvider>
          <AppShell>{children}</AppShell>
        </SettingsProvider>

        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}
