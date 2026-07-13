"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

const keywords = [
  { label: "Creativity", className: "text-signal" },
  { label: "Adaptability", className: "text-coral" },
  { label: "Leadership", className: "text-ink" },
];

const facts = [
  { value: "3.72", label: "IPK Sementara" },
  { value: "5+", label: "Organisasi & Kepanitiaan" },
  { value: "2th", label: "Perjalanan di STI" },
];

export default function About() {
  return (
    <section id="about" className="py-28 sm:py-32 px-6 sm:px-8">
      <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-14 md:gap-[70px] items-start">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
            whileHover={{ scale: 1.02 }}
            className="relative aspect-square w-full max-w-[340px] rounded-[20px] overflow-hidden border border-line shadow-[0_30px_60px_-30px_rgba(19,20,23,0.35)] mb-10"
          >
            <Image
              src="/profile/rayssa.jpg"
              alt="Rayssa Ameyliananda"
              fill
              sizes="(min-width: 768px) 340px, 60vw"
              className="object-cover"
              priority
            />
          </motion.div>

          <Reveal delay={0.05}>
            <p className="font-mono text-xs tracking-widest uppercase text-ink-soft mb-6">
              Siapa Saya
            </p>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ staggerChildren: 0.12 }}
              className="flex flex-col gap-1"
            >
              {keywords.map((k) => (
                <motion.div
                  key={k.label}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                  }}
                  className={`font-display italic font-light text-[clamp(28px,3.4vw,40px)] ${k.className}`}
                >
                  {k.label}
                </motion.div>
              ))}
            </motion.div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="text-ink-soft leading-[1.85] text-[17px] space-y-[18px]">
            <p>
              Saya <strong className="text-ink font-semibold">Rayssa Ameyliananda</strong>, mahasiswa
              Sistem dan Teknologi Informasi di Universitas Siber Indonesia, berasal dari Serang,
              Banten, dan kini berdomisili di Jakarta Selatan. Saya tertarik pada pengembangan sistem,
              UI/UX design, analisis data, hingga cyber security — area di mana logika teknis bertemu
              pengalaman pengguna.
            </p>
            <p>
              Di luar kelas, saya aktif di berbagai organisasi kampus — BEM, HIMA STI, UKM Coding,
              hingga UKM Olahraga — yang mengasah kemampuan kepemimpinan, komunikasi, dan kerja sama
              tim saya. Pengalaman ini berjalan beriringan dengan ketertarikan saya pada desain
              (Figma, Canva) serta pemasaran digital dan pembuatan konten.
            </p>
            <p>
              Saya orang yang <strong className="text-ink font-semibold">adaptif</strong>,
              bertanggung jawab, dan cepat belajar — selalu antusias mengembangkan kompetensi di
              bidang teknologi informasi sambil berkontribusi nyata dalam tim yang dinamis.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
            className="flex gap-10 flex-wrap mt-9 pt-7 border-t border-line"
          >
            {facts.map((f) => (
              <motion.div
                key={f.label}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                }}
              >
                <b className="block font-display text-2xl mb-1">{f.value}</b>
                <span className="font-mono text-[11px] text-ink-soft uppercase tracking-wide">
                  {f.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
