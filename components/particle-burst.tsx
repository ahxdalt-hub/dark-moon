"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo } from "react";
import type { CSSProperties } from "react";

const particles = [
  { x: -30, y: -22, delay: 0, color: "#f3d7bf" },
  { x: 30, y: -18, delay: 0.02, color: "#e9ac8f" },
  { x: -35, y: 11, delay: 0.04, color: "#aeb8dd" },
  { x: 33, y: 17, delay: 0.03, color: "#f3d7bf" },
];

function ParticleBurstInner({ burst, style }: { burst: number; style?: CSSProperties }) {
  return (
    <AnimatePresence>
      {burst > 0 && (
        <div className="particle-burst" style={style} aria-hidden="true" key={burst}>
          {particles.map((particle, index) => (
            <motion.i
              key={index}
              style={{ backgroundColor: particle.color }}
              initial={{ opacity: 0, scale: 0.3, x: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.3, 1, 0.7], x: particle.x, y: particle.y, rotate: 80 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: particle.delay, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

export const ParticleBurst = memo(ParticleBurstInner);