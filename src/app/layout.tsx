import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { PrefsProvider } from "@/lib/prefs";
import { SessionProvider } from "@/lib/session";
import { GlobalChrome } from "@/components/chrome/GlobalChrome";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SCAR AI — Research with a paper trail",
  description:
    "Ask a question. SCAR reads across sources, pulls out the key findings and shows you where each claim comes from.",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "SCAR AI — Research with a paper trail",
    description:
      "Find the answer. Follow the evidence. Multi-source synthesis with inline citations and knowledge graphs.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F7FA",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="frost"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="antialiased">
        <PrefsProvider>
          <SessionProvider>
            <GlobalChrome>{children}</GlobalChrome>
          </SessionProvider>
        </PrefsProvider>
      </body>
    </html>
  );
}
