import { NextRequest, NextResponse } from 'next/server';

/**
 * GET /api/reports/tax-summary
 * Auto-generate Tax Summary Report (VAT + PIT + CIT)
 * Compliant with: TT219/2013 (VAT), ND44/2023 (PIT), TT78/2014 (CIT)
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get('tenantId') || 'default';
  const year = parseInt(searchParams.get('year') || String(new Date().getFullYear()));
  const period = searchParams.get('period') || 'YEAR';
  const taxType = searchParams.get('type') || 'all'; // all | vat | pit | cit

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
      reportName: 'Tổng Hợp Nghĩa Vụ Thuế',
      tenantId,
      period,
      periodStart,
      periodEnd,
      year,
      preparedAt: new Date().toISOString(),
      preparedBy: 'Hệ thống ERP Tin Học Như Ý',
      standards: {
        vat: 'Thông tư 219/2013/TT-BTC + Nghị định 44/2023/NĐ-CP',
        pit: 'Nghị định 44/2023/NĐ-CP (Biểu thuế lũy tiến từng phần)',
        cit: 'Thông tư 78/2014/TT-BTC (Thuế suất TNDN 20%)',
      },
    },

    // I. Thuế GTGT (VAT)
    vat: taxType === 'pit' || taxType === 'cit' ? undefined : {
      standard: 'TT219/2013 + NĐ44/2023',
      rates: {
        rate0: { rate: '0%', label: 'Thuế suất 0% (xuất khẩu, dịch vụ quốc tế)', outputTax: 0, inputTax: 0, netTax: 0 },
        rate5: { rate: '5%', label: 'Thuế suất 5% (hàng thiết yếu)', outputTax: 0, inputTax: 0, netTax: 0 },
        rate8: { rate: '8%', label: 'Thuế suất 8% (giảm theo NĐ44/2023)', outputTax: 0, inputTax: 0, netTax: 0 },
        rate10: { rate: '10%', label: 'Thuế suất 10% (tiêu chuẩn)', outputTax: 0, inputTax: 0, netTax: 0 },
      },
      summary: {
        totalOutputTax: 0,   // Tổng thuế GTGT đầu ra (TK 3331)
        totalInputTax: 0,    // Tổng thuế GTGT đầu vào được khấu trừ (TK 1331)
        vatPayable: 0,       // Thuế GTGT phải nộp (nếu dương)
        vatRefundable: 0,    // Thuế GTGT được hoàn (nếu âm)
        carryForward: 0,     // Số thuế GTGT còn được khấu trừ chuyển kỳ sau
      },
      declarations: [
        { month: 1, outputTax: 0, inputTax: 0, netTax: 0, dueDate: `${year}-02-20`, status: 'pending' },
        { month: 2, outputTax: 0, inputTax: 0, netTax: 0, dueDate: `${year}-03-20`, status: 'pending' },
        { month: 3, outputTax: 0, inputTax: 0, netTax: 0, dueDate: `${year}-04-20`, status: 'pending' },
      ],
    },

    // II. Thuế TNCN (PIT)
    pit: taxType === 'vat' || taxType === 'cit' ? undefined : {
      standard: 'NĐ44/2023 — Biểu thuế lũy tiến từng phần',
      rates: [
        { bracket: 1, from: 0, to: 5_000_000, rate: '5%', description: 'Bậc 1: đến 5 triệu/tháng' },
        { bracket: 2, from: 5_000_000, to: 10_000_000, rate: '10%', description: 'Bậc 2: 5-10 triệu/tháng' },
        { bracket: 3, from: 10_000_000, to: 18_000_000, rate: '15%', description: 'Bậc 3: 10-18 triệu/tháng' },
        { bracket: 4, from: 18_000_000, to: 32_000_000, rate: '20%', description: 'Bậc 4: 18-32 triệu/tháng' },
        { bracket: 5, from: 32_000_000, to: 52_000_000, rate: '25%', description: 'Bậc 5: 32-52 triệu/tháng' },
        { bracket: 6, from: 52_000_000, to: 80_000_000, rate: '30%', description: 'Bậc 6: 52-80 triệu/tháng' },
        { bracket: 7, from: 80_000_000, to: Infinity, rate: '35%', description: 'Bậc 7: trên 80 triệu/tháng' },
      ],
      deductions: {
        selfDeduction: 11_000_000,  // NĐ44/2023: 11 triệu/tháng
        dependentDeduction: 4_400_000, // 4.4 triệu/người phụ thuộc/tháng
      },
      summary: {
        totalGrossIncome: 0,        // Tổng thu nhập chịu thuế
        totalDeductions: 0,         // Tổng các khoản giảm trừ
        totalTaxableIncome: 0,      // Thu nhập tính thuế
        totalPITWithheld: 0,        // Tổng TNCN đã khấu trừ (TK 3335)
        totalPITFinalSettlement: 0, // TNCN quyết toán cuối năm
        employeeCount: 0,           // Số lao động
      },
      quarterlyDeclarations: ['Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => ({
        quarter: q,
        grossIncome: 0,
        taxWithheld: 0,
        dueDate: [`${year}-04-30`, `${year}-07-31`, `${year}-10-31`, `${year + 1}-01-31`][i],
        status: 'pending',
      })),
      annualSettlement: {
        deadline: `${year + 1}-03-31`,
        description: 'Quyết toán thuế TNCN — nộp trước 31/03 năm sau',
        status: 'pending',
      },
    },

    // III. Thuế TNDN (CIT)
    cit: taxType === 'vat' || taxType === 'pit' ? undefined : {
      standard: 'TT78/2014/TT-BTC — Thuế suất TNDN 20%',
      standardRate: 0.20,
      smeRate: 0.20,
      notes: 'Doanh nghiệp nhỏ và vừa áp dụng thuế suất 20%',
      summary: {
        totalRevenue: 0,
        totalDeductibleExpenses: 0,
        nonDeductibleExpenses: 0,
        taxableIncome: 0,
        exemptIncome: 0,
        citTaxableIncome: 0,
        citPayable: 0,          // Thuế TNDN phải nộp (TK 3334)
        citPrepaid: 0,          // Tạm nộp trong năm
        citFinalDue: 0,         // Còn phải nộp khi quyết toán
      },
      quarterlyPrepayments: ['Q1', 'Q2', 'Q3', 'Q4'].map((q, i) => ({
        quarter: q,
        estimatedIncome: 0,
        prepayment: 0,
        dueDate: [`${year}-04-30`, `${year}-07-31`, `${year}-10-31`, `${year}-12-31`][i],
        status: 'pending',
      })),
      annualSettlement: {
        deadline: `${year + 1}-03-31`,
        description: 'Quyết toán thuế TNDN — nộp trước 31/03 năm sau',
        status: 'pending',
      },
    },

    // IV. Tổng hợp nghĩa vụ thuế
    consolidatedSummary: {
      vatPayable: 0,
      pitPayable: 0,
      citPayable: 0,
      totalTaxLiability: 0,
      nextPaymentDue: `${year}-${String(new Date().getMonth() + 2).padStart(2, '0')}-20`,
    },
  };

  return NextResponse.json(report, {
    headers: {
      'Content-Type': 'application/json',
      'X-Report-Standard': 'VAS-TT200-Tax',
      'X-Generated-By': 'Tin Học Như Ý ERP',
      'Cache-Control': 'no-store',
    },
  });
}
