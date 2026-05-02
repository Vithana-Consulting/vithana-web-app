"use client";

import { motion } from "framer-motion";
import { Target, Cpu, Clock, LineChart, HeartHandshake, Globe } from "lucide-react";

const differentiators = [
  {
    icon: Target,
    number: "01",
    title: "SaaS-Specialist Focus",
    stat: "100% SaaS clients",
    desc: "We only serve tech companies. Every template, workflow, and benchmark is built for SaaS — not adapted from a generic firm.",
    color: "text-[#10b981]",
  },
  {
    icon: Cpu,
    number: "02",
    title: "Technology-Leveraged",
    stat: "Real-time visibility",
    desc: "Zoho Books, Carta, and your existing stack — we integrate deeply so you always have live financials, not month-old reports.",
    color: "text-blue-400",
  },
  {
    icon: Clock,
    number: "03",
    title: "Proactive, Not Reactive",
    stat: "<2 hr response SLA",
    desc: "We flag issues before they become problems. Dedicated WhatsApp line, named account manager, guaranteed response times.",
    color: "text-violet-400",
  },
  {
    icon: LineChart,
    number: "04",
    title: "Investor-Ready Reporting",
    stat: "Series A+ support",
    desc: "Board decks, data rooms, and SaaS metrics dashboards that impress investors — delivered before every fundraise.",
    color: "text-emerald-400",
  },
  {
    icon: HeartHandshake,
    number: "05",
    title: "Dedicated & Responsive",
    stat: "Named account manager",
    desc: "You'll always work with the same team — no rotating staff, no reintroducing yourself, no explaining your business twice.",
    color: "text-rose-400",
  },
  {
    icon: Globe,
    number: "06",
    title: "Multi-Geography Coverage",
    stat: "India · US · Dubai · Singapore",
    desc: "Incorporated in multiple jurisdictions? We handle multi-entity consolidation, transfer pricing, and cross-border compliance.",
    color: "text-cyan-400",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-[#050d1a] relative overflow-hidden">
      {/* Background treatment */}
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[rgba(37,74,138,0.08)] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[40%_60%] gap-12 lg:gap-16 items-start">

          {/* ── Left — Testimonial quote ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
              <span className="text-eyebrow text-[#34d399]">Why Vithana</span>
            </span>

            <h2 className="text-h1 font-bold text-[#f0f4ff] mb-10 leading-tight">
              Why 35+ founders<br />
              <span className="text-gradient-green">trust Vithana</span>
            </h2>

            {/* Blockquote card */}
            <div className="relative rounded-2xl p-7 border border-[rgba(16,185,129,0.18)] bg-[rgba(16,185,129,0.03)]">
              {/* Decorative large quote mark */}
              <span
                aria-hidden
                className="absolute -top-4 -left-2 text-[120px] leading-none text-[#10b981] opacity-15 font-serif select-none"
              >
                &ldquo;
              </span>

              <blockquote className="relative z-10">
                <p className="text-body-lg text-[#f0f4ff]/85 italic leading-relaxed mb-6">
                  &ldquo;Vithana has been our trusted and reliable partner since 2017. They are experts in the umbrella of services in all things related to your finance department. Absolutely professional and exceptional.&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                    NJ
                  </div>
                  <div>
                    <p className="text-body-sm font-semibold text-[#f0f4ff]">Nilamchand Jain</p>
                    <p className="text-caption text-[#64748b]">Co-Founder · <span className="text-[#34d399]">Hippo Video</span></p>
                  </div>
                  <div className="ml-auto px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08]">
                    <span className="text-caption text-[#64748b]">Since 2017</span>
                  </div>
                </footer>
              </blockquote>
            </div>
          </motion.div>

          {/* ── Right — Differentiators ── */}
          <div className="grid sm:grid-cols-2 gap-4">
            {differentiators.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={d.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl p-5 bg-white/[0.02] border border-white/[0.07] feature-card"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className={d.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-caption text-[#64748b] font-mono">{d.number}</span>
                      <p className="text-body-sm font-semibold text-[#f0f4ff] leading-snug">{d.title}</p>
                    </div>
                  </div>
                  <div className={`inline-block text-caption font-semibold ${d.color} bg-white/[0.04] px-2.5 py-1 rounded-full mb-2.5`}>
                    {d.stat}
                  </div>
                  <p className="text-caption text-[#64748b] leading-relaxed">{d.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
