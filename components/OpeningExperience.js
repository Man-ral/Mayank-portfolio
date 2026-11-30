'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const greetings = [
  'नमस्ते',
  'पैलाग',
  'नमस्कार',
  'राधे राधे',
  'राम राम',
  'खम्मा घणी',
  'सत श्री अकाल',
  'जय जिनेन्द्र',
  'सलाम',
  'आदाब',
  'آداب',
  'వణక్కం',
  'வணக்கம்',
  'ನಮಸ್ಕಾರ',
  'നമസ്കാരം',
  'నమస్కారం',
  'Bonjour',
  'Hola',
];

const OpeningActiveContext = createContext(false);

export const useOpeningActive = () =>
  useContext(OpeningActiveContext);

export default function OpeningExperience({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [greetingIndex, setGreetingIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // Fast but clearly visible.
    const duration = reduceMotion ? 100 : 250;

    let currentIndex = 0;

    const interval = window.setInterval(() => {
      currentIndex += 1;

      if (currentIndex < greetings.length) {
        setGreetingIndex(currentIndex);
      } else {
        // Keep the final greeting visible for one full slot
        // before revealing the homepage.
        window.clearInterval(interval);

        window.setTimeout(() => {
  document.body.style.overflow = '';
  setIsLoading(false);
}, duration);
      }
    }, duration);

    return () => {
      window.clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, [reduceMotion]);

  return (
    <>
      <OpeningActiveContext.Provider value={isLoading}>
        <div
          aria-hidden={isLoading}
          className={isLoading ? 'portfolio-under-opening' : undefined}
        >
          {children}
        </div>
      </OpeningActiveContext.Provider>

      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="opening-loader"
            role="status"
            aria-live="off"
            aria-label="A multilingual greeting before the portfolio"
            initial={{
              opacity: 1,
              clipPath: 'inset(0 0 0 0)',
            }}
            exit={{
  opacity: 0,
  scale: 0.5,
  rotate: 10,
}}
transition={{
  duration: 1.5,
  ease: 'easeInOut',
}}
          >
            <div
              className="opening-grain"
              aria-hidden="true"
            />

            <div
              className="opening-glow opening-glow-one"
              aria-hidden="true"
            />

            <div
              className="opening-glow opening-glow-two"
              aria-hidden="true"
            />

            <div className="opening-topline">
              <span className="opening-monogram">
                M<span>.</span>
              </span>

              <span>
                AN OPENING IN MANY VOICES
              </span>

              <span>
                INDIA&nbsp; ↗ &nbsp;EVERYWHERE
              </span>
            </div>

            <div className="opening-center">

              <div className="opening-overline">
                <span className="opening-dot" />
                A GREETING FROM MAYANK
              </div>

              <div className="opening-greeting-window">
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.div
                    key={greetingIndex}
                    className="opening-greeting"
                    dir="auto"

                    initial={{
                      opacity: 0,
                      y: 20,
                      scale: 0.94,
                      filter: 'blur(8px)',
                    }}

                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      filter: 'blur(0px)',
                    }}

                    exit={{
  clipPath: [
    'inset(0% 0% 0% 0%)',
    'inset(0% 0% 48% 0%)',
    'inset(0% 0% 100% 0%)'
  ],
  opacity: [1, 1, 0],
  scaleY: [1, 1.02, 1],
}}
                    

                      transition={{
                        duration: 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                  >
                    {greetings[greetingIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="opening-translation">
                <span>
                  {greetings.length} GREETINGS
                </span>

                <span className="opening-rule">
                  <i
                    style={{
                      transform: `scaleX(
                        ${(greetingIndex + 1) /
                          greetings.length}
                      )`,
                    }}
                  />
                </span>

                <span>
                  {String(greetingIndex + 1).padStart(2, '0')}
                  {' / '}
                  {String(greetings.length).padStart(2, '0')}
                </span>
              </div>

            </div>

            <div className="opening-bottomline">
              <span>
                LANGUAGE CHANGES. WARMTH DOESN’T.
              </span>

              <ArrowDownRight size={16} />
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}