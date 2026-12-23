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
    // Phones/tablets scroll natively: Lenis would only add a permanent
    // requestAnimationFrame loop there. Section links still smooth-scroll
    // through scrollToTarget's native fallback.
    const useLenis = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const lenis = useLenis
      ? new Lenis({
          lerp: 0.09,
          wheelMultiplier: 1,
          autoRaf: true,
          anchors: { offset: -90 },
          stopInertiaOnNavigate: true,
        })
      : null;
    lenisInstance = lenis;

    // Section links use data-scroll-to="#id" instead of href="#id",
    // so the URL never gets a "#section" hash.
    const go = (e) => {
      const el = e.target.closest?.("[data-scroll-to]");
      if (!el) return;
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      scrollToTarget(el.getAttribute("data-scroll-to"));
    };
    document.addEventListener("click", go);
    document.addEventListener("keydown", go);

    // Opened with an old /#section link? Scroll there, then clean the URL.
    // Runs after hydration: Next.js writes its own URL (hash included) into
    // history on mount, so an earlier replaceState would be overwritten.
    let hashTimer = null;
    if (window.location.hash) {
      const hash = window.location.hash;
      hashTimer = setTimeout(() => {
        try {
          if (document.querySelector(hash)) scrollToTarget(hash, { immediate: true });
        } catch {
          /* not a valid selector */
        }
        window.history.replaceState(
          window.history.state,
          "",
          window.location.pathname + window.location.search
        );
      }, 400);
    }

    return () => {
      clearTimeout(hashTimer);
      document.removeEventListener("click", go);
      document.removeEventListener("keydown", go);
      lenis?.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}
