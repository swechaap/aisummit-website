import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Noto_Sans_Telugu } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { ScrollProgressRuler, SiteHeader, SiteFooter } from "@/components/SiteChrome";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const notoTelugu = Noto_Sans_Telugu({
  variable: "--font-noto-telugu",
  subsets: ["telugu"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Open Source AI Summit — Towards People-Centered AI | Visakhapatnam",
  description:
    "Visakhapatnam (Feb 19–20) — A people-centered, fully open-source AI summit championing open code, open datasets, open architecture, and open model weights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${notoTelugu.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <MotionConfig reducedMotion="user">
          <ScrollProgressRuler />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </MotionConfig>
      </body>
    </html>
  );
}
