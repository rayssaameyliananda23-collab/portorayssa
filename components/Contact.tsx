"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  return (
    <section id="contact" className="py-28 sm:py-32 px-6 sm:px-8">
      <div className="max-w-[1160px] mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="bg-ink text-bg rounded-[28px] px-8 sm:px-16 py-20 text-center"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-bg/55">Mari Terhubung</p>
          <h2 className="font-display italic font-light text-[clamp(34px,6vw,64px)] max-w-[760px] mx-auto my-5 leading-tight">
            Terbuka untuk kolaborasi, magang, dan proyek baru.
          </h2>
          <div className="flex justify-center gap-6 flex-wrap mt-10">
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "#FF6152", borderColor: "#FF6152", color: "#fff" }}
              transition={{ duration: 0.25 }}
              href="mailto:rayssaameyliananda23@gmail.com"
              className="font-mono text-[13px] border border-bg/25 px-6 py-3 rounded-full"
            >
              rayssaameyliananda23@gmail.com
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: "#FF6152", borderColor: "#FF6152", color: "#fff" }}
              transition={{ duration: 0.25 }}
              href="tel:+6281210913466"
              className="font-mono text-[13px] border border-bg/25 px-6 py-3 rounded-full"
            >
              +62 812 1091 3466
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
