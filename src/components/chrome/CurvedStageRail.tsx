import { useState } from 'react';
import { motion } from 'motion/react';
import { NAV_ROUTES, type RouteId } from '../../data/interactupData';

interface CurvedStageRailProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

/**
 * Tactile Desktop Curved Orbital Rail (`01` -> `11`):
 * - Expansive full-height Bezier spine (`M 16 20 Q 72 340 16 660`) so stages never feel cramped
 * - Animated orbital beacon tracking the active stage along the exact Bezier coordinates
 * - Gaussian wave bow on hover: nearby stages gracefully arc outward
 */
export function CurvedStageRail({ activeRoute, onNavigate }: CurvedStageRailProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const count = NAV_ROUTES.length;
  const activeIdx = Math.max(
    0,
    NAV_ROUTES.findIndex(
      (r) => r.id === activeRoute || (r.id === 'committee' && activeRoute === 'committee-benefits')
    )
  );

  // Compute active beacon position along quadratic Bezier M 16 20 Q 72 340 16 660
  const at = count > 1 ? activeIdx / (count - 1) : 0;
  const beaconX = (1 - at) * (1 - at) * 16 + 2 * (1 - at) * at * 72 + at * at * 16;
  const beaconY = (1 - at) * (1 - at) * 20 + 2 * (1 - at) * at * 340 + at * at * 660;

  return (
    <aside
      aria-label="All 11 Stages Navigation Arc"
      onMouseLeave={() => setHoveredIdx(null)}
      className="hidden xl:flex fixed left-3.5 top-20 bottom-6 z-40 pointer-events-auto select-none items-center"
    >
      <div className="relative h-[min(76vh,680px)] min-h-[530px] py-2 pl-1.5 flex items-stretch">
        {/* Continuous Tall Curved Gradient Track + Live Beacon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 88 680"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-0 h-full w-[88px]"
        >
          <defs>
            <linearGradient id="railArcGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          <path
            d="M 16 20 Q 72 340 16 660"
            fill="none"
            stroke="url(#railArcGrad)"
            strokeWidth="1.8"
            strokeDasharray="4 5"
          />
          <circle
            cx={beaconX}
            cy={beaconY}
            r="6.5"
            fill="#8b5cf6"
            fillOpacity="0.28"
            className="transition-all duration-500 ease-in-out"
          />
          <circle
            cx={beaconX}
            cy={beaconY}
            r="3"
            fill="#22c55e"
            className="transition-all duration-500 ease-in-out"
          />
        </svg>

        <nav className="relative h-full flex flex-col justify-between py-1">
          {NAV_ROUTES.map((item, idx) => {
            const t = count > 1 ? idx / (count - 1) : 0.5;
            const baseCurveX = Math.sin(t * Math.PI) * 20;
            const waveBoost =
              hoveredIdx !== null
                ? Math.exp(-Math.pow(idx - hoveredIdx, 2) * 0.55) * 11
                : 0;
            const curveX = Math.round(baseCurveX + waveBoost);

            const isActive =
              activeRoute === item.id ||
              (item.id === 'committee' && activeRoute === 'committee-benefits');

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => onNavigate(item.id)}
                style={{ transform: `translateX(${curveX}px)` }}
                className={`group relative flex items-center gap-2.5 rounded-full px-3.5 py-2 max-w-[196px] text-left cursor-pointer transition-transform duration-300 ease-out ${
                  isActive
                    ? 'text-[var(--bg-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="curved-stage-rail-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--text-primary)] shadow-lg z-0"
                  />
                )}

                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full iu-glass opacity-85 group-hover:opacity-100 group-hover:border-[var(--accent-violet)] transition-all duration-300 z-0"
                  />
                )}

                <span
                  className={`relative z-10 w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-150 ${
                    isActive
                      ? 'bg-[var(--accent-green)] shadow-[0_0_8px_#22c55e]'
                      : 'bg-[var(--accent-violet)]/85'
                  }`}
                />
                <span
                  className={`relative z-10 font-mono-tech text-[9.5px] tabular-nums shrink-0 ${
                    isActive ? 'text-[var(--bg-primary)]/80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="relative z-10 font-display font-bold text-[10px] leading-tight tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
