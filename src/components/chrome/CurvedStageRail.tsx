import { useState } from 'react';
import { motion } from 'motion/react';
import { NAV_ROUTES, type RouteId } from '../../data/interactupData';

interface CurvedStageRailProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
}

/**
 * Tactile Desktop Curved Orbital Rail (`01` -> `11`):
 * - Continuous gradient quadratic Bezier spine (`M 14 14 Q 62 240 14 466`)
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

  // Compute active beacon position along quadratic Bezier M 14 14 Q 62 240 14 466
  const at = count > 1 ? activeIdx / (count - 1) : 0;
  const beaconX = (1 - at) * (1 - at) * 14 + 2 * (1 - at) * at * 62 + at * at * 14;
  const beaconY = (1 - at) * (1 - at) * 14 + 2 * (1 - at) * at * 240 + at * at * 466;

  return (
    <aside
      aria-label="All 11 Stages Navigation Arc"
      onMouseLeave={() => setHoveredIdx(null)}
      className="hidden xl:flex fixed left-3 top-1/2 -translate-y-1/2 z-40 pointer-events-auto select-none items-center"
    >
      <div className="relative py-2.5 pl-1">
        {/* Continuous Curved Gradient Track + Live Beacon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 80 480"
          className="pointer-events-none absolute left-0 top-0 h-full w-20"
        >
          <defs>
            <linearGradient id="railArcGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <path
            d="M 14 14 Q 62 240 14 466"
            fill="none"
            stroke="url(#railArcGrad)"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />
          <circle
            cx={beaconX}
            cy={beaconY}
            r="5.5"
            fill="#8b5cf6"
            fillOpacity="0.25"
            className="transition-all duration-500 ease-in-out"
          />
          <circle
            cx={beaconX}
            cy={beaconY}
            r="2.6"
            fill="#22c55e"
            className="transition-all duration-500 ease-in-out"
          />
        </svg>

        <nav className="relative flex flex-col gap-1">
          {NAV_ROUTES.map((item, idx) => {
            const t = count > 1 ? idx / (count - 1) : 0.5;
            const baseCurveX = Math.sin(t * Math.PI) * 18;
            const waveBoost =
              hoveredIdx !== null
                ? Math.exp(-Math.pow(idx - hoveredIdx, 2) * 0.55) * 10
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
                className={`group relative flex items-center gap-2 rounded-full px-3 py-1.5 max-w-[180px] text-left transition-all duration-300 ease-in-out ${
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
                    className="absolute inset-0 rounded-full iu-glass opacity-80 group-hover:opacity-100 group-hover:border-[var(--accent-violet)] transition-all duration-300 z-0"
                  />
                )}

                <span
                  className={`relative z-10 w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-150 ${
                    isActive
                      ? 'bg-[var(--accent-green)] shadow-[0_0_8px_#22c55e]'
                      : 'bg-[var(--accent-violet)]/80'
                  }`}
                />
                <span
                  className={`relative z-10 font-mono-tech text-[9px] tabular-nums shrink-0 ${
                    isActive ? 'text-[var(--bg-primary)]/80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="relative z-10 font-display font-bold text-[9.5px] leading-tight tracking-wide">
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
