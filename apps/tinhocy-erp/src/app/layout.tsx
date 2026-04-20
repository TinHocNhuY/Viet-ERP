import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tin Học Như Ý ERP — Cổng Quản trị Doanh nghiệp',
  description: 'Hệ thống ERP toàn diện của Công ty TNHH Tin Học Như Ý. 16 modules tích hợp — Kế toán VAS, Nhân sự, CRM, MRP, TMĐT, AI Copilot.',
  icons: { icon: '/logo-tinhocy.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
