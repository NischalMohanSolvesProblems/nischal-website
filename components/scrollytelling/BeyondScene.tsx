"use client";

import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

import pawAnim from "@/lib/lottie/paw.json";
import golfAnim from "@/lib/lottie/golf.json";
import mountainAnim from "@/lib/lottie/mountain.json";
import guitarAnim from "@/lib/lottie/guitar.json";
import microphoneAnim from "@/lib/lottie/microphone.json";
import cookingAnim from "@/lib/lottie/cooking.json";
import dumbbellAnim from "@/lib/lottie/dumbbell.json";
import chessAnim from "@/lib/lottie/chess.json";
import basketballAnim from "@/lib/lottie/basketball.json";

gsap.registerPlugin(ScrollTrigger);

/* ── Item data ─────────────────────────────────────────── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnimData = Record<string, any>;

const ITEMS: {
  id: string;
  label: string;
  caption: string;
  animData: AnimData;
  svgClass: string;
  position: string;
  initialX: number;
  initialY: number;
}[] = [
  {
    id: "rescue",
    label: "Social Service",
    caption: "RESQ Pune + CUPA LARRC Bangalore.",
    animData: pawAnim as AnimData,
    svgClass: "w-32 h-28",
    position: "left-[2%] top-[22%]",
    initialX: -240,
    initialY: 0,
  },
  {
    id: "golf",
    label: "Golf",
    caption: "Gold medal, Under-14 Nationals.",
    animData: golfAnim as AnimData,
    svgClass: "w-28 h-32",
    position: "right-[2%] top-[20%]",
    initialX: 240,
    initialY: 0,
  },
  {
    id: "mountain",
    label: "Trekking",
    caption: "15,000 ft reached. 17,000 ft next.",
    animData: mountainAnim as AnimData,
    svgClass: "w-48 h-32",
    position: "left-[38%] top-[14%]",
    initialX: 0,
    initialY: -220,
  },
  {
    id: "guitar",
    label: "Guitar",
    caption: "Self-taught. Composed, performed, ran camps.",
    animData: guitarAnim as AnimData,
    svgClass: "w-20 h-40",
    position: "left-[2%] bottom-[8%]",
    initialX: -240,
    initialY: 0,
  },
  {
    id: "singing",
    label: "Singing & Poetry",
    caption: "ISB Music Club President. Hindi poet.",
    animData: microphoneAnim as AnimData,
    svgClass: "w-28 h-32",
    position: "right-[2%] bottom-[8%]",
    initialX: 240,
    initialY: 0,
  },
  {
    id: "cooking",
    label: "Cooking",
    caption: "Survival skill turned genuine obsession.",
    animData: cookingAnim as AnimData,
    svgClass: "w-32 h-28",
    position: "left-[38%] bottom-[5%]",
    initialX: 0,
    initialY: 240,
  },
  {
    id: "fitness",
    label: "Fitness",
    caption: "Lost 17 kg in 6 months. Still going.",
    animData: dumbbellAnim as AnimData,
    svgClass: "w-40 h-20",
    position: "left-[20%] top-[50%]",
    initialX: -220,
    initialY: 0,
  },
  {
    id: "chess",
    label: "Chess",
    caption: "1100 on Lichess. Every move matters.",
    animData: chessAnim as AnimData,
    svgClass: "w-24 h-32",
    position: "right-[16%] top-[48%]",
    initialX: 220,
    initialY: 0,
  },
  {
    id: "basketball",
    label: "Basketball",
    caption: "SAI rep. Five tournaments. Coaches kids pro bono.",
    animData: basketballAnim as AnimData,
    svgClass: "w-32 h-32",
    position: "left-[47%] top-[50%]",
    initialX: 0,
    initialY: 220,
  },
];

/* ── Component ─────────────────────────────────────────── */

export default function BeyondScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".beyond-item");
      const captions = gsap.utils.toArray<HTMLElement>(".beyond-caption");

      items.forEach((item, i) => {
        gsap.set(item, {
          opacity: 0,
          x: ITEMS[i].initialX,
          y: ITEMS[i].initialY,
        });
      });
      gsap.set(captions, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=650%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      });

      const STEP = 0.65;
      items.forEach((item, i) => {
        const t = i * STEP;
        tl.to(item, { opacity: 1, x: 0, y: 0, duration: 0.4, ease: "power2.out" }, t);
        tl.to(captions[i], { opacity: 1, duration: 0.2 }, t + 0.38);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="beyond"
      className="relative overflow-hidden bg-bg-tertiary"
      style={{ height: "100vh" }}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 pt-20 pb-5 px-6 lg:px-20 z-10 bg-bg-tertiary">
        <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">
          05 / Beyond
        </p>
        <h2 className="font-display font-bold text-4xl lg:text-5xl text-text-primary leading-none tracking-tight">
          Beyond Work
        </h2>
      </div>

      {/* Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="font-display font-bold text-text-primary leading-none"
          style={{
            fontSize: "18vw",
            opacity: 0.07,
            WebkitTextStroke: "1.5px rgba(26,23,20,0.09)",
          }}
        >
          LIFE
        </span>
      </div>

      {/* Items */}
      {ITEMS.map((item) => (
        <div
          key={item.id}
          className={`beyond-item absolute ${item.position} flex flex-col items-center gap-2 z-10`}
          style={{ maxWidth: "190px" }}
        >
          <div className={item.svgClass}>
            <Lottie
              animationData={item.animData}
              loop={!reduceMotion}
              autoplay={!reduceMotion}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <div className="beyond-caption text-center">
            <p className="font-display font-semibold text-base text-text-primary mb-1 leading-tight">
              {item.label}
            </p>
            <p className="font-body text-xs text-text-secondary leading-relaxed">
              {item.caption}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
