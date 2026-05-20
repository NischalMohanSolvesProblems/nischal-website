"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let animFrame: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };

    const onMouseEnterInteractive = () => {
      ring.style.width = "44px";
      ring.style.height = "44px";
      ring.style.borderColor = "var(--accent-primary)";
      ring.style.opacity = "0.8";
    };

    const onMouseLeaveInteractive = () => {
      ring.style.width = "28px";
      ring.style.height = "28px";
      ring.style.borderColor = "rgba(26,23,20,0.35)";
      ring.style.opacity = "1";
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.12);
      ringY = lerp(ringY, mouseY, 0.12);
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      animFrame = requestAnimationFrame(animate);
    };

    document.addEventListener("mousemove", onMouseMove);
    animFrame = requestAnimationFrame(animate);

    const interactives = document.querySelectorAll(
      "a, button, [data-cursor='hover'], input, textarea, select, [role='button']"
    );

    const addListeners = (el: Element) => {
      el.addEventListener("mouseenter", onMouseEnterInteractive);
      el.addEventListener("mouseleave", onMouseLeaveInteractive);
    };

    const removeListeners = (el: Element) => {
      el.removeEventListener("mouseenter", onMouseEnterInteractive);
      el.removeEventListener("mouseleave", onMouseLeaveInteractive);
    };

    interactives.forEach(addListeners);

    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll(
        "a, button, [data-cursor='hover'], input, textarea, select, [role='button']"
      );
      newInteractives.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnterInteractive);
        el.removeEventListener("mouseleave", onMouseLeaveInteractive);
        addListeners(el);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrame);
      interactives.forEach(removeListeners);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-accent-primary pointer-events-none z-[9999]"
        style={{ willChange: "transform" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border pointer-events-none z-[9999]"
        style={{
          willChange: "transform",
          borderColor: "rgba(26,23,20,0.35)",
          transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease, opacity 0.2s ease",
        }}
      />
    </>
  );
}
