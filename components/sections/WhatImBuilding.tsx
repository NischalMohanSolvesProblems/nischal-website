"use client";

import { motion } from "framer-motion";
import { Cpu, CheckSquare, Sparkles } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const PROJECTS = [
  {
    icon: <Cpu size={20} />,
    name: "Pickleball Court Booking App",
    tag: "Shipped",
    tagColor: "text-green-400 bg-green-400/10 border-green-400/20",
    description:
      "A full-stack web app for discovering and booking pickleball courts. Built end-to-end — from product thinking to deployment. Vibe-coded.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    icon: <CheckSquare size={20} />,
    name: "Personal Task Tracker",
    tag: "Shipped",
    tagColor: "text-green-400 bg-green-400/10 border-green-400/20",
    description:
      "A clean, opinionated task manager built to match the way I think and work. No bloat, no noise. Vibe-coded with speed in mind.",
    tech: ["React", "TypeScript", "Local-first"],
  },
  {
    icon: <Sparkles size={20} />,
    name: "AI Products for Businesses",
    tag: "In Progress",
    tagColor: "text-accent-primary bg-accent-primary/10 border-accent-primary/20",
    description:
      "Building AI-powered tools and services that solve real business problems. Applying what I know about GTM, product, and growth to the AI space.",
    tech: ["Claude API", "Next.js", "Automation"],
  },
];

export default function WhatImBuilding() {
  return (
    <section id="building" className="py-[120px] md:py-[80px] bg-bg-secondary/30">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={staggerContainer}
          className="mb-16 max-w-xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4"
          >
            04 / Building
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-5xl lg:text-6xl text-text-primary leading-none tracking-tight mb-4"
          >
            What I&apos;m Building
          </motion.h2>
          <motion.p variants={fadeUp} className="font-body text-text-muted text-base">
            Outside work hours, I ship things. Here&apos;s what&apos;s on the bench.
          </motion.p>
        </motion.div>

        {/* Project cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-5"
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.name}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group relative p-6 rounded-2xl bg-bg-secondary border border-black/[0.07] hover:border-black/[0.18] cursor-default"
              style={{
                boxShadow: "none",
                transition: "border-color 0.2s ease",
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,89,12,0.06) 0%, transparent 70%)",
                }}
              />

              <div className="relative">
                {/* Icon */}
                <div className="mb-4 w-10 h-10 rounded-lg bg-bg-tertiary border border-black/[0.07] flex items-center justify-center text-accent-primary">
                  {project.icon}
                </div>

                {/* Tag */}
                <span
                  className={`inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border mb-4 ${project.tagColor}`}
                >
                  {project.tag}
                </span>

                {/* Name */}
                <h3 className="font-display font-semibold text-xl text-text-primary mb-3 leading-snug">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="font-body text-sm text-text-secondary leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-bg-tertiary text-text-muted border border-black/[0.07]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
