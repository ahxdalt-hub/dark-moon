"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

type CuriosityButtonProps = {
  onOpen: () => void;
  onEvade: () => void;
  onCaught: () => void;
  revealed: boolean;
  canCatch: boolean;
};

export function CuriosityButton({ onOpen, onEvade, onCaught, revealed, canCatch }: CuriosityButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const evade = () => {
    if (!revealed || canCatch) return;

    const travel = Math.min(window.innerWidth < 640 ? 115 : 185, window.innerWidth * 0.24);
    const nextX = (Math.random() > 0.5 ? 1 : -1) * (travel * (0.55 + Math.random() * 0.45));
    const nextY = (Math.random() > 0.5 ? 1 : -1) * (Math.min(80, window.innerHeight * 0.11) * (0.55 + Math.random() * 0.45));
    setPosition({ x: nextX, y: nextY });
    onEvade();
  };

  return (
    <motion.button
      className="curiosity-button"
      onClick={revealed ? (canCatch ? onCaught : evade) : onOpen}
      onPointerEnter={evade}
      onFocus={canCatch ? undefined : evade}
      aria-label={revealed ? "Keep the secret" : "See what happens"}
      animate={revealed && !reduceMotion ? position : { x: 0, y: 0 }}
      whileHover={!revealed ? { scale: 1.035, y: -3 } : { scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 280, damping: 20, mass: 0.65 }}
    >
      <span className="curiosity-button__ring" />
      <span className="curiosity-button__label">{revealed ? "Keep it" : "Go on"}</span>
      <span className="curiosity-button__arrow">↗</span>
    </motion.button>
  );
}
