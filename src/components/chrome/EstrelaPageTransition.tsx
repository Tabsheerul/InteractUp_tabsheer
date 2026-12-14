import { AnimatePresence, motion } from 'motion/react';

interface EstrelaPageTransitionProps {
  routeKey: string;
  /** 1 = moving Top -> Down in menu (new stage rises from bottom), -1 = moving Bottom -> Up (top stage descends from above) */
  direction: 1 | -1;
  children: React.ReactNode;
}

const routeVariants = {
  initial: (dir: 1 | -1) => ({
    opacity: 0,
    // Moving Down (dir=1): lower section rises UP from bottom. Moving Up (dir=-1): upper section descends DOWN from top.
    y: dir === 1 ? '18vh' : '-18vh',
    filter: 'blur(6px)',
    clipPath:
      dir === 1
        ? 'polygon(0 74%, 100% 62%, 100% 100%, 0% 100%)'
        : 'polygon(0 0%, 100% 0%, 100% 26%, 0% 38%)',
  }),
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)',
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    // Moving Down (dir=1): old upper section leaves upward. Moving Up (dir=-1): old lower section leaves downward.
    y: dir === 1 ? '-14vh' : '14vh',
    filter: 'blur(6px)',
    clipPath:
      dir === 1
        ? 'polygon(0 0%, 100% 0%, 100% 14%, 0% 0%)'
        : 'polygon(0 86%, 100% 100%, 100% 100%, 0% 100%)',
    transition: {
      duration: 0.34,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

/**
 * Spatial vertical Estrela transition matching menu order physically:
 * - Going Top -> Down (e.g. Home Lounge -> Immersion): current exits up, next enters from bottom.
 * - Going Bottom -> Up (e.g. Immersion -> Home Lounge): current exits down, upper enters from top.
 */
export function EstrelaPageTransition({
  routeKey,
  direction,
  children,
}: EstrelaPageTransitionProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={routeKey}
        custom={direction}
        variants={routeVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
