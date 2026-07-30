"use client";

import { motion, useReducedMotion } from "framer-motion";
import { memo, useCallback, useState } from "react";

type SecretStarProps = { onDiscover: () => void };

function SecretStarInner({ onDiscover }: SecretStarProps) {
  const [found, setFound] = useState(false);
  const reduceMotion = useReducedMotion();

  const discover = useCallback(() => {
    if (found) return;
    setFound(true);
    onDiscover();
  }, [found, onDiscover]);

  const animate = found
    ? { x: reduceMotion ? 0 : 160, y: reduceMotion ? 0 : -115, opacity: [1, 1, 0], scale: [1, 1.5, 0.2], rotate: 180 }
    : { opacity: 1 };

  const transition = { duration: reduceMotion ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.button
      className="secret-star"
      aria-label="A small glint"
      onClick={discover}
      disabled={found}
      animate={animate}
      whileHover={!found ? { scale: 1.35, rotate: 20 } : undefined}
      whileTap={!found ? { scale: 0.8 } : undefined}
      transition={transition}
    >
      <span />
    </motion.button>
  );
}

export const SecretStar = memo(SecretStarInner);