import { NextRequest, NextResponse } from 'next/server';

/**
 * POST /api/reports/auto-generate
 * Auto-generate and schedule all financial reports
 *
 * Body: {
 *   tenantId: string
 *   period: 'Q1'|'Q2'|'Q3'|'Q4'|'H1'|'H2'|'YEAR'
 *   year: number
 *   reports: ('balance-sheet'|'income-statement'|'cash-flow'|'tax-summary')[]
 *   recipients?: string[]   // email addresses for auto-send
 *   scheduleNext?: boolean  // auto-schedule next period
 * }
 *
 * GET /api/reports/auto-generate?tenantId=...
 * Get scheduled auto-generation status
 */

interface AutoGenerateRequest {
  tenantId: string;
  period: string;
  year: number;
  reports: string[];
  recipients?: string[];
  scheduleNext?: boolean;
}

export async function POST(req: NextRequest) {
  let body: AutoGenerateRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { tenantId, period, year, reports, recipients = [], scheduleNext = false } = body;

  if (!tenantId || !period || !year || !reports?.length) {
    return NextResponse.json(
      { error: 'Thiếu thông tin bắt buộc: tenantId, period, year, reports' },
      { status: 400 }
    );
  }

  const validReports = ['balance-sheet', 'income-statement', 'cash-flow', 'tax-summary'];
  const invalidReports = reports.filter(r => !validReports.includes(r));
  if (invalidReports.length) {
    return NextResponse.json(
      { error: `Báo cáo không hợp lệ: ${invalidReports.join(', ')}. Hợp lệ: ${validReports.join(', ')}` },
      { status: 400 }
    );
  }

  const quarters: Record<string, [string, string]> = {
    Q1: [`${year}-01-01`, `${year}-03-31`],
    Q2: [`${year}-04-01`, `${year}-06-30`],
    Q3: [`${year}-07-01`, `${year}-09-30`],
    Q4: [`${year}-10-01`, `${year}-12-31`],
    H1: [`${year}-01-01`, `${year}-06-30`],
    H2: [`${year}-07-01`, `${year}-12-31`],
    YEAR: [`${year}-01-01`, `${year}-12-31`],
  };

  if (!quarters[period]) {
    return NextResponse.json(
      { error: `Kỳ báo cáo không hợp lệ: ${period}. Hợp lệ: ${Object.keys(quarters).join(', ')}` },
      { status: 400 }
    );
  }

  const [periodStart, periodEnd] = quarters[period];
  const jobId = `rpt_${tenantId}_${period}${year}_${Date.now()}`;

  // Map report names to VAS standard names
  const reportLabels: Record<string, string> = {
    'balance-sheet': 'Bảng Cân Đối Kế Toán (B01-DN)',
    'income-statement': 'Báo Cáo Kết Quả HĐKD (B02-DN)',
    'cash-flow': 'Báo Cáo Lưu Chuyển Tiền Tệ (B03-DN)',
    'tax-summary': 'Tổng Hợp Thuế (VAT/PIT/CIT)',
  };

  // In production: trigger async report generation job, store in DB
  // await reportQueue.add({ jobId, tenantId, period, year, reports, recipients })

  const response = {
    success: true,
    jobId,
    message: `Đã lên lịch tạo ${reports.length} báo cáo tài chính cho kỳ ${period}/${year}`,
    details: {
      tenantId,
      period,
      year,
      periodStart,
      periodEnd,
      reports: reports.map(r => ({
        id: r,
        name: reportLabels[r],
        status: 'queued',
        estimatedTime: '< 30 giây',
        downloadUrl: `/api/reports/${r}?tenantId=${tenantId}&period=${period}&year=${year}`,
      })),
      recipients: recipients.length > 0 ? recipients : ['(không gửi email)'],
      scheduleNext,
      nextPeriod: scheduleNext ? getNextPeriod(period, year) : null,
      createdAt: new Date().toISOString(),
    },
  };

  return NextResponse.json(response, {
    status: 202,
    headers: {
      'X-Job-Id': jobId,
      'X-Generated-By': 'Tin Học Như Ý ERP',
    },
  });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tenantId = searchParams.get('tenantId') || 'default';

  // In production: fetch from DB
  // const schedules = await prisma.reportSchedule.findMany({ where: { tenantId } })

  const schedules = [
    {
      id: 'sched_quarterly',
      name: 'Báo cáo Quý tự động',
      reports: ['balance-sheet', 'income-statement', 'cash-flow'],
      frequency: 'quarterly',
      nextRun: getNextQuarterEnd(),
      enabled: true,
      recipients: [],
    },
    {
      id: 'sched_annual',
      name: 'Báo cáo Năm tự động',
      reports: ['balance-sheet', 'income-statement', 'cash-flow', 'tax-summary'],
      frequency: 'annually',
      nextRun: `${new Date().getFullYear() + 1}-01-31`,
      enabled: true,
      recipients: [],
    },
  ];

  return NextResponse.json({
    tenantId,
    schedules,
    availableReports: [
      { id: 'balance-sheet', name: 'Bảng Cân Đối Kế Toán (B01-DN)', standard: 'VAS TT200' },
      { id: 'income-statement', name: 'Báo Cáo Kết Quả HĐKD (B02-DN)', standard: 'VAS TT200' },
      { id: 'cash-flow', name: 'Báo Cáo Lưu Chuyển Tiền Tệ (B03-DN)', standard: 'VAS TT200' },
      { id: 'tax-summary', name: 'Tổng Hợp Thuế VAT/PIT/CIT', standard: 'TT219/2013, ND44/2023' },
    ],
    preparedBy: 'Tin Học Như Ý ERP',
  });
}

function getNextPeriod(period: string, year: number): { period: string; year: number } {
  const order = ['Q1', 'Q2', 'Q3', 'Q4'];
  const idx = order.indexOf(period);
  if (idx === -1) return { period: 'Q1', year: year + 1 };
  if (idx < 3) return { period: order[idx + 1], year };
  return { period: 'Q1', year: year + 1 };
}

function getNextQuarterEnd(): string {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  if (month <= 3) return `${year}-03-31`;
  if (month <= 6) return `${year}-06-30`;
  if (month <= 9) return `${year}-09-30`;
  return `${year}-12-31`;
}
