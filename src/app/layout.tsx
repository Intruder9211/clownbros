import type { Metadata } from "next";
import { headers } from "next/headers";
import { Space_Grotesk, Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import dynamic from "next/dynamic";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SocialSidebar from "@/components/SocialSidebar";
import GlobalClock from "@/components/GlobalClock";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import MobileBottomNav from "@/components/MobileBottomNav";
import Preloader from "@/components/Preloader";

const Chatbot = dynamic(() => import("@/components/Chatbot"));

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ClownBros — Websites, Apps & AI for Growing Businesses",
  description:
    "We build websites, mobile apps, SaaS products and AI automations for businesses that want to grow. Fun name, serious work.",
  keywords:
    "web development agency, website design, mobile app development, SaaS development, AI automation, SEO services, Next.js, React Native",
  authors: [{ name: "ClownBros" }],
  icons: {
    icon: [
      { url: "/images/clownbros-mark.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/images/clownbros-mark.png",
    apple: "/images/clownbros-mark.png",
  },
  openGraph: {
    title: "ClownBros — We build what your business runs on.",
    description:
      "Websites, apps and AI automations built to win you customers and save you time.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Reading x-nonce opts the layout into dynamic rendering so Next.js
  // automatically attaches the per-request CSP nonce to hydration scripts.
  await headers();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[var(--bg-paper)] text-[var(--text-ink)] antialiased selection:bg-[var(--accent-orange)] selection:text-[#F2EFE7]"
        suppressHydrationWarning
      >
        <ThemeProvider>
          <Preloader />
          <SmoothScroll>
            <Navigation />
            {children}
            <SocialSidebar />
            <Chatbot />
            <GlobalClock />
            <Footer />
            <MobileBottomNav />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
