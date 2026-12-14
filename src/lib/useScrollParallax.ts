import { type RefObject } from 'react';
import { gsap, useGSAP } from './gsap';

/**
 * Lightweight GPU-compositor scroll parallax hook across views.
 * Drives elements tagged with:
 *   - data-parallax="<px>"       (vertical counter-motion)
 *   - data-parallax-x="<px>"     (horizontal lateral glide)
 *   - data-parallax-scale="1"    (subtle depth zoom 0.94 -> 1.03)
 */
export function useScrollParallax(scopeRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const root = scopeRef.current;
      if (!root) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax || '36');
        gsap.fromTo(
          el,
          { y: speed },
          {
            y: -speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );
      });

      root.querySelectorAll<HTMLElement>('[data-parallax-x]').forEach((el) => {
        const shift = Number(el.dataset.parallaxX || '60');
        gsap.fromTo(
          el,
          { x: -shift },
          {
            x: shift,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });

      root.querySelectorAll<HTMLElement>('[data-parallax-scale]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.95 },
          {
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });
    },
    { scope: scopeRef, dependencies: deps }
  );
}
