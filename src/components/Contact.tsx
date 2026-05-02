"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Phone, Mail, MapPin, Calendar, AlertCircle } from "lucide-react";
import Script from "next/script";

// ─── Set your Calendly link here (find it at calendly.com → Sharing) ─────────
const CALENDLY_URL = "https://calendly.com/dhiwagar-vithanaconsulting/30min";
// ─────────────────────────────────────────────────────────────────────────────

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
    };
  }
}

type FormState = {
  name: string; email: string; company: string; service: string; message: string;
};

const services = [
  "Book Keeping", "Financial Statement Preparation", "SaaS Metrics & Management Accounts",
  "Payroll Outsourcing", "Tax Planning & Returns", "Cash Forecasting",
  "409A Valuation", "ESOP Management", "Virtual CFO Services",
  "Tax Compliance", "Bill Pay", "Corporate Secretarial", "Not sure — let's discuss",
];

export default function Contact() {
  const [form, setForm]       = useState<FormState>({ name: "", email: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);
  const [calendlyReady, setCalendlyReady] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send message.");
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openCalendly = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
    } else {
      // Fallback: open in new tab if script hasn't loaded
      window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-[10px] bg-white/[0.04] border border-white/[0.10] text-sm text-[#f0f4ff] placeholder:text-white/25 focus:outline-none focus:border-[rgba(16,185,129,0.50)] focus:ring-[3px] focus:ring-[rgba(16,185,129,0.12)] focus:bg-white/[0.06] transition-all duration-200";

  return (
    <>
      {/* Calendly widget assets */}
      <link rel="stylesheet" href="https://assets.calendly.com/assets/external/widget.css" />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onLoad={() => setCalendlyReady(true)}
      />

      <section id="contact" className="py-24 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[rgba(37,74,138,0.06)] rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(16,185,129,0.10)] border border-[rgba(16,185,129,0.20)] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] pulse-green" />
              <span className="text-eyebrow text-[#34d399]">Get In Touch</span>
            </span>
            <h2 className="text-h1 font-bold text-[#f0f4ff] mb-4">
              Ready to hand off<br />
              <span className="text-gradient-green">your finances?</span>
            </h2>
            <p className="text-body-lg text-[#94a3b8] max-w-xl mx-auto">
              Book a free 30-minute consultation. No sales pitch — just an honest conversation about how we can help.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-[2fr_3fr] gap-8">
            {/* ── Sidebar ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {/* Calendly card */}
              <div className="glass rounded-2xl p-6 border border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
                <div className="w-10 h-10 rounded-xl bg-[rgba(16,185,129,0.12)] flex items-center justify-center mb-4">
                  <Calendar size={20} className="text-[#10b981]" />
                </div>
                <h3 className="text-body-sm font-bold text-[#f0f4ff] mb-2">Book a Call Directly</h3>
                <p className="text-caption text-[#64748b] leading-relaxed mb-4">
                  Pick a time that works for you — we&apos;ll meet on Google Meet or Zoom. Free 30-minute discovery call.
                </p>
                <button
                  onClick={openCalendly}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-br from-[#10b981] to-[#059669] text-white text-sm font-semibold rounded-xl hover:-translate-y-px transition-all duration-200 shadow-md"
                >
                  {calendlyReady ? "Schedule on Calendly" : "Schedule a Meeting"}
                  <Calendar size={13} />
                </button>
              </div>

              {/* Contact details */}
              <div className="glass rounded-2xl p-6 border border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] space-y-5">
                {[
                  { icon: Phone,  label: "Phone",  value: "+91-63798-86875", href: "tel:+916379886875", sub: "+91-99400-25621" },
                  { icon: Mail,   label: "Email",  value: "dhiwagar@vithanaconsulting.com", href: "mailto:dhiwagar@vithanaconsulting.com" },
                  { icon: MapPin, label: "Office", value: "Door No.33, 2nd Main Road", sub: "New Colony, Chromepet, Chennai 600044" },
                ].map(({ icon: Icon, label, value, href, sub }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                      <Icon size={15} className="text-[#94a3b8]" />
                    </div>
                    <div>
                      <p className="text-eyebrow text-[#64748b] mb-0.5" style={{ fontSize: "9px" }}>{label}</p>
                      {href ? (
                        <a href={href} className="text-body-sm text-[#f0f4ff] hover:text-[#34d399] transition-colors font-medium">{value}</a>
                      ) : (
                        <p className="text-body-sm text-[#f0f4ff] font-medium">{value}</p>
                      )}
                      {sub && <p className="text-caption text-[#64748b] mt-0.5">{sub}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Form ── */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass rounded-2xl p-8 border border-white/[0.08] shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-14 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                      <CheckCircle2 size={32} className="text-emerald-400" />
                    </div>
                    <h3 className="text-h3 text-[#f0f4ff] font-bold mb-2">Message Sent!</h3>
                    <p className="text-body-sm text-[#94a3b8] max-w-xs">
                      {"We'll get back to you within 2 business hours. Looking forward to speaking with you."}
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: "", email: "", company: "", service: "", message: "" }); }}
                      className="mt-6 text-sm text-[#34d399] hover:text-[#10b981] font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-eyebrow text-[#64748b] block mb-1.5" style={{ fontSize: "10px" }}>Your Name *</label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Jane Smith" className={inputClass} />
                      </div>
                      <div>
                        <label className="text-eyebrow text-[#64748b] block mb-1.5" style={{ fontSize: "10px" }}>Work Email *</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="jane@company.com" className={inputClass} />
                      </div>
                    </div>
                    <div>
                      <label className="text-eyebrow text-[#64748b] block mb-1.5" style={{ fontSize: "10px" }}>Company</label>
                      <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Acme Inc." className={inputClass} />
                    </div>
                    <div>
                      <label className="text-eyebrow text-[#64748b] block mb-1.5" style={{ fontSize: "10px" }}>Service You Need</label>
                      <select name="service" value={form.service} onChange={handleChange} className={`${inputClass} bg-[#0a1628]`}>
                        <option value="" disabled>Select a service...</option>
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-eyebrow text-[#64748b] block mb-1.5" style={{ fontSize: "10px" }}>Message</label>
                      <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us about your current setup and what you're looking for..." className={`${inputClass} resize-none`} />
                    </div>

                    {/* Error banner */}
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400"
                      >
                        <AlertCircle size={15} className="flex-shrink-0" />
                        {error}
                      </motion.div>
                    )}

                    <button
                      type="submit" disabled={loading}
                      className="group w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-br from-[#10b981] to-[#059669] disabled:opacity-60 text-white font-semibold text-sm rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_4px_24px_rgba(16,185,129,0.40)] hover:-translate-y-px active:scale-[0.97] transition-all duration-200"
                    >
                      {loading ? (
                        <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Sending...</>
                      ) : (
                        <>Send Message<Send size={14} className="group-hover:translate-x-0.5 transition-transform" /></>
                      )}
                    </button>
                    <p className="text-center text-caption text-[#64748b]">We respond within 2 business hours. No spam, ever.</p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
