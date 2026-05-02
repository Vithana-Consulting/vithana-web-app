"use client";

import { Mail, Phone, MapPin } from "lucide-react";

const services = [
  "Virtual CFO",
  "Bookkeeping & Accounting",
  "SaaS Metrics",
  "Payroll & Compliance",
  "Tax Planning",
  "ESOP Management",
  "409A Valuation",
  "Corporate Secretarial",
];

const quickLinks = [
  { label: "Services",    href: "#services"    },
  { label: "Why Vithana", href: "#why-us"      },
  { label: "Team",        href: "#team"        },
  { label: "Pricing",     href: "#pricing"     },
  { label: "How It Works",href: "#how-it-works"},
  { label: "Contact",     href: "#contact"     },
];

export default function Footer() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-[#030910] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => scrollTo("#home")}
              className="flex items-center gap-2.5 mb-5 group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0f2044] to-[#254a8a] border border-[#34d399]/20 flex items-center justify-center shadow-lg">
                <span className="text-[#10b981] font-bold text-base">V</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm text-[#f0f4ff]">Vithana</span>
                <span className="text-eyebrow text-[#34d399]" style={{ fontSize: "9px" }}>Consulting</span>
              </div>
            </button>
            <p className="text-body-sm text-[#64748b] leading-relaxed mb-6 max-w-[220px]">
              Expert finance & compliance for India&apos;s best SaaS teams. Since 2015.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-[#64748b] hover:text-[#f0f4ff] hover:border-white/[0.18] transition-all duration-200"
              >
                <span className="text-caption font-bold text-[#64748b]">in</span>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-[#64748b] hover:text-[#f0f4ff] hover:border-white/[0.18] transition-all duration-200"
              >
                <span className="text-caption font-bold text-[#64748b]">𝕏</span>
              </a>
              <a
                href="mailto:dhiwagar@vithanaconsulting.com"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-[#64748b] hover:text-[#f0f4ff] hover:border-white/[0.18] transition-all duration-200"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-eyebrow text-[#64748b] mb-5">Navigate</p>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => scrollTo(l.href)}
                    className="text-body-sm text-[#64748b] hover:text-[#f0f4ff] transition-colors duration-150"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-eyebrow text-[#64748b] mb-5">Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo("#services")}
                    className="text-body-sm text-[#64748b] hover:text-[#f0f4ff] transition-colors duration-150 text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-eyebrow text-[#64748b] mb-5">Contact</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={14} className="text-[#10b981] mt-1 flex-shrink-0" />
                <a href="tel:+916379886875" className="text-body-sm text-[#64748b] hover:text-[#f0f4ff] transition-colors">
                  +91 63798 86875
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={14} className="text-[#10b981] mt-1 flex-shrink-0" />
                <a
                  href="mailto:dhiwagar@vithanaconsulting.com"
                  className="text-body-sm text-[#64748b] hover:text-[#f0f4ff] transition-colors break-all"
                >
                  dhiwagar@vithanaconsulting.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#10b981] mt-1 flex-shrink-0" />
                <span className="text-body-sm text-[#64748b]">
                  Chennai, India<br />
                  <span className="text-caption text-[#334155]">US · Dubai · Singapore</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-caption text-[#334155]">
            © {new Date().getFullYear()} Vithana Consulting. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="text-caption text-[#334155] hover:text-[#64748b] transition-colors">Privacy Policy</a>
            <a href="#" className="text-caption text-[#334155] hover:text-[#64748b] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
