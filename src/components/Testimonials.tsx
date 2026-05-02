"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name:    "Nilamchand Jain",
    role:    "Co-Founder",
    company: "Hippo Video",
    color:   "from-blue-500 to-blue-700",
    initial: "NJ",
    photo:   "",
    stars:   5,
    quote:   "Vithana has been our trusted and reliable partner since 2017. They are experts in all things related to your finance department. Absolutely professional and exceptional in their services.",
  },
  {
    name:    "Neerav Parekh",
    role:    "Director & CEO",
    company: "SocialPilot",
    color:   "from-violet-500 to-violet-700",
    initial: "NP",
    photo:   "",
    stars:   5,
    quote:   "We've been working with Ghayathri and his team at Vithana for more than 3 years. Highly professional and very knowledgeable. Always available to help.",
  },
  {
    name:    "Srinibas Behera",
    role:    "Director",
    company: "Appknox",
    color:   "from-emerald-500 to-emerald-700",
    initial: "SB",
    photo:   "/founders/subho.png",
    stars:   5,
    quote:   "We have been working with Vithana for 4 years and the overall experience has been excellent. A dependable accountant who meticulously handles all filing and keeps us compliant.",
  },
  {
    name:    "Lakshmi Balasubramanian",
    role:    "CEO & Co-Founder",
    company: "DataStack",
    color:   "from-emerald-500 to-emerald-700",
    initial: "LB",
    photo:   "/founders/rect5671.png",
    stars:   5,
    quote:   "We value Vithana as 'A true partner' — they understand the startup journey and the unique financial challenges we face. Engaged since 2015.",
  },
  {
    name:    "Tejas Mehta",
    role:    "CEO & Co-Founder",
    company: "GrowthHQ",
    color:   "from-rose-500 to-rose-700",
    initial: "TM",
    photo:   "",
    stars:   5,
    quote:   "An outstanding accounting service. Their team was incredibly responsive and helpful throughout our engagement. I'm delighted to recommend them.",
  },
  {
    name:    "Shekar Nair",
    role:    "Managing Partner",
    company: "CloudBase",
    color:   "from-cyan-500 to-cyan-700",
    initial: "SN",
    photo:   "/founders/sekhar.jpg",
    stars:   5,
    quote:   "Vithana is stress-free accounting! We love their ability to manage our books in real-time with very good accuracy. I would highly recommend them for early stage founders.",
  },
  {
    name:    "Sampath Kumar",
    role:    "Founder & COO",
    company: "LaunchPad",
    color:   "from-indigo-500 to-indigo-700",
    initial: "SK",
    photo:   "",
    stars:   5,
    quote:   "They manage our books in real-time with exceptional accuracy. An ideal solution for early stage founders — affordable and highly professional.",
  },
  {
    name:    "Shiv Vadivelalagan",
    role:    "Founder & CEO",
    company: "ScaleOps",
    color:   "from-teal-500 to-teal-700",
    initial: "SV",
    photo:   "",
    stars:   5,
    quote:   "We needed a firm that could provide Accounting, Payroll and Financial support with a startup lens, which is exactly what we found in Vithana. Their execution is superb.",
  },
  {
    name:    "Harshit",
    role:    "CEO",
    company: "Appknox",
    color:   "from-orange-500 to-orange-700",
    initial: "H",
    photo:   "/founders/harshit2.jpg",
    stars:   5,
    quote:   "Vithana has been great in helping us with Financial Team Services. Their knowledge and expertise helped us spend less time on accounting routines.",
  },
];

// Split into 3 rows cycling through all testimonials
const rows = [
  [0, 3, 6, 1, 4, 7, 2].map((i) => testimonials[i]),
  [2, 5, 8, 0, 3, 6, 1].map((i) => testimonials[i]),
  [4, 7, 0, 5, 8, 2, 3].map((i) => testimonials[i]),
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div className="w-[320px] flex-shrink-0 mx-3 glass rounded-2xl p-5 relative overflow-hidden group cursor-default hover:border-white/[0.16] transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.25)]">
      {/* Top row: avatar + name + stars */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-xs shadow-md flex-shrink-0 overflow-hidden`}
        >
          {t.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.photo} alt={t.name} className="w-full h-full object-cover object-top" />
          ) : (
            t.initial
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-body-sm font-semibold text-[#f0f4ff] truncate">{t.name}</p>
          <p className="text-caption text-[#64748b] truncate">
            {t.role} · <span className="text-[#34d399]">{t.company}</span>
          </p>
        </div>
        {/* Stars top-right */}
        <div className="flex gap-0.5 flex-shrink-0">
          {Array.from({ length: t.stars }).map((_, i) => (
            <Star key={i} size={11} className="text-[#10b981] fill-[#10b981]" />
          ))}
        </div>
      </div>

      {/* Quote */}
      <p className="text-body-sm text-[#94a3b8] leading-6 line-clamp-3">
        &ldquo;{t.quote}&rdquo;
      </p>

      {/* Subtle left accent bar */}
      <div className={`absolute left-0 top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b ${t.color} opacity-50`} />
    </div>
  );
}

const trackClass = ["marquee-track", "marquee-track-reverse", "marquee-track-slow"];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#0a1628] relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[rgba(16,185,129,0.04)] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[rgba(37,74,138,0.07)] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14 px-4"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] pulse-green" />
            <span className="text-eyebrow text-[#34d399]">Client Stories</span>
          </span>
          <h2 className="text-h2 font-bold text-[#f0f4ff] mb-4">
            Loved by <span className="text-gradient-green">SaaS founders</span>
          </h2>
          <p className="text-body-lg text-[#94a3b8] max-w-xl mx-auto">
            {"Don't take our word for it — here's what 35+ venture-funded founders say."}
          </p>
        </motion.div>

        {/* 3 scrolling rows */}
        <div className="flex flex-col gap-4">
          {rows.map((row, rowIdx) => (
            <div key={rowIdx} className="marquee-wrapper-tall">
              <div className={trackClass[rowIdx]}>
                {/* Duplicate for seamless loop */}
                {[...row, ...row].map((t, i) => (
                  <TestimonialCard key={`${rowIdx}-${i}`} t={t} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA nudge */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-caption text-[#64748b] mt-10 px-4"
        >
          Join 35+ startups who trust Vithana with their finances
        </motion.p>
      </div>
    </section>
  );
}
