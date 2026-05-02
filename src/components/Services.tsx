"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, BookOpen, BarChart3, FileText, Users, Shield,
  Activity, Building2, Award, CheckSquare, CreditCard, Briefcase,
} from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Virtual CFO",
    frequency: "Ongoing",
    featured: true,
    color: "text-[#10b981]",
    bg: "bg-[rgba(16,185,129,0.08)]",
    deliverables: [
      "Monthly financial reviews & board packs",
      "Cash flow modelling & fundraising support",
      "KPI dashboards & investor reporting",
      "Financial strategy & scenario planning",
    ],
  },
  {
    icon: BookOpen,
    title: "Bookkeeping & Accounting",
    frequency: "Daily / Weekly",
    featured: false,
    color: "text-blue-400",
    bg: "bg-blue-500/[0.08]",
    deliverables: [
      "Real-time transaction recording",
      "Bank & credit card reconciliation",
      "Month-end close & ledger management",
    ],
  },
  {
    icon: BarChart3,
    title: "SaaS Metrics",
    frequency: "Monthly",
    featured: false,
    color: "text-violet-400",
    bg: "bg-violet-500/[0.08]",
    deliverables: [
      "MRR, ARR, Churn & NRR tracking",
      "Cohort analysis & LTV / CAC ratios",
      "Revenue recognition (ASC 606)",
    ],
  },
  {
    icon: FileText,
    title: "Financial Statements",
    frequency: "Monthly",
    featured: false,
    color: "text-emerald-400",
    bg: "bg-emerald-500/[0.08]",
    deliverables: [
      "P&L, Balance Sheet & Cash Flow",
      "GAAP / IndAS compliant reports",
      "Audit-ready financial packages",
    ],
  },
  {
    icon: Users,
    title: "Payroll & Compliance",
    frequency: "Monthly",
    featured: false,
    color: "text-cyan-400",
    bg: "bg-cyan-500/[0.08]",
    deliverables: [
      "Full payroll processing & disbursement",
      "PF, ESI & PT filings",
      "Form 16, TDS & salary structuring",
    ],
  },
  {
    icon: Shield,
    title: "Tax Planning",
    frequency: "Quarterly",
    featured: false,
    color: "text-rose-400",
    bg: "bg-rose-500/[0.08]",
    deliverables: [
      "Advance tax computation & payment",
      "Tax-efficient salary & equity structuring",
      "MAT / AMT planning for SaaS entities",
    ],
  },
  {
    icon: Activity,
    title: "Cash Flow Forecasting",
    frequency: "Monthly",
    featured: false,
    color: "text-teal-400",
    bg: "bg-teal-500/[0.08]",
    deliverables: [
      "13-week rolling cash forecasts",
      "Burn rate & runway modelling",
      "Working capital optimisation",
    ],
  },
  {
    icon: Building2,
    title: "409A Valuation",
    frequency: "Annual",
    featured: false,
    color: "text-indigo-400",
    bg: "bg-indigo-500/[0.08]",
    deliverables: [
      "Independent third-party valuation",
      "IRS-compliant 409A reports",
      "Valuation for ESOP strike pricing",
    ],
  },
  {
    icon: Award,
    title: "ESOP Management",
    frequency: "Ongoing",
    featured: false,
    color: "text-orange-400",
    bg: "bg-orange-500/[0.08]",
    deliverables: [
      "ESOP pool design & grant letters",
      "Carta / Captable management",
      "Exercise & vesting schedule tracking",
    ],
  },
  {
    icon: CheckSquare,
    title: "Tax Compliance",
    frequency: "Annual",
    featured: false,
    color: "text-lime-400",
    bg: "bg-lime-500/[0.08]",
    deliverables: [
      "Income tax return filing (all forms)",
      "GST registration & monthly returns",
      "Transfer pricing & DTAA compliance",
    ],
  },
  {
    icon: CreditCard,
    title: "Bill Pay & AP",
    frequency: "Weekly",
    featured: false,
    color: "text-sky-400",
    bg: "bg-sky-500/[0.08]",
    deliverables: [
      "Vendor invoice processing",
      "Payment scheduling & approvals",
      "Accounts payable reconciliation",
    ],
  },
  {
    icon: Briefcase,
    title: "Corporate Secretarial",
    frequency: "Ongoing",
    featured: false,
    color: "text-pink-400",
    bg: "bg-pink-500/[0.08]",
    deliverables: [
      "Board & shareholder resolutions",
      "ROC annual filings & compliance",
      "Director KYC & statutory registers",
    ],
  },
];

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — left-aligned for variety */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
              <span className="text-eyebrow text-[#34d399]">What We Do</span>
            </span>
            <h2 className="text-h1 font-bold text-[#f0f4ff]">
              Every finance service<br />
              your startup needs
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-body text-[#64748b] max-w-xs sm:text-right"
          >
            12 services, one team. From day-to-day bookkeeping to Series A fundraising support.
          </motion.p>
        </div>

        {/* Service grid — 3-col on desktop */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                variants={fade}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl p-6 border feature-card ${
                  s.featured
                    ? "bg-[rgba(16,185,129,0.04)] border-[rgba(16,185,129,0.25)] shadow-[0_0_40px_rgba(16,185,129,0.06)]"
                    : "bg-white/[0.02] border-white/[0.07]"
                }`}
              >
                {s.featured && (
                  <span className="absolute top-4 right-4 text-eyebrow text-[#10b981] bg-[rgba(16,185,129,0.12)] border border-[rgba(16,185,129,0.25)] px-2.5 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                  <Icon size={19} className={s.color} />
                </div>

                {/* Title + badge */}
                <div className="flex items-start gap-2 mb-3">
                  <h3 className="text-body font-semibold text-[#f0f4ff] flex-1">{s.title}</h3>
                  <span className="text-caption text-[#64748b] bg-white/[0.04] border border-white/[0.07] px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
                    {s.frequency}
                  </span>
                </div>

                {/* Deliverables */}
                <ul className="space-y-1.5">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-body-sm text-[#64748b]">
                      <span className={`mt-1 w-1 h-1 rounded-full flex-shrink-0 ${s.color.replace("text-", "bg-")}`} />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
