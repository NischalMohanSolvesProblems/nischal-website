"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

gsap.registerPlugin(ScrollTrigger);

const JOBS = [
  {
    period: "Jul 2024 – Present",
    current: true,
    role: "Category Manager",
    dept: "Fashion Jewellery & Watches",
    company: "Amazon India",
    metrics: [
      { value: "₹1.5 Bn", label: "GMV" },
      { value: "19%", label: "YoY Growth" },
      { value: "310 bps", label: "OP Improvement" },
    ],
    bullets: [
      "Drove conversion and luxury brand onboarding.",
      "Grew Ad Spend +600 bps YoY.",
      "Led team of 4 managers.",
    ],
  },
  {
    period: "May 2023 – Jun 2024",
    role: "Founder's Office",
    dept: "Growth & Strategy",
    company: "BeatO Health-Tech",
    metrics: [
      { value: "50K", label: "Dormant users re-engaged" },
      { value: "₹1.5 Mn", label: "QoQ Revenue" },
      { value: "30%", label: "Subscription growth" },
    ],
    bullets: [
      "Built 3 new revenue verticals from scratch.",
      "120+ user interviews fed a recommender algorithm.",
      "Led GTM, WhatsApp journeys, push notifications.",
    ],
  },
  {
    period: "Mar 2021 – Mar 2022",
    role: "Founder's Office",
    dept: "Strategy & Growth",
    company: "Drona Edu",
    metrics: [
      { value: "60%+", label: "Growth projected" },
      { value: "4,500+", label: "New customers" },
      { value: "100%", label: "Productivity lift" },
    ],
    bullets: [
      "Spearheaded geographic expansion into Gulbarga.",
      "New distribution model added 4,500+ customers.",
      "Handpicked by founder for accelerated promotion.",
    ],
  },
  {
    period: "Jun 2020 – Feb 2021",
    role: "Operations Manager",
    dept: "Partnerships",
    company: "Spandana Health Care",
    metrics: [
      { value: "₹7.2 L", label: "Revenue from Decathlon" },
      { value: "1", label: "Greenfield B2B partnership" },
    ],
    bullets: [
      "Established pan-India B2B relationship with Decathlon.",
      "Took the partnership from zero to ₹7.2 L revenue.",
    ],
  },
];

export default function WorkScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const getAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.abs(getAmount()) + window.innerWidth * 0.5}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, {
        x: getAmount,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative overflow-hidden bg-bg-secondary"
      style={{ height: "100vh" }}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 pt-20 pb-5 px-6 lg:px-20 z-10 bg-bg-secondary">
        <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">
          02 / Work
        </p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl text-text-primary leading-none tracking-tight">
          Where I&apos;ve Built
        </h2>
      </div>

      {/* Horizontal track */}
      <div className="absolute inset-0 flex items-center" style={{ paddingTop: "160px" }}>
        <div
          ref={trackRef}
          className="flex gap-5 pl-6 lg:pl-20"
          style={{ willChange: "transform" }}
        >
          {JOBS.map((job, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-2xl bg-bg-primary border border-black/[0.07] p-7 flex flex-col"
              style={{
                width: "clamp(320px, 30vw, 420px)",
                height: "calc(100vh - 180px)",
                maxHeight: "580px",
              }}
            >
              {/* Period + current badge */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
                  {job.period}
                </span>
                {job.current && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-primary/15 text-accent-primary border border-accent-primary/25">
                    Current
                  </span>
                )}
              </div>

              {/* Role */}
              <div className="mb-5">
                <h3 className="font-display font-bold text-2xl text-text-primary leading-tight">
                  {job.role}
                </h3>
                <p className="font-body text-sm text-text-secondary mt-0.5">{job.dept}</p>
                <p className="font-mono text-xs text-text-muted mt-1">{job.company}</p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {job.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-bg-secondary border border-black/[0.07] p-3"
                  >
                    <div className="font-display font-bold text-lg text-accent-primary leading-none mb-1">
                      {m.value}
                    </div>
                    <div className="font-mono text-[9px] text-text-muted uppercase tracking-wide leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Bullets */}
              <ul className="space-y-2 flex-1">
                {job.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2.5 font-body text-sm text-text-secondary leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-accent-primary shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              {/* Card number */}
              <div
                className="mt-auto pt-4 font-mono text-[10px] text-text-muted uppercase tracking-widest"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")} / {JOBS.length}
              </div>
            </div>
          ))}
          {/* Right padding spacer */}
          <div className="flex-shrink-0 w-6 lg:w-20" />
        </div>
      </div>
    </section>
  );
}
