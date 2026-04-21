"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { modules } from "@/data/modules";
import Image from "next/image";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moduleOpen, setModuleOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled
          ? "rgba(8, 9, 10, 0.92)"
          : "rgba(8, 9, 10, 0.7)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(220, 31, 38, 0.12)",
        boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.4)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 h-[64px] flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 relative">
            <Image
              src="/logo-tinhocy.svg"
              alt="Tin Học Như Ý"
              width={36}
              height={36}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-[14px] tracking-tight">
              <span className="tinhocy-tin">TIN HỌC </span>
              <span style={{ background: "linear-gradient(90deg, #DC1F26, #FF5555)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>NHƯ Ý</span>
            </span>
            <span className="text-[9px] text-white/40 tracking-[0.12em] uppercase font-medium">Enterprise ERP</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-7">
          <div
            className="relative"
            onMouseEnter={() => setModuleOpen(true)}
            onMouseLeave={() => setModuleOpen(false)}
          >
            <button className="flex items-center gap-1 text-[13px] text-text-secondary hover:text-text-primary transition-colors duration-200">
              Modules
              <ChevronDown size={14} className={`transition-transform duration-200 ${moduleOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {moduleOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-[300px] p-2 overflow-hidden"
                  style={{
                    background: "rgba(12, 13, 16, 0.97)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(220, 31, 38, 0.15)",
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {modules.map((mod) => {
                    const IconComponent = mod.icon;
                    return (
                      <a
                        key={mod.id}
                        href={`#module-${mod.id}`}
                        className="flex items-start gap-3 px-3 py-2.5 hover:bg-white/5 transition-colors"
                      >
                        <div className="w-8 h-8 flex items-center justify-center mt-0.5" style={{ backgroundColor: `${mod.color}18` }}>
                          <IconComponent size={16} style={{ color: mod.color }} />
                        </div>
                        <div>
                          <div className="text-[13px] font-medium text-text-primary">{mod.shortName}</div>
                          <div className="text-[11px] text-text-tertiary mt-0.5">{mod.tagline}</div>
                        </div>
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#features" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors duration-200">Tính năng</a>
          <a href="#customers" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors duration-200">Khách hàng</a>
          <a href="#contact" className="text-[13px] text-text-secondary hover:text-text-primary transition-colors duration-200">Liên hệ</a>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:1900xxxx"
            className="flex items-center gap-1.5 text-[12px] text-text-tertiary hover:text-text-secondary transition-colors"
          >
            <Phone size={12} />
            <span>Tư vấn</span>
          </a>
          <a
            href="#contact"
            className="text-[13px] sharp-button px-5 py-[7px] font-medium rounded-sm"
          >
            Dùng thử miễn phí
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-text-primary p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t"
            style={{ borderColor: "rgba(220, 31, 38, 0.15)", background: "rgba(8, 9, 10, 0.97)" }}
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              <div className="text-[11px] text-text-tertiary uppercase tracking-wider mb-2">Modules</div>
              {modules.slice(0, 8).map((mod) => (
                <a
                  key={mod.id}
                  href={`#module-${mod.id}`}
                  className="flex items-center gap-3 py-2.5 text-[15px] text-text-secondary hover:text-text-primary min-h-[44px]"
                  onClick={() => setMobileOpen(false)}
                >
                  <div className="w-5 h-5 flex items-center justify-center" style={{ backgroundColor: `${mod.color}18` }}>
                    <mod.icon size={12} style={{ color: mod.color }} />
                  </div>
                  {mod.shortName}
                </a>
              ))}
              <div className="border-t border-border mt-3 pt-3">
                <a href="#features" className="block py-2 text-[14px] text-text-secondary hover:text-text-primary" onClick={() => setMobileOpen(false)}>Tính năng</a>
                <a href="#customers" className="block py-2 text-[14px] text-text-secondary hover:text-text-primary" onClick={() => setMobileOpen(false)}>Khách hàng</a>
                <a href="#contact" className="block py-2 text-[14px] text-text-secondary hover:text-text-primary" onClick={() => setMobileOpen(false)}>Liên hệ</a>
              </div>
              <a
                href="#contact"
                className="mt-3 text-[13px] sharp-button px-4 py-2.5 text-center font-medium rounded-sm"
                onClick={() => setMobileOpen(false)}
              >
                Dùng thử miễn phí
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
