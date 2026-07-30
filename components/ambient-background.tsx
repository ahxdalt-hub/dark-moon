"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { memo, useEffect, useRef, useCallback } from "react";

function AmbientBackgroundInner({ mood = "resting" }: { mood?: "resting" | "attentive" | "warm" | "cinematic" }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 28, damping: 18, mass: 0.8 });
  const y = useSpring(pointerY, { stiffness: 28, damping: 18, mass: 0.8 });
  const coolX = useSpring(pointerX, { stiffness: 18, damping: 15 });
  const coolY = useSpring(pointerY, { stiffness: 18, damping: 15 });
  const rafRef = useRef<number | null>(null);
  const lastUpdateRef = useRef(0);

  const update = useCallback((event: PointerEvent) => {
    const now = performance.now();
    // Throttle to ~30fps for pointer tracking (saves CPU while feeling smooth)
    if (now - lastUpdateRef.current < 16) return;
    lastUpdateRef.current = now;
    pointerX.set((event.clientX / window.innerWidth - 0.5) * 15);
    pointerY.set((event.clientY / window.innerHeight - 0.5) * 15);
  }, [pointerX, pointerY]);

  useEffect(() => {
    window.addEventListener("pointermove", update, { passive: true });
    return () => {
      window.removeEventListener("pointermove", update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [update]);

  return (
    <div className={`ambient ambient--${mood}`} aria-hidden="true">
      <motion.div className="ambient__glow ambient__glow--warm" style={{ x, y }} />
      <motion.div className="ambient__glow ambient__glow--cool" style={{ x: coolX, y: coolY }} />
      <div className="ambient__orb ambient__orb--one" />
      <div className="ambient__orb ambient__orb--two" />
      <span className="ambient__spark ambient__spark--one" />
      <span className="ambient__spark ambient__spark--two" />
      <span className="ambient__spark ambient__spark--three" />
      <div className="ambient__path" />
      <div className="ambient__cloud ambient__cloud--one" />
      <div className="ambient__cloud ambient__cloud--two" />
      <div className="ambient__starfield" />
      <div className="ambient__distant-lights"><i /><i /><i /></div>
    </div>
  );
}

export const AmbientBackground = memo(AmbientBackgroundInner);
