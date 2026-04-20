"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CircuitBackground from "./CircuitBackground";
import { ArrowRight, Calculator, Users, Factory, ShoppingCart, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const card1Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const card2Y = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const card3Y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={containerRef} className="relative min-h-screen pt-[120px] md:pt-[160px] pb-[60px] md:pb-[80px]">
      <CircuitBackground variant="hero" className="opacity-40" />

      {/* Brand gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(220,31,38,0.07),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_80%,rgba(27,77,138,0.05),transparent)]" />

      <div className="max-w-[1400px] mx-auto px-5 md:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="max-w-[560px]">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 border text-[11px] font-medium tracking-[0.1em] uppercase"
              style={{ borderColor: "rgba(220, 31, 38, 0.3)", background: "rgba(220, 31, 38, 0.07)", color: "#FF6666" }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#DC1F26] animate-pulse" />
              Tin Học Như Ý — Giải pháp số cho doanh nghiệp Việt
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-[clamp(2rem,6.5vw,4.2rem)] font-extrabold tracking-[-0.03em] leading-[1.08] mb-5 md:mb-6"
            >
              <span className="text-white">Phần mềm ERP</span>
              <br />
              <span style={{
                background: "linear-gradient(135deg, #DC1F26 0%, #FF5555 45%, #1B4D8A 85%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Toàn diện cho
              </span>
              <br />
              <span className="text-white">Doanh nghiệp Việt</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-[15px] md:text-[17px] text-text-secondary leading-[1.7] mb-6 md:mb-8 max-w-[480px]"
            >
              16 modules ERP tích hợp — từ Kế toán VAS TT200, Nhân sự BHXH/BHYT đến Sản xuất MRP và Thương mại điện tử. Hỗ trợ AI thông minh, triển khai nhanh trong 7 ngày.
            </motion.p>

            {/* Key benefits */}
            <motion.ul
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="space-y-2 mb-7"
            >
              {[
                "Tuân thủ VAS TT200 & Nghị định 123/2020 (HĐĐT)",
                "Tính lương tự động: BHXH, BHYT, BHTN, PIT",
                "Tích hợp ngân hàng, VietQR, MoMo, VNPay",
                "Hỗ trợ 24/7 bởi đội kỹ thuật Tin Học Như Ý",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0" style={{ color: "#DC1F26" }} />
                  <span className="text-[13px] text-text-secondary">{item}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.68 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-8 md:mb-10"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 sharp-button px-6 py-3.5 md:py-3 text-[15px] md:text-[14px] font-semibold min-h-[48px] rounded-sm"
              >
                Dùng thử miễn phí 30 ngày
              </a>
              <a
                href="#modules"
                className="inline-flex items-center gap-1.5 text-[15px] md:text-[14px] text-text-secondary hover:text-text-primary transition-colors font-medium group min-h-[48px]"
              >
                Xem tất cả modules
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.78 }}
              className="flex items-baseline gap-6 md:gap-8 flex-wrap pt-4 border-t border-border"
            >
              {[
                { value: "16", label: "Modules ERP" },
                { value: "500+", label: "Doanh nghiệp" },
                { value: "99.9%", label: "Uptime SLA" },
                { value: "7 ngày", label: "Triển khai" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-1.5 md:gap-2">
                  <span className="text-[20px] md:text-[22px] font-bold text-white tracking-[-0.02em]">{stat.value}</span>
                  <span className="text-[10px] md:text-[11px] text-text-tertiary uppercase tracking-[0.05em]">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Cards - desktop */}
          <div className="hidden md:block relative h-[520px] lg:h-[580px]" style={{ perspective: "1200px" }}>
            {/* Card 1: Core Enterprise */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotateX: 25 }}
              animate={{ opacity: 1, x: 0, rotateX: 25 }}
              whileHover={{ rotateX: 15 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              style={{ y: card1Y, transformStyle: "preserve-3d" }}
              className="absolute top-0 left-0 right-0"
            >
              <div className="relative overflow-hidden" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 40%, rgba(8, 9, 10, 0.98) 100%)", border: "1px solid rgba(220, 31, 38, 0.2)", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(220, 31, 38, 0.1)" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, transparent 50%, rgba(0, 0, 0, 0.3) 100%)" }} />
                <div className="p-5 relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 flex items-center justify-center" style={{ backgroundColor: "rgba(220, 31, 38, 0.15)" }}>
                      <Calculator size={16} style={{ color: "#DC1F26" }} />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-semibold text-text-primary leading-relaxed">Core Enterprise</h3>
                      <p className="text-[11px] text-text-tertiary leading-relaxed">Kế toán VAS · Nhân sự · CRM</p>
                    </div>
                    <div className="ml-auto">
                      <span className="text-[9px] px-2 py-0.5 font-bold rounded-full" style={{ background: "rgba(220, 31, 38, 0.15)", color: "#DC1F26" }}>LIVE</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {["Accounting", "HRM", "CRM"].map((p) => (
                      <span key={p} className="text-[10px] px-2.5 py-1 font-medium" style={{ background: "rgba(220, 31, 38, 0.1)", color: "#FF6666" }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Commerce */}
            <motion.div
              initial={{ opacity: 0, x: -20, rotateX: 20 }}
              animate={{ opacity: 1, x: 0, rotateX: 20 }}
              whileHover={{ rotateX: 12 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              style={{ y: card2Y, transformStyle: "preserve-3d" }}
              className="absolute top-[160px] left-0 z-20"
            >
              <div className="w-[220px] p-4 relative overflow-hidden" style={{ background: "linear-gradient(145deg, rgba(40, 43, 50, 0.98) 0%, rgba(22, 24, 28, 0.95) 40%, rgba(8, 9, 10, 0.98) 100%)", border: "1px solid rgba(27, 77, 138, 0.25)", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6), inset 0 1px 0 0 rgba(27, 77, 138, 0.15)" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, transparent 50%, rgba(0, 0, 0, 0.35) 100%)" }} />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 flex items-center justify-center" style={{ backgroundColor: "rgba(27, 77, 138, 0.2)" }}>
                      <ShoppingCart size={14} style={{ color: "#4A90D9" }} />
                    </div>
                    <span className="text-[13px] font-semibold text-text-primary leading-relaxed">Commerce</span>
                  </div>
                  <p className="text-[11px] text-text-tertiary mb-2 leading-relaxed">Thương mại & Bán hàng</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["Ecommerce", "OTB", "TPM"].map((p) => (
                      <span key={p} className="text-[10px] px-2.5 py-1 font-medium" style={{ background: "rgba(27, 77, 138, 0.12)", color: "#6AABFF" }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3: Operations */}
            <motion.div
              initial={{ opacity: 0, x: 40, rotateX: 22 }}
              animate={{ opacity: 1, x: 0, rotateX: 22 }}
              whileHover={{ rotateX: 14 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              style={{ y: card3Y, transformStyle: "preserve-3d" }}
              className="absolute top-[280px] left-[80px] right-0"
            >
              <div className="relative overflow-hidden" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 40%, rgba(8, 9, 10, 0.98) 100%)", border: "1px solid rgba(139, 92, 246, 0.2)", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(139, 92, 246, 0.1)" }}>
                <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(255, 255, 255, 0.06) 0%, transparent 50%, rgba(0, 0, 0, 0.3) 100%)" }} />
                <div className="p-4 relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 flex items-center justify-center" style={{ backgroundColor: "rgba(139, 92, 246, 0.15)" }}>
                      <Factory size={14} style={{ color: "#8b5cf6" }} />
                    </div>
                    <span className="text-[13px] font-semibold text-text-primary leading-relaxed">Operations</span>
                  </div>
                  <p className="text-[11px] text-text-tertiary mb-2 leading-relaxed">Sản xuất & Vận hành</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["MRP", "PM", "ExcelAI"].map((p) => (
                      <span key={p} className="text-[10px] px-2.5 py-1 font-medium" style={{ background: "rgba(139, 92, 246, 0.1)", color: "#a78bfa" }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 4: Intelligence */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
              className="absolute top-[430px] right-0"
            >
              <div className="w-[200px] p-4 relative overflow-hidden" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 40%, rgba(8, 9, 10, 0.98) 100%)", border: "1px solid rgba(245, 158, 11, 0.2)", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(245, 158, 11, 0.1)" }}>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 flex items-center justify-center" style={{ backgroundColor: "rgba(245, 158, 11, 0.15)" }}>
                      <Users size={14} style={{ color: "#f59e0b" }} />
                    </div>
                    <span className="text-[13px] font-semibold text-text-primary leading-relaxed">AI Copilot</span>
                  </div>
                  <p className="text-[11px] text-text-tertiary mb-2 leading-relaxed">Trợ lý Thông minh</p>
                  <div className="flex flex-wrap gap-1.5">
                    {["HRM-AI", "ExcelAI"].map((p) => (
                      <span key={p} className="text-[10px] px-2.5 py-1 font-medium" style={{ background: "rgba(245, 158, 11, 0.1)", color: "#fbbf24" }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Mobile cards */}
          <div className="md:hidden -mx-5 px-5 overflow-x-auto">
            <div className="flex gap-3 pb-4" style={{ minWidth: "max-content" }}>
              {[
                { name: "Core Enterprise", desc: "Kế toán, Nhân sự, CRM", tags: ["Accounting", "HRM", "CRM"], color: "#DC1F26", Icon: Calculator },
                { name: "Commerce", desc: "Thương mại & Bán hàng", tags: ["Ecommerce", "OTB", "TPM"], color: "#1B4D8A", Icon: ShoppingCart },
                { name: "Operations", desc: "Sản xuất & Vận hành", tags: ["MRP", "PM"], color: "#8b5cf6", Icon: Factory },
                { name: "AI Copilot", desc: "Trợ lý Thông minh", tags: ["HRM-AI", "ExcelAI"], color: "#f59e0b", Icon: Users },
              ].map((card) => (
                <div key={card.name} className="w-[200px] shrink-0 p-4 border bg-bg-elevated/80" style={{ borderColor: `${card.color}25` }}>
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="w-7 h-7 flex items-center justify-center" style={{ backgroundColor: `${card.color}18` }}>
                      <card.Icon size={14} style={{ color: card.color }} />
                    </div>
                    <span className="text-[13px] font-semibold text-text-primary leading-relaxed">{card.name}</span>
                  </div>
                  <p className="text-[11px] text-text-tertiary mb-2 leading-relaxed">{card.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {card.tags.map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 font-medium" style={{ backgroundColor: `${card.color}12`, color: card.color }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg to-transparent pointer-events-none" />
    </section>
  );
}
