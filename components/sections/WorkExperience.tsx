"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface Metric {
  value: string;
  label: string;
}

interface Job {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  metrics: Metric[];
  bullets: string[];
}

const JOBS: Job[] = [
  {
    role: "Category Manager — Fashion Jewellery & Watches",
    company: "Amazon India",
    period: "Jul 2024 – Present",
    current: true,
    metrics: [
      { value: "1.5 Bn", label: "GMV (₹)" },
      { value: "19%", label: "YoY Growth" },
      { value: "310 bps", label: "OP Improvement" },
      { value: "100 Mn", label: "Swarovski ARR (₹)" },
    ],
    bullets: [
      "Drove conversion improvements and luxury brand onboarding across jewellery and watches.",
      "Grew Ad Spend revenue +600 bps YoY and executed brand turnarounds.",
      "Managed a team of 4 Vendor & In-stock Managers.",
    ],
  },
  {
    role: "Founder's Office — Growth & Strategy",
    company: "BeatO (Health-Tech)",
    period: "May 2023 – Jun 2024",
    metrics: [
      { value: "50,000", label: "Dormant Users Re-engaged" },
      { value: "1.5 Mn", label: "QoQ Revenue (₹)" },
      { value: "0.5 Mn", label: "New MRR (₹)" },
      { value: "30%", label: "Subscription Growth YoY" },
    ],
    bullets: [
      "Built 3 new revenue verticals from scratch.",
      "Ran 120+ user interviews that fed a recommender algorithm.",
      "Led GTM strategy, WhatsApp journeys, and push notification optimisation.",
    ],
  },
  {
    role: "Founder's Office — Strategy & Growth",
    company: "Drona Edu (EdTech)",
    period: "Mar 2021 – Mar 2022",
    metrics: [
      { value: "60%+", label: "Growth Projected (Gulbarga)" },
      { value: "4,500+", label: "New Customers" },
      { value: "100%", label: "Productivity Improvement" },
    ],
    bullets: [
      "Spearheaded geographic expansion into Gulbarga.",
      "Built a new distribution model that added 4,500+ customers.",
      "Handpicked by founder for accelerated promotion.",
    ],
  },
  {
    role: "Operations Manager",
    company: "Spandana Health Care",
    period: "Jun 2020 – Feb 2021",
    metrics: [{ value: "7.2 L", label: "Revenue from Decathlon (₹)" }],
    bullets: [
      "Established a pan-India B2B partnership with Decathlon — a greenfield relationship generating ₹7.2 L.",
    ],
  },
];

function JobEntry({ job }: { job: Job }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      className="relative pl-10 pb-16 last:pb-0"
    >
      {/* Timeline dot */}
      <motion.div
        variants={fadeUp}
        className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-accent-primary border-2 border-bg-primary"
        style={{ zIndex: 2 }}
      />

      {/* Date */}
      <motion.p
        variants={fadeUp}
        className="font-mono text-xs text-text-muted uppercase tracking-widest mb-3"
      >
        {job.period}
        {job.current && (
          <span className="ml-3 px-2 py-0.5 rounded text-[10px] bg-accent-primary/15 text-accent-primary border border-accent-primary/20">
            Current
          </span>
        )}
      </motion.p>

      {/* Role + Company */}
      <motion.h3
        variants={fadeUp}
        className="font-display font-semibold text-2xl text-text-primary leading-tight mb-1"
      >
        {job.role}
      </motion.h3>
      <motion.p variants={fadeUp} className="font-body text-text-muted text-sm mb-6">
        {job.company}
      </motion.p>

      {/* Metrics */}
      <motion.div
        variants={staggerContainer}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {job.metrics.map((m) => (
          <motion.div
            key={m.label}
            variants={fadeUp}
            className="p-4 rounded-xl bg-bg-secondary border border-black/[0.07]"
          >
            <div className="font-display font-bold text-2xl lg:text-3xl text-accent-primary leading-none mb-1">
              <AnimatedCounter value={m.value} />
            </div>
            <div className="font-mono text-[10px] text-text-muted uppercase tracking-wider leading-tight">
              {m.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bullets */}
      <motion.ul variants={staggerContainer} className="space-y-2">
        {job.bullets.map((b, i) => (
          <motion.li
            key={i}
            variants={fadeUp}
            className="flex items-start gap-3 font-body text-sm text-text-secondary leading-relaxed"
          >
            <span className="mt-2 w-1 h-1 rounded-full bg-text-muted shrink-0" />
            {b}
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

export default function WorkExperience() {
  const lineRef = useRef<SVGSVGElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isLineVisible = useInView(lineRef, { once: true, margin: "-10%" });

  return (
    <section id="work" className="py-[120px] md:py-[80px] bg-bg-secondary/30">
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
            02 / Work
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-5xl lg:text-6xl text-text-primary leading-none tracking-tight"
          >
            Where I&apos;ve Built
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div ref={sectionRef} className="relative">
          {/* SVG vertical line */}
          <svg
            ref={lineRef}
            className="absolute left-[5px] top-0 bottom-0 h-full"
            width="2"
            style={{ height: "calc(100% - 64px)" }}
            aria-hidden="true"
          >
            <motion.line
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="var(--border-active)"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                isLineVisible
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>

          {JOBS.map((job) => (
            <JobEntry key={job.company} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
