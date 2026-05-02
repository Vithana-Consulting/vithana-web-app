"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What makes Vithana different from a regular CA firm?",
    a: "We work exclusively with tech startups and SaaS companies. Unlike traditional CA firms, we bring purpose-built workflows for SaaS metrics, investor-grade reporting, and startup-specific compliance. You get a tech-savvy team that speaks your language — not generic accounting templates.",
  },
  {
    q: "How quickly can we get started?",
    a: "Most clients go live within 5–7 business days. We handle tool setup, data migration, and historical catch-up so there's zero disruption to your operations. The onboarding is structured and handled entirely by our team.",
  },
  {
    q: "What's included in the free consultation?",
    a: "A 30-minute call with a senior team member. We'll review your current finance setup, understand your growth stage, and walk you through exactly what we'd recommend. No hard selling — just honest advice.",
  },
  {
    q: "Do you only work with India-based companies?",
    a: "No. We serve companies in India, US (Delaware C-Corp), Dubai (DIFC / Mainland), and Singapore. We handle multi-entity consolidation, FEMA/RBI compliance, and cross-border reporting for globally structured startups.",
  },
  {
    q: "What accounting software do you use?",
    a: "We primarily use Zoho Books (and QuickBooks / Xero for US entities), Carta for cap table & ESOP management, and custom BI dashboards for reporting. We can work with your existing stack or help you migrate to a better setup.",
  },
  {
    q: "How is pricing structured?",
    a: "All engagements are monthly retainers — no hourly billing surprises. Pricing is based on your team size, transaction volume, and scope. You'll receive a detailed, fixed-fee proposal within 24 hours of your consultation.",
  },
  {
    q: "Can you help with fundraising and investor due diligence?",
    a: "Absolutely. We've supported 15+ funding rounds. We prepare data rooms, build financial models, clean up historical books, and create the board packs investors expect. Our VCFO service is specifically designed for Series A and beyond.",
  },
  {
    q: "What is your response time guarantee?",
    a: "Standard queries are answered within 2 hours on business days. Urgent requests (tax deadlines, investor asks) are escalated immediately. You'll have a dedicated WhatsApp line with your named account manager.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#0f2044] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-eyebrow text-[#34d399]">FAQ</span>
          </span>
          <h2 className="text-h1 font-bold text-[#f0f4ff] mb-4">
            Questions we<br />
            <span className="text-gradient-green">get asked</span>
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-2"
        >
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                open === i
                  ? "border-[rgba(16,185,129,0.25)] bg-[rgba(16,185,129,0.03)]"
                  : "border-white/[0.07] bg-white/[0.02]"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left"
              >
                <span className={`text-body font-semibold ${open === i ? "text-[#f0f4ff]" : "text-[#94a3b8]"} pr-4`}>
                  {faq.q}
                </span>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${open === i ? "bg-[rgba(16,185,129,0.15)]" : "bg-white/[0.05]"}`}>
                  {open === i
                    ? <Minus size={14} className="text-[#10b981]" />
                    : <Plus size={14} className="text-[#64748b]" />
                  }
                </div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-6 pb-6 text-body-sm text-[#64748b] leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>

        {/* Bottom nudge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-body-sm text-[#64748b] mb-4">Still have questions?</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:dhiwagar@vithanaconsulting.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-[#f0f4ff] text-body-sm font-medium hover:border-white/[0.18] transition-all duration-200"
            >
              Email us
            </a>
            <a
              href="tel:+916379886875"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)] text-[#34d399] text-body-sm font-medium hover:bg-[rgba(16,185,129,0.15)] transition-all duration-200"
            >
              Call us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
