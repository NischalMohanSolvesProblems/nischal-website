"use client";

import { motion } from "framer-motion";
import { Trophy, Music2, Mountain, Heart } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const CARDS = [
  {
    icon: <Trophy size={22} />,
    title: "Sport",
    body: "Sport taught me things no classroom did — how to lose and still show up the next day. Basketball since childhood, SAI representative across five state tournaments, gold medallist at the 155BH Under-14 Nationals in golf. I coach basketball pro bono for children whenever I can.",
    chips: ["Basketball", "Golf", "SAI", "Coaching"],
  },
  {
    icon: <Music2 size={22} />,
    title: "Creative",
    body: "Entirely self-taught on the guitar — nobody showed me where to put my fingers, I just kept at it. Composed original melodies, ran guitar summer camps, performed live. Also write Hindi poetry, mostly kept private. Music is how I process a particularly loud day.",
    chips: ["Guitar", "Composition", "Hindi Poetry", "Live Performance"],
  },
  {
    icon: <Mountain size={22} />,
    title: "Adventure",
    body: "Trekking is my preferred way to see the world. 15,000 feet reached, 17,000 feet next. There is something about being at altitude — nothing around you but mountains and the effort it took to get there — that puts everything in perspective.",
    chips: ["Trekking", "15,000 ft", "17,000 ft next"],
  },
  {
    icon: <Heart size={22} />,
    title: "Social",
    body: "Volunteer with RESQ Charitable Trust in Pune and CUPA LARRC in Bangalore — animal rescue and rehabilitation. Spent weekends nursing injured animals back to health. Not glamorous work, but some of the most grounding I have done.",
    chips: ["RESQ", "CUPA LARRC", "Animal Rescue"],
  },
];

export default function BeyondWork() {
  return (
    <section id="beyond" className="py-[120px] md:py-[80px]">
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
            05 / Beyond
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-5xl lg:text-6xl text-text-primary leading-none tracking-tight"
          >
            Beyond Work
          </motion.h2>
        </motion.div>

        {/* 2×2 grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 gap-5"
        >
          {CARDS.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="group relative p-7 rounded-2xl bg-bg-secondary border border-black/[0.07] hover:border-black/[0.18]"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 70% 50% at 30% 0%, rgba(232,89,12,0.06) 0%, transparent 70%)",
                }}
              />

              <div className="relative">
                {/* Icon */}
                <div className="mb-5 w-11 h-11 rounded-xl bg-bg-tertiary border border-black/[0.07] flex items-center justify-center text-accent-primary">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-2xl text-text-primary mb-3">
                  {card.title}
                </h3>

                {/* Body */}
                <p className="font-body text-sm text-text-secondary leading-relaxed mb-5">
                  {card.body}
                </p>

                {/* Chips */}
                <div className="flex flex-wrap gap-2">
                  {card.chips.map((chip) => (
                    <span
                      key={chip}
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-bg-tertiary text-text-muted border border-black/[0.07]"
                    >
                      {chip}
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
