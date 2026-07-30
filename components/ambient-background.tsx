"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function AmbientBackground({ mood = "resting" }: { mood?: "resting" | "attentive" | "warm" | "cinematic" }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 35, damping: 20, mass: 0.9 });
  const y = useSpring(pointerY, { stiffness: 35, damping: 20, mass: 0.9 });
  const coolX = useSpring(pointerX, { stiffness: 22, damping: 18 });
  const coolY = useSpring(pointerY, { stiffness: 22, damping: 18 });

  useEffect(() => {
    const update = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 18);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 18);
    };
    window.addEventListener("pointermove", update, { passive: true });
    return () => window.removeEventListener("pointermove", update);
  }, [pointerX, pointerY]);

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
      <div className="ambient__grain" />
    </div>
  );
}
