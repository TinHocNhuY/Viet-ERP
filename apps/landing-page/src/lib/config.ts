export const config = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://erp.tinhocy.vn',
  githubUrl: 'https://github.com/tinhocnhuy/viet-erp',
  company: {
    name: 'Tin Học Như Ý',
    legalName: 'Công ty TNHH Tin Học Như Ý',
    taxCode: '0315868833',
    address: 'TP. Hồ Chí Minh, Việt Nam',
    phone: '1900 xxxx',
    website: 'https://tinhocy.vn',
  },
  email: {
    hello: 'info@tinhocy.vn',
    support: 'support@tinhocy.vn',
    sales: 'sales@tinhocy.vn',
  },
  social: {
    github: 'https://github.com/tinhocnhuy/viet-erp',
    linkedin: 'https://linkedin.com/company/tinhocnhuy',
    facebook: 'https://facebook.com/tinhocnhuy',
    zalo: 'https://zalo.me/tinhocnhuy',
  },
} as const;
