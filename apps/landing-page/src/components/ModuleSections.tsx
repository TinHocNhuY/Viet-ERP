"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "./ScrollReveal";
import CircuitBackground from "./CircuitBackground";
import { ArrowRight, Calculator, Users, Users2, ShoppingCart, Package, Tag, Factory, ClipboardList, FileSpreadsheet, Brain } from "lucide-react";

function SectionDivider() {
  return (
    <div className="max-w-[1400px] mx-auto px-6">
      <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }} />
    </div>
  );
}

function CoreSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const BRAND = "#DC1F26";

  const mods = [
    { id: "accounting", name: "Kế Toán", icon: Calculator, desc: "VAS TT200 · HĐĐT NĐ123" },
    { id: "hrm", name: "Nhân Sự", icon: Users, desc: "BHXH/BHYT · Lương tự động" },
    { id: "crm", name: "CRM", icon: Users2, desc: "Zalo/FB · Pipeline bán hàng" },
  ];

  return (
    <div id="module-accounting" ref={ref} className="py-[80px] md:py-[120px] relative overflow-hidden">
      <CircuitBackground variant="products" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_0%_50%,rgba(220,31,38,0.04),transparent)]" />
      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <ScrollReveal direction="up">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: `${BRAND}15` }}>
                <Calculator size={20} style={{ color: BRAND }} />
              </div>
              <p className="text-[11px] tracking-[0.1em] uppercase font-semibold" style={{ color: BRAND }}>Core Enterprise</p>
            </div>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-5">
              <span style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, #FF5555 50%, #ff8888 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Kế toán, Nhân sự, CRM
              </span>
              <br />
              <span className="text-text-tertiary">chuẩn doanh nghiệp Việt.</span>
            </h2>
            <p className="text-[15px] text-text-secondary leading-[1.7] mb-5 max-w-[420px]">
              Tuân thủ VAS TT200, hoá đơn điện tử NĐ123, BHXH/BHYT/BHTN. Tích hợp VNPay, VietQR, 20+ ngân hàng Việt Nam, Zalo OA và Facebook.
            </p>
            <ul className="space-y-1.5 mb-6">
              {["Báo cáo tài chính tự động theo quý/năm", "Tính lương tự động, đầy đủ các khoản trích nộp", "Pipeline bán hàng với xác suất chốt deal AI"].map(t => (
                <li key={t} className="flex items-center gap-2 text-[12px] text-text-tertiary">
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: BRAND }} />
                  {t}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-[14px] font-semibold hover:gap-2.5 transition-all group min-h-[44px] items-center" style={{ color: BRAND }}>
              Tìm hiểu thêm <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div style={{ perspective: "1000px" }}>
              <motion.div style={{ y }} className="relative" whileHover={{ rotateX: 8 }} transition={{ duration: 0.3 }} initial={{ rotateX: 12 }} animate={{ rotateX: 12 }}>
                <div className="overflow-hidden relative p-6" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 50%, rgba(12, 13, 15, 0.95) 100%)", border: `1px solid ${BRAND}20`, boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 ${BRAND}10`, transformStyle: "preserve-3d" }}>
                  <div className="absolute inset-0 pointer-events-none z-10" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 25%, transparent 50%, rgba(0,0,0,0.35) 100%)" }} />
                  <div className="grid grid-cols-3 gap-3 relative z-0">
                    {mods.map((p) => (
                      <div key={p.id} className="group/card p-4 bg-bg-tertiary/50 border border-border transition-all duration-300" style={{ borderColor: `${BRAND}10` }}>
                        <p.icon size={18} className="mb-2 group-hover/card:scale-110 transition-transform" style={{ color: BRAND }} />
                        <p className="text-[13px] font-semibold text-text-primary mb-0.5 leading-relaxed">{p.name}</p>
                        <p className="text-[10px] text-text-tertiary leading-relaxed">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

function CommerceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const BRAND = "#1B4D8A";

  const mods = [
    { id: "ecommerce", name: "TMĐT", icon: ShoppingCart, desc: "Shopee · Lazada · TikTok" },
    { id: "otb", name: "Mua Hàng", icon: Package, desc: "OTB · AI Dự báo nhu cầu" },
    { id: "tpm", name: "Khuyến Mãi", icon: Tag, desc: "TPM · ROI Analytics" },
  ];

  return (
    <div id="module-ecommerce" ref={ref} className="py-[80px] md:py-[120px] relative overflow-hidden">
      <CircuitBackground variant="products" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_50%,rgba(27,77,138,0.05),transparent)]" />
      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <ScrollReveal delay={0.15} className="order-2 lg:order-1">
            <div style={{ perspective: "1000px" }}>
              <motion.div style={{ y }} className="relative" whileHover={{ rotateX: 8 }} transition={{ duration: 0.3 }} initial={{ rotateX: 12 }} animate={{ rotateX: 12 }}>
                <div className="overflow-hidden relative p-6" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 50%, rgba(12, 13, 15, 0.95) 100%)", border: `1px solid ${BRAND}25`, boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 ${BRAND}12`, transformStyle: "preserve-3d" }}>
                  <div className="absolute inset-0 pointer-events-none z-10" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 25%, transparent 50%, rgba(0,0,0,0.35) 100%)" }} />
                  <div className="grid grid-cols-3 gap-3 relative z-0">
                    {mods.map((p) => (
                      <div key={p.id} className="group/card p-4 bg-bg-tertiary/50 border border-border transition-all duration-300">
                        <p.icon size={18} className="mb-2 group-hover/card:scale-110 transition-transform" style={{ color: "#4A90D9" }} />
                        <p className="text-[13px] font-semibold text-text-primary mb-0.5 leading-relaxed">{p.name}</p>
                        <p className="text-[10px] text-text-tertiary leading-relaxed">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: `${BRAND}18` }}>
                <ShoppingCart size={20} style={{ color: "#4A90D9" }} />
              </div>
              <p className="text-[11px] tracking-[0.1em] uppercase font-semibold" style={{ color: "#4A90D9" }}>Commerce & Trade</p>
            </div>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-5">
              <span style={{
                background: `linear-gradient(135deg, #4A90D9 0%, ${BRAND} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Thương mại & Bán hàng
              </span>
              <br />
              <span className="text-text-tertiary">đa kênh, tối ưu.</span>
            </h2>
            <p className="text-[15px] text-text-secondary leading-[1.7] mb-5 max-w-[420px]">
              TMĐT kết nối Shopee, Lazada, TikTok Shop. Thanh toán VNPay/MoMo/ZaloPay. Vận chuyển GHN/GHTK/Viettel Post. OTB và Trade Promotion end-to-end.
            </p>
            <ul className="space-y-1.5 mb-6">
              {["Quản lý tồn kho đa kênh đồng bộ real-time", "Dự báo nhu cầu AI, tối ưu margin hàng mùa vụ", "Quản lý và đối soát claim khuyến mãi tự động"].map(t => (
                <li key={t} className="flex items-center gap-2 text-[12px] text-text-tertiary">
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: "#4A90D9" }} />
                  {t}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-[14px] font-semibold hover:gap-2.5 transition-all group min-h-[44px] items-center" style={{ color: "#4A90D9" }}>
              Tìm hiểu thêm <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

function OperationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const BRAND = "#8b5cf6";

  const mods = [
    { id: "mrp", name: "Sản Xuất", icon: Factory, desc: "MRP · BOM · OEE · IoT" },
    { id: "pm", name: "Quản Lý Dự Án", icon: ClipboardList, desc: "Kanban · Gantt · Agile" },
  ];

  return (
    <div id="module-mrp" ref={ref} className="py-[80px] md:py-[120px] relative overflow-hidden">
      <CircuitBackground variant="products" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_0%_50%,rgba(139,92,246,0.04),transparent)]" />
      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: `${BRAND}15` }}>
                <Factory size={20} style={{ color: BRAND }} />
              </div>
              <p className="text-[11px] tracking-[0.1em] uppercase font-semibold" style={{ color: BRAND }}>Operations & Manufacturing</p>
            </div>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-5">
              <span style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, #a78bfa 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Sản xuất & Vận hành
              </span>
              <br />
              <span className="text-text-tertiary">thông minh, tự động.</span>
            </h2>
            <p className="text-[15px] text-text-secondary leading-[1.7] mb-5 max-w-[420px]">
              MRP/MES toàn diện cho nhà máy: BOM, Work Orders, Quality NCR/CAPA, OEE tracking. Tích hợp IoT thiết bị sản xuất. AI tự động lên lịch tối ưu.
            </p>
            <ul className="space-y-1.5 mb-6">
              {["Hoạch định sản xuất tự động theo đơn hàng", "Kiểm soát chất lượng NCR/CAPA đầy đủ", "Quản lý dự án Kanban/Gantt tích hợp với ERP"].map(t => (
                <li key={t} className="flex items-center gap-2 text-[12px] text-text-tertiary">
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: BRAND }} />
                  {t}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-[14px] font-semibold hover:gap-2.5 transition-all group min-h-[44px] items-center" style={{ color: BRAND }}>
              Tìm hiểu thêm <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div style={{ perspective: "1000px" }}>
              <motion.div style={{ y }} className="relative" whileHover={{ rotateX: 8 }} transition={{ duration: 0.3 }} initial={{ rotateX: 12 }} animate={{ rotateX: 12 }}>
                <div className="overflow-hidden relative p-6" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 50%, rgba(12, 13, 15, 0.95) 100%)", border: `1px solid ${BRAND}20`, boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 ${BRAND}10`, transformStyle: "preserve-3d" }}>
                  <div className="absolute inset-0 pointer-events-none z-10" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 25%, transparent 50%, rgba(0,0,0,0.35) 100%)" }} />
                  <div className="grid grid-cols-2 gap-3 relative z-0">
                    {mods.map((p) => (
                      <div key={p.id} className="group/card p-4 bg-bg-tertiary/50 border border-border transition-all duration-300">
                        <p.icon size={18} className="mb-2 group-hover/card:scale-110 transition-transform" style={{ color: BRAND }} />
                        <p className="text-[13px] font-semibold text-text-primary mb-0.5 leading-relaxed">{p.name}</p>
                        <p className="text-[10px] text-text-tertiary leading-relaxed">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

function IntelligenceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const BRAND = "#f59e0b";

  const mods = [
    { id: "excel-ai", name: "Excel AI", icon: FileSpreadsheet, desc: "Phân tích dữ liệu bằng AI" },
    { id: "hrm-ai", name: "HRM AI", icon: Brain, desc: "Nhân sự tích hợp AI Claude" },
  ];

  return (
    <div id="module-excel-ai" ref={ref} className="py-[80px] md:py-[120px] relative overflow-hidden">
      <CircuitBackground variant="products" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_50%,rgba(245,158,11,0.04),transparent)]" />
      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <ScrollReveal delay={0.15} className="order-2 lg:order-1">
            <div style={{ perspective: "1000px" }}>
              <motion.div style={{ y }} className="relative" whileHover={{ rotateX: 8 }} transition={{ duration: 0.3 }} initial={{ rotateX: 12 }} animate={{ rotateX: 12 }}>
                <div className="overflow-hidden relative p-6" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 50%, rgba(12, 13, 15, 0.95) 100%)", border: `1px solid ${BRAND}20`, boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 ${BRAND}10`, transformStyle: "preserve-3d" }}>
                  <div className="absolute inset-0 pointer-events-none z-10" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 25%, transparent 50%, rgba(0,0,0,0.35) 100%)" }} />
                  <div className="relative z-0">
                    <div className="mb-4 p-3 border font-mono text-[10px]" style={{ background: "rgba(0,0,0,0.5)", borderColor: `${BRAND}20` }}>
                      <div className="flex items-center gap-2 mb-2 text-text-tertiary">
                        <span style={{ color: BRAND }}>AI Như Ý</span>
                        <span>Đang phân tích bao_cao_q4.xlsx...</span>
                      </div>
                      <div style={{ color: "#22c55e" }}>Tìm thấy 5 insights, 2 bất thường</div>
                      <div className="mt-1 text-text-tertiary">Doanh thu tháng 11 tăng 23% so với kỳ trước</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {mods.map((p) => (
                        <div key={p.id} className="group/card p-4 bg-bg-tertiary/50 border border-border transition-all duration-300">
                          <p.icon size={18} className="mb-2 group-hover/card:scale-110 transition-transform" style={{ color: BRAND }} />
                          <p className="text-[13px] font-semibold text-text-primary mb-0.5 leading-relaxed">{p.name}</p>
                          <p className="text-[10px] text-text-tertiary leading-relaxed">{p.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center" style={{ backgroundColor: `${BRAND}15` }}>
                <Brain size={20} style={{ color: BRAND }} />
              </div>
              <p className="text-[11px] tracking-[0.1em] uppercase font-semibold" style={{ color: BRAND }}>AI & Intelligence</p>
            </div>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-5">
              <span style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, #fcd34d 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Trí tuệ Nhân tạo
              </span>
              <br />
              <span className="text-text-tertiary">cho mọi quy trình.</span>
            </h2>
            <p className="text-[15px] text-text-secondary leading-[1.7] mb-5 max-w-[420px]">
              Tích hợp Claude AI (Anthropic) trong từng module: phân tích Excel tự động, sàng lọc CV AI, dự báo doanh thu, chatbot HR 24/7 và đề xuất quyết định thông minh.
            </p>
            <ul className="space-y-1.5 mb-6">
              {["Upload Excel, AI phân tích insights trong 5 giây", "CV screening AI — giảm 80% thời gian tuyển dụng", "Chatbot Như Ý AI hỗ trợ nhân viên 24/7"].map(t => (
                <li key={t} className="flex items-center gap-2 text-[12px] text-text-tertiary">
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: BRAND }} />
                  {t}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-flex items-center gap-1.5 text-[14px] font-semibold hover:gap-2.5 transition-all group min-h-[44px] items-center" style={{ color: BRAND }}>
              Tìm hiểu thêm <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

export default function ModuleSections() {
  return (
    <section id="modules">
      <CoreSection />
      <SectionDivider />
      <CommerceSection />
      <SectionDivider />
      <OperationsSection />
      <SectionDivider />
      <IntelligenceSection />
    </section>
  );
}
