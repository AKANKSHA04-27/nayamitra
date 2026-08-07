import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Manrope, Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NyayaMitra — Your AI Legal Companion in Telugu",
  description:
    "NyayaMitra is a Telugu-first AI legal guidance platform helping 75M+ Telugu speakers understand their legal rights through voice and text. Not a substitute for a licensed advocate.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="te" className={`${fraunces.variable} ${manrope.variable} ${notoTelugu.variable}`}>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-parchment"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
