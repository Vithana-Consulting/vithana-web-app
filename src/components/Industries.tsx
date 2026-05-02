"use client";

import { motion } from "framer-motion";
import { Monitor, ShoppingCart, Factory, Cpu, Globe, Building } from "lucide-react";

const industries = [
  {
    icon: Monitor,
    title: "SaaS & Software",
    label: "Primary Focus",
    featured: true,
    color: "text-[#10b981]",
    bg: "bg-[rgba(16,185,129,0.08)]",
    border: "border-[rgba(16,185,129,0.2)]",
    desc: "Revenue recognition, MRR/ARR dashboards, investor-grade reporting, and SaaS-specific compliance.",
    clients: ["Hippo Video", "SocialPilot", "Appknox", "Chargebee"],
    metric: "35+ clients",
  },
  {
    icon: Cpu,
    title: "IT / ITeS",
    label: "Established",
    featured: false,
    color: "text-blue-400",
    bg: "bg-blue-500/[0.08]",
    border: "border-white/[0.07]",
    desc: "Project-based accounting, SEZ compliance, service export incentives, and RBI remittance handling.",
    clients: ["BrowserStack", "Freshworks", "Wingify"],
    metric: "10+ clients",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce & D2C",
    label: "Growing",
    featured: false,
    color: "text-emerald-400",
    bg: "bg-emerald-500/[0.08]",
    border: "border-white/[0.07]",
    desc: "Multi-channel reconciliation, GST on digital goods, marketplace TDS management, and inventory accounting.",
    clients: ["Razorpay ecosystem"],
    metric: "8+ clients",
  },
  {
    icon: Factory,
    title: "Manufacturing & Mining",
    label: "Specialized",
    featured: false,
    color: "text-violet-400",
    bg: "bg-violet-500/[0.08]",
    border: "border-white/[0.07]",
    desc: "Cost accounting, excise & GST reconciliation, project costing, and statutory audit support.",
    clients: ["Industrial sector"],
    metric: "6+ clients",
  },
  {
    icon: Globe,
    title: "US & Dubai Operations",
    label: "Cross-border",
    featured: false,
    color: "text-cyan-400",
    bg: "bg-cyan-500/[0.08]",
    border: "border-white/[0.07]",
    desc: "US GAAP books, Delaware C-Corp setup, dual-entity consolidation, FEMA & wire compliance.",
    clients: ["US-incorporated SaaS"],
    metric: "12+ clients",
  },
  {
    icon: Building,
    title: "MSMEs & Growth Co.",
    label: "All stages",
    featured: false,
    color: "text-rose-400",
    bg: "bg-rose-500/[0.08]",
    border: "border-white/[0.07]",
    desc: "Affordable full-service accounting, MSME registration, working capital advisory, and basic tax filings.",
    clients: ["Early-stage ventures"],
    metric: "15+ clients",
  },
];

export default function Industries() {
  return (
    <section className="py-24 bg-[#0f2044] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[rgba(16,185,129,0.04)] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[rgba(37,74,138,0.08)] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            <span className="text-eyebrow text-[#34d399]">Industries</span>
          </span>
          <h2 className="text-h1 font-bold text-[#f0f4ff] mb-4">
            Built for every <span className="text-gradient-green">growth stage</span>
          </h2>
          <p className="text-body-lg text-[#64748b] max-w-xl mx-auto">
            From pre-seed SaaS to global enterprise — we have domain expertise across six verticals.
          </p>
        </motion.div>

        {/* Industry cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl p-6 border ${ind.border} feature-card ${ind.featured ? "bg-[rgba(16,185,129,0.03)]" : "bg-white/[0.02]"}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${ind.bg} flex items-center justify-center`}>
                    <Icon size={18} className={ind.color} />
                  </div>
                  <span className={`text-caption font-semibold ${ind.color} px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]`}>
                    {ind.label}
                  </span>
                </div>

                <h3 className="text-body font-bold text-[#f0f4ff] mb-2">{ind.title}</h3>
                <p className="text-body-sm text-[#64748b] mb-4 leading-relaxed">{ind.desc}</p>

                <div className="flex items-center justify-between">
                  <div className="flex -space-x-1">
                    {ind.clients.slice(0, 3).map((c) => (
                      <div
                        key={c}
                        className="w-6 h-6 rounded-full bg-white/[0.07] border border-white/[0.12] flex items-center justify-center"
                        title={c}
                      >
                        <span className="text-[8px] text-[#94a3b8] font-bold">{c[0]}</span>
                      </div>
                    ))}
                  </div>
                  <span className={`text-caption font-semibold ${ind.color}`}>{ind.metric}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
