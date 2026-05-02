"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function CTABanner() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative overflow-hidden bg-[#10b981]">
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-eyebrow text-[rgba(5,13,26,0.6)] mb-5">Ready to delegate your finances?</p>
          <h2 className="text-display font-bold text-[#050d1a] leading-tight mb-4">
            Stop worrying<br />about finances.
          </h2>
          <p className="text-h3 font-bold text-[#050d1a] opacity-60 mb-10">
            Start scaling.
          </p>
          <p className="text-body-lg text-[rgba(5,13,26,0.65)] max-w-lg mx-auto mb-10">
            Join 35+ venture-funded SaaS founders who handed off their finance ops to Vithana and never looked back.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#050d1a] hover:bg-[#0a1628] text-white font-bold text-body-sm transition-all duration-200 shadow-[0_4px_20px_rgba(5,13,26,0.3)] hover:shadow-[0_8px_32px_rgba(5,13,26,0.4)] hover:-translate-y-px"
            >
              Book Free Consultation
              <ArrowRight size={16} />
            </button>
            <a
              href="mailto:dhiwagar@vithanaconsulting.com"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[rgba(5,13,26,0.12)] hover:bg-[rgba(5,13,26,0.18)] text-[#050d1a] font-bold text-body-sm transition-all duration-200 border border-[rgba(5,13,26,0.15)]"
            >
              <Mail size={16} />
              Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
