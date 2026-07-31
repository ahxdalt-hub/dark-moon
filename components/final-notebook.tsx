"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type UIEvent,
} from "react";

type FinalNotebookProps = {
  onReveal: () => void;
};

function FinalNotebookInner({ onReveal }: FinalNotebookProps) {
  const [open, setOpen] = useState(false);
  const [discovered, setDiscovered] = useState(false);
  const [showPage, setShowPage] = useState(false);
  const [endReady, setEndReady] = useState(false);
  const [ended, setEnded] = useState(false);

  const revealTimer = useRef<number | null>(null);
  const openTimer = useRef<number | null>(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => {
      if (revealTimer.current) {
        window.clearTimeout(revealTimer.current);
      }

      if (openTimer.current) {
        window.clearTimeout(openTimer.current);
      }
    };
  }, []);

  const reveal = useCallback(() => {
    if (open) return;

    setOpen(true);

    openTimer.current = window.setTimeout(() => {
      setShowPage(true);
      onReveal();
    }, reduceMotion ? 120 : 1200);
  }, [open, reduceMotion, onReveal]);


  const checkReadingProgress = useCallback(
    (event: UIEvent<HTMLElement>) => {
      const page = event.currentTarget;

      const atEnd =
        page.scrollTop + page.clientHeight >= page.scrollHeight - 28;

      if (!atEnd || endReady || revealTimer.current) return;

      revealTimer.current = window.setTimeout(() => {
        setEndReady(true);
        revealTimer.current = null;
      }, 1250);
    },
    [endReady]
  );


  const handleDiscover = useCallback(() => {
    setDiscovered(true);
  }, []);


  const handleEnded = useCallback(() => {
    setEnded(true);
  }, []);


  const invitationTransition = reduceMotion
    ? { duration: 0.15 }
    : {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1] as const,
      };


  const envelopeTransition = reduceMotion
    ? { duration: 0.15 }
    : {
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1] as const,
      };


  const pageTransition = reduceMotion
    ? { duration: 0.2 }
    : {
        delay: 0.18,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      };


  const bodyTransition = reduceMotion
    ? { duration: 0.15 }
    : {
        delay: 0.34,
        duration: 0.65,
      };


  const endingTransition = reduceMotion
    ? { duration: 0.3 }
    : {
        duration: 1.6,
      };


  return (
    <>
      <AnimatePresence mode="wait">
        {!discovered ? (
          <motion.button
            key="invitation"
            className="letter-invitation"
            type="button"
            onClick={handleDiscover}
            initial={{
              opacity: 0,
              y: 12,
              filter: "blur(5px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              scale: 0.92,
              filter: "blur(3px)",
            }}
            whileHover={{
              y: -3,
            }}
            whileTap={{
              scale: 0.97,
            }}
            transition={invitationTransition}
          >
            One more thing <span>↗</span>
          </motion.button>
        ) : (
          <motion.button
            key="envelope"
            className={
              open
                ? "sealed-destination sealed-destination--opening"
                : "sealed-destination"
            }
            type="button"
            onClick={reveal}
            aria-label="Open the sealed letter"
            initial={{
              opacity: 0,
              y: 160,
              scale: 0.6,
              rotateX: -18,
              rotateZ: -6,
              filter: "blur(6px)",
            }}
            animate={
              open
                ? {
                    opacity: 0,
                    scale: 1.12,
                    rotateX: -14,
                    rotateZ: 0,
                    filter: "blur(3px)",
                  }
                : {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    rotateZ: 0,
                    filter: "blur(0px)",
                  }
            }
            whileHover={
              !open
                ? {
                    y: -6,
                    scale: 1.02,
                    rotateZ: 0.6,
                  }
                : undefined
            }
            whileTap={
              !open
                ? {
                    scale: 0.97,
                  }
                : undefined
            }
            transition={envelopeTransition}
          >
            <span className="sealed-destination__light" />
            <span className="sealed-destination__paper" />
            <span className="sealed-destination__letter" />
            <span className="sealed-destination__flap" />
            <span className="sealed-destination__seal">
              ✦
            </span>

            <span>
              found for you
            </span>
          </motion.button>
        )}
      </AnimatePresence>

            {showPage &&
        !ended &&
        createPortal(
          <motion.section
            className="message-reveal"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: reduceMotion ? 0.15 : 0.6,
            }}
            aria-label="Your message"
          >
            <motion.article
              className="message-page"
              onScroll={checkReadingProgress}
              initial={{
                opacity: 0,
                y: 22,
                scale: 0.985,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={pageTransition}
            >
              <p className="message-page__eyebrow">
                A letter I never sent
              </p>

              <motion.div
                className="message-page__body"
                initial={{
                  opacity: 0,
                  filter: "blur(4px)",
                }}
                animate={{
                  opacity: 1,
                  filter: "blur(0px)",
                }}
                transition={bodyTransition}
              >
                <p>
                  I don't really know where to begin, so I'll just be honest.
                </p>

                <p>
                  If you're reading this... thank you.
                </p>

                <p>
                  There's something I've wondered for a while.
                </p>

                <p>
                  What happened to the person I used to know?
                </p>

                <p>
                  You don't feel like yourself anymore. Maybe I'm wrong,
                  but sometimes it feels like you're keeping things hidden.
                  I still miss the version of you who laughed easily and
                  talked without holding back.
                </p>

                <p>
                  I've also wondered something... am I doing something wrong now?
                </p>

                <p>
                  I know I made mistakes before, and I'm sorry for the moments
                  where I hurt you. But if there's something I still don't
                  understand, I wish you would tell me instead of leaving me
                  to guess.
                </p>

                <p>
                  I was never upset because your replies were late.
                </p>

                <p>
                  I was hurt because they felt different.
                </p>

                <p>
                  I could wait for hours just to hear from you.
                  The waiting was never the problem.
                  It was opening your message and feeling like we were becoming
                  strangers.
                </p>

                <p>
                  Whenever I tried asking if something was wrong,
                  it felt like the conversation disappeared before I could
                  understand.
                  You said you were tired, and I respected that.
                  But after a while, I felt like I was trying to understand
                  someone who wouldn't let me in.
                </p>

                <p>
                  I'm not someone who can read minds.
                </p>

                <p>
                  If something changed...
                  if your feelings changed...
                  I can accept that.
                </p>

                <p>
                  I just wish I didn't have to find the answer through silence.
                </p>

                <p>
                  Maybe things changed.
                </p>

                <p>
                  Maybe life changed.
                </p>

                <p>
                  Maybe we both changed.
                </p>

                <p>
                  I honestly don't know.
                </p>

                <p>
                  But I do know this.
                </p>

                <p>
                  Even after everything, I couldn't just stop caring.
                </p>

                <p>
                  Some feelings don't disappear instantly.
                  They slowly become quieter with time.
                </p>

                <p>
                  I didn't make this to change your mind.
                </p>

                <p>
                  I didn't make this to ask for another chance.
                </p>

                <p>
                  I just wanted to say the things I never really got to say.
                </p>

                <p>
                  No matter where life takes us,
                  I'm grateful our paths crossed.
                </p>

                <p>
                  I hope you're genuinely happy.
                </p>

                <p>
                  And if you ever want to tell me what was behind the silence...
                </p>

                <p>
                  I'll listen.
                </p>

                <p>
                  That's all I've ever wanted.
                </p>
              </motion.div>


              <AnimatePresence>
                {endReady && (
                  <motion.button
                    className="message-page__continue"
                    type="button"
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={handleEnded}
                  >
                    Thank you for staying until the end
                    <span>→</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.article>
          </motion.section>,
          document.body
        )}


      {ended &&
        createPortal(
          <motion.section
            className="ending-scene"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={endingTransition}
            aria-label="Ending scene"
          >
            <i />
            <i />
            <i />
            <i />
          </motion.section>,
          document.body
        )}
    </>
  );
}


export const FinalNotebook = memo(FinalNotebookInner);