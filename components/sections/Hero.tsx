"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";

const nameWords = ["Nischal", "Mohan"];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Ambient background — warm orange tint near photo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 75% 50%, rgba(232,89,12,0.06) 0%, transparent 65%)",
        }}
      />

      <div className="max-w-content mx-auto px-6 lg:px-8 w-full pt-28 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <motion.div style={{ y: textY }}>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2 mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
              <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
                Bangalore, India
              </span>
            </motion.div>

            <h1 className="font-display font-bold leading-none tracking-tighter mb-6">
              {nameWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.35 + i * 0.12,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`block text-[clamp(56px,8vw,96px)] ${
                    i === 0 ? "text-accent-primary" : "text-text-primary"
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-xl md:text-2xl text-text-secondary font-medium mb-5"
            >
              Business leader. Builder. Lifelong athlete.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-body text-base text-text-muted leading-relaxed max-w-md mb-10"
            >
              Grew up across eight cities. Built race buggies, shipped AI products, and
              manages a ₹1.5 Bn category at Amazon. Still building.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("work")?.scrollIntoView({ behavior: "instant" });
                }}
                data-cursor="hover"
                className="group relative overflow-hidden px-7 py-3.5 rounded bg-accent-primary text-white font-body font-semibold text-sm"
              >
                <span className="relative z-10">See My Work</span>
                <span className="absolute inset-0 bg-white/15 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "instant" });
                }}
                data-cursor="hover"
                className="group relative overflow-hidden px-7 py-3.5 rounded border border-black/[0.15] text-text-primary font-body font-semibold text-sm hover:border-accent-primary transition-colors duration-200"
              >
                <span className="relative z-10">Get In Touch</span>
                <span className="absolute inset-0 bg-accent-primary/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — photo */}
          <motion.div
            style={{ y: photoY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow halo */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 80% at 50% 60%, rgba(232,89,12,0.18) 0%, transparent 70%)",
                  transform: "scale(1.2)",
                }}
              />
              {/* Photo */}
              <div className="relative w-72 h-[420px] lg:w-[340px] lg:h-[500px] overflow-hidden rounded-3xl">
                <Image
                  src="/images/nischal_photo.JPG"
                  alt="Nischal Mohan"
                  fill
                  priority
                  sizes="(max-width: 768px) 288px, 340px"
                  className="object-cover object-top"
                />
                {/* Cinematic edge fade */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 55%, rgba(250,250,247,0.6) 100%), linear-gradient(to right, rgba(250,250,247,0.2) 0%, transparent 25%, transparent 75%, rgba(250,250,247,0.2) 100%)",
                  }}
                />
              </div>
              {/* Quote caption */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 pl-4 border-l-2 border-accent-primary"
                style={{ maxWidth: "340px" }}
              >
                <p className="font-body text-base text-text-secondary italic mb-2">
                  &ldquo;I don&apos;t code. I built this anyway — that&apos;s the point.&rdquo;
                </p>
                <p className="font-body text-sm text-text-muted leading-relaxed">
                  Curiosity is the skill. Speed of learning is the edge.
                  <br />
                  Relentless, resourceful, never waiting for permission.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] text-text-muted uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown size={12} className="text-text-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
