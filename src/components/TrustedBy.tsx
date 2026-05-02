"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const logos = [
  { name: "Hippo Video",    src: "/logos/hippovideo.png"  },
  { name: "SocialPilot",   src: "/logos/socialpilot.png" },
  { name: "Appknox",       src: "/logos/appknox.svg"     },
  { name: "Chargebee",     src: "/logos/chargebee.png"   },
  { name: "BrowserStack",  src: "/logos/browserstack.png"},
  { name: "Freshworks",    src: "/logos/freshworks.png"  },
  { name: "Razorpay",      src: "/logos/razorpay.png"    },
  { name: "Wingify",       src: "/logos/wingify.png"     },
];

function LogoItem({ logo }: { logo: typeof logos[0] }) {
  const [err, setErr] = useState(false);
  return (
    <div className="flex items-center justify-center w-36 h-10 flex-shrink-0 mx-6">
      {err ? (
        <span className="text-body-sm font-semibold text-[#64748b]">{logo.name}</span>
      ) : (
        <Image
          src={logo.src}
          alt={logo.name}
          width={120}
          height={32}
          className="object-contain opacity-40 hover:opacity-70 transition-opacity duration-300 grayscale brightness-150 max-h-8"
          onError={() => setErr(true)}
        />
      )}
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section className="py-14 bg-[#050d1a] border-y border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-eyebrow text-[#64748b] text-center mb-8"
        >
          Trusted by teams at
        </motion.p>

        {/* Marquee */}
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...logos, ...logos].map((logo, i) => (
              <LogoItem key={`${logo.name}-${i}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
