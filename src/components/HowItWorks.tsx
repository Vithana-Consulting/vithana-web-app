"use client";

import { motion } from "framer-motion";
import { CalendarCheck, ClipboardList, Rocket, RefreshCw, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon:   CalendarCheck,
    title:  "Book a Free Call",
    desc:   "30 minutes with our founding team. No sales pitch — we listen to your situation and tell you exactly how we can help.",
    time:   "Same day",
    color:  "text-[#10b981]",
    bg:     "bg-[rgba(16,185,129,0.08)]",
  },
  {
    number: "02",
    icon:   ClipboardList,
    title:  "Receive a Proposal",
    desc:   "A tailored scope of work, team introduction, and fixed monthly pricing — delivered within 24 hours of your call.",
    time:   "Within 24 hrs",
    color:  "text-blue-400",
    bg:     "bg-blue-500/[0.08]",
  },
  {
    number: "03",
    icon:   Rocket,
    title:  "Seamless Onboarding",
    desc:   "We handle the tool setup, data migration, and historical catch-up. You're fully onboarded within one week.",
    time:   "Within 1 week",
    color:  "text-emerald-400",
    bg:     "bg-emerald-500/[0.08]",
  },
  {
    number: "04",
    icon:   RefreshCw,
    title:  "Ongoing Partnership",
    desc:   "Monthly calls, real-time dashboards, and a named account manager. We scale with you through every funding round.",
    time:   "Month 1 onwards",
    color:  "text-violet-400",
    bg:     "bg-violet-500/[0.08]",
  },
];

export default function HowItWorks() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="how-it-works" className="py-24 bg-[#050d1a] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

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
            <span className="text-eyebrow text-[#34d399]">How It Works</span>
          </span>
          <h2 className="text-h1 font-bold text-[#f0f4ff] mb-4">
            From hello to fully managed<br />
            <span className="text-gradient-green">in one week</span>
          </h2>
          <p className="text-body-lg text-[#64748b] max-w-lg mx-auto">
            We&apos;ve onboarded 35+ companies. Our process is fast, structured, and zero-disruption.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl p-6 bg-white/[0.02] border border-white/[0.07] feature-card"
              >
                {/* Step number — large, decorative */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[2.5rem] font-black font-mono text-white/[0.06] leading-none select-none">
                    {s.number}
                  </span>
                  <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                    <Icon size={18} className={s.color} />
                  </div>
                </div>

                <h3 className="text-body font-bold text-[#f0f4ff] mb-2">{s.title}</h3>
                <p className="text-body-sm text-[#64748b] leading-relaxed mb-4">{s.desc}</p>

                <span className={`inline-block text-caption font-semibold ${s.color} bg-white/[0.04] px-2.5 py-1 rounded-full`}>
                  {s.time}
                </span>

                {/* Connector arrow (hidden on last) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <div className="w-6 h-6 rounded-full bg-[#050d1a] border border-white/[0.07] flex items-center justify-center">
                      <ArrowRight size={12} className="text-[#64748b]" />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#10b981] hover:bg-[#059669] text-[#050d1a] font-bold text-body-sm transition-all duration-200 shadow-[0_0_28px_rgba(16,185,129,0.3)] hover:shadow-[0_0_44px_rgba(16,185,129,0.45)] hover:-translate-y-px"
          >
            Start with a Free Consultation
            <ArrowRight size={15} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
