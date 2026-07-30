"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { memo, useCallback, useEffect, useRef, useState } from "react";

const marks = [
  { x: 20, y: 69, symbol: "✧" },
  { x: 74, y: 27, symbol: "◌" },
  { x: 58, y: 68, symbol: "⌁" },
  { x: 31, y: 31, symbol: "✦" },
  { x: 82, y: 64, symbol: "◇" },
  { x: 49, y: 20, symbol: "☽" },
  { x: 67, y: 45, symbol: "✧" },
];

function MoonMysteryInner({ onUnlock }: { onUnlock: () => void }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const unlockTimer = useRef<number | null>(null);
  const complete = active === marks.length;
  const current = marks[Math.min(active, marks.length - 1)];

  const activate = useCallback(() => {
    if (complete) return;
    const next = active + 1;
    setActive(next);
    if (next === marks.length) unlockTimer.current = window.setTimeout(onUnlock, reduceMotion ? 150 : 800);
  }, [active, complete, reduceMotion, onUnlock]);

  useEffect(() => () => {
    if (unlockTimer.current) window.clearTimeout(unlockTimer.current);
  }, []);

  const markTransition = reduceMotion
    ? { duration: 0.15 }
    : { type: "spring" as const, stiffness: 260, damping: 17, mass: 0.55 };

  const foundTransition = { duration: reduceMotion ? 0.15 : 0.4 };

  const openingTransition = reduceMotion
    ? { duration: 0.2 }
    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section className="moon-mystery" aria-label="Ancient moon marks">
      <div className="moon-mystery__moon" />
      <p className="moon-mystery__hint">{complete ? "The path is open." : "Find the marks."}</p>
      <div className="moon-mystery__progress" aria-label={`${active} of ${marks.length} marks found`}>
        {marks.map((_, index) => <i key={index} className={index < active ? "is-lit" : ""} />)}
      </div>
      {marks.slice(0, active).map((mark, index) => (
        <motion.span
          className="moon-mark moon-mark--found"
          style={{ left: `${mark.x}%`, top: `${mark.y}%` }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: 0.72, scale: 1 }}
          transition={foundTransition}
          key={index}
        >
          {mark.symbol}
        </motion.span>
      ))}
      <AnimatePresence mode="wait">
        {!complete && (
          <motion.button
            key={active}
            className="moon-mark moon-mark--active"
            style={{ left: `${current.x}%`, top: `${current.y}%` }}
            onClick={activate}
            aria-label="Activate ancient mark"
            initial={{ opacity: 0, scale: 0.2, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(4px)" }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            transition={markTransition}
          >
            {current.symbol}
          </motion.button>
        )}
      </AnimatePresence>
      {complete && (
        <motion.div
          className="moon-mystery__opening"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={openingTransition}
        />
      )}
    </section>
  );
}

export const MoonMystery = memo(MoonMysteryInner);