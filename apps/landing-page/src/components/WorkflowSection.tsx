"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import CircuitBackground from "./CircuitBackground";
import { ArrowRight, UserCheck, Settings, Rocket, LifeBuoy } from "lucide-react";

const workflowSteps = [
  { icon: UserCheck, label: "Tư vấn & Phân tích", desc: "Đội ngũ Tin Học Như Ý khảo sát quy trình nghiệp vụ", color: "#DC1F26" },
  { icon: Settings, label: "Cấu hình & Customize", desc: "Cài đặt ERP theo đặc thù doanh nghiệp của bạn", color: "#1B4D8A" },
  { icon: Rocket, label: "Triển khai & Go-live", desc: "Hệ thống chính thức vận hành trong 7 ngày", color: "#8b5cf6" },
  { icon: LifeBuoy, label: "Hỗ trợ & Phát triển", desc: "Bảo trì, nâng cấp và hỗ trợ kỹ thuật 24/7", color: "#f59e0b" },
];

export default function WorkflowSection() {
  return (
    <section className="py-[80px] md:py-[120px] relative overflow-hidden">
      <CircuitBackground variant="workflow" className="opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_30%,rgba(27,77,138,0.05),transparent)]" />

      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <p className="text-[11px] tracking-[0.12em] uppercase mb-4 font-semibold" style={{ color: "#DC1F26" }}>
              Quy trình triển khai
            </p>
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-5">
              <span style={{
                background: "linear-gradient(135deg, #DC1F26 0%, #FF5555 45%, #1B4D8A 85%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Nhanh chóng.
              </span>
              <br />
              <span className="text-text-tertiary">Chính xác. Chuyên nghiệp.</span>
            </h2>
            <p className="text-[15px] text-text-secondary leading-[1.7] mb-6 max-w-[420px]">
              Tin Học Như Ý cam kết triển khai ERP hoàn chỉnh trong 7 ngày làm việc. Từ tư vấn quy trình đến go-live, đội ngũ chuyên gia hỗ trợ từng bước.
            </p>
            <ul className="space-y-2 mb-6">
              {[
                "Khảo sát & phân tích quy trình nghiệp vụ miễn phí",
                "Cấu hình theo đặc thù ngành: thương mại, sản xuất, dịch vụ",
                "Đào tạo người dùng tại chỗ hoặc trực tuyến",
                "Hỗ trợ kỹ thuật 24/7 qua hotline, Zalo, email",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[13px] text-text-secondary">
                  <span className="w-[5px] h-[5px] shrink-0" style={{ background: "#DC1F26" }} />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:gap-2.5 transition-all group"
              style={{ color: "#DC1F26" }}
            >
              Liên hệ tư vấn ngay <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div style={{ perspective: "1000px" }}>
              <motion.div className="relative" initial={{ rotateY: -12 }} animate={{ rotateY: -12 }} whileHover={{ rotateY: -5 }} transition={{ duration: 0.3 }}>
                <div className="p-6 relative overflow-hidden" style={{ background: "linear-gradient(145deg, rgba(35, 38, 45, 0.95) 0%, rgba(20, 21, 24, 0.9) 40%, rgba(8, 9, 10, 0.98) 100%)", border: "1px solid rgba(220, 31, 38, 0.15)", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 0 rgba(220, 31, 38, 0.08)", transformStyle: "preserve-3d" }}>
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.02) 25%, transparent 50%, rgba(0, 0, 0, 0.25) 100%)" }} />

                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <span className="text-[12px] font-semibold text-text-primary">Lộ trình Triển khai</span>
                    <span className="text-[9px] px-2 py-0.5 font-bold" style={{ background: "rgba(220, 31, 38, 0.15)", color: "#DC1F26" }}>7 NGÀY</span>
                  </div>

                  <div className="space-y-3 relative z-10">
                    {workflowSteps.map((step, i) => (
                      <motion.div
                        key={step.label}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 flex items-center justify-center" style={{ backgroundColor: `${step.color}18` }}>
                              <step.icon size={14} style={{ color: step.color }} />
                            </div>
                            {i < workflowSteps.length - 1 && (
                              <div className="w-[1px] h-6 bg-border mt-1" style={{ background: `${step.color}20` }} />
                            )}
                          </div>
                          <div className="pt-1">
                            <p className="text-[12px] font-semibold text-text-primary">{step.label}</p>
                            <p className="text-[11px] text-text-tertiary">{step.desc}</p>
                          </div>
                          <div className="ml-auto pt-1">
                            <span className="text-[9px] text-text-tertiary font-medium">Bước {i + 1}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.0 }}
                    className="mt-6 p-4 relative z-10"
                    style={{ background: "rgba(220, 31, 38, 0.05)", border: "1px solid rgba(220, 31, 38, 0.15)" }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                      <span className="text-[11px] text-text-secondary font-medium">Hệ thống đang chạy — 500+ doanh nghiệp tin dùng</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
