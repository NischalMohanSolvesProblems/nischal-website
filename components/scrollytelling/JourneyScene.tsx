"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

gsap.registerPlugin(ScrollTrigger);

const STATEMENTS = [
  {
    id: "s1",
    tag: "Origin",
    lines: ["Grew up across", "8 cities."],
    accentLine: 1,
    sub: "Army household. New city every two years. You learn early that home is wherever you put in the effort.",
  },
  {
    id: "s2",
    tag: "Maker",
    lines: ["Built a buggy.", "Raced it in Oregon."],
    accentLine: 1,
    sub: "Top 10 of 108 teams at BAJA SAE. Something deeply satisfying about building with your hands and watching it hold up under pressure.",
  },
  {
    id: "s3",
    tag: "Builder",
    lines: ["Manages ₹1.5 Bn.", "Thinks in GTM."],
    accentLine: 0,
    sub: "Category Manager at Amazon India. Founder's office at BeatO and Drona Edu before that. Business problems, not job descriptions.",
  },
  {
    id: "s4",
    tag: "Discipline",
    lines: ["5am.", "Every day."],
    accentLine: 0,
    sub: "No alarm. The Army gave me structure I didn't ask for and cannot live without. Starting the day early gives me clarity I can't replicate at any other time.",
  },
];

export default function JourneyScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const statements = gsap.utils.toArray<HTMLElement>(".j-statement");
      const subs = gsap.utils.toArray<HTMLElement>(".j-sub");
      const tags = gsap.utils.toArray<HTMLElement>(".j-tag");
      const dots = gsap.utils.toArray<HTMLElement>(".j-dot");

      // Hide all initially
      gsap.set([statements, subs, tags], { opacity: 0, y: 40 });
      gsap.set(dots, { scale: 1, backgroundColor: "#A89D98" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=350%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
        },
      });

      STATEMENTS.forEach((_, i) => {
        const t = i * 1;
        const isLast = i === STATEMENTS.length - 1;

        // Reveal
        tl.to(tags[i], { opacity: 1, y: 0, duration: 0.15 }, t)
          .to(statements[i], { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, t + 0.05)
          .to(subs[i], { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, t + 0.2)
          .to(dots[i], { scale: 1.5, backgroundColor: "#E8590C", duration: 0.15 }, t + 0.05);

        // Exit (not the last one)
        if (!isLast) {
          tl.to([tags[i], statements[i], subs[i]], {
            opacity: 0, y: -30, duration: 0.2, ease: "power2.in",
          }, t + 0.7)
            .to(dots[i], { scale: 1, backgroundColor: "#A89D98", duration: 0.15 }, t + 0.7);
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-bg-primary"
      style={{ height: "100vh" }}
    >
      {/* Section label */}
      <div className="absolute top-20 left-6 lg:left-20 z-10">
        <p className="font-mono text-xs text-text-muted uppercase tracking-widest">
          01 / Story
        </p>
      </div>

      {/* Large watermark */}
      <div
        className="absolute inset-0 flex items-center justify-end pr-8 lg:pr-20 pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="font-display font-bold text-text-primary leading-none"
          style={{
            fontSize: "22vw",
            opacity: 0.07,
            WebkitTextStroke: "1.5px rgba(26,23,20,0.09)",
          }}
        >
          WHO
        </span>
      </div>

      {/* Statements */}
      <div className="absolute inset-0 flex items-center px-6 lg:px-20">
        <div className="relative w-full max-w-content mx-auto" style={{ minHeight: "55vh" }}>
          {STATEMENTS.map((s) => (
            <div key={s.id} className="absolute inset-0 flex flex-col justify-center">
              <p className="j-tag font-mono text-xs text-accent-primary uppercase tracking-widest mb-5">
                {s.tag}
              </p>
              <h2
                className="j-statement font-display font-bold leading-none tracking-tight mb-6"
                style={{ fontSize: "clamp(44px, 6.5vw, 84px)" }}
              >
                {s.lines.map((line, li) => (
                  <span
                    key={li}
                    className={`block ${li === s.accentLine ? "text-accent-primary" : "text-text-primary"}`}
                  >
                    {line}
                  </span>
                ))}
              </h2>
              <p className="j-sub font-body text-base lg:text-lg text-text-secondary max-w-xl leading-relaxed">
                {s.sub}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {STATEMENTS.map((s) => (
          <div
            key={s.id}
            className="j-dot w-2 h-2 rounded-full"
            style={{ backgroundColor: "#A89D98" }}
          />
        ))}
      </div>
    </section>
  );
}
