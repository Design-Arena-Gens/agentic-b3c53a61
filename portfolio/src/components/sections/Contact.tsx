'use client';

import { motion } from "framer-motion";
import { Mail, MessageSquare, Send } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="glass-panel relative overflow-hidden rounded-[28px] px-8 py-12 sm:px-12"
      >
        <div className="absolute -left-24 top-10 h-60 w-60 rounded-full bg-[#6d7cff]/20 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[#63f2ff]/20 blur-3xl" />

        <div className="relative z-10 grid gap-10 md:grid-cols-[1.4fr,1fr] md:items-center">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.18em] text-white/60">
              <MessageSquare size={14} />
              Collaborate
            </span>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Let’s architect your next data or AI automation breakthrough.
            </h2>
            <p className="max-w-2xl text-base text-white/70">
              From discovery workshops to rapid prototypes, I partner with teams to uncover high-leverage use cases and deliver production-grade solutions that scale.
            </p>
            <div className="grid gap-4 text-sm text-white/75 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Mail size={18} className="text-[#63f2ff]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/40">Email</p>
                  <a href="mailto:hello@veeru.ai" className="font-medium text-white hover:text-[#63f2ff]">
                    hello@veeru.ai
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Send size={18} className="text-[#6d7cff]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-white/40">Calendly</p>
                  <a
                    href="https://calendly.com/veeru/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-[#63f2ff]"
                  >
                    Book a strategy session
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent md:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(109,124,255,0.4),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(99,242,255,0.35),transparent_70%)] opacity-70" />
            <div className="absolute inset-6 rounded-[20px] border border-dashed border-white/25" />
            <div className="absolute bottom-8 left-8 right-8 space-y-3 text-white/80">
              <p className="text-xs uppercase tracking-[0.18em] text-white/50">Delivery Commitments</p>
              <ul className="space-y-1 text-sm">
                <li>• Clarity-first storytelling</li>
                <li>• Production-ready handoff</li>
                <li>• Automation guardrails</li>
                <li>• Outcomes over outputs</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
