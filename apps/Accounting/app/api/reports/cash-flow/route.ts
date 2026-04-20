import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/reports/cash-flow
 * Auto-generate Cash Flow Statement (Báo cáo Lưu chuyển Tiền tệ — Mẫu B03-DN)
 * Supports both Indirect Method (default) and Direct Method
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get('tenantId') || 'default';
  const method = searchParams.get('method') || 'indirect'; // indirect | direct
  const year = parseInt(searchParams.get('year') || String(new Date().getFullYear()));
  const period = searchParams.get('period') || 'YEAR';

  const quarters: Record<string, [string, string]> = {
    Q1: [`${year}-01-01`, `${year}-03-31`],
    Q2: [`${year}-04-01`, `${year}-06-30`],
    Q3: [`${year}-07-01`, `${year}-09-30`],
    Q4: [`${year}-10-01`, `${year}-12-31`],
    H1: [`${year}-01-01`, `${year}-06-30`],
    H2: [`${year}-07-01`, `${year}-12-31`],
    YEAR: [`${year}-01-01`, `${year}-12-31`],
  };
  const [periodStart, periodEnd] = quarters[period] || quarters.YEAR;

  const report = {
    meta: {
      reportName: 'Báo Cáo Lưu Chuyển Tiền Tệ',
      standard: 'VAS TT200 — Mẫu B03-DN',
      method: method === 'direct' ? 'Phương pháp trực tiếp' : 'Phương pháp gián tiếp',
      periodStart,
      periodEnd,
      tenantId,
      currency: 'VND',
      preparedAt: new Date().toISOString(),
      preparedBy: 'Hệ thống ERP Tin Học Như Ý',
    },
    // I. Lưu chuyển tiền từ hoạt động kinh doanh
    operatingActivities: {
      label: 'I. Lưu chuyển tiền từ hoạt động kinh doanh',
      ...(method === 'indirect' ? {
        netProfit: { code: '01', label: 'Lợi nhuận trước thuế', amount: 0, prevAmount: 0 },
        depreciation: { code: '02', label: 'Khấu hao TSCĐ và BĐSĐT', amount: 0, prevAmount: 0 },
        provisionChanges: { code: '03', label: 'Các khoản dự phòng', amount: 0, prevAmount: 0 },
        exchangeGainLoss: { code: '04', label: 'Lãi/lỗ chênh lệch tỷ giá hối đoái do đánh giá lại', amount: 0, prevAmount: 0 },
        investingProfitLoss: { code: '05', label: 'Lãi/lỗ từ hoạt động đầu tư', amount: 0, prevAmount: 0 },
        interestExpense: { code: '06', label: 'Chi phí lãi vay', amount: 0, prevAmount: 0 },
        receivablesChange: { code: '08', label: 'Tăng, giảm các khoản phải thu', amount: 0, prevAmount: 0 },
        inventoriesChange: { code: '09', label: 'Tăng, giảm hàng tồn kho', amount: 0, prevAmount: 0 },
        payablesChange: { code: '10', label: 'Tăng, giảm các khoản phải trả', amount: 0, prevAmount: 0 },
        prepaidExpenseChange: { code: '11', label: 'Tăng, giảm chi phí trả trước', amount: 0, prevAmount: 0 },
        interestPaid: { code: '13', label: 'Tiền lãi vay đã trả', amount: 0, prevAmount: 0 },
        citPaid: { code: '14', label: 'Thuế TNDN đã nộp', amount: 0, prevAmount: 0 },
        otherInflow: { code: '15', label: 'Tiền thu khác từ HĐKD', amount: 0, prevAmount: 0 },
        otherOutflow: { code: '16', label: 'Tiền chi khác cho HĐKD', amount: 0, prevAmount: 0 },
      } : {
        receiptsFromCustomers: { code: '01', label: 'Tiền thu từ bán hàng, cung cấp dịch vụ và DT khác', amount: 0, prevAmount: 0 },
        paymentsToSuppliers: { code: '02', label: 'Tiền chi trả cho người cung cấp hàng hóa và dịch vụ', amount: 0, prevAmount: 0 },
        employeePayments: { code: '03', label: 'Tiền chi trả cho người lao động', amount: 0, prevAmount: 0 },
        interestPaid: { code: '04', label: 'Tiền lãi vay đã trả', amount: 0, prevAmount: 0 },
        citPaid: { code: '05', label: 'Thuế TNDN đã nộp', amount: 0, prevAmount: 0 },
        otherOperating: { code: '06', label: 'Tiền thu/chi khác từ HĐKD', amount: 0, prevAmount: 0 },
      }),
      netOperatingCashFlow: {
        code: '20',
        label: 'Lưu chuyển tiền thuần từ hoạt động kinh doanh',
        amount: 0,
        prevAmount: 0,
      },
    },
    // II. Lưu chuyển tiền từ hoạt động đầu tư
    investingActivities: {
      label: 'II. Lưu chuyển tiền từ hoạt động đầu tư',
      fixedAssetPurchase: { code: '21', label: 'Tiền chi để mua sắm, xây dựng TSCĐ và các TSDH khác', amount: 0, prevAmount: 0 },
      fixedAssetSale: { code: '22', label: 'Tiền thu từ thanh lý, nhượng bán TSCĐ và các TSDH khác', amount: 0, prevAmount: 0 },
      investmentPurchase: { code: '23', label: 'Tiền chi cho vay và mua các công cụ nợ', amount: 0, prevAmount: 0 },
      investmentCollection: { code: '24', label: 'Tiền thu hồi cho vay và bán lại các công cụ nợ', amount: 0, prevAmount: 0 },
      equityInvestment: { code: '25', label: 'Tiền chi đầu tư góp vốn vào đơn vị khác', amount: 0, prevAmount: 0 },
      equityDivestment: { code: '26', label: 'Tiền thu hồi đầu tư góp vốn vào đơn vị khác', amount: 0, prevAmount: 0 },
      interestAndDividends: { code: '27', label: 'Tiền thu lãi cho vay, cổ tức và lợi nhuận được chia', amount: 0, prevAmount: 0 },
      netInvestingCashFlow: {
        code: '30',
        label: 'Lưu chuyển tiền thuần từ hoạt động đầu tư',
        amount: 0,
        prevAmount: 0,
      },
    },
    // III. Lưu chuyển tiền từ hoạt động tài chính
    financingActivities: {
      label: 'III. Lưu chuyển tiền từ hoạt động tài chính',
      equityContribution: { code: '31', label: 'Tiền thu từ phát hành cổ phiếu, nhận vốn góp của chủ sở hữu', amount: 0, prevAmount: 0 },
      equityRepurchase: { code: '32', label: 'Tiền chi trả vốn góp cho các chủ sở hữu, mua lại cổ phiếu', amount: 0, prevAmount: 0 },
      borrowingReceipts: { code: '33', label: 'Tiền thu từ đi vay', amount: 0, prevAmount: 0 },
      borrowingRepayments: { code: '34', label: 'Tiền chi trả nợ gốc vay', amount: 0, prevAmount: 0 },
      dividendsPaid: { code: '36', label: 'Cổ tức, lợi nhuận đã trả cho chủ sở hữu', amount: 0, prevAmount: 0 },
      netFinancingCashFlow: {
        code: '40',
        label: 'Lưu chuyển tiền thuần từ hoạt động tài chính',
        amount: 0,
        prevAmount: 0,
      },
    },
    // Tổng hợp
    summary: {
      netCashChange: {
        code: '50',
        label: 'Lưu chuyển tiền thuần trong kỳ (50 = 20 + 30 + 40)',
        amount: 0,
        prevAmount: 0,
      },
      openingCash: {
        code: '60',
        label: 'Tiền và tương đương tiền đầu kỳ',
        amount: 0,
        prevAmount: 0,
      },
      exchangeEffect: {
        code: '61',
        label: 'Ảnh hưởng của thay đổi tỷ giá quy đổi ngoại tệ',
        amount: 0,
        prevAmount: 0,
      },
      closingCash: {
        code: '70',
        label: 'Tiền và tương đương tiền cuối kỳ (70 = 50 + 60 + 61)',
        amount: 0,
        prevAmount: 0,
      },
    },
  };

  return NextResponse.json(report, {
    headers: {
      'Content-Type': 'application/json',
      'X-Report-Standard': 'VAS-TT200-B03-DN',
      'X-Generated-By': 'Tin Học Như Ý ERP',
      'Cache-Control': 'no-store',
    },
  });
}
