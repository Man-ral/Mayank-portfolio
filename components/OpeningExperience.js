'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const greetings = [
  'पैलाग', 'नमस्ते', 'नमस्कार', 'राधे राधे', 'राम राम', 'खम्मा घणी',
  'सत श्री अकाल', 'जय जिनेन्द्र', 'सलाम', 'आदाब', 'آداب', 'వణక్కం',
  'வணக்கம்', 'ನಮಸ್ಕಾರ', 'നമസ്കാരം', 'నమస్కారం', 'Bonjour', 'Hola',
];

// A versioned key replays the refined opening once after this redesign ships.
const SESSION_KEY = 'mayank-portfolio-opening-seen-v3';

export default function OpeningExperience({ children }) {
  // Render the overlay in the server HTML so a first-visit loader cannot wait
  // for hydration before covering the portfolio.
  const [isLoading, setIsLoading] = useState(true);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const initialized = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // React Strict Mode replays effects in development; initialize the session once.
    if (initialized.current) return;
    initialized.current = true;

    let hasSeenOpening = false;
    try {
      hasSeenOpening = window.sessionStorage.getItem(SESSION_KEY) === 'seen';
      if (!hasSeenOpening) window.sessionStorage.setItem(SESSION_KEY, 'seen');
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }

    if (hasSeenOpening) setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) return undefined;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let timer;

    if (reduceMotion) {
      setGreetingIndex(greetings.length - 1);
      timer = window.setTimeout(() => setIsLoading(false), 180);
    } else {
      const advance = (index) => {
        timer = window.setTimeout(() => {
          if (index < greetings.length - 1) {
            const nextIndex = index + 1;
            setGreetingIndex(nextIndex);
            advance(nextIndex);
          } else {
            // Let the last greeting land before opening the portfolio.
            timer = window.setTimeout(() => setIsLoading(false), 420);
          }
        }, 180);
      };

      setGreetingIndex(0);
      advance(0);
    }

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = oldOverflow;
    };
  }, [isLoading, reduceMotion]);

  return <>
    <div aria-hidden={isLoading} className={isLoading ? 'portfolio-under-opening' : undefined}>
      {children}
    </div>
    <AnimatePresence>
      {isLoading && <motion.div
        className="opening-loader"
        role="status"
        aria-live="off"
        aria-label="A multilingual greeting before the portfolio"
        initial={{ opacity: 1, clipPath: 'inset(0 0 0 0)' }}
        exit={{ opacity: 0, clipPath: 'inset(0 50% 0 50% round 50%)', filter: 'blur(10px)' }}
        transition={{ duration: reduceMotion ? 0.18 : 0.85, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="opening-grain" aria-hidden="true" />
        <div className="opening-glow opening-glow-one" aria-hidden="true" />
        <div className="opening-glow opening-glow-two" aria-hidden="true" />
        <div className="opening-topline"><span className="opening-monogram">M<span>.</span></span><span>AN OPENING IN MANY VOICES</span><span>INDIA&nbsp; ↗ &nbsp;EVERYWHERE</span></div>
        <div className="opening-center">
          <div className="opening-overline"><span className="opening-dot" /> A GREETING FROM HOME</div>
          <div className="opening-greeting-window">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={greetingIndex}
                className="opening-greeting"
                dir="auto"
                initial={{ opacity: 0, y: 24, scale: 0.92, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, scale: 1.04, filter: 'blur(10px)' }}
                transition={{ duration: reduceMotion ? 0.12 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              >{greetings[greetingIndex]}</motion.div>
            </AnimatePresence>
          </div>
          <div className="opening-translation"><span>18 GREETINGS</span><span className="opening-rule"><i style={{ transform: `scaleX(${(greetingIndex + 1) / greetings.length})` }} /></span><span>{String(greetingIndex + 1).padStart(2, '0')} / {String(greetings.length).padStart(2, '0')}</span></div>
        </div>
        <div className="opening-bottomline"><span>LANGUAGE CHANGES. WARMTH DOESN’T.</span><ArrowDownRight size={16} /></div>
      </motion.div>}
    </AnimatePresence>
  </>;
}
