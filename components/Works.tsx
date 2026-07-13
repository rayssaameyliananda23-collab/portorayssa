"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

function BimbelMock() {
  return (
    <div className="win">
      <div className="win-bar" />
      <div className="p-4">
        <div className="h-[34px] rounded-lg mb-3.5" style={{ background: "linear-gradient(120deg, var(--color-coral), var(--color-signal))" }} />
        <div className="grid grid-cols-2 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border border-line rounded-lg p-2.5">
              <div className="h-1.5 w-3/5 bg-coral-soft rounded-full mb-1.5" />
              <div className="h-1.5 w-2/5 bg-bg-soft rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    kicker: "Desktop Application",
    title: "CityRailGO",
    desc: "Aplikasi desktop untuk pemesanan tiket kereta api antar kota — mulai dari pemilihan rute, jadwal, hingga kursi, dibangun dengan antarmuka desktop yang ringan dan responsif.",
    tags: ["JavaFX", "Java", "Desktop App"],
    link: "https://github.com/Diimsx/CityRailGO",
    linkLabel: "Lihat di GitHub",
    image: "/projects/cityrailgo.png",
    imageAlt: "Tampilan beranda aplikasi CityRailGO — pencarian jadwal kereta api",
    aspect: "aspect-[1282/752]",
    mock: null,
  },
  {
    kicker: "Website Platform",
    title: "Bimbel Smart",
    desc: "Platform website untuk layanan bimbingan belajar, dikembangkan sekaligus dengan pengalaman langsung mengelola pemasaran dan kontennya — memadukan sisi teknis dan strategi promosi.",
    tags: ["HTML", "CSS", "Java"],
    link: null,
    linkLabel: null,
    image: null,
    imageAlt: "",
    aspect: "aspect-[4/3]",
    mock: <BimbelMock />,
  },
];

export default function Works() {
  return (
    <section id="works" className="py-28 sm:py-32 px-6 sm:px-8">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex justify-between items-end flex-wrap gap-6 mb-16">
          <Reveal>
            <h2 className="font-display italic font-light text-[clamp(32px,4.6vw,52px)]">
              Karya Terpilih
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-xs tracking-widest uppercase text-ink-soft">
              Proyek akademik &amp; profesional
            </p>
          </Reveal>
        </div>

        <div>
          {PROJECTS.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <div
                key={p.title}
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center py-12 md:py-14 border-t border-line ${
                  i === PROJECTS.length - 1 ? "border-b" : ""
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, x: flip ? 48 : -48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  whileHover={{ y: -6 }}
                  className={`${p.aspect} rounded-[18px] bg-bg-soft border border-line overflow-hidden relative ${
                    flip ? "md:order-2" : ""
                  }`}
                >
                  {p.image ? (
                    <div className="absolute inset-0 rounded-[18px] overflow-hidden shadow-[0_30px_60px_-30px_rgba(19,20,23,0.35)]">
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top"
                        priority={i === 0}
                      />
                    </div>
                  ) : (
                    <div className="absolute inset-5">{p.mock}</div>
                  )}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: flip ? -48 : 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.1 }}
                  className={flip ? "md:order-1" : ""}
                >
                  <p className="font-mono text-xs tracking-widest uppercase text-ink-soft mb-3.5">
                    {p.kicker}
                  </p>
                  <h3 className="font-display font-medium text-[clamp(26px,3vw,36px)] mb-3.5">
                    {p.title}
                  </h3>
                  <p className="text-ink-soft leading-relaxed mb-5 max-w-[440px]">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] border border-line rounded-full px-2.5 py-1.5 text-ink-soft"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-xs tracking-wide uppercase border-b border-ink pb-0.5"
                    >
                      {p.linkLabel}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <path d="M7 17L17 7M17 7H8M17 7V16" />
                      </svg>
                    </a>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
