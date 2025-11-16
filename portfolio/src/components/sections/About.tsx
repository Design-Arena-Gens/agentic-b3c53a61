'use client';

import Image from "next/image";
import { motion } from "framer-motion";

const bioParagraphs = [
  "I help teams turn complex datasets into actionable narratives. From predictive analytics to production-ready AI automation pipelines, I build systems that keep decision-makers one step ahead.",
  "Over the last 6+ years, I've partnered with product, operations, and GTM teams to design analytics frameworks, automate reporting, and ship AI copilots that scale knowledge across organizations.",
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="glass-panel relative overflow-hidden rounded-[28px] p-10 md:p-14">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="grid gap-10 md:grid-cols-[320px,1fr] md:items-center"
        >
          <div className="relative mx-auto flex h-80 w-80 items-center justify-center rounded-full border border-white/15 bg-white/5 p-1 shadow-[0_25px_60px_rgba(10,15,40,0.35)]">
            <div className="absolute inset-0 animate-[pulse_7s_ease-in-out_infinite] rounded-full bg-gradient-to-br from-[#6d7cff]/40 via-transparent to-[#63f2ff]/30" />
            <div className="relative overflow-hidden rounded-full">
              <Image
                src="/veeru-portrait.svg"
                alt="Portrait of Veerendra Kumar"
                width={300}
                height={300}
                className="h-72 w-72 rounded-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-6 text-balance">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.18em] text-white/60">
              About Me
            </div>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Building intelligent data experiences that drive velocity.
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-white/70">
              {bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="grid gap-4 text-sm text-white/70 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">Specialties</p>
                <p className="mt-2 font-medium text-white/90">
                  Forecasting, conversational AI, workflow automation, self-serve analytics
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/40">Experience</p>
                <p className="mt-2 font-medium text-white/90">
                  6+ years across startups and enterprise data teams
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute -left-20 top-12 h-52 w-52 rounded-full bg-[#6d7cff]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 right-4 h-48 w-48 rounded-full bg-[#63f2ff]/20 blur-3xl" />
      </div>
    </section>
  );
}
