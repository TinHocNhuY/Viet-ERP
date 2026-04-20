"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, MessageSquare } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import CircuitBackground from "./CircuitBackground";
import { config } from "@/lib/config";

export default function CTASection() {
  return (
    <section id="contact" className="py-[80px] md:py-[140px] relative overflow-hidden">
      <CircuitBackground variant="cta" className="opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,rgba(220,31,38,0.06),transparent)]" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-6 lg:px-8 z-10">
        <ScrollReveal className="text-center">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 border text-[11px] font-medium tracking-[0.1em] uppercase"
              style={{ borderColor: "rgba(220, 31, 38, 0.25)", background: "rgba(220, 31, 38, 0.06)", color: "#FF6666" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#DC1F26] animate-pulse" />
              Bắt đầu ngay hôm nay
            </div>

            <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-6">
              <span style={{
                background: "linear-gradient(135deg, #DC1F26 0%, #FF5555 45%, #1B4D8A 85%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Chuyển đổi số
              </span>
              <br />
              <span className="text-white">doanh nghiệp của bạn</span>
            </h2>

            <p className="text-[16px] md:text-[18px] text-text-secondary max-w-2xl mx-auto mb-10 leading-[1.7]">
              Dùng thử miễn phí 30 ngày. Không cần thẻ tín dụng.<br />
              Đội ngũ Tin Học Như Ý hỗ trợ triển khai từ ngày đầu tiên.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a
                href={`mailto:${config.email.sales}`}
                className="sharp-button px-8 py-4 text-[15px] font-semibold flex items-center gap-2 rounded-sm"
              >
                Dùng thử miễn phí 30 ngày <ArrowRight size={16} />
              </a>
              <a
                href={`tel:${config.company.phone}`}
                className="px-8 py-4 text-[15px] text-text-secondary hover:text-text-primary border border-border hover:border-[rgba(220,31,38,0.3)] transition-all flex items-center gap-2 rounded-sm"
              >
                <Phone size={16} /> Gọi tư vấn ngay
              </a>
            </div>

            {/* Contact Options */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-[13px] text-text-tertiary">
              <a href={`mailto:${config.email.sales}`} className="flex items-center gap-2 hover:text-text-secondary transition-colors">
                <Mail size={14} style={{ color: "#DC1F26" }} />
                {config.email.sales}
              </a>
              <span className="hidden sm:block text-border">|</span>
              <a href={config.social.zalo} className="flex items-center gap-2 hover:text-text-secondary transition-colors">
                <MessageSquare size={14} style={{ color: "#1B4D8A" }} />
                Zalo: Tin Học Như Ý
              </a>
              <span className="hidden sm:block text-border">|</span>
              <span>Hỗ trợ 24/7</span>
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Tech Stack */}
        <ScrollReveal delay={0.3} className="mt-16">
          <div className="text-center mb-6">
            <p className="text-[11px] text-text-tertiary uppercase tracking-[0.1em]">Công nghệ nền tảng</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 text-text-tertiary">
            {[
              { label: "TypeScript", icon: "TS" },
              { label: "Next.js 14", icon: "NX" },
              { label: "PostgreSQL", icon: "PG" },
              { label: "Prisma ORM", icon: "PR" },
              { label: "Tailwind CSS", icon: "TW" },
              { label: "Docker + K8s", icon: "DK" },
              { label: "AI Copilot", icon: "AI" },
            ].map((tech) => (
              <div key={tech.label} className="flex items-center gap-2">
                <span
                  className="w-6 h-6 flex items-center justify-center text-[8px] font-bold text-white"
                  style={{ background: tech.label === "AI Copilot" ? "#DC1F26" : "rgba(27, 77, 138, 0.4)" }}
                >
                  {tech.icon}
                </span>
                <span className="text-[12px]">{tech.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
