"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const BIO_PARAGRAPHS = [
  "I grew up in an Army household. Both my parents served, which meant we moved constantly — I lived across eight cities before I turned eighteen, from Lucknow to Tezpur to Thimphu to Srinagar. Every two or three years, new city, new school, new set of people to figure out. It was unsettling at the time, but looking back it is probably the single biggest thing that shaped how I operate. I learned early that you can make yourself at home almost anywhere if you are willing to put in the effort.",
  "The Army background also gave me a certain structure. I wake up by 5am every day without an alarm. I work out regularly. Not because I am particularly disciplined by nature, but because it was simply how things were done growing up, and it stuck. I find that starting the day early gives me a kind of mental clarity that I cannot replicate at any other time.",
  "I have always had a thing for how mechanical things work. In college, I was part of a team that built an off-road buggy from scratch and took it to Oregon, USA to race at BAJA SAE against teams from around the world. We finished in the top ten out of over a hundred teams. There is something deeply satisfying about building something with your hands and then watching it perform under pressure. That instinct has never fully left me.",
  "I am curious by nature, restless in the best sense, and most alive when I am either building something, moving somewhere, or playing something. That is probably the truest summary of who I am.",
];

export default function About() {
  return (
    <section id="about" className="py-[120px] md:py-[80px]">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
          {/* Left — heading block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={staggerContainer}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-xs text-text-muted uppercase tracking-widest mb-4"
            >
              01 / About
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display font-bold text-5xl lg:text-6xl text-text-primary leading-none tracking-tight"
            >
              Who I Am
            </motion.h2>
            <motion.div
              variants={fadeUp}
              className="mt-6 w-12 h-0.5 bg-accent-primary"
            />
          </motion.div>

          {/* Right — bio */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-5%" }}
            variants={staggerContainer}
            className="space-y-6"
          >
            {BIO_PARAGRAPHS.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                className="font-body text-[17px] text-text-secondary leading-[1.75] tracking-[-0.01em]"
              >
                {para}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
