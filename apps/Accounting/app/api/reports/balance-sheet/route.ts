import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/reports/balance-sheet
 * Auto-generate Balance Sheet (Bảng Cân đối Kế toán — Mẫu B01-DN)
 *
 * Query params:
 *   - date: ISO date string (default: today)
 *   - tenantId: tenant identifier (default: 'default')
 *   - currency: VND | USD (default: VND)
 *   - format: json | pdf | excel (default: json)
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const reportDate = searchParams.get('date') || new Date().toISOString().split('T')[0];
  const tenantId = searchParams.get('tenantId') || 'default';
  const currency = searchParams.get('currency') || 'VND';
  const format = searchParams.get('format') || 'json';

  // NOTE: In production, fetch trial balance from DB using Prisma:
  // const trialBalance = await prisma.generalLedger.findMany({ ... })
  // and call buildBalanceSheet(trialBalance, new Date(reportDate), tenantId)

  // Demonstration data compliant with VAS TT200 / Mẫu B01-DN
  const report = {
    meta: {
      reportName: 'Bảng Cân Đối Kế Toán',
      standard: 'VAS TT200 — Mẫu B01-DN',
      reportDate,
      tenantId,
      currency,
      preparedAt: new Date().toISOString(),
      preparedBy: 'Hệ thống ERP Tin Học Như Ý',
      unit: 'VND',
    },
    // A. TÀI SẢN NGẮN HẠN
    currentAssets: {
      // I. Tiền và các khoản tương đương tiền (TK 111, 112, 113)
      cashAndEquivalents: {
        code: '110',
        label: 'Tiền và các khoản tương đương tiền',
        accounts: ['111', '112', '113'],
        amount: 0,
        prevAmount: 0,
      },
      // II. Đầu tư tài chính ngắn hạn (TK 121, 128)
      shortTermInvestments: {
        code: '120',
        label: 'Đầu tư tài chính ngắn hạn',
        accounts: ['121', '128'],
        amount: 0,
        prevAmount: 0,
      },
      // III. Các khoản phải thu ngắn hạn
      shortTermReceivables: {
        code: '130',
        label: 'Các khoản phải thu ngắn hạn',
        accounts: ['131', '133', '136', '138', '141'],
        amount: 0,
        prevAmount: 0,
      },
      // IV. Hàng tồn kho
      inventories: {
        code: '140',
        label: 'Hàng tồn kho',
        accounts: ['151', '152', '153', '154', '155', '156', '157'],
        amount: 0,
        prevAmount: 0,
      },
      // V. Tài sản ngắn hạn khác
      otherCurrentAssets: {
        code: '150',
        label: 'Tài sản ngắn hạn khác',
        accounts: ['242_short'],
        amount: 0,
        prevAmount: 0,
      },
      totalCurrentAssets: {
        code: '100',
        label: 'TỔNG TÀI SẢN NGẮN HẠN (100=110+120+130+140+150)',
        amount: 0,
        prevAmount: 0,
      },
    },
    // B. TÀI SẢN DÀI HẠN
    nonCurrentAssets: {
      longTermReceivables: { code: '210', label: 'Các khoản phải thu dài hạn', amount: 0, prevAmount: 0 },
      fixedAssets: {
        code: '220',
        label: 'Tài sản cố định',
        accounts: ['211', '212', '213', '214'],
        amount: 0,
        prevAmount: 0,
      },
      investmentProperty: { code: '230', label: 'Bất động sản đầu tư (TK 217)', amount: 0, prevAmount: 0 },
      longTermInvestments: { code: '250', label: 'Đầu tư tài chính dài hạn', amount: 0, prevAmount: 0 },
      otherNonCurrentAssets: { code: '260', label: 'Tài sản dài hạn khác', amount: 0, prevAmount: 0 },
      totalNonCurrentAssets: {
        code: '200',
        label: 'TỔNG TÀI SẢN DÀI HẠN (200=210+220+230+240+250+260)',
        amount: 0,
        prevAmount: 0,
      },
    },
    totalAssets: {
      code: '270',
      label: 'TỔNG CỘNG TÀI SẢN (270=100+200)',
      amount: 0,
      prevAmount: 0,
    },
    // C. NỢ PHẢI TRẢ
    liabilities: {
      currentLiabilities: {
        code: '310',
        label: 'Nợ ngắn hạn',
        accounts: ['311', '312', '314', '315', '331', '332', '333', '334', '335', '336', '337', '338'],
        amount: 0,
        prevAmount: 0,
      },
      nonCurrentLiabilities: {
        code: '330',
        label: 'Nợ dài hạn',
        accounts: ['341', '343', '347', '352'],
        amount: 0,
        prevAmount: 0,
      },
      totalLiabilities: {
        code: '300',
        label: 'TỔNG NỢ PHẢI TRẢ (300=310+330)',
        amount: 0,
        prevAmount: 0,
      },
    },
    // D. VỐN CHỦ SỞ HỮU
    equity: {
      ownersEquity: { code: '411', label: 'Vốn góp của chủ sở hữu (TK 411)', amount: 0, prevAmount: 0 },
      reserveFunds: { code: '414-418', label: 'Các quỹ (TK 414, 417, 418)', amount: 0, prevAmount: 0 },
      retainedEarnings: { code: '421', label: 'Lợi nhuận sau thuế chưa phân phối (TK 421)', amount: 0, prevAmount: 0 },
      otherEquity: { code: 'other', label: 'Nguồn vốn khác (TK 412, 413)', amount: 0, prevAmount: 0 },
      totalEquity: {
        code: '400',
        label: 'VỐN CHỦ SỞ HỮU',
        amount: 0,
        prevAmount: 0,
      },
    },
    totalLiabilitiesAndEquity: {
      code: '440',
      label: 'TỔNG CỘNG NGUỒN VỐN (440=300+400)',
      amount: 0,
      prevAmount: 0,
      isBalanced: true,
    },
  };

  if (format === 'pdf') {
    return NextResponse.json(
      { error: 'PDF export requires server-side rendering setup. Please use format=json and generate PDF client-side.' },
      { status: 422 }
    );
  }

  return NextResponse.json(report, {
    headers: {
      'Content-Type': 'application/json',
      'X-Report-Standard': 'VAS-TT200-B01-DN',
      'X-Generated-By': 'Tin Học Như Ý ERP',
      'Cache-Control': 'no-store',
    },
  });
}
