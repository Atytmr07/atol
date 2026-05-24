import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageLoader from "@/components/PageLoader";
import ScrollTint from "@/components/ScrollTint";
import ScrollProgress from "@/components/ScrollProgress";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider, noFlashScript } from "@/lib/theme";
import { SoundProvider } from "@/lib/sound";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap"
});

export const metadata: Metadata = {
  title: "ATOL — Dijital ürünleri yeniden tanımlıyoruz.",
  description:
    "ATOL, deneyim odaklı dijital ürün ve marka çözümleri üreten bağımsız bir dijital medya ajansıdır.",
  metadataBase: new URL("https://atol.example"),
  openGraph: {
    title: "ATOL — Digital Media Agency",
    description: "Dijital ürünleri yeniden tanımlıyoruz.",
    type: "website",
    locale: "tr_TR"
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: "/favicon-192.png"
  }
};

export const viewport: Viewport = {
  themeColor: "#5AC3C8",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="font-sans bg-canvas text-teal">
        <ThemeProvider>
          <I18nProvider>
            <SoundProvider>
              <PageLoader />
              <SmoothScroll />
              <ScrollTint />
              <ScrollProgress />
              <CustomCursor />
              {children}
            </SoundProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
