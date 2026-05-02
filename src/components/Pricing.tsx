"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const tiers = [
  {
    name:     "Starter",
    tagline:  "For pre-seed to Seed",
    team:     "Up to 19 employees",
    featured: false,
    features: [
      "Monthly bookkeeping & reconciliation",
      "GST return filing",
      "TDS computation & filing",
      "Basic financial statements",
      "Payroll processing",
      "Annual income tax return",
      "Dedicated account manager",
      "Email & WhatsApp support",
    ],
  },
  {
    name:     "Standard",
    tagline:  "For scaling SaaS companies",
    team:     "20–45 employees",
    featured: true,
    features: [
      "Everything in Starter, plus:",
      "Virtual CFO monthly reviews",
      "SaaS metrics dashboard (MRR, ARR, Churn)",
      "Investor-ready financial reporting",
      "Cash flow forecasting (13-week)",
      "Board deck preparation",
      "409A valuation support",
      "ESOP pool & Carta management",
    ],
  },
  {
    name:     "Premium",
    tagline:  "For Series A and beyond",
    team:     "Custom team size",
    featured: false,
    features: [
      "Everything in Standard, plus:",
      "Multi-entity / multi-geo consolidation",
      "US & Dubai entity management",
      "Data room preparation",
      "Due diligence support",
      "Transfer pricing & DTAA",
      "Regulatory audit assistance",
      "Dedicated VCFO engagement",
    ],
  },
];

export default function Pricing() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="pricing" className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[rgba(16,185,129,0.04)] rounded-full blur-[100px] pointer-events-none" />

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
            <span className="text-eyebrow text-[#34d399]">Pricing</span>
          </span>
          <h2 className="text-h1 font-bold text-[#f0f4ff] mb-4">
            Transparent pricing<br />
            <span className="text-gradient-green">for every stage</span>
          </h2>
          <p className="text-body-lg text-[#64748b] max-w-xl mx-auto">
            All plans include a dedicated account manager and guaranteed response times. Pricing on request.
          </p>
        </motion.div>

        {/* Tier cards */}
        <div className="grid md:grid-cols-3 gap-5 items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col rounded-2xl p-7 border ${
                tier.featured
                  ? "border-[rgba(16,185,129,0.35)] bg-[rgba(16,185,129,0.04)] shadow-[0_0_50px_rgba(16,185,129,0.08)]"
                  : "border-white/[0.08] bg-white/[0.02]"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="text-eyebrow text-[#050d1a] bg-[#10b981] px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier header */}
              <div className="mb-6 pt-2">
                <h3 className={`text-h3 font-bold mb-1 ${tier.featured ? "text-gradient-green" : "text-[#f0f4ff]"}`}>
                  {tier.name}
                </h3>
                <p className="text-body-sm text-[#64748b] mb-2">{tier.tagline}</p>
                <span className="inline-block text-caption text-[#94a3b8] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-full">
                  {tier.team}
                </span>
              </div>

              {/* Feature list */}
              <ul className="space-y-2.5 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={15}
                      className={`mt-0.5 flex-shrink-0 ${tier.featured ? "text-[#10b981]" : "text-emerald-500"}`}
                    />
                    <span className={`text-body-sm ${f.startsWith("Everything") ? "text-[#94a3b8] italic" : "text-[#64748b]"}`}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={scrollToContact}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-body-sm transition-all duration-200 ${
                  tier.featured
                    ? "bg-[#10b981] hover:bg-[#059669] text-[#050d1a] shadow-[0_0_24px_rgba(16,185,129,0.3)] hover:shadow-[0_0_36px_rgba(16,185,129,0.45)]"
                    : "glass text-[#f0f4ff] hover:border-white/[0.18]"
                }`}
              >
                Get a Custom Quote
                <ArrowRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-caption text-[#64748b] mt-8"
        >
          All pricing is custom-quoted. Book a free 30-min consultation to get a proposal within 24 hours.
        </motion.p>
      </div>
    </section>
  );
}
