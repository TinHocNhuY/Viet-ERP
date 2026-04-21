import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/reports/income-statement
 * Auto-generate Income Statement (Báo cáo Kết quả Hoạt động Kinh doanh — Mẫu B02-DN)
 *
 * Query params:
 *   - from: ISO date start (default: start of current quarter)
 *   - to: ISO date end (default: today)
 *   - tenantId: tenant identifier
 *   - period: Q1|Q2|Q3|Q4|H1|H2|YEAR (shorthand)
 *   - year: fiscal year (default: current year)
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get('tenantId') || 'default';
  const period = searchParams.get('period');
  const year = parseInt(searchParams.get('year') || String(new Date().getFullYear()));

  let periodStart: string;
  let periodEnd: string;

  if (period) {
    const quarters: Record<string, [string, string]> = {
      Q1: [`${year}-01-01`, `${year}-03-31`],
      Q2: [`${year}-04-01`, `${year}-06-30`],
      Q3: [`${year}-07-01`, `${year}-09-30`],
      Q4: [`${year}-10-01`, `${year}-12-31`],
      H1: [`${year}-01-01`, `${year}-06-30`],
      H2: [`${year}-07-01`, `${year}-12-31`],
      YEAR: [`${year}-01-01`, `${year}-12-31`],
    };
    [periodStart, periodEnd] = quarters[period] || quarters.Q1;
  } else {
    periodStart = searchParams.get('from') || `${year}-01-01`;
    periodEnd = searchParams.get('to') || new Date().toISOString().split('T')[0];
  }

  // NOTE: In production, fetch GL entries from DB and compute these values
  // const entries = await prisma.journalLine.findMany({ where: { date: { gte: new Date(periodStart), lte: new Date(periodEnd) }, tenantId } })
  // Then aggregate by account prefix

  const report = {
    meta: {
      reportName: 'Báo Cáo Kết Quả Hoạt Động Kinh Doanh',
      standard: 'VAS TT200 — Mẫu B02-DN',
      periodStart,
      periodEnd,
      tenantId,
      currency: 'VND',
      preparedAt: new Date().toISOString(),
      preparedBy: 'Hệ thống ERP Tin Học Như Ý',
    },
    // 1. Doanh thu và thu nhập
    revenue: {
      grossRevenue: {
        code: '01',
        label: 'Doanh thu bán hàng và cung cấp dịch vụ',
        accounts: ['511', '512'],
        amount: 0,
        prevAmount: 0,
      },
      revenueDeductions: {
        code: '02',
        label: 'Các khoản giảm trừ doanh thu (TK 521)',
        accounts: ['521'],
        amount: 0,
        prevAmount: 0,
      },
      netRevenue: {
        code: '10',
        label: 'Doanh thu thuần (10 = 01 - 02)',
        amount: 0,
        prevAmount: 0,
      },
    },
    // 2. Giá vốn và lợi nhuận gộp
    costAndGrossProfit: {
      costOfGoodsSold: {
        code: '11',
        label: 'Giá vốn hàng bán (TK 632)',
        accounts: ['632'],
        amount: 0,
        prevAmount: 0,
      },
      grossProfit: {
        code: '20',
        label: 'Lợi nhuận gộp về bán hàng và CCDV (20 = 10 - 11)',
        amount: 0,
        prevAmount: 0,
      },
    },
    // 3. Hoạt động tài chính
    financialActivities: {
      financialIncome: {
        code: '21',
        label: 'Doanh thu hoạt động tài chính (TK 515)',
        accounts: ['515'],
        amount: 0,
        prevAmount: 0,
      },
      financialExpenses: {
        code: '22',
        label: 'Chi phí tài chính (TK 635)',
        accounts: ['635'],
        amount: 0,
        prevAmount: 0,
      },
      interestExpenses: {
        code: '23',
        label: 'Trong đó: Chi phí lãi vay',
        amount: 0,
        prevAmount: 0,
      },
    },
    // 4. Chi phí hoạt động
    operatingExpenses: {
      sellingExpenses: {
        code: '25',
        label: 'Chi phí bán hàng (TK 641)',
        accounts: ['641'],
        amount: 0,
        prevAmount: 0,
      },
      adminExpenses: {
        code: '26',
        label: 'Chi phí quản lý doanh nghiệp (TK 642)',
        accounts: ['642'],
        amount: 0,
        prevAmount: 0,
      },
      operatingProfit: {
        code: '30',
        label: 'Lợi nhuận thuần từ HĐKD (30 = 20 + 21 - 22 - 25 - 26)',
        amount: 0,
        prevAmount: 0,
      },
    },
    // 5. Thu nhập và chi phí khác
    otherActivities: {
      otherIncome: {
        code: '31',
        label: 'Thu nhập khác (TK 711)',
        accounts: ['711'],
        amount: 0,
        prevAmount: 0,
      },
      otherExpenses: {
        code: '32',
        label: 'Chi phí khác (TK 811)',
        accounts: ['811'],
        amount: 0,
        prevAmount: 0,
      },
      otherProfit: {
        code: '40',
        label: 'Lợi nhuận khác (40 = 31 - 32)',
        amount: 0,
        prevAmount: 0,
      },
    },
    // 6. Kết quả
    result: {
      profitBeforeTax: {
        code: '50',
        label: 'Tổng lợi nhuận kế toán trước thuế (50 = 30 + 40)',
        amount: 0,
        prevAmount: 0,
      },
      currentCIT: {
        code: '51',
        label: 'Chi phí thuế TNDN hiện hành (TK 821)',
        accounts: ['821_current'],
        amount: 0,
        prevAmount: 0,
      },
      deferredCIT: {
        code: '52',
        label: 'Chi phí thuế TNDN hoãn lại',
        amount: 0,
        prevAmount: 0,
      },
      netProfit: {
        code: '60',
        label: 'Lợi nhuận sau thuế TNDN (60 = 50 - 51 - 52)',
        amount: 0,
        prevAmount: 0,
      },
      eps: {
        code: '70',
        label: 'Lãi cơ bản trên cổ phiếu (VND/cổ phiếu)',
        amount: 0,
        prevAmount: 0,
      },
    },
  };

  return NextResponse.json(report, {
    headers: {
      'Content-Type': 'application/json',
      'X-Report-Standard': 'VAS-TT200-B02-DN',
      'X-Generated-By': 'Tin Học Như Ý ERP',
      'Cache-Control': 'no-store',
    },
  });
}
