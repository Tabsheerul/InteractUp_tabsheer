import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EXTERNAL_LINKS } from '../../data/interactupData';

interface LogoPreloaderProps {
  onReady?: () => void;
}

type Phase = 'loading' | 'rising' | 'done';

/**
 * Joby Aviation-inspired loader & homepage reveal:
 * 1. Solid #4338ca signature canvas with rotated diamond + original InteractUp emblem centered.
 * 2. Emblem glides upward and scales down (1 -> 0.34) toward the navbar slot while the
 *    rounded-bottom curtain lifts/wipes cleanly to reveal the curved Hero Stage.
 */
export function LogoPreloader({ onReady }: LogoPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>('loading');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setPhase('done');
      onReady?.();
      return;
    }

    let cancelled = false;
    let assetsReady = false;

    const preloadLogo = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = EXTERNAL_LINKS.logo;
    });

    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([preloadLogo, fontsReady]).then(() => {
      assetsReady = true;
    });

    const start = performance.now();
    const minDuration = 780;
    let raf = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - start;
      const timePct = Math.min(92, (elapsed / minDuration) * 92);
      const targetPct = assetsReady && elapsed >= minDuration ? 100 : timePct;
      const rounded = Math.round(targetPct);

      setProgress((prev) => Math.max(prev, rounded));

      if (assetsReady && elapsed >= minDuration) {
        setProgress(100);
        setPhase('rising');
        window.setTimeout(() => {
          if (!cancelled) {
            setPhase('done');
            onReady?.();
          }
        }, 620);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const safety = window.setTimeout(() => {
      if (cancelled) return;
      setProgress(100);
      setPhase('done');
      onReady?.();
    }, 2200);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, [onReady]);

  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          animate={
            phase === 'rising'
              ? {
                  y: '-100%',
                  borderBottomLeftRadius: '10.25vw',
                  borderBottomRightRadius: '10.25vw',
                  transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
                }
              : { y: 0, opacity: 1 }
          }
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="fixed inset-0 z-[120] bg-[#4338ca] text-[#f5f4df] flex flex-col items-center justify-between p-6 sm:p-10 select-none overflow-hidden will-change-transform"
        >
          <div className="w-full flex items-center justify-between text-[11px] font-mono-tech text-[#f5f4df]/75">
            <span>INTERACTUP</span>
            <span>6,000+ MEMBERS • 45+ CAMPUSES</span>
          </div>

          {/* Center Emblem transforming upward toward header (Joby .logoAnimated feel) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72, rotate: -14 }}
            animate={
              phase === 'rising'
                ? {
                    y: '-42vh',
                    scale: 0.34,
                    opacity: 0,
                    rotate: 0,
                    transition: { duration: 0.55, ease: [0.65, 0, 0.35, 1] },
                  }
                : {
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    rotate: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            className="flex flex-col items-center gap-5 will-change-transform"
          >
            <div className="relative w-32 h-32 flex items-center justify-center">
              {/* Subtle Joby-inspired rotating diamond halo */}
              <motion.div
                initial={{ rotate: 45, scale: 0.85, opacity: 0.5 }}
                animate={{ rotate: 225, scale: 1, opacity: 0.25 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="absolute inset-2 border border-[#f5f4df]/50 rounded-2xl pointer-events-none"
              />
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(245,244,223,0.18)"
                  strokeWidth="2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#f5f4df"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 70ms linear' }}
                />
              </svg>
              <div className="absolute inset-4 rounded-full bg-[#f5f4df] flex items-center justify-center p-3 shadow-lg">
                <img
                  src={EXTERNAL_LINKS.logo}
                  alt="InteractUp Logo"
                  width={68}
                  height={68}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="text-center space-y-1">
              <div className="font-display font-extrabold text-sm tracking-[0.26em] text-[#f5f4df]">
                INTERACTUP
              </div>
              <div className="font-mono-tech text-xs text-[#f5f4df]/80 tabular-nums">
                {String(progress).padStart(3, '0')}%
              </div>
            </div>
          </motion.div>

          <div className="w-full flex items-center justify-between text-xs font-mono-tech text-[#f5f4df]/70">
            <span>SPEAK • BUILD • LEAD</span>
            <button
              type="button"
              onClick={() => {
                setPhase('done');
                onReady?.();
              }}
              className="text-[#f5f4df] hover:opacity-80 underline underline-offset-4"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
