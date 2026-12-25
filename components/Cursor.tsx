"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

function subscribePointerCapability(callback: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerCapabilitySnapshot() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function getPointerCapabilityServerSnapshot() {
  return false;
}

export function Cursor() {
  const reduce = useReducedMotion();
  const enabled = useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    getPointerCapabilityServerSnapshot
  );
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 24, stiffness: 520, mass: 0.25 });
  const ringY = useSpring(y, { damping: 24, stiffness: 520, mass: 0.25 });

  useEffect(() => {
    if (!enabled || reduce) return;

    let rafId = 0;
    let lastX = -100;
    let lastY = -100;
    let lastHover = false;

    function flush() {
      rafId = 0;
      x.set(lastX);
      y.set(lastY);
      setHovering((prev) => (prev === lastHover ? prev : lastHover));
    }

    function onMove(e: MouseEvent) {
      lastX = e.clientX;
      lastY = e.clientY;
      lastHover = !!(e.target as HTMLElement | null)?.closest("[data-cursor]");
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    }

    function onLeave() {
      lastX = -100;
      lastY = -100;
      lastHover = false;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, reduce, x, y]);

  if (!enabled || reduce) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-signal mix-blend-difference will-change-transform"
        style={{ x, y }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.12 }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-4 -mt-4 h-8 w-8 rounded-full border border-signal/50 will-change-transform"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.8 : 1,
          backgroundColor: hovering ? "rgba(232,163,61,0.1)" : "rgba(232,163,61,0)",
          borderColor: hovering ? "rgba(232,163,61,0.9)" : "rgba(232,163,61,0.5)",
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />
    </>
  );
}