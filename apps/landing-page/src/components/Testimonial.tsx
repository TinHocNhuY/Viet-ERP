"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import CircuitBackground from "./CircuitBackground";

export default function Testimonial() {
  return (
    <section className="py-[80px] md:py-[140px] bg-bg relative overflow-hidden">
      <CircuitBackground variant="testimonial" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(27,77,138,0.04),transparent)]" />

      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <ScrollReveal className="max-w-[900px] mx-auto text-center">
          <p className="text-[11px] tracking-[0.12em] uppercase mb-12 font-semibold" style={{ color: "#DC1F26" }}>
            Khách hàng nói gì về chúng tôi
          </p>

          <blockquote
            className="text-[clamp(1.4rem,3vw,2.5rem)] font-bold tracking-[-0.03em] leading-[1.25] mb-10"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            &ldquo;Tin Học Như Ý ERP giúp chúng tôi tiết kiệm 40% thời gian xử lý kế toán và tính lương. Hệ thống tuân thủ đúng chuẩn VAS TT200, hoá đơn điện tử NĐ123 cực kỳ chính xác. Đội ngũ hỗ trợ tận tâm 24/7.&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <div className="w-[48px] h-[48px] flex items-center justify-center" style={{ background: "linear-gradient(135deg, #DC1F26, #1B4D8A)" }}>
              <span className="text-[16px] font-bold text-white">NV</span>
            </div>
            <div className="text-left">
              <p className="text-[14px] font-semibold text-text-primary">Nguyễn Văn An</p>
              <p className="text-[12px] text-text-tertiary">Giám đốc Tài chính, Công ty CP Sản xuất ABC</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-24 grid md:grid-cols-3 gap-6">
          {[
            {
              quote: "Module Kế toán của Tin Học Như Ý xử lý được toàn bộ nghiệp vụ VAS TT200. Báo cáo tài chính tự động theo quý, xuất HĐĐT NĐ123 chỉ 1 click. Tiết kiệm 3 nhân sự kế toán.",
              name: "Trần Thị Mai",
              role: "Kế toán trưởng, Công ty TNHH Thương mại Hải Long",
              initials: "TM",
              modules: ["Kế Toán", "Nhân Sự"],
              category: "Core",
              color: "#DC1F26",
            },
            {
              quote: "Hệ thống CRM và TMĐT tích hợp hoàn toàn với VNPay, Zalo OA, GHN. Doanh số tăng 35% sau khi triển khai. Đội ngũ Tin Học Như Ý hỗ trợ triển khai chỉ trong 5 ngày.",
              name: "Lê Hoàng Phúc",
              role: "Giám đốc Kinh doanh, Chuỗi bán lẻ Phúc Long",
              initials: "LP",
              modules: ["CRM", "Thương Mại Điện Tử"],
              category: "Commerce",
              color: "#1B4D8A",
            },
            {
              quote: "Module MRP quản lý 500+ BOM, lên lịch sản xuất tự động bằng AI, tích hợp thiết bị IoT nhà máy. OEE tăng từ 72% lên 89% sau 3 tháng sử dụng.",
              name: "Phạm Minh Đức",
              role: "Giám đốc Sản xuất, Nhà máy Cơ khí Minh Đức",
              initials: "MD",
              modules: ["Sản Xuất", "Quản Lý Dự Án"],
              category: "Operations",
              color: "#8b5cf6",
            },
          ].map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4, borderColor: `${t.color}30` }}
                transition={{ duration: 0.2 }}
                className="p-6 border border-border bg-bg-secondary transition-all duration-300 h-full flex flex-col"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[9px] px-2 py-0.5 font-medium" style={{ backgroundColor: `${t.color}12`, color: t.color }}>
                    {t.category}
                  </span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <div key={j} className="w-2.5 h-2.5" style={{ background: `${t.color}` }}>
                        <svg viewBox="0 0 10 10" className="w-full h-full fill-current">
                          <path d="M5 1l1.2 2.5 2.8.4-2 2 .5 2.8L5 7.5 2.5 8.7l.5-2.8-2-2 2.8-.4z" />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[13px] text-text-secondary leading-[1.75] mb-5 flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 flex items-center justify-center" style={{ backgroundColor: `${t.color}18` }}>
                    <span className="text-[10px] font-bold" style={{ color: t.color }}>{t.initials}</span>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold text-text-primary">{t.name}</p>
                    <p className="text-[10px] text-text-tertiary leading-relaxed">{t.role}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {t.modules.map((p) => (
                    <span key={p} className="text-[10px] px-2 py-0.5 bg-bg-tertiary text-text-tertiary font-medium">{p}</span>
                  ))}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
