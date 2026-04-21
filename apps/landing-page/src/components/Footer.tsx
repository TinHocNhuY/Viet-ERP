import { categories, coreModules, commerceModules, operationsModules, intelligenceModules } from "@/data/modules";
import { config } from "@/lib/config";
import { Phone, Mail, MapPin, Facebook, Globe } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const categoryGroups = [
    { cat: categories.core, mods: coreModules },
    { cat: categories.commerce, mods: commerceModules },
    { cat: categories.operations, mods: operationsModules },
    { cat: categories.intelligence, mods: intelligenceModules },
  ];

  return (
    <footer className="border-t" style={{ borderColor: "rgba(220, 31, 38, 0.12)", backgroundColor: "#080A0C" }}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">

          {/* Company Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10">
                <Image src="/logo-tinhocy.svg" alt="Tin Học Như Ý" width={40} height={40} className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-extrabold text-[15px] leading-none">
                  <span style={{ color: "#1B4D8A" }}>TIN HỌC </span>
                  <span style={{ background: "linear-gradient(90deg, #DC1F26, #FF5555)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>NHƯ Ý</span>
                </div>
                <div className="text-[9px] text-white/40 tracking-[0.1em] uppercase mt-0.5">Enterprise ERP</div>
              </div>
            </div>

            <p className="text-[12px] text-text-tertiary leading-[1.75] max-w-[280px] mb-5">
              Phần mềm ERP toàn diện cho doanh nghiệp Việt Nam. 16 modules tích hợp, hỗ trợ AI thông minh, tuân thủ chuẩn mực kế toán VAS TT200 và quy định pháp lý mới nhất.
            </p>

            {/* Contact Info */}
            <div className="space-y-2.5">
              <a href={`tel:${config.company.phone}`} className="flex items-center gap-2.5 text-[12px] text-text-tertiary hover:text-text-secondary transition-colors group">
                <Phone size={13} style={{ color: "#DC1F26" }} />
                <span>{config.company.phone}</span>
              </a>
              <a href={`mailto:${config.email.support}`} className="flex items-center gap-2.5 text-[12px] text-text-tertiary hover:text-text-secondary transition-colors">
                <Mail size={13} style={{ color: "#DC1F26" }} />
                <span>{config.email.support}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[12px] text-text-tertiary">
                <MapPin size={13} className="mt-0.5 shrink-0" style={{ color: "#DC1F26" }} />
                <span>{config.company.address}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-2 mt-5">
              <a
                href={config.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center bg-bg-tertiary hover:bg-bg-elevated transition-colors"
                title="Facebook"
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <Facebook size={13} className="text-text-tertiary" />
              </a>
              <a
                href={config.company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center bg-bg-tertiary hover:bg-bg-elevated transition-colors"
                title="Website"
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <Globe size={13} className="text-text-tertiary" />
              </a>
            </div>
          </div>

          {/* Module Categories */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {categoryGroups.map(({ cat, mods }) => (
                <div key={cat.id}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2" style={{ backgroundColor: cat.color }} />
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-tertiary">{cat.name}</h4>
                  </div>
                  <ul className="space-y-2">
                    {mods.map((mod) => (
                      <li key={mod.id}>
                        <a
                          href={`#module-${mod.id}`}
                          className="text-[13px] text-text-secondary leading-relaxed hover:text-text-primary transition-colors"
                        >
                          {mod.shortName}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border mb-8" />

        {/* Bottom Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-tertiary mb-3">Sản phẩm</h4>
            <ul className="space-y-2">
              {[
                { label: "Giới thiệu ERP", href: "#modules" },
                { label: "Tính năng", href: "#features" },
                { label: "Báo giá", href: "#contact" },
                { label: "Demo trực tuyến", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[12px] text-text-secondary leading-relaxed hover:text-text-primary transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-tertiary mb-3">Dịch vụ</h4>
            <ul className="space-y-2">
              {[
                { label: "Triển khai ERP", href: "#contact" },
                { label: "Đào tạo người dùng", href: "#contact" },
                { label: "Tư vấn giải pháp", href: "#contact" },
                { label: "Hỗ trợ kỹ thuật", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[12px] text-text-secondary leading-relaxed hover:text-text-primary transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-tertiary mb-3">Công nghệ</h4>
            <ul className="space-y-2">
              {["Next.js 14", "TypeScript 5", "PostgreSQL 16", "Prisma ORM", "Tailwind CSS", "Docker + K8s"].map((t) => (
                <li key={t}><span className="text-[12px] text-text-secondary leading-relaxed">{t}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-tertiary mb-3">Liên hệ</h4>
            <ul className="space-y-2">
              <li>
                <a href={`mailto:${config.email.sales}`} className="text-[12px] text-text-secondary leading-relaxed hover:text-text-primary transition-colors">
                  {config.email.sales}
                </a>
              </li>
              <li>
                <a href={`mailto:${config.email.support}`} className="text-[12px] text-text-secondary leading-relaxed hover:text-text-primary transition-colors">
                  {config.email.support}
                </a>
              </li>
              <li>
                <a href={config.company.website} target="_blank" rel="noopener noreferrer" className="text-[12px] text-text-secondary leading-relaxed hover:text-text-primary transition-colors">
                  {config.company.website.replace("https://", "")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-text-tertiary">
            © {new Date().getFullYear()} <span style={{ color: "#DC1F26" }}>Công ty TNHH Tin Học Như Ý</span>. Bảo lưu mọi quyền.
          </p>
          <p className="text-[10px] text-text-tertiary/50 tracking-[0.02em]">
            MST: {config.company.taxCode} · TP. Hồ Chí Minh, Việt Nam
          </p>
        </div>
      </div>
    </footer>
  );
}
