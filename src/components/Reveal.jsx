"use client";

import { motion } from "framer-motion";

export const smoothEase = [0.22, 1, 0.36, 1];

/**
 * Fades + slides its children in once they scroll into view.
 * Used to wrap each page section so the whole page feels fluid.
 */
export default function Reveal({
  children,
  id,
  delay = 0,
  y = 40,
  // Reveal once the section's top edge is 15% up from the bottom of the
  // screen. A fraction of the element ("amount: 0.12") never triggers on
  // phones when the section is taller than the screen divided by that
  // fraction (Projects is ~8800px tall on mobile), leaving it invisible.
  margin = "0px 0px -15% 0px",
  className = "",
}) {
  return (
    <motion.div
      id={id}
      className={`reveal-section ${className}`.trim()}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin }}
      transition={{ duration: 0.8, ease: smoothEase, delay }}
    >
      {children}
    </motion.div>
  );
}
