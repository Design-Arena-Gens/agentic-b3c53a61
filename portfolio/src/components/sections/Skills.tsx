'use client';

import { motion } from "framer-motion";
import {
  BarChart4,
  Brain,
  CircleDot,
  Database,
  Network,
  Workflow,
} from "lucide-react";

const skills = [
  {
    title: "Python",
    description: "Data wrangling, feature engineering, and automation scripts",
    Icon: Brain,
  },
  {
    title: "SQL",
    description: "High-performance querying, warehousing, and ELT orchestration",
    Icon: Database,
  },
  {
    title: "ML models",
    description: "Forecasting, classification, and generative AI deployments",
    Icon: Network,
  },
  {
    title: "Django",
    description: "Data apps, internal tooling, and analytics APIs",
    Icon: Workflow,
  },
  {
    title: "Data Visualization",
    description: "Interactive dashboards in Power BI, Tableau, and Streamlit",
    Icon: BarChart4,
  },
  {
    title: "AI Automations",
    description: "Copilot workflows, agent orchestration, and RPA pipelines",
    Icon: CircleDot,
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/60">
            Core Skills
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Full-stack data systems with human-centered insight delivery.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/65">
            From data modeling to intelligent automation, I combine analytical depth with a product mindset to ship solutions that stakeholders love using every day.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ title, description, Icon }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: "easeOut", delay: index * 0.05 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition-transform duration-300 hover:-translate-y-2 hover:border-white/25 hover:bg-white/10"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-[#6d7cff] transition-colors duration-300 group-hover:border-white/25 group-hover:text-white">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
