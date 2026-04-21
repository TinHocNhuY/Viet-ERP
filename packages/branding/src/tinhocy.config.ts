// ============================================================
// @vierp/branding — TIN HỌC NHƯ Ý Brand Configuration
// ============================================================
//
// Cấu hình thương hiệu cho Công ty TNHH Tin Học Như Ý
// Import vào app entry point: import '@vierp/branding/tinhocy.config'
//
// Màu sắc thương hiệu:
//   Primary:   #DC1F26 (đỏ Như Ý)
//   Secondary: #1B4D8A (xanh navy Như Ý)
//   Accent:    #F5A623 (vàng cam nhấn)
// ============================================================

import { setBrand, type BrandConfig } from './config';

const TINHOCY_BRAND: BrandConfig = {
  platform: {
    name: 'Tin Học Như Ý ERP',
    shortName: 'NhưÝ ERP',
    tagline: {
      vi: 'Phần mềm Quản trị Doanh nghiệp Toàn diện',
      en: 'Comprehensive Enterprise Management Software',
    },
    description: {
      vi: 'Giải pháp ERP chuyên nghiệp của Công ty Tin Học Như Ý — Quản lý toàn diện từ Kế toán, Nhân sự đến Sản xuất và Bán hàng',
      en: 'Professional ERP solution by Tin Học Như Ý — Complete management from Accounting, HR to Manufacturing and Sales',
    },
    version: '2.0.0',
  },

  company: {
    name: 'Tin Học Như Ý',
    legalName: 'Công ty TNHH Tin Học Như Ý',
    taxCode: '0315868833',
    website: 'https://tinhocy.vn',
    supportEmail: 'support@tinhocy.vn',
    noReplyEmail: 'noreply@tinhocy.vn',
  },

  visual: {
    logoPath: '/logo-tinhocy.svg',
    faviconPath: '/favicon-tinhocy.ico',
    colors: {
      primary: '#DC1F26',    // Đỏ Tin Học Như Ý
      secondary: '#1B4D8A',  // Xanh navy Tin Học Như Ý
      accent: '#F5A623',     // Vàng cam nhấn
    },
  },

  technical: {
    npmScope: '@tinhocy',
    apiKeyPrefix: 'thn_live_',
    dockerRegistry: 'registry.tinhocy.vn',
    k8sNamespace: 'tinhocy-erp',
    eventPrefix: 'tinhocy',
    domain: 'erp.tinhocy.vn',
    dbPrefix: 'tinhocy',
    storagePrefix: 'thn',
    githubOrg: 'tinhocnhuy',
    s3Prefix: 'tinhocy-erp-files',
  },

  ai: {
    assistantName: {
      vi: 'Trợ lý AI Như Ý — Hỗ trợ thông minh 24/7',
      en: 'Như Ý AI Copilot — Smart 24/7 Assistant',
    },
    providerLabel: 'Claude (Anthropic)',
  },

  legal: {
    copyright: `© ${new Date().getFullYear()} Công ty TNHH Tin Học Như Ý. Bảo lưu mọi quyền.`,
    license: 'Proprietary',
  },
};

// ─── Auto-apply on import ────────────────────────────────────
setBrand(TINHOCY_BRAND);

export { TINHOCY_BRAND };
