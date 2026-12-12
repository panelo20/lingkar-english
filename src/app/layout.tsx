import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/data/site.config";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.theme.background,
};

/**
 * Warna dari config dipetakan ke CSS variables di elemen <html>.
 * Ganti nilai di site.config.ts dan seluruh halaman ikut berubah.
 */
const themeVars = {
  "--primary": siteConfig.theme.primary,
  "--primary-deep": siteConfig.theme.primaryDeep,
  "--accent": siteConfig.theme.accent,
  "--background": siteConfig.theme.background,
  "--foreground": siteConfig.theme.ink,
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      style={themeVars}
      className={`${fraunces.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Menandai bahwa JS aktif sebelum halaman digambar. Dipakai CSS untuk
          animasi reveal saat scroll; tanpa JS, kelas ini tidak ada dan semua
          konten tampil biasa.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
