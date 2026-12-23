"use client";

import { useEffect, useRef } from "react";

/**
 * Bubble trail: moving the mouse releases small bubbles that drift
 * upward, wobble a little and fade out. A click releases a burst. Drawn on one canvas, outside
 * React (no re-renders). On phones/tablets a finger does the same: dragging
 * leaves a (lighter) trail and a tap releases a small burst. Off for reduced motion.
 */
const COLORS = ["165, 180, 252", "196, 181, 253", "129, 140, 248", "125, 211, 252"];
const MAX_BUBBLES = 220;
const BURST_COUNT = 22; // bubbles released per click
const SPAWN_DISTANCE = 14; // px of mouse travel per new bubble

export default function CursorBubbles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const touch = !finePointer.matches;
    // lighter settings on touch screens so scrolling stays smooth
    const maxBubbles = touch ? 90 : MAX_BUBBLES;
    const burstCount = touch ? 12 : BURST_COUNT;
    const spawnDistance = touch ? 18 : SPAWN_DISTANCE;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const bubbles = [];
    let rafId = null;
    let last = null;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (x, y, burst = false) => {
      if (bubbles.length >= maxBubbles) bubbles.shift();
      // a click throws bubbles out in a ring first, then they float up
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.5 + Math.random() * 3 : 0;
      bubbles.push({
        x: x + (burst ? 0 : (Math.random() - 0.5) * 10),
        y: y + (burst ? 0 : (Math.random() - 0.5) * 10),
        r: burst ? 2.5 + Math.random() * 6 : 2 + Math.random() * 5,
        vy: 0.6 + Math.random() * 1.1, // upward speed
        vx: Math.cos(angle) * speed, // burst push, decays each frame
        vyBurst: Math.sin(angle) * speed,
        drift: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife: 70 + Math.random() * 50, // frames
        color: COLORS[(Math.random() * COLORS.length) | 0],
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.life += 1;
        if (b.life >= b.maxLife) {
          bubbles.splice(i, 1);
          continue;
        }

        const t = b.life / b.maxLife;
        b.y -= b.vy - b.vyBurst;
        b.x += b.drift + b.vx + Math.sin(b.phase + b.life * 0.08) * 0.35;
        b.vx *= 0.92;
        b.vyBurst *= 0.92;
        const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        const r = b.r * (0.6 + t * 0.6);

        // soft bubble: tinted fill, bright rim, small highlight
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${b.color}, ${0.18 * alpha})`;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(${b.color}, ${0.75 * alpha})`;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(b.x - r * 0.35, b.y - r * 0.35, r * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.55 * alpha})`;
        ctx.fill();
      }

      rafId = bubbles.length ? requestAnimationFrame(draw) : null;
    };

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (!last) {
        last = { x, y };
        return;
      }
      const dist = Math.hypot(x - last.x, y - last.y);
      if (dist < spawnDistance) return;

      // fill fast movements evenly, but cap the burst
      const steps = Math.min(Math.floor(dist / spawnDistance), touch ? 2 : 4);
      for (let s = 1; s <= steps; s++) {
        spawn(last.x + ((x - last.x) * s) / steps, last.y + ((y - last.y) * s) / steps);
      }
      last = { x, y };
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    const onClick = (e) => {
      if (e.button !== 0) return;
      for (let i = 0; i < burstCount; i++) spawn(e.clientX, e.clientY, true);
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    const onLeave = () => {
      last = null;
    };

    // Touch: pointermove stops as soon as the page starts scrolling, so use
    // touch events (passive: they never block the scroll).
    const onTouchStart = (e) => {
      const t = e.touches[0];
      if (!t) return;
      last = null;
      onClick({ button: 0, clientX: t.clientX, clientY: t.clientY });
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (t) onMove({ clientX: t.clientX, clientY: t.clientY });
    };

    resize();
    window.addEventListener("resize", resize);
    if (touch) {
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend", onLeave, { passive: true });
      window.addEventListener("touchcancel", onLeave, { passive: true });
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onClick, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onLeave);
      window.removeEventListener("touchcancel", onLeave);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onClick);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 60,
      }}
    />
  );
}
