"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ParticleBurst } from "./particle-burst";
import { SecretStar } from "./secret-star";
import { FinalNotebook } from "./final-notebook";
import { MoonMystery } from "./moon-mystery";

const goal = 7;
const nextMote = () => ({ x: 12 + Math.random() * 76, y: 16 + Math.random() * 64 });

type MoonMoteGameProps = {
  onMoteCatch?: (count: number) => void;
  onSecretFound?: () => void;
  onComplete?: () => void;
  onReveal?: () => void;
  onMoonPathOpen?: () => void;
};

export function MoonMoteGame({ onMoteCatch, onSecretFound, onComplete, onReveal, onMoonPathOpen }: MoonMoteGameProps) {
  const [caught, setCaught] = useState(0);
  const [mote, setMote] = useState({ x: 51, y: 48 });
  const [burst, setBurst] = useState(0);
  const [secretFound, setSecretFound] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [moonUnlocked, setMoonUnlocked] = useState(false);
  const reduceMotion = useReducedMotion();
  const complete = caught === goal;

  const catchMote = () => {
    if (complete) return;
    const next = caught + 1;
    setCaught(next);
    onMoteCatch?.(next);
    if (next === goal) onComplete?.();
    setBurst((count) => count + 1);
    setMote(nextMote());
  };

  return (
    <section className={revealed ? "mote-game mote-game--revealed" : "mote-game"} aria-label="Catch the wandering light">
      <div className="mote-game__copy">
        <p className="eyebrow">a tiny favour</p>
        <h1>{complete ? <>Okay...<br />impressive.</> : <>Catch the<br />light.</>}</h1>
        <p className="opening__aside">{secretFound ? "You found that?" : complete ? "The moon is quietly taking notes." : "It does not enjoy standing still."}</p>
      </div>
      <div className={`${complete ? "mote-field mote-field--complete" : "mote-field"}${secretFound ? " mote-field--secret" : ""}${complete && !moonUnlocked ? " mote-field--moon" : ""}`}>
        <div className="mote-field__count" aria-label={`${caught} of ${goal} lights caught`}>
          {Array.from({ length: goal }, (_, index) => <i className={index < caught ? "is-caught" : ""} key={index} />)}
        </div>
        <ParticleBurst burst={burst} style={{ left: `${mote.x}%`, top: `${mote.y}%` }} />
        {!complete && <SecretStar onDiscover={() => { setSecretFound(true); onSecretFound?.(); }} />}
        {secretFound && <motion.div className="secret-constellation" aria-hidden="true" initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}><svg viewBox="0 0 180 100"><path d="M12 75 L67 38 L117 56 L167 15" /><circle cx="12" cy="75" r="3" /><circle cx="67" cy="38" r="3" /><circle cx="117" cy="56" r="3" /><circle cx="167" cy="15" r="3" /></svg><span>there&apos;s more</span></motion.div>}
        <AnimatePresence>
          {!complete && <motion.button key={burst} className="moon-mote" style={{ left: `${mote.x}%`, top: `${mote.y}%` }} onClick={catchMote} aria-label="Catch the light" initial={{ opacity: 0, scale: 0.25, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 1.8, filter: "blur(6px)" }} whileHover={{ scale: 1.16 }} whileTap={{ scale: 0.82 }} transition={{ type: "spring", stiffness: reduceMotion ? 200 : 380, damping: 20, mass: 0.55 }}><span className="moon-mote__core" /><span className="moon-mote__orbit" /></motion.button>}
        </AnimatePresence>
        <AnimatePresence>
          {complete && !moonUnlocked && <motion.div className="mote-unlock" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 180, damping: 16 }}><span className="mote-unlock__halo" /><span className="mote-unlock__moon" /></motion.div>}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {complete && !moonUnlocked && <MoonMystery key="moon-mystery" onUnlock={() => { setMoonUnlocked(true); onMoonPathOpen?.(); }} />}
          {complete && moonUnlocked && <motion.div key="ancient-letter" className="letter-stage" initial={{ opacity: 0, y: 22, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}><FinalNotebook onReveal={() => { setRevealed(true); onReveal?.(); }} /></motion.div>}
        </AnimatePresence>
      </div>
    </section>
  );
}
