"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { CSSProperties } from "react";

const particles = [
  { x: -36, y: -26, delay: 0, color: "#f3d7bf" },
  { x: 36, y: -22, delay: 0.02, color: "#e9ac8f" },
  { x: -42, y: 13, delay: 0.05, color: "#aeb8dd" },
  { x: 39, y: 20, delay: 0.03, color: "#f3d7bf" },
  { x: 4, y: -39, delay: 0.06, color: "#e9ac8f" },
  { x: 7, y: 38, delay: 0.01, color: "#aeb8dd" },
];

export function ParticleBurst({ burst, style }: { burst: number; style?: CSSProperties }) {
  return (
    <AnimatePresence>
      {burst > 0 && (
        <div className="particle-burst" style={style} aria-hidden="true" key={burst}>
          {particles.map((particle, index) => (
            <motion.i
              key={index}
              style={{ backgroundColor: particle.color }}
              initial={{ opacity: 0, scale: 0.3, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.3, 1, 0.7], x: particle.x, y: particle.y, rotate: 100 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, delay: particle.delay, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
