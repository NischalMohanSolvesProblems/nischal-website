"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

function parseValue(raw: string): {
  prefix: string;
  number: number;
  suffix: string;
} {
  const match = raw.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) return { prefix: "", number: 0, suffix: raw };
  return {
    prefix: match[1] || "",
    number: parseFloat(match[2]),
    suffix: match[3] || "",
  };
}

export default function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [displayed, setDisplayed] = useState("0");
  const { prefix, number, suffix } = parseValue(value);
  const hasDecimal = value.includes(".");
  const decimalPlaces = hasDecimal ? (value.split(".")[1]?.replace(/[^0-9]/g, "").length ?? 1) : 0;

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * number;
      setDisplayed(current.toFixed(decimalPlaces));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplayed(number.toFixed(decimalPlaces));
    };

    requestAnimationFrame(tick);
  }, [isInView, number, decimalPlaces]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayed}
      {suffix}
    </span>
  );
}
