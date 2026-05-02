"use client";

import { motion } from "framer-motion";

// Monthly data: Revenue, Expenses (normalised to max 100 for bar heights)
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
const revenue  = [62, 68, 71, 78, 84, 88, 94, 100];
const expenses = [48, 50, 52, 55, 54, 56, 58, 60];

const BAR_W = 14;   // width of each bar pair slot in SVG units
const GAP   = 4;    // gap between bars in a pair
const PAIR  = BAR_W * 2 + GAP; // pair width
const SPACING = 8;  // space between pairs
const CHART_H = 80; // chart height in SVG units
const X0 = 10;      // left padding

export default function FinanceDashboardSVG() {
  return (
    <div className="glass-dark rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.04)] select-none">

      {/* ─── Top bar ─── */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#10b981]" />
          <span className="text-caption text-[#34d399] font-semibold tracking-wide">VITHANA FINANCE OS</span>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-green" />
          <span className="text-caption text-emerald-400">Live · FY 2025</span>
        </div>
      </div>

      {/* ─── KPI strip ─── */}
      <div className="grid grid-cols-3 divide-x divide-white/[0.05] border-b border-white/[0.05]">
        {[
          { label: "MRR",      value: "$124.5K", delta: "+12.4%", up: true  },
          { label: "Burn",     value: "$18.2K",  delta: "−8.0%",  up: false },
          { label: "Runway",   value: "18 mo",   delta: "On track",up: true  },
        ].map((k) => (
          <div key={k.label} className="px-4 py-3">
            <p className="text-[10px] text-[#64748b] mb-0.5 uppercase tracking-wider">{k.label}</p>
            <p className="text-body-sm font-bold text-[#f0f4ff] font-mono leading-none mb-1">{k.value}</p>
            <span className={`text-[10px] font-semibold ${k.up ? "text-emerald-400" : "text-rose-400"}`}>
              {k.delta}
            </span>
          </div>
        ))}
      </div>

      {/* ─── Revenue vs Expenses bar chart ─── */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">Revenue vs Expenses</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[10px] text-[#64748b]">
              <span className="w-2 h-2 rounded-sm bg-[#10b981] opacity-80" />Revenue
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-[#64748b]">
              <span className="w-2 h-2 rounded-sm bg-[#1e3a5f]" />Expenses
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${(PAIR + SPACING) * months.length - SPACING + X0 * 2} ${CHART_H + 18}`}
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#10b981" stopOpacity="1"   />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#1e3a5f" stopOpacity="1"   />
              <stop offset="100%" stopColor="#0f2040" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {[25, 50, 75].map((y) => (
            <line
              key={y}
              x1={X0} y1={CHART_H - y * CHART_H / 100}
              x2={(PAIR + SPACING) * months.length - SPACING + X0}
              y2={CHART_H - y * CHART_H / 100}
              stroke="rgba(255,255,255,0.04)" strokeWidth="1"
            />
          ))}

          {months.map((m, i) => {
            const x = X0 + i * (PAIR + SPACING);
            const rH = revenue[i]  * CHART_H / 100;
            const eH = expenses[i] * CHART_H / 100;
            const isLast = i === months.length - 1;
            return (
              <g key={m}>
                {/* Revenue bar */}
                <motion.rect
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: `${x + BAR_W / 2}px ${CHART_H}px` }}
                  x={x} y={CHART_H - rH}
                  width={BAR_W} height={rH}
                  rx="2"
                  fill={isLast ? "url(#revGrad)" : "url(#revGrad)"}
                  opacity={isLast ? 1 : 0.65}
                />
                {/* Expense bar */}
                <motion.rect
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: `${x + BAR_W + GAP + BAR_W / 2}px ${CHART_H}px` }}
                  x={x + BAR_W + GAP} y={CHART_H - eH}
                  width={BAR_W} height={eH}
                  rx="2"
                  fill="url(#expGrad)"
                  opacity={isLast ? 1 : 0.8}
                />
                {/* Month label */}
                <text
                  x={x + BAR_W + GAP / 2}
                  y={CHART_H + 12}
                  textAnchor="middle"
                  fontSize="6.5"
                  fill={isLast ? "#34d399" : "rgba(100,116,139,0.7)"}
                  fontFamily="var(--font-mono, monospace)"
                >
                  {m}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* ─── P&L rows ─── */}
      <div className="mx-5 mb-4 rounded-xl border border-white/[0.05] bg-white/[0.015] overflow-hidden">
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.05]">
          <span className="text-[10px] font-semibold text-[#94a3b8] uppercase tracking-wider">P&amp;L Summary · Feb 2025</span>
          <span className="text-[10px] text-[#64748b]">vs Jan</span>
        </div>
        {[
          { label: "Gross Revenue",       value: "$124,500", delta: "+12.4%", up: true,  bold: false },
          { label: "Cost of Revenue",     value: "− $31,200", delta: "−2.1%",  up: true,  bold: false },
          { label: "Gross Profit",        value: "$93,300",  delta: "+15.8%", up: true,  bold: false },
          { label: "Operating Expenses",  value: "− $48,100", delta: "+1.4%",  up: false, bold: false },
          { label: "EBITDA",              value: "$45,200",  delta: "+31.2%", up: true,  bold: true  },
        ].map((row, i) => (
          <div
            key={row.label}
            className={`flex items-center justify-between px-3.5 py-1.5 ${
              row.bold
                ? "bg-[rgba(16,185,129,0.06)] border-t border-[rgba(16,185,129,0.12)]"
                : i % 2 === 0 ? "bg-transparent" : "bg-white/[0.01]"
            }`}
          >
            <span className={`text-[10px] ${row.bold ? "font-bold text-[#f0f4ff]" : "text-[#64748b]"}`}>
              {row.label}
            </span>
            <div className="flex items-center gap-2.5">
              <span className={`text-[10px] font-mono ${row.bold ? "font-bold text-[#10b981]" : "text-[#94a3b8]"}`}>
                {row.value}
              </span>
              <span className={`text-[9px] font-semibold ${row.up ? "text-emerald-400" : "text-rose-400"}`}>
                {row.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── Status bar ─── */}
      <div className="flex items-center gap-2 px-5 py-3 border-t border-white/[0.05]">
        {[
          { label: "Books closed",  done: true  },
          { label: "GST filed",     done: true  },
          { label: "Payroll run",   done: true  },
          { label: "Board deck",    done: false },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${s.done ? "bg-[#10b981]" : "bg-[#64748b]"}`} />
            <span className={`text-[9px] ${s.done ? "text-[#34d399]" : "text-[#64748b]"}`}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
