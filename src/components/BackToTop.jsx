"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { scrollToTarget } from "./SmoothScroll";

/** Floating button with a ring that fills as you read down the page. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  // only flips state when crossing the threshold → almost no re-renders
  useMotionValueEvent(scrollY, "change", (y) => {
    const next = y > 600;
    setVisible((prev) => (prev === next ? prev : next));
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => scrollToTarget(0, { offset: 0 })}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        >
          <svg className="back-to-top-ring" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="21" className="ring-track" />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              className="ring-progress"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <FiArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
