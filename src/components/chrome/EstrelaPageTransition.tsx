import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface EstrelaPageTransitionProps {
  routeKey: string;
  /** 1 = moving Top -> Down in menu (new stage rises from bottom), -1 = moving Bottom -> Up (top stage descends from above) */
  direction: 1 | -1;
  onExitComplete?: () => void;
  children: React.ReactNode;
}

const routeVariants = {
  initial: ({ dir, reduced }: { dir: 1 | -1; reduced: boolean }) => ({
    opacity: 0,
    y: reduced ? 0 : dir === 1 ? 28 : -28,
    scale: reduced ? 1 : 0.994,
  }),
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.34,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: ({ dir, reduced }: { dir: 1 | -1; reduced: boolean }) => ({
    opacity: 0,
    y: reduced ? 0 : dir === 1 ? -22 : 22,
    scale: reduced ? 1 : 0.995,
    transition: {
      duration: 0.18,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

/**
 * Pure GPU-compositor vertical transition (transform + opacity only, zero blur/clipPath repaints).
 * Preserves the exact scroll position during exit so transitioning from any section
 * glides smoothly from where the user is, then resets scroll invisibly via onExitComplete.
 */
export function EstrelaPageTransition({
  routeKey,
  direction,
  onExitComplete,
  children,
}: EstrelaPageTransitionProps) {
  const reduced = Boolean(useReducedMotion());
  const custom = { dir: direction, reduced };

  return (
    <AnimatePresence mode="wait" custom={custom} onExitComplete={onExitComplete}>
      <motion.div
        key={routeKey}
        custom={custom}
        variants={routeVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
