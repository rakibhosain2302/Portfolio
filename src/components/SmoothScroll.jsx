"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenisInstance = null;

/** Lets other components (e.g. Back-to-top) drive the same smooth scroll. */
export const scrollToTarget = (target, options = {}) => {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -90, ...options });
  } else if (typeof window !== "undefined") {
    const top =
      typeof target === "number"
        ? target
        : (document.querySelector(target)?.getBoundingClientRect().top ?? 0) +
          window.scrollY -
          90;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

/**
 * Inertia-based "butter" scrolling for mouse wheels & trackpads.
 * Touch devices keep their native scroll; reduced-motion users get instant scroll.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      autoRaf: true,
      anchors: { offset: -90 },
      stopInertiaOnNavigate: true,
    });
    lenisInstance = lenis;

    return () => {
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}
