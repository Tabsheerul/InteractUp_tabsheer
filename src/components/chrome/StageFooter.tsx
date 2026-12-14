import { useRef, useState } from 'react';
import { useScrollParallax } from '../../lib/useScrollParallax';
import { EXTERNAL_LINKS, type RouteId } from '../../data/interactupData';

interface StageFooterProps {
  onNavigate: (route: RouteId) => void;
}

const LETTER_ROUTES: { letter: string; label: string; route: RouteId }[] = [
  { letter: 'I', label: 'Impact & Brand', route: 'impact' },
  { letter: 'N', label: 'National Core Committee', route: 'committee' },
  { letter: 'T', label: '30-Second Speaker Booth', route: 'booth' },
  { letter: 'E', label: 'Event Gallery', route: 'gallery' },
  { letter: 'R', label: 'Streak Arena', route: 'streak' },
  { letter: 'A', label: 'Announcements', route: 'announcements' },
  { letter: 'C', label: 'Circle Matches', route: 'matchmaker' },
  { letter: 'T', label: 'Mind Nutrients', route: 'nutrients' },
  { letter: 'U', label: 'Immersion', route: 'immersion' },
  { letter: 'P', label: 'Startup Launch', route: 'startup' },
];

/**
 * Combines Video Pattern #6 (Staircase Silhouette — symbolizing climbing
 * "Start to be Great" & Streak Ladder) + Video Pattern #7 (Hover-Letter
 * Interactive Wordmark revealing real InteractUp stages).
 * Uses 100% verbatim InteractUp footer copy & navigation links.
 */
export function StageFooter({ onNavigate }: StageFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  useScrollParallax(footerRef);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <footer ref={footerRef} className="relative mt-20 overflow-hidden bg-[#0b0e18] text-[#f8fafc] border-t border-white/10">
      {/* Upper Staircase Silhouette (Rising steps from both sides toward center peak) */}
      <div
        aria-hidden="true"
        className="w-full h-10 sm:h-12 bg-[var(--bg-primary)] relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-[#0b0e18]"
          style={{
            clipPath:
              'polygon(0% 100%, 0% 82%, 12% 82%, 12% 58%, 24% 58%, 24% 34%, 36% 34%, 36% 12%, 64% 12%, 64% 34%, 76% 34%, 76% 58%, 88% 58%, 88% 82%, 100% 82%, 100% 100%)',
          }}
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:pl-[256px] pt-10 pb-8 space-y-12">
        {/* Verbatim InteractUp Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src={EXTERNAL_LINKS.logo}
                alt="InteractUp Logo"
                width={30}
                height={30}
                className="w-7 h-7 rounded bg-white p-0.5 object-contain"
              />
              <span className="font-display font-extrabold text-base tracking-wide">
                INTERACTUP
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              A global community of student builders and creative minds, upskilling, networking, and
              growing beyond limits.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-display font-bold text-xs tracking-wider text-slate-400">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('impact')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <a
                  href="#home-initiatives-section"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                    window.setTimeout(
                      () =>
                        document
                          .getElementById('home-initiatives-section')
                          ?.scrollIntoView({ behavior: 'smooth' }),
                      80
                    );
                  }}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Initiatives
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('streak')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Streak Ladder
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('matchmaker')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Find Your Circle
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('committee')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Core Committee
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-xs tracking-wider text-slate-400">
              Join Ecosystem
            </h3>
            <p className="text-sm text-slate-300">
              Have specific partnership queries? Reach our team:
            </p>
            <a
              href={EXTERNAL_LINKS.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2.5 rounded-xl bg-[#22c55e] text-white text-xs font-bold hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Interactive Hover-Letter INTERACTUP Wordmark (Video Pattern #7) */}
        <div data-parallax="18" className="pt-6 border-t border-white/10 space-y-3">
          <div className="h-5 text-xs font-semibold text-violet-300 transition-opacity">
            {hoveredIdx !== null ? LETTER_ROUTES[hoveredIdx].label : 'INTERACTUP'}
          </div>
          <div
            className="grid grid-cols-10 gap-1 sm:gap-2 select-none"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {LETTER_ROUTES.map((item, idx) => {
              const active = hoveredIdx === idx;
              return (
                <button
                  key={`${item.letter}-${idx}`}
                  type="button"
                  aria-label={item.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onClick={() => onNavigate(item.route)}
                  className={`relative rounded-xl py-2 sm:py-3 font-display font-black text-3xl sm:text-5xl md:text-6xl leading-none tracking-tighter transition-all duration-200 flex items-center justify-center ${
                    active
                      ? 'bg-[#6d28d9] text-white -translate-y-1.5 scale-105 shadow-[0_12px_28px_rgba(109,40,217,0.45)]'
                      : 'bg-white/[0.03] text-white/85 hover:bg-white/[0.08]'
                  }`}
                >
                  {item.letter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-4 border-t border-white/10 text-xs text-slate-400 text-center sm:text-left">
          © 2026 InteractUp Community. All rights reserved. Created for students and builders.
        </div>
      </div>
    </footer>
  );
}
