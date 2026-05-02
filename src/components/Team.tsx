"use client";

import { motion } from "framer-motion";

const team = [
  {
    name:    "Dhiwagar K",
    role:    "CEO & Founder",
    years:   "10+ yrs",
    photo:   "",
    initial: "DK",
    color:   "from-[#10b981] to-[#059669]",
    tags:    ["Virtual CFO", "Strategy", "Fund Raise"],
    featured: true,
  },
  {
    name:    "Mohan Raj",
    role:    "Chief Operating Officer",
    years:   "10+ yrs",
    photo:   "",
    initial: "MR",
    color:   "from-blue-500 to-blue-700",
    tags:    ["Operations", "Client Success"],
    featured: false,
  },
  {
    name:    "Kameshraj",
    role:    "VP Operations",
    years:   "8+ yrs",
    photo:   "",
    initial: "KR",
    color:   "from-violet-500 to-violet-700",
    tags:    ["Process", "Compliance"],
    featured: false,
  },
  {
    name:    "CA Maruthy",
    role:    "Advisor",
    years:   "Qualified CA",
    photo:   "",
    initial: "CM",
    color:   "from-emerald-500 to-emerald-700",
    tags:    ["Tax Advisory", "Audit"],
    featured: false,
  },
  {
    name:    "Senthil",
    role:    "Senior Manager",
    years:   "14 yrs",
    photo:   "",
    initial: "SN",
    color:   "from-cyan-500 to-cyan-700",
    tags:    ["Accounts", "Payroll"],
    featured: false,
  },
  {
    name:    "Sudarsana Rajan",
    role:    "Manager – Corporate Law",
    years:   "6+ yrs",
    photo:   "",
    initial: "SR",
    color:   "from-rose-500 to-rose-700",
    tags:    ["Corp Law", "Secretarial"],
    featured: false,
  },
  {
    name:    "Mohan Kumar",
    role:    "Team Lead",
    years:   "4 yrs",
    photo:   "",
    initial: "MK",
    color:   "from-teal-500 to-teal-700",
    tags:    ["Bookkeeping", "GST"],
    featured: false,
  },
];

const summaryStats = [
  { value: "7",   label: "Team Members"        },
  { value: "70+", label: "Combined Years"       },
  { value: "4",   label: "Qualified CAs / CSs"  },
  { value: "100%",label: "Client Retention"     },
];

export default function Team() {
  const featured = team.find((m) => m.featured)!;
  const rest      = team.filter((m) => !m.featured);

  return (
    <section id="team" className="py-24 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            <span className="text-eyebrow text-[#34d399]">The Team</span>
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-h1 font-bold text-[#f0f4ff]">
              The minds behind<br />
              <span className="text-gradient-green">your finances</span>
            </h2>
            {/* Summary stats row */}
            <div className="flex gap-6">
              {summaryStats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-h3 font-bold text-gradient-green font-mono">{s.value}</div>
                  <div className="text-caption text-[#64748b] whitespace-nowrap">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured founder + rest grid */}
        <div className="grid lg:grid-cols-[280px_1fr] gap-5">
          {/* Featured card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[rgba(16,185,129,0.22)] bg-[rgba(16,185,129,0.03)] p-7 flex flex-col items-center text-center"
          >
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${featured.color} flex items-center justify-center text-white font-bold text-2xl mb-5 shadow-[0_8px_24px_rgba(16,185,129,0.25)] overflow-hidden`}>
              {featured.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={featured.photo} alt={featured.name} className="w-full h-full object-cover" />
              ) : (
                featured.initial
              )}
            </div>
            <p className="text-h4 font-bold text-[#f0f4ff] mb-1">{featured.name}</p>
            <p className="text-body-sm text-[#64748b] mb-1">{featured.role}</p>
            <p className="text-caption text-[#10b981] mb-5">{featured.years} experience</p>
            <div className="flex flex-wrap justify-center gap-2">
              {featured.tags.map((t) => (
                <span key={t} className="text-caption text-[#64748b] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Rest in 2×3 grid */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {rest.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 flex items-start gap-4 feature-card"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 overflow-hidden shadow-md`}>
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={m.name} className="w-full h-full object-cover object-top" />
                  ) : (
                    m.initial
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-body-sm font-semibold text-[#f0f4ff] truncate">{m.name}</p>
                  <p className="text-caption text-[#64748b] mb-2 truncate">{m.role}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {m.tags.map((t) => (
                      <span key={t} className="text-caption text-[#64748b] px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07]">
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
