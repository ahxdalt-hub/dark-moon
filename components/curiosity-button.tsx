"use client";

import { motion, useReducedMotion } from "framer-motion";
import { memo, useCallback, useState } from "react";

type CuriosityButtonProps = {
  onOpen: () => void;
  onEvade: () => void;
  onCaught: () => void;
  revealed: boolean;
  canCatch: boolean;
};

function CuriosityButtonInner({ onOpen, onEvade, onCaught, revealed, canCatch }: CuriosityButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const evade = useCallback(() => {
    if (!revealed || canCatch) return;
    const travel = Math.min(window.innerWidth < 640 ? 115 : 185, window.innerWidth * 0.24);
    const nextX = (Math.random() > 0.5 ? 1 : -1) * (travel * (0.55 + Math.random() * 0.45));
    const nextY = (Math.random() > 0.5 ? 1 : -1) * (Math.min(80, window.innerHeight * 0.11) * (0.55 + Math.random() * 0.45));
    setPosition({ x: nextX, y: nextY });
    onEvade();
  }, [revealed, canCatch, onEvade]);

  const handleClick = useCallback(() => {
    if (revealed) {
      if (canCatch) onCaught();
      else evade();
    } else {
      onOpen();
    }
  }, [revealed, canCatch, onCaught, evade, onOpen]);

  const handlePointerEnter = useCallback(() => {
    if (!reduceMotion) evade();
  }, [reduceMotion, evade]);

  const springTransition = reduceMotion ? { duration: 0.15 } : { type: "spring" as const, stiffness: 240, damping: 18, mass: 0.55 };

  return (
    <motion.button
      className="curiosity-button"
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onFocus={canCatch ? undefined : evade}
      aria-label={revealed ? "Keep the secret" : "See what happens"}
      animate={revealed && !reduceMotion ? position : { x: 0, y: 0 }}
      whileHover={!revealed ? { scale: 1.03, y: -2 } : { scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={springTransition}
    >
      <span className="curiosity-button__ring" />
      <span className="curiosity-button__label">{revealed ? "Keep it" : "Go on"}</span>
      <span className="curiosity-button__arrow">↗</span>
    </motion.button>
  );
}

export const CuriosityButton = memo(CuriosityButtonInner);