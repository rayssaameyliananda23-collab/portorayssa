"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

const COLUMNS = [
  { title: "Design", items: ["Figma (wireframe, prototype)", "Adobe Photoshop", "Canva", "CapCut"] },
  { title: "Development", items: ["HTML & CSS", "PHP", "Java / JavaFX", "Python (dasar)"] },
  {
    title: "Marketing",
    items: ["Social Media Marketing", "Content Marketing", "Copywriting Dasar", "Branding"],
  },
  {
    title: "Data & Produk",
    items: [
      "Microsoft Excel",
      "Analisis Kebutuhan Sistem",
      "Perencanaan Fitur",
      "Analisis Engagement",
    ],
  },
];

const SOFT_SKILLS = [
  "Komunikasi Efektif",
  "Kepemimpinan",
  "Berpikir Analitis",
  "Problem Solving",
  "Manajemen Waktu",
  "Adaptabilitas",
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 sm:py-32 px-6 sm:px-8">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-6 mb-16">
          <Reveal>
            <h2 className="font-display italic font-light text-[clamp(32px,4.6vw,52px)]">
              Keahlian
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-xs tracking-widest uppercase text-ink-soft">
              Hard skill &amp; soft skill
            </p>
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line rounded-[18px] overflow-hidden"
        >
          {COLUMNS.map((col) => (
            <motion.div
              key={col.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
              }}
              className="bg-bg p-7"
            >
              <h4 className="font-mono text-[11px] uppercase tracking-wide text-coral mb-[18px]">
                {col.title}
              </h4>
              <ul>
                {col.items.map((it, idx) => (
                  <li
                    key={it}
                    className={`text-[14.5px] py-2 text-ink-soft ${idx !== 0 ? "border-t border-line" : ""}`}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.06, delayChildren: 0.15 }}
          className="flex flex-wrap gap-2.5 mt-7"
        >
          {SOFT_SKILLS.map((s) => (
            <motion.span
              key={s}
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
              }}
              className="font-mono text-[11.5px] bg-signal-soft text-signal px-3 py-1.5 rounded-full"
            >
              {s}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
