import {
  Calculator, Users, Users2, ShoppingCart, Package, Tag,
  Factory, ClipboardList, FileSpreadsheet, Brain,
  TrendingUp, Bell, Settings, LogOut, Search,
  ArrowUpRight, CheckCircle2, AlertCircle, Clock,
  Zap, BarChart3, Building2, Globe, Phone,
} from 'lucide-react';

const modules = [
  // Core Enterprise
  { id: 'accounting', name: 'Kế Toán', desc: 'VAS TT200 · HĐĐT NĐ123', icon: Calculator, color: '#DC1F26', port: 3007, status: 'live' },
  { id: 'hrm', name: 'Nhân Sự', desc: 'BHXH/BHYT · Bảng lương', icon: Users, color: '#DC1F26', port: 3001, status: 'live' },
  { id: 'crm', name: 'CRM', desc: 'Zalo/FB · Pipeline', icon: Users2, color: '#DC1F26', port: 3018, status: 'live' },
  // Commerce
  { id: 'ecommerce', name: 'TMĐT', desc: 'Shopee · Lazada · TikTok', icon: ShoppingCart, color: '#1B4D8A', port: 3008, status: 'live' },
  { id: 'otb', name: 'Mua Hàng', desc: 'OTB · AI Dự báo', icon: Package, color: '#1B4D8A', port: 3009, status: 'live' },
  { id: 'tpm', name: 'Khuyến Mãi', desc: 'TPM · ROI Analytics', icon: Tag, color: '#1B4D8A', port: 3010, status: 'live' },
  // Operations
  { id: 'mrp', name: 'Sản Xuất', desc: 'MRP · BOM · OEE', icon: Factory, color: '#8b5cf6', port: 3005, status: 'live' },
  { id: 'pm', name: 'Dự Án', desc: 'Kanban · Gantt · Agile', icon: ClipboardList, color: '#8b5cf6', port: 5173, status: 'live' },
  // Intelligence
  { id: 'excel-ai', name: 'Excel AI', desc: 'Phân tích dữ liệu AI', icon: FileSpreadsheet, color: '#f59e0b', port: 5174, status: 'live' },
  { id: 'hrm-ai', name: 'HRM AI', desc: 'CV Screening · Chatbot', icon: Brain, color: '#f59e0b', port: 3002, status: 'live' },
];

const kpiCards = [
  { label: 'Doanh thu tháng', value: '2.4 tỷ', change: '+18.5%', positive: true, icon: TrendingUp },
  { label: 'Đơn hàng mới', value: '142', change: '+23 hôm nay', positive: true, icon: ShoppingCart },
  { label: 'Nhân viên active', value: '89', change: '3 mới tháng này', positive: true, icon: Users },
  { label: 'Lệnh SX đang chạy', value: '17', change: '4 trễ deadline', positive: false, icon: Factory },
];

const recentActivities = [
  { icon: CheckCircle2, color: '#22c55e', text: 'Phiếu kế toán #KT2026-0420 đã được duyệt', time: '5 phút trước', module: 'Kế Toán' },
  { icon: Clock, color: '#f59e0b', text: 'Lệnh sản xuất WO-2026-089 sắp đến hạn (2 ngày)', time: '12 phút trước', module: 'Sản Xuất' },
  { icon: CheckCircle2, color: '#22c55e', text: 'Hợp đồng CRM #HD-0156 đã ký xong', time: '25 phút trước', module: 'CRM' },
  { icon: AlertCircle, color: '#DC1F26', text: 'Tồn kho NVL nguyên liệu A dưới mức tối thiểu', time: '1 giờ trước', module: 'Sản Xuất' },
  { icon: CheckCircle2, color: '#1B4D8A', text: 'Đơn hàng Shopee #SP-88471 đã giao thành công', time: '2 giờ trước', module: 'TMĐT' },
  { icon: Clock, color: '#f59e0b', text: 'Báo cáo lương tháng 4 chờ phê duyệt CFO', time: '3 giờ trước', module: 'Nhân Sự' },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0A0B0D' }}>
      {/* Header */}
      <header style={{ background: 'rgba(10,11,13,0.95)', borderBottom: '1px solid rgba(220,31,38,0.12)', backdropFilter: 'blur(20px)' }} className="sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 h-[60px] flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #DC1F26, #1B4D8A)' }}>
              <span className="text-white font-black text-[11px]">TNY</span>
            </div>
            <div>
              <div className="font-extrabold text-[13px] leading-none">
                <span style={{ color: '#1B4D8A' }}>TIN HỌC </span>
                <span style={{ background: 'linear-gradient(90deg,#DC1F26,#FF5555)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>NHƯ Ý</span>
              </div>
              <div className="text-[8px] text-white/30 tracking-[0.1em] uppercase">ERP Portal</div>
            </div>
          </div>

          {/* Search */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-sm flex-1 max-w-[360px] mx-8" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <Search size={13} className="text-white/30" />
            <input type="text" placeholder="Tìm kiếm module, nghiệp vụ, khách hàng..." className="bg-transparent text-[12px] text-white/60 placeholder:text-white/25 outline-none flex-1" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-white/40 hover:text-white/70 transition-colors">
              <Bell size={16} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: '#DC1F26' }} />
            </button>
            <button className="p-2 text-white/40 hover:text-white/70 transition-colors">
              <Settings size={16} />
            </button>
            <div className="w-7 h-7 flex items-center justify-center text-[10px] font-bold text-white" style={{ background: 'linear-gradient(135deg,#DC1F26,#B01820)' }}>
              AD
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-[22px] font-extrabold text-white tracking-tight mb-1">
            Chào buổi sáng, Admin 👋
          </h1>
          <p className="text-[13px] text-white/40">
            Hệ thống ERP Tin Học Như Ý — {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="p-5 rounded-sm" style={{ background: '#161820', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-8 h-8 flex items-center justify-center" style={{ background: 'rgba(220,31,38,0.12)' }}>
                    <Icon size={15} style={{ color: '#DC1F26' }} />
                  </div>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5" style={{ color: kpi.positive ? '#22c55e' : '#f59e0b', background: kpi.positive ? 'rgba(34,197,94,0.1)' : 'rgba(245,158,11,0.1)' }}>
                    {kpi.change}
                  </span>
                </div>
                <div className="text-[24px] font-extrabold text-white tracking-tight mb-0.5">{kpi.value}</div>
                <div className="text-[11px] text-white/40">{kpi.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Modules Grid */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[14px] font-bold text-white">16 Modules ERP</h2>
              <span className="text-[11px] text-white/30">Tất cả đang hoạt động</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {modules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <a
                    key={mod.id}
                    href={`http://localhost:${mod.port}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3.5 rounded-sm transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: '#161820', border: `1px solid ${mod.color}18` }}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="w-7 h-7 flex items-center justify-center" style={{ background: `${mod.color}15` }}>
                        <Icon size={14} style={{ color: mod.color }} />
                      </div>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#22c55e' }} />
                    </div>
                    <div className="text-[12px] font-semibold text-white leading-tight mb-0.5 group-hover:text-white transition-colors">{mod.name}</div>
                    <div className="text-[10px] leading-tight" style={{ color: 'rgba(255,255,255,0.3)' }}>{mod.desc}</div>
                    <div className="mt-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[9px]" style={{ color: mod.color }}>Mở module</span>
                      <ArrowUpRight size={9} style={{ color: mod.color }} />
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Quick Stats */}
            <div className="mt-6 p-5 rounded-sm" style={{ background: 'linear-gradient(135deg,rgba(220,31,38,0.08) 0%,rgba(27,77,138,0.06) 100%)', border: '1px solid rgba(220,31,38,0.12)' }}>
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 size={14} style={{ color: '#DC1F26' }} />
                <span className="text-[12px] font-semibold text-white">Thống kê hệ thống</span>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Modules ERP', value: '16', color: '#DC1F26' },
                  { label: 'Người dùng', value: '89', color: '#1B4D8A' },
                  { label: 'Uptime', value: '99.9%', color: '#22c55e' },
                ].map(s => (
                  <div key={s.label} className="text-center">
                    <div className="text-[20px] font-black mb-0.5" style={{ color: s.color }}>{s.value}</div>
                    <div className="text-[10px] text-white/30">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[14px] font-bold text-white">Hoạt động gần đây</h2>
              <button className="text-[11px]" style={{ color: '#DC1F26' }}>Xem tất cả</button>
            </div>
            <div className="space-y-2">
              {recentActivities.map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <div key={i} className="p-3 rounded-sm" style={{ background: '#161820', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="flex items-start gap-2.5">
                      <Icon size={13} className="shrink-0 mt-0.5" style={{ color: activity.color }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] text-white/70 leading-relaxed">{activity.text}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] px-1.5 py-0.5" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)' }}>{activity.module}</span>
                          <span className="text-[9px] text-white/20">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Company Info */}
            <div className="mt-4 p-4 rounded-sm" style={{ background: '#161820', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-2 mb-3">
                <Building2 size={12} style={{ color: '#DC1F26' }} />
                <span className="text-[11px] font-semibold text-white">Thông tin công ty</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Globe size={10} className="text-white/20 shrink-0" />
                  <span className="text-[10px] text-white/40">tinhocy.vn</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={10} className="text-white/20 shrink-0" />
                  <span className="text-[10px] text-white/40">1900 xxxx</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={10} className="text-white/20 shrink-0" />
                  <span className="text-[10px] text-white/40">MST: 0315868833</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <p className="text-[10px] text-white/20">
            © {new Date().getFullYear()} <span style={{ color: '#DC1F26' }}>Công ty TNHH Tin Học Như Ý</span>. Hệ thống ERP v2.0
          </p>
          <p className="text-[10px] text-white/15">Powered by VietERP Platform · Next.js 14 · TypeScript</p>
        </div>
      </div>
    </div>
  );
}
