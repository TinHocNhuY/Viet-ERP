"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import CircuitBackground from "./CircuitBackground";
import { Shield, Globe, Workflow, Cloud, HeartHandshake, Zap } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Tuân thủ Pháp lý Việt Nam",
    desc: "Chuẩn kế toán VAS TT200, hoá đơn điện tử NĐ123/2020, BHXH/BHYT/BHTN, VietQR, tích hợp 20+ ngân hàng VN. Cập nhật nghị định tự động.",
    color: "#DC1F26",
  },
  {
    icon: Shield,
    title: "Bảo mật Doanh nghiệp",
    desc: "Kiến trúc zero-trust, mã hóa dữ liệu AES-256, audit trail đầy đủ, RBAC phân quyền chi tiết. Tuân thủ Nghị định 13/2023 về bảo vệ dữ liệu cá nhân.",
    color: "#1B4D8A",
  },
  {
    icon: Zap,
    title: "AI Copilot Thông minh",
    desc: "Trợ lý AI tích hợp Claude (Anthropic) trong mọi module: tự động lập báo cáo, sàng lọc CV, dự báo doanh thu, phân tích Excel và đề xuất quyết định.",
    color: "#f59e0b",
  },
  {
    icon: Workflow,
    title: "Tích hợp Liền mạch",
    desc: "NATS JetStream event-driven giữa 16 modules. Kế toán tự động từ đơn hàng, lương tự động từ chấm công, tồn kho real-time từ sản xuất.",
    color: "#8b5cf6",
  },
  {
    icon: Cloud,
    title: "Triển khai Linh hoạt",
    desc: "On-premise, private cloud hoặc SaaS. Docker + Kubernetes, Terraform cho AWS/GCP/Azure. Backup tự động, disaster recovery, SLA 99.9%.",
    color: "#06b6d4",
  },
  {
    icon: HeartHandshake,
    title: "Hỗ trợ Tận tâm",
    desc: "Đội ngũ Tin Học Như Ý hỗ trợ 24/7. Triển khai trong 7 ngày, đào tạo người dùng, tư vấn quy trình nghiệp vụ và nâng cấp liên tục theo nhu cầu.",
    color: "#22c55e",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-[80px] md:py-[120px] bg-bg-secondary relative overflow-hidden">
      <CircuitBackground variant="features" className="opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_20%_50%,rgba(220,31,38,0.04),transparent)]" />
      <div className="max-w-[1400px] mx-auto px-5 md:px-6 relative z-10">
        <ScrollReveal className="text-center mb-16 max-w-[640px] mx-auto">
          <p className="text-[11px] tracking-[0.12em] uppercase mb-4 font-semibold" style={{ color: "#DC1F26" }}>
            Tại sao chọn Tin Học Như Ý ERP?
          </p>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-4">
            <span style={{
              background: "linear-gradient(135deg, #DC1F26 0%, #FF5555 45%, #1B4D8A 85%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Giải pháp toàn diện.
            </span>
            <br />
            <span className="text-text-tertiary">Đúng nghiệp vụ Việt Nam.</span>
          </h2>
          <p className="text-[14px] text-text-tertiary leading-[1.7]">
            Được thiết kế đặc biệt cho doanh nghiệp Việt Nam với đầy đủ tính năng pháp lý, nghiệp vụ và công nghệ tiên tiến nhất.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[1px] overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ backgroundColor: "rgba(26, 27, 30, 1)" }}
                className="p-8 bg-bg-secondary hover:bg-bg-tertiary transition-colors duration-300 h-full group relative"
              >
                <div className="absolute top-4 right-4 opacity-[0.025] group-hover:opacity-[0.05] transition-opacity">
                  <f.icon size={80} strokeWidth={1} />
                </div>
                <div className="w-10 h-10 flex items-center justify-center mb-5 transition-colors" style={{ backgroundColor: `${f.color}12` }}>
                  <f.icon size={20} style={{ color: f.color }} />
                </div>
                <h3 className="text-[15px] font-semibold mb-2.5 tracking-[-0.01em] text-text-primary">{f.title}</h3>
                <p className="text-[13px] text-text-tertiary leading-[1.7]">{f.desc}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
