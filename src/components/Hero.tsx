"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Shield, TrendingUp } from "lucide-react";
import FinanceDashboardSVG from "./FinanceDashboardSVG";

const founders = [
  { photo: "/founders/rect5671.png",     name: "Lakshmi"      },
  { photo: "/founders/subho.png",        name: "Srinibas"     },
  { photo: "/founders/sekhar.jpg",       name: "Shekar"       },
  { photo: "/founders/harshit2.jpg",     name: "Harshit"      },
  { photo: "/founders/thiyagarajan.jpg", name: "Thiyagarajan" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-[#050d1a] overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-32 w-[700px] h-[700px] bg-[rgba(16,185,129,0.05)] rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[rgba(37,74,138,0.10)] rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-[56%_44%] gap-12 lg:gap-8 items-center">

          {/* ── Left column ── */}
          <div>
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-[rgba(16,185,129,0.22)] mb-7"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] pulse-green" />
              <span className="text-eyebrow text-[#34d399]">35+ Funded SaaS Startups</span>
              <ChevronRight size={11} className="text-[#10b981] opacity-70" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease }}
              className="text-display font-bold text-[#f0f4ff] leading-[1.02] tracking-tight mb-5"
            >
              Your startup&apos;s<br />
              finance team.<br />
              <span className="text-gradient-green">Done right.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease }}
              className="text-body-lg text-[#64748b] max-w-[480px] mb-9"
            >
              Accounting, payroll, tax compliance, and Virtual CFO — purpose-built for venture-funded SaaS companies since 2015.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26, ease }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#059669] text-[#050d1a] font-bold text-body-sm transition-all duration-200 shadow-[0_0_28px_rgba(16,185,129,0.35)] hover:shadow-[0_0_44px_rgba(16,185,129,0.50)] hover:-translate-y-px"
              >
                Book Free Consultation
                <ArrowRight size={15} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass text-[#f0f4ff] text-body-sm font-medium hover:border-white/[0.18] transition-all duration-200"
              >
                Explore Services
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="flex items-center gap-3.5"
            >
              <div className="flex -space-x-2">
                {founders.map((f, i) => (
                  <div
                    key={f.name}
                    style={{ zIndex: founders.length - i }}
                    className="w-9 h-9 rounded-full border-2 border-[#050d1a] overflow-hidden bg-gradient-to-br from-emerald-500 to-emerald-700 flex-shrink-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.photo} alt={f.name} className="w-full h-full object-cover object-top" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#10b981] text-xs">★</span>
                  ))}
                </div>
                <p className="text-caption text-[#64748b]">
                  Trusted by <span className="text-[#f0f4ff] font-semibold">35+ founders</span>
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Right column — Finance Dashboard ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="relative hidden lg:block"
          >
            <FinanceDashboardSVG />

            {/* Floating chips */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="absolute -top-5 -right-5 glass rounded-xl px-3.5 py-2.5 flex items-center gap-2 shadow-xl"
            >
              <Shield size={13} className="text-[#10b981]" />
              <span className="text-caption text-[#f0f4ff] font-medium">15+ Years Expertise</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute -bottom-5 -left-5 glass rounded-xl px-3.5 py-2.5 flex items-center gap-2 shadow-xl"
            >
              <TrendingUp size={13} className="text-emerald-400" />
              <span className="text-caption text-[#f0f4ff] font-medium">Investor-ready reports</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
