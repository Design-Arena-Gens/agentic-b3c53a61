'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Customer Churn Intelligence",
    description:
      "Predictive churn modeling blended with automated retention playbooks for a SaaS platform with 80K+ customers.",
    image: "/projects/project-analytics.svg",
    link: "https://analytics.veeru.dev/churn-intelligence",
    stack: ["Python", "XGBoost", "Power BI"],
  },
  {
    title: "Ops Automation Control Tower",
    description:
      "Unified monitoring for robotic process automations with anomaly detection, smart reruns, and human-in-the-loop approvals.",
    image: "/projects/project-automation.svg",
    link: "https://automation.veeru.dev/control-tower",
    stack: ["Django", "Supabase", "Airflow"],
  },
  {
    title: "AI Support Copilot",
    description:
      "Conversational agent that summarizes tickets, suggests resolutions, and syncs learnings to the knowledge base in real time.",
    image: "/projects/project-copilot.svg",
    link: "https://ai.veeru.dev/support-copilot",
    stack: ["LangChain", "OpenAI", "Next.js"],
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding">
      <div className="mb-10 text-center">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/60">
          Featured Work
        </span>
        <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          Data platforms and AI experiences engineered for outcomes.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/65">
          Highlighted case studies that combine analytical rigor, thoughtful experience design, and measurable business impact.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: "easeOut", delay: index * 0.05 }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur"
          >
            <div className="relative h-52 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/80 via-transparent to-transparent" />
            </div>
            <div className="flex flex-1 flex-col gap-6 p-7">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-[#63f2ff]" />
                Case Study
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="text-sm leading-relaxed text-white/70">{project.description}</p>
              </div>
              <ul className="flex flex-wrap gap-2 text-xs text-white/60">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-[#63f2ff]"
                >
                  View Project
                  <ArrowUpRight size={18} className="transition group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
