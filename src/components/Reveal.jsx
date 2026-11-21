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
  amount = 0.12,
  className = "",
}) {
  return (
    <motion.div
      id={id}
      className={`reveal-section ${className}`.trim()}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, ease: smoothEase, delay }}
    >
      {children}
    </motion.div>
  );
}
