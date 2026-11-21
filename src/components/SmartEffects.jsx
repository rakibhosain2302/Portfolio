"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only pointer effects, all driven outside React (no re-renders):
 *  - a soft glow that trails the cursor over the background
 *  - a spotlight that follows the cursor inside every `.custom-card` / `.stats-card`
 */
export default function SmartEffects() {
  const glowRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches) return;

    const glow = glowRef.current;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let rafId = null;
    let lastCard = null;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      if (glow) glow.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;

      // keep animating only while the glow is still catching up
      if (Math.abs(target.x - pos.x) > 0.3 || Math.abs(target.y - pos.y) > 0.3) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (glow) glow.style.opacity = "1";
      if (!rafId && !reduced.matches) rafId = requestAnimationFrame(tick);

      const card = e.target.closest?.(".custom-card, .stats-card");
      if (lastCard && lastCard !== card) lastCard.classList.remove("is-lit");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        card.classList.add("is-lit");
      }
      lastCard = card;
    };

    const onLeave = () => {
      if (glow) glow.style.opacity = "0";
      lastCard?.classList.remove("is-lit");
      lastCard = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
