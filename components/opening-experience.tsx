"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AmbientBackground } from "./ambient-background";
import { CuriosityButton } from "./curiosity-button";
import { MoonMoteGame } from "./moon-mote-game";
import { ParticleBurst } from "./particle-burst";

export function OpeningExperience() {
  const [opened, setOpened] = useState(false);
  const [escapes, setEscapes] = useState(0);
  const [burst, setBurst] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [mood, setMood] = useState<"resting" | "attentive" | "warm" | "cinematic">("resting");
  const [whisper, setWhisper] = useState("");
  const [activity, setActivity] = useState(0);
  const [cinematic, setCinematic] = useState(false);
  const [finalReveal, setFinalReveal] = useState(false);
  const [letterReady, setLetterReady] = useState(false);
  const reduceMotion = useReducedMotion();
  const reactions = ["Seriously?", "Again?", "Nice try.", "You almost got me."];

  const evade = () => {
    setEscapes((count) => count + 1);
    setBurst((count) => count + 1);
  };

  const react = (message: string, nextMood: "attentive" | "warm" | "cinematic" = "attentive") => {
    setWhisper(message);
    setMood(nextMood);
    setActivity((count) => count + 1);
  };

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setWhisper("Still looking?");
      setMood((current) => current === "resting" ? "attentive" : current);
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [playing, activity]);

  return (
    <main className={`${opened ? "scene scene--opened" : "scene"}${cinematic ? " scene--cinematic" : ""}${letterReady ? " scene--letter-ready" : ""}${finalReveal ? " scene--final" : ""}`}>
      <AmbientBackground mood={mood} />
      <motion.header
        className="masthead"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.7 }}
      >
        <span className="masthead__mark" />
        <span>dark moon</span>
      </motion.header>

      {playing ? <MoonMoteGame onMoteCatch={(count) => { if (count === 2) react("Interesting."); if (count === 4) react("You noticed."); }} onSecretFound={() => react("Oh...", "warm")} onComplete={() => { setCinematic(true); react("Almost there.", "cinematic"); }} onMoonPathOpen={() => setLetterReady(true)} onReveal={() => { setFinalReveal(true); setWhisper(""); }} /> : <section className="opening" aria-live="polite">
        <motion.div
          className="opening__content"
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div key="before" exit={{ opacity: 0, y: -16, filter: "blur(8px)" }} transition={{ duration: 0.35 }}>
                <p className="eyebrow">a small interruption</p>
                <h1>You actually<br />opened this.</h1>
                <p className="opening__aside">That feels promising.</p>
              </motion.div>
            ) : (
              <motion.div
                key="after"
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: reduceMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow">{escapes >= 4 ? "it got tired" : escapes ? "the button has opinions" : "interesting choice"}</p>
                <h1>{escapes >= 4 ? <>Fine.<br />You win.</> : escapes ? reactions[Math.min(escapes - 1, reactions.length - 1)] : <>Nothing happened.<br />Almost.</>}</h1>
                <p className="opening__aside">{escapes >= 4 ? "Take this, then." : escapes ? "It seems to be busy." : "The moon noticed, though."}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="opening__action">
            <ParticleBurst burst={burst} />
            <CuriosityButton onOpen={() => setOpened(true)} onEvade={evade} onCaught={() => setPlaying(true)} revealed={opened} canCatch={escapes >= 4} />
          </div>
        </motion.div>
      </section>}

      <AnimatePresence mode="wait">
        {whisper && <motion.p key={whisper} className="site-whisper" initial={{ opacity: 0, y: 8, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(4px)" }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>{whisper}</motion.p>}
      </AnimatePresence>

      <motion.p className="corner-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.8 }}>
        stay curious
      </motion.p>
      <AnimatePresence>
        {opened && <motion.div className="moon-flash" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ duration: 1.2 }} />}
      </AnimatePresence>
    </main>
  );
}
