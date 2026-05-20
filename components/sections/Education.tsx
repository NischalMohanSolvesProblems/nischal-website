"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const EDUCATION = [
  {
    school: "Indian School of Business",
    short: "ISB",
    degree: "Post Graduate Programme",
    field: "Marketing & Strategy",
    period: "Apr 2022 – Mar 2023",
    location: "Hyderabad",
    highlights: [
      "President, Music Club",
      "Best Social Club — 'Exceeded Expectation' rating",
      "600 respondent evaluation",
    ],
    chips: ["PGP", "Marketing", "Strategy", "ISB"],
  },
  {
    school: "VIT, Vellore",
    short: "VIT",
    degree: "B.Tech — Mechanical Engineering",
    field: "Automotive Specialisation",
    period: "2016 – 2020",
    location: "Vellore, Tamil Nadu",
    cgpa: "8.53 / 10",
    highlights: [
      "Team Leader – Vehicle Dynamics, KI Racing",
      "Built a full off-road buggy from scratch",
      "Race finalist — 10th out of 108 teams, BAJA SAE Oregon 2018, USA",
      "Top 0.6% JEE Advanced · Top 1% VITEEE · State Topper Allen Test Series Karnataka",
    ],
    chips: ["BAJA SAE Oregon 2018", "Top 0.6% JEE", "CGPA 8.53"],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-[120px] md:py-[80px]">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={staggerContainer}
          className="mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4"
          >
            03 / Education
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-5xl lg:text-6xl text-text-primary leading-none tracking-tight"
          >
            Where I Learned
          </motion.h2>
        </motion.div>

        {/* Entries */}
        <div className="grid lg:grid-cols-2 gap-6">
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.school}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={staggerContainer}
              className="group relative p-8 rounded-2xl bg-bg-secondary border border-black/[0.07] hover:border-black/[0.18] transition-colors duration-200"
              style={{ willChange: "transform" }}
            >
              {/* Large watermark number */}
              <div
                className="absolute right-6 top-4 font-display font-bold text-8xl select-none pointer-events-none leading-none"
                style={{
                  color: "rgba(26,23,20,0.07)",
                  WebkitTextStroke: "1.5px rgba(26,23,20,0.08)",
                }}
                aria-hidden
              >
                {edu.short}
              </div>

              <motion.p
                variants={fadeUp}
                className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4"
              >
                {edu.period} · {edu.location}
              </motion.p>

              <motion.h3
                variants={fadeUp}
                className="font-display font-bold text-2xl text-text-primary mb-1"
              >
                {edu.school}
              </motion.h3>

              <motion.p variants={fadeUp} className="font-body text-text-secondary text-base mb-1">
                {edu.degree}
              </motion.p>
              <motion.p variants={fadeUp} className="font-body text-text-muted text-sm mb-6">
                {edu.field}
                {edu.cgpa && (
                  <span className="ml-3 font-mono text-accent-primary text-xs">
                    CGPA {edu.cgpa}
                  </span>
                )}
              </motion.p>

              {/* Highlights */}
              <motion.ul variants={staggerContainer} className="space-y-2 mb-6">
                {edu.highlights.map((h, i) => (
                  <motion.li
                    key={i}
                    variants={fadeUp}
                    className="flex items-start gap-3 font-body text-sm text-text-secondary leading-relaxed"
                  >
                    <span className="mt-2 w-1 h-1 rounded-full bg-accent-primary shrink-0" />
                    {h}
                  </motion.li>
                ))}
              </motion.ul>

              {/* Chips */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                {edu.chips.map((chip) => (
                  <span
                    key={chip}
                    className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-bg-tertiary text-text-muted border border-black/[0.07]"
                  >
                    {chip}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
