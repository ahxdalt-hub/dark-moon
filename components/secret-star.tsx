"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

type SecretStarProps = { onDiscover: () => void };

export function SecretStar({ onDiscover }: SecretStarProps) {
  const [found, setFound] = useState(false);
  const reduceMotion = useReducedMotion();

  const discover = () => {
    if (found) return;
    setFound(true);
    onDiscover();
  };

  return (
    <motion.button
      className="secret-star"
      aria-label="A small glint"
      onClick={discover}
      disabled={found}
      animate={found ? { x: reduceMotion ? 0 : 190, y: reduceMotion ? 0 : -135, opacity: [1, 1, 0], scale: [1, 1.8, 0.2], rotate: 180 } : { opacity: 1 }}
      whileHover={!found ? { scale: 1.45, rotate: 25 } : undefined}
      whileTap={!found ? { scale: 0.76 } : undefined}
      transition={{ duration: reduceMotion ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <span />
    </motion.button>
  );
}
