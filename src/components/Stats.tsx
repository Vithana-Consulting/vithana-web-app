"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 15, suffix: "+", label: "Years of Expertise",      sub: "Serving since 2015"           },
  { value: 35, suffix: "+", label: "Funded Startups Served",  sub: "Venture-backed companies"      },
  { value: 12, suffix: "",  label: "Finance Services",        sub: "End-to-end coverage"           },
  { value: 7,  suffix: "",  label: "Team Members",            sub: "70+ combined years experience" },
];

function useCounter(target: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1400;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);
  return count;
}

function StatBlock({ stat, i, active }: { stat: typeof stats[0]; i: number; active: boolean }) {
  const n = useCounter(stat.value, active);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={active ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      className="flex flex-col items-center text-center py-10 px-5"
    >
      <div className="stat-number text-gradient-green mb-2 tabular-nums">
        {n}{stat.suffix}
      </div>
      <p className="text-body-sm font-semibold text-[#f0f4ff] mb-1">{stat.label}</p>
      <p className="text-caption text-[#64748b]">{stat.sub}</p>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setActive(true); obs.disconnect(); } },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-5 bg-[#050d1a]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden border border-white/[0.07]"
        >
          {stats.map((s, i) => (
            <div key={s.label} className="border-r border-b border-white/[0.07]">
              <StatBlock stat={s} i={i} active={active} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
