"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import { memo, useCallback, useEffect, useRef, useState, type UIEvent } from "react";

type FinalNotebookProps = { onReveal: () => void };

function FinalNotebookInner({ onReveal }: FinalNotebookProps) {
  const [open, setOpen] = useState(false);
  const [discovered, setDiscovered] = useState(false);
  const [showPage, setShowPage] = useState(false);
  const [endReady, setEndReady] = useState(false);
  const [ended, setEnded] = useState(false);
  const revealTimer = useRef<number | null>(null);
  const openTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => {
    if (revealTimer.current) window.clearTimeout(revealTimer.current);
    if (openTimer.current) window.clearTimeout(openTimer.current);
  }, []);

  const reveal = useCallback(() => {
    if (open) return;
    setOpen(true);
    openTimer.current = window.setTimeout(() => {
      setShowPage(true);
      onReveal();
    }, reduceMotion ? 120 : 1200);
  }, [open, reduceMotion, onReveal]);

  const checkReadingProgress = useCallback((event: UIEvent<HTMLElement>) => {
    const page = event.currentTarget;
    const atEnd = page.scrollTop + page.clientHeight >= page.scrollHeight - 28;
    if (!atEnd || endReady || revealTimer.current) return;
    revealTimer.current = window.setTimeout(() => {
      setEndReady(true);
      revealTimer.current = null;
    }, 1250);
  }, [endReady]);

  const handleDiscover = useCallback(() => {
    setDiscovered(true);
  }, []);

  const handleEnded = useCallback(() => {
    setEnded(true);
  }, []);

  const invitationTransition = reduceMotion
    ? { duration: 0.15 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  const envelopeTransition = reduceMotion
    ? { duration: 0.15 }
    : { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const };

  const pageTransition = reduceMotion
    ? { duration: 0.2 }
    : { delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  const bodyTransition = reduceMotion
    ? { duration: 0.15 }
    : { delay: 0.34, duration: 0.65 };

  const endingTransition = reduceMotion
    ? { duration: 0.3 }
    : { duration: 1.6 };

  return (
    <>
      <AnimatePresence mode="wait">
        {!discovered ? (
          <motion.button
            key="invitation"
            className="letter-invitation"
            type="button"
            onClick={handleDiscover}
            initial={{ opacity: 0, y: 12, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.92, filter: "blur(3px)" }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={invitationTransition}
          >
            One more thing <span>↗</span>
          </motion.button>
        ) : (
          <motion.button
            key="envelope"
            className={open ? "sealed-destination sealed-destination--opening" : "sealed-destination"}
            onClick={reveal}
            aria-label="Open the ancient sealed letter"
            initial={{ opacity: 0, y: 160, scale: 0.6, rotateX: -18, rotateZ: -6, filter: "blur(6px)" }}
            animate={open
              ? { opacity: 0, scale: 1.12, rotateX: -14, rotateZ: 0, filter: "blur(3px)" }
              : { opacity: 1, y: 0, scale: 1, rotateX: 0, rotateZ: 0, filter: "blur(0px)" }
            }
            whileHover={!open ? { y: -6, scale: 1.02, rotateZ: 0.6 } : undefined}
            whileTap={!open ? { scale: 0.97 } : undefined}
            transition={envelopeTransition}
          >
            <span className="sealed-destination__light" />
            <span className="sealed-destination__paper" />
            <span className="sealed-destination__letter" />
            <span className="sealed-destination__flap" />
            <span className="sealed-destination__seal">✦</span>
            <span>found for you</span>
          </motion.button>
        )}
      </AnimatePresence>
      {showPage && !ended && createPortal(
        <motion.section
          className="message-reveal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.6 }}
          aria-label="Your message"
        >
          <motion.article
            className="message-page"
            onScroll={checkReadingProgress}
            initial={{ opacity: 0, y: 22, scale: 0.985, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={pageTransition}
          >
            <p className="message-page__eyebrow">for whoever found this</p>
            <motion.div
              className="message-page__body"
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={bodyTransition}
            >
              <p>I don't really know where to begin, so I'll just be honest.</p>
              <p>If you've made it this far... thank you. It means more than you probably realize.</p>
              <p>There's something I've wondered for a long time.</p>
              <p>What happened to the person I used to know?</p>
              <p>You don't seem like yourself anymore. Maybe I'm wrong, but sometimes it feels like you're trying so hard to hide what's really on your mind. I still catch myself wishing I could see the version of you who laughed so easily, who spoke without holding everything back.</p>
              <p>I've also been wondering... am I doing something wrong now? I know I made mistakes in the past, and I'm truly sorry for them. But today, is there something I still don't see? Is there something I could change? If there is, I wish you'd tell me instead of leaving me to guess.</p>
              <p>I was never upset because your replies came late.</p>
              <p>I was hurt because they felt distant.</p>
              <p>I could wait hours, even days, just to hear from you. It wasn't the waiting that mattered—it was opening your message and feeling like there was a thousand miles between us.</p>
              <p>Whenever I tried to ask if something was wrong, or why things felt different, the conversation would quietly fade away. You'd say you were too tired to explain, and I respected that. But after a while, I realized I was trying to understand someone who never let me know what was happening inside.</p>
              <p>I'm not someone who can read minds.</p>
              <p>If you're hurting, confused, or simply don't feel the same anymore... I can accept the truth.</p>
              <p>I just wish I didn't have to search for it in silence.</p>
              <p>Maybe your feelings changed.</p>
              <p>Maybe life changed you.</p>
              <p>Maybe it's something else entirely.</p>
              <p>I honestly don't know.</p>
              <p>What I do know is this:</p>
              <p>Even after everything, I couldn't simply decide to stop caring.</p>
              <p>People always say time heals everything.</p>
              <p>Maybe they're right.</p>
              <p>But hearts don't follow calendars.</p>
              <p>They let go quietly, little by little, in their own time.</p>
              <p>I never made this to change your mind.</p>
              <p>I never made it to ask for another chance.</p>
              <p>I only wanted to leave behind something honest—something that says what I never really managed to say.</p>
              <p>No matter where life takes us, a part of me will always be grateful that our paths crossed.</p>
              <p>Some people become chapters.</p>
              <p>Some become memories.</p>
              <p>And a very few become a quiet part of who we are.</p>
              <p>Maybe that's what you'll always be to me.</p>
              <p>I hope you're genuinely happy.</p>
              <p>And if you ever decide to tell me what was hidden behind the silence...</p>
              <p>I'll listen.</p>
              <p>That's all I've ever wanted...</p>
            </motion.div>
            <AnimatePresence>
              {endReady && (
                <motion.button
                  className="message-page__continue"
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
                  onClick={handleEnded}
                >
                  Thank you for reading. <span>→</span>
                </motion.button>
              )}
            </AnimatePresence>
          </motion.article>
        </motion.section>,
        document.body,
      )}
      {ended && createPortal(
        <motion.section
          className="ending-scene"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={endingTransition}
          aria-label="Ending scene"
        >
          <i /><i /><i /><i />
        </motion.section>,
        document.body,
      )}
    </>
  );
}

export const FinalNotebook = memo(FinalNotebookInner);