"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

const TIMELINE = [
  {
    date: "16 Apr 2026 — Sekarang",
    role: "Ketua Divisi Hubungan Luar",
    org: "Badan Eksekutif Mahasiswa (BEM) Universitas Siber Indonesia",
    current: true,
  },
  {
    date: "16 Apr 2026 — Sekarang",
    role: "Ketua Divisi Humas",
    org: "Himpunan Mahasiswa Sistem dan Teknologi Informasi (HIMA STI)",
    current: true,
  },
  {
    date: "16 Apr 2026 — Sekarang",
    role: "Ketua Divisi HRD",
    org: "UKM Coding Universitas Siber Indonesia",
    current: true,
  },
  {
    date: "Agu — Nov 2025",
    role: "Ketua Divisi Data & External Communication",
    org: "Decompe 4.0",
    current: false,
  },
  {
    date: "Apr 2025 — 16 Apr 2026",
    role: "Anggota Departemen Advokasi & Kemitraan",
    org: "BEM Universitas Siber Indonesia",
    current: false,
  },
  {
    date: "Okt 2024 — 16 Apr 2026",
    role: "Bendahara 1",
    org: "UKM Olahraga Universitas Siber Indonesia",
    current: false,
  },
  {
    date: "Okt 2024 — 16 Apr 2026",
    role: "Anggota Public Relation & Partnership",
    org: "UKM Coding Universitas Siber Indonesia",
    current: false,
  },
  {
    date: "± 6 Bulan",
    role: "Marketing",
    org: "Bimbel Smart — promosi, konten sosial media, penjualan & pendaftaran siswa",
    current: false,
  },
  {
    date: "September 2024 — Sekarang",
    role: "Sarjana Sistem dan Teknologi Informasi",
    org: "Universitas Siber Indonesia — IPK Sementara 3.72 / 4.00",
    current: false,
  },
];

export default function Journey() {
  return (
    <section id="journey" className="py-28 sm:py-32 px-6 sm:px-8">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-6 mb-16">
          <Reveal>
            <h2 className="font-display italic font-light text-[clamp(32px,4.6vw,52px)]">
              Perjalanan
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-xs tracking-widest uppercase text-ink-soft">
              Pendidikan, organisasi &amp; pengalaman kerja
            </p>
          </Reveal>
        </div>

        <div className="relative pl-10">
          <div className="absolute left-[5px] top-1.5 bottom-1.5 w-px bg-line" />

          {TIMELINE.map((t, i) => (
            <div key={i} className="relative pb-11 last:pb-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.1 }}
                className={`absolute -left-10 top-1 w-2.5 h-2.5 rounded-full bg-bg border-2 ${
                  t.current ? "border-signal" : "border-line"
                }`}
              />
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <span className="block font-mono text-[11px] uppercase tracking-wide text-ink-soft mb-1.5">
                  {t.date}
                </span>
                <div className="font-display text-xl font-medium mb-1">{t.role}</div>
                <div className="text-[13.5px] text-ink-soft">{t.org}</div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
