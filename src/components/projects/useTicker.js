import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Counts up every `ms` while the element is on screen. Stays at 0 for visitors who prefer reduced
// motion, so every demo should look finished at tick 0.
export default function useTicker(ms, paused) {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  const running = isInView && !reduceMotion && !paused;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(timer);
  }, [running, ms]);

  return [ref, tick];
}
