import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import '../styles/ScrollProgressBar.css';

/* Little bug scurrying right (legs animate in CSS) */
const Bug = () => (
  <svg className="hunt-bug" viewBox="0 0 40 28" aria-hidden="true">
    {/* legs */}
    <g className="hunt-bug__legs hunt-bug__legs--a" stroke="#fda4af" strokeWidth="1.6" strokeLinecap="round">
      <path d="M14 9 L10 3" />
      <path d="M22 19 L24 25" />
      <path d="M18 9 L18 2.5" />
    </g>
    <g className="hunt-bug__legs hunt-bug__legs--b" stroke="#fda4af" strokeWidth="1.6" strokeLinecap="round">
      <path d="M14 19 L10 25" />
      <path d="M22 9 L24 3" />
      <path d="M18 19 L18 25.5" />
    </g>

    {/* antennae */}
    <path d="M31 11 Q35 6 38 6" stroke="#fda4af" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M31 17 Q35 22 38 22" stroke="#fda4af" strokeWidth="1.4" fill="none" strokeLinecap="round" />

    {/* body */}
    <ellipse cx="18" cy="14" rx="11" ry="7.5" fill="#f43f5e" />
    <path d="M7 14 H29" stroke="#881337" strokeWidth="1.2" />
    <circle cx="13" cy="10.5" r="1.6" fill="#881337" />
    <circle cx="20" cy="17.5" r="1.6" fill="#881337" />
    <circle cx="22" cy="10.8" r="1.3" fill="#881337" />
    {/* head */}
    <circle cx="30" cy="14" r="4.2" fill="#4c0519" />
    <circle cx="31.6" cy="12.4" r="1" fill="#ffffff" />
    <circle cx="31.6" cy="15.6" r="1" fill="#ffffff" />
    {/* shine */}
    <ellipse cx="15" cy="10" rx="4" ry="1.6" fill="#ffffff" opacity="0.35" />
  </svg>
);

// Driven by motion values (no React re-render per scroll event) → smooth.
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  // the bug rides the tip of the bar, hidden at the very start (left edge)
  const huntLeft = useTransform(progress, (v) => `${v * 100}%`);
  const huntOpacity = useTransform(progress, [0, 0.01, 0.04], [0, 0, 1]);
  const percent = useTransform(progress, (v) => `${Math.round(v * 100)}%`);

  // reaching the end = bug caught (only re-renders when this flips)
  const [caught, setCaught] = useState(false);
  useMotionValueEvent(progress, 'change', (v) => {
    const isCaught = v >= 0.985;
    setCaught((prev) => (prev === isCaught ? prev : isCaught));
  });

  return (
    <div className={`scroll-progress${caught ? ' is-caught' : ''}`} aria-hidden="true">
      <div className="scroll-progress__track" />
      <motion.div className="scroll-progress-bar" style={{ scaleX: progress }} />

      {/* shown at the end of the page, centred on the screen */}
      <span className="hunt__fixed">✓ Bug fixed!</span>

      <motion.div className="hunt" style={{ left: huntLeft, opacity: huntOpacity }}>
        <span className="hunt__label">
          <span className="hunt__label-dot" />
          debugging
          <motion.span className="hunt__percent">{percent}</motion.span>
        </span>

        {/* mobile only: the % trails right behind the bug */}
        <motion.span className="hunt__mini">{percent}</motion.span>

        <span className="hunt__stage">
          <span className="hunt__ripple" />
          <span className="hunt__bug-wrap">
            <Bug />
          </span>
        </span>
      </motion.div>
    </div>
  );
};

export default ScrollProgressBar;
