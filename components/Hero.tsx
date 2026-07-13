"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const ROLES = ["UI/UX Designer", "Web Developer", "Digital Marketer", "Community Leader"];
const EASE = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <header id="hero" className="min-h-svh flex flex-col justify-center px-6 sm:px-8 pt-36 pb-20">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-[1160px] mx-auto w-full"
      >
        <motion.p variants={item} className="font-mono text-xs tracking-widest uppercase text-ink-soft mb-6">
          Jakarta Selatan, Indonesia
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display font-light text-[clamp(48px,9vw,108px)] leading-[0.98] tracking-tight"
        >
          Rayssa
          <br />
          <span className="italic text-signal">Ameyliananda.</span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-6 flex items-baseline gap-3 font-display italic text-[clamp(22px,3.4vw,34px)] text-ink-soft"
        >
          Saat ini menjelajah sebagai
          <span className="relative inline-block min-w-[220px] sm:min-w-[300px]">
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="not-italic text-ink inline-block"
              >
                {ROLES[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-16 flex justify-between items-end flex-wrap gap-5"
        >
          <p className="font-mono text-[13px] text-ink-soft max-w-[340px] leading-relaxed">
            Mahasiswa Sistem &amp; Teknologi Informasi, Universitas Siber Indonesia — tertarik pada
            persimpangan desain, pengembangan web, dan strategi digital.
          </p>
          <div className="font-mono text-[11px] tracking-widest uppercase text-ink-soft flex items-center gap-2.5">
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-coral"
            />
            Scroll untuk jelajahi
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
