import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import PageLoader from "@/components/PageLoader";
import { I18nProvider } from "@/lib/i18n";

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
    icon: "/favicon.svg"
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
    <html lang="tr" className={jakarta.variable}>
      <body className="font-sans bg-canvas text-teal selection:bg-turq selection:text-white">
        <I18nProvider>
          <PageLoader />
          <SmoothScroll />
          <CustomCursor />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
