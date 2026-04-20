import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tinhocy.vn"),
  title: {
    default: "Tin Học Như Ý ERP — Phần mềm Quản trị Doanh nghiệp Toàn diện",
    template: "%s | Tin Học Như Ý ERP",
  },
  description:
    "Phần mềm ERP toàn diện của Công ty Tin Học Như Ý. 16 modules: HRM, CRM, MRP, Kế toán, Thương mại điện tử, TPM, OTB — tuân thủ VAS TT200, NĐ123, BHXH. Giải pháp số hoá doanh nghiệp Việt Nam.",
  keywords: [
    "ERP",
    "phần mềm quản lý doanh nghiệp",
    "Tin Học Như Ý",
    "HRM",
    "CRM",
    "MRP",
    "kế toán",
    "quản lý nhân sự",
    "hóa đơn điện tử",
    "phần mềm kế toán Việt Nam",
    "giải pháp ERP",
  ],
  authors: [{ name: "Tin Học Như Ý", url: "https://tinhocy.vn" }],
  creator: "Công ty TNHH Tin Học Như Ý",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: "en_US",
    url: "https://tinhocy.vn",
    siteName: "Tin Học Như Ý ERP",
    title: "Tin Học Như Ý ERP — Phần mềm Quản trị Doanh nghiệp Toàn diện",
    description:
      "16 modules ERP chuyên nghiệp cho doanh nghiệp Việt Nam. Tuân thủ VAS, hoá đơn điện tử, BHXH. Hỗ trợ AI thông minh.",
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
    <html lang="vi" className="dark">
      <body className={`${beVietnamPro.className} antialiased bg-bg`}>{children}</body>
    </html>
  );
}
