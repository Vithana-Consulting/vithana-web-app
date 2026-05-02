"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    year: "2015",
    title: "Founded in Chennai",
    desc: "Vithana Consulting established with a mission to bring institutional-quality finance to India's emerging startup ecosystem.",
    tags: ["Founding", "Chennai"],
  },
  {
    year: "2017",
    title: "First SaaS Clients",
    desc: "Onboarded our first wave of venture-backed SaaS companies. SaaS-specific accounting workflows and MRR reporting built from scratch.",
    tags: ["SaaS", "Milestone"],
  },
  {
    year: "2019",
    title: "Virtual CFO Launch",
    desc: "Launched the VCFO service line — full strategic finance for Series A ready companies. Team expanded to 5 full-time professionals.",
    tags: ["VCFO", "Expansion"],
  },
  {
    year: "2021",
    title: "Global Reach: US & Dubai",
    desc: "Began serving US-incorporated (Delaware C-Corp) and UAE-based entities. Cross-border consolidation and FEMA compliance added.",
    tags: ["Global", "US", "Dubai"],
  },
  {
    year: "2023",
    title: "ESOP Management via Carta",
    desc: "Partnered with Carta to offer full ESOP administration — pool design, grant issuance, 409A valuations, and cap table management.",
    tags: ["ESOP", "Carta", "409A"],
  },
  {
    year: "2025",
    title: "35+ Funded Startups",
    desc: "A decade of service. 35+ venture-funded companies, ₹500Cr+ in transactions managed, and a team of 7 specialists strong.",
    tags: ["Milestone", "10 Years"],
  },
];

export default function Journey() {
  return (
    <section id="journey" className="py-24 bg-[#050d1a] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            <span className="text-eyebrow text-[#34d399]">Our Journey</span>
          </span>
          <h2 className="text-h1 font-bold text-[#f0f4ff]">
            A decade building<br />
            <span className="text-gradient-green">startup finance</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[60px] sm:left-[72px] top-0 bottom-0 w-px bg-gradient-to-b from-[rgba(16,185,129,0.4)] via-[rgba(16,185,129,0.15)] to-transparent pointer-events-none" />

          <div className="space-y-10">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex gap-6 sm:gap-8"
              >
                {/* Year label + node */}
                <div className="flex flex-col items-center flex-shrink-0 w-[60px] sm:w-[72px]">
                  <span className="text-caption font-bold text-[#10b981] font-mono mb-2 text-center">{m.year}</span>
                  <div className="w-3 h-3 rounded-full bg-[#10b981] border-2 border-[#050d1a] ring-2 ring-[rgba(16,185,129,0.3)] flex-shrink-0" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-2">
                  <h3 className="text-body font-bold text-[#f0f4ff] mb-1.5">{m.title}</h3>
                  <p className="text-body-sm text-[#64748b] leading-relaxed mb-3">{m.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {m.tags.map((t) => (
                      <span key={t} className="text-caption text-[#64748b] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
