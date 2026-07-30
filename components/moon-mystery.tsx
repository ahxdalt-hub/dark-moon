"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const marks = [
  { x: 20, y: 69, symbol: "✧" },
  { x: 74, y: 27, symbol: "◌" },
  { x: 58, y: 68, symbol: "⌁" },
  { x: 31, y: 31, symbol: "✦" },
  { x: 82, y: 64, symbol: "◇" },
  { x: 49, y: 20, symbol: "☽" },
  { x: 67, y: 45, symbol: "✧" },
];

export function MoonMystery({ onUnlock }: { onUnlock: () => void }) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();
  const unlockTimer = useRef<number | null>(null);
  const complete = active === marks.length;
  const current = marks[Math.min(active, marks.length - 1)];

  const activate = () => {
    if (complete) return;
    const next = active + 1;
    setActive(next);
    if (next === marks.length) unlockTimer.current = window.setTimeout(onUnlock, reduceMotion ? 150 : 950);
  };

  useEffect(() => () => {
    if (unlockTimer.current) window.clearTimeout(unlockTimer.current);
  }, []);

  return (
    <section className="moon-mystery" aria-label="Ancient moon marks">
      <div className="moon-mystery__moon" />
      <p className="moon-mystery__hint">{complete ? "The path is open." : "Find the marks."}</p>
      <div className="moon-mystery__progress" aria-label={`${active} of ${marks.length} marks found`}>
        {marks.map((_, index) => <i key={index} className={index < active ? "is-lit" : ""} />)}
      </div>
      {marks.slice(0, active).map((mark, index) => <motion.span className="moon-mark moon-mark--found" style={{ left: `${mark.x}%`, top: `${mark.y}%` }} initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: .72, scale: 1 }} transition={{ duration: .45 }} key={index}>{mark.symbol}</motion.span>)}
      <AnimatePresence mode="wait">
        {!complete && <motion.button key={active} className="moon-mark moon-mark--active" style={{ left: `${current.x}%`, top: `${current.y}%` }} onClick={activate} aria-label="Activate ancient mark" initial={{ opacity: 0, scale: .2, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 1.65, filter: "blur(5px)" }} whileHover={{ scale: 1.16 }} whileTap={{ scale: .86 }} transition={{ type: "spring", stiffness: reduceMotion ? 200 : 310, damping: 19, mass: .65 }}>{current.symbol}</motion.button>}
      </AnimatePresence>
      {complete && <motion.div className="moon-mystery__opening" initial={{ opacity: 0, scale: .6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }} />}
    </section>
  );
}
