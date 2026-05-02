"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home",         href: "#home" },
  { label: "Services",     href: "#services" },
  { label: "Why Us",       href: "#why-us" },
  { label: "Team",         href: "#team" },
  { label: "Pricing",      href: "#pricing" },
  { label: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* active section via IntersectionObserver */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[rgba(5,13,26,0.88)] backdrop-blur-xl backdrop-saturate-[1.8] border-b border-white/[0.07] shadow-[0_1px_0_rgba(255,255,255,0.04),0_4px_24px_rgba(0,0,0,0.3)] h-14"
          : "bg-transparent h-16"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#home")}
          className="flex items-center gap-2.5 group flex-shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f2044] to-[#254a8a] border border-[#34d399]/20 flex items-center justify-center shadow-lg group-hover:ring-1 group-hover:ring-[#10b981]/30 transition-all duration-200">
            <span className="text-[#10b981] font-bold text-base leading-none">V</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-sm tracking-wide text-[#f0f4ff]">Vithana</span>
            <span className="text-eyebrow text-[#34d399]" style={{ fontSize: "9px" }}>Consulting</span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                activeSection === link.href.slice(1)
                  ? "text-[#34d399] bg-[rgba(16,185,129,0.08)]"
                  : "text-white/70 hover:text-white hover:bg-white/[0.07]"
              )}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+916379886875"
            className="text-xs text-white/50 hover:text-white/80 transition-colors font-mono"
          >
            +91-63798-86875
          </a>
          <button
            onClick={() => scrollTo("#contact")}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-br from-[#10b981] to-[#059669] border border-[#10b981]/40 text-white text-sm font-semibold rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_4px_20px_rgba(16,185,129,0.35)] hover:-translate-y-px active:scale-[0.97] transition-all duration-200"
          >
            Free Consultation
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/[0.07] transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#0a1628] border-b border-white/[0.08] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/75 hover:text-white hover:bg-white/[0.06] transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-3 border-t border-white/[0.08]">
                <button
                  onClick={() => scrollTo("#contact")}
                  className="w-full py-3 bg-gradient-to-br from-[#10b981] to-[#059669] text-white text-sm font-semibold rounded-xl transition-all"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
