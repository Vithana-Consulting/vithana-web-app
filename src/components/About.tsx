"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MapPin, Mail, Phone } from "lucide-react";

const expertise = [
  "Accounting & Financial Reporting",
  "SaaS Metrics & KPI Tracking",
  "Payroll Processing & Compliance",
  "Tax Planning & Returns",
  "Virtual CFO Advisory",
  "ESOP & 409A Valuations",
  "Corporate Secretarial Services",
  "Cash Flow Forecasting",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card */}
            <div className="bg-gradient-to-br from-[#0f2044] to-[#1a3060] rounded-3xl p-10 text-white relative overflow-hidden">
              {/* BG decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#10b981]/8 rounded-full blur-2xl" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/20 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                  <span className="text-[#34d399] text-xs font-medium">
                    Est. 2015 · Chennai, India
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  Your Finance Partner, Not Just a Vendor
                </h3>
                <p className="text-slate-300 leading-relaxed mb-8 text-sm">
                  Vithana Consulting was built with one belief: startups deserve
                  the same quality of financial expertise that Fortune 500
                  companies have — at a price they can actually afford.
                </p>

                {/* Expertise list */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  {expertise.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        size={14}
                        className="text-[#10b981] mt-0.5 flex-shrink-0"
                      />
                      <span className="text-slate-300 text-xs leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Info chips */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { label: "Since", value: "2015" },
                { label: "Clients", value: "50+" },
                { label: "Services", value: "12+" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#f8fafc] rounded-2xl p-4 text-center border border-slate-100"
                >
                  <p className="text-[#0f2044] font-bold text-xl">{stat.value}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0f2044]/8 text-[#0f2044] text-xs font-semibold tracking-widest uppercase mb-5">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0f2044] leading-tight mb-6">
              5+ years empowering
              <br />
              <span className="text-[#10b981]">SaaS startups</span> to scale
            </h2>
            <div className="space-y-4 text-slate-500 leading-relaxed mb-8">
              <p>
                Vithana Consulting is a specialist finance and compliance firm
                serving SaaS companies. With over 15 years of combined expertise
                in accounting, operations, payroll, and tax compliance, we bring
                institutional-grade financial management to growth-stage startups.
              </p>
              <p>
                We believe in technology-leveraged, proactive management —
                using modern cloud tools to give founders real-time financial
                clarity so they can make faster, better-informed decisions.
              </p>
              <p>
                Our team has supported startups from pre-revenue through Series
                B fundraises, helping them build the financial infrastructure
                that investors and operators trust.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-3">
              {[
                {
                  icon: MapPin,
                  text: "Door No.33, 2nd Main Road, New Colony, Chromepet, Chennai 600044",
                },
                {
                  icon: Mail,
                  text: "hello@vithanaconsulting.com",
                  href: "mailto:hello@vithanaconsulting.com",
                },
                {
                  icon: Phone,
                  text: "+91-63798-86875 / +91-99400-25621",
                  href: "tel:+916379886875",
                },
              ].map(({ icon: Icon, text, href }) => (
                <a
                  key={text}
                  href={href}
                  className="flex items-start gap-3 text-sm text-slate-500 hover:text-[#0f2044] transition-colors duration-200 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#0f2044]/6 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-[#10b981]/10 transition-colors duration-200">
                    <Icon
                      size={14}
                      className="text-[#0f2044] group-hover:text-[#10b981] transition-colors duration-200"
                    />
                  </div>
                  <span className="leading-relaxed">{text}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
