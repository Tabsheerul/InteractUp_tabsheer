import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sun, Moon, Menu, X, UserCheck, MessageCircle } from 'lucide-react';
import { EXTERNAL_LINKS, NAV_ROUTES, type RouteId } from '../../data/interactupData';

interface AwwwardsNavProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  theme: 'daylight' | 'midnight';
  onToggleTheme: (origin: { x: number; y: number }) => void;
  onOpenTeamLogin: () => void;
}

const TOP_ROUTES: RouteId[] = ['home', 'immersion', 'booth', 'streak', 'impact'];

export function AwwwardsNav({
  activeRoute,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenTeamLogin,
}: AwwwardsNavProps) {
  const [indexOpen, setIndexOpen] = useState(false);

  const handleSelect = (id: RouteId) => {
    onNavigate(id);
    setIndexOpen(false);
  };

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    onToggleTheme({ x, y });
  };

  return (
    <>
      {/* Estrela-Inspired Segmented Floating Top Bar */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
          {/* Segment 1: Brand */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="pointer-events-auto iu-glass rounded-full px-3 py-1.5 flex items-center gap-2 shrink-0 whitespace-nowrap hover:border-[var(--border-strong)] transition-colors"
          >
            <img
              src={EXTERNAL_LINKS.logo}
              alt="InteractUp Logo"
              width={22}
              height={22}
              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white p-0.5 object-contain shrink-0"
            />
            <span className="font-display font-extrabold text-[11px] sm:text-xs tracking-normal">
              INTERACTUP
            </span>
          </button>

          {/* Segment 2: Center Route Pills (Tablet / Small Laptop; xl uses CurvedStageRail) */}
          <nav
            aria-label="Main Navigation"
            className="pointer-events-auto hidden lg:flex xl:hidden items-center gap-0.5 iu-glass rounded-full p-1 shrink-0"
          >
            {TOP_ROUTES.map((id) => {
              const item = NAV_ROUTES.find((r) => r.id === id)!;
              const isActive =
                activeRoute === id || (id === 'committee' && activeRoute === 'committee-benefits');
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={`relative isolate whitespace-nowrap px-2.5 xl:px-3 py-1.5 rounded-full text-[10px] xl:text-[11px] font-display font-bold tracking-normal transition-colors ${
                    isActive
                      ? 'text-[var(--bg-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="estrela-top-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--text-primary)] z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Segment 3: Ink-Bleed Theme Toggle + Team Login + Full Index */}
          <div className="pointer-events-auto flex items-center gap-1 iu-glass rounded-full p-1 shrink-0">
            <button
              type="button"
              onClick={handleThemeClick}
              aria-label="Toggle Theme"
              className="whitespace-nowrap px-2.5 py-1.5 rounded-full text-[10px] xl:text-[11px] font-display font-bold tracking-normal flex items-center gap-1.5 hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {theme === 'midnight' ? (
                <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {theme === 'midnight' ? 'DAYLIGHT MODE' : '🌙 MIDNIGHT NEON'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenTeamLogin}
              className="hidden xl:flex whitespace-nowrap items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[10px] xl:text-[11px] font-display font-bold tracking-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>TEAM LOGIN</span>
            </button>

            <a
              href={EXTERNAL_LINKS.whatsappGroup}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join WhatsApp Community"
              className="sm:hidden w-7 h-7 rounded-full bg-[#22c55e] text-white flex items-center justify-center shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setIndexOpen(true)}
              aria-label="Open navigation menu"
              className="whitespace-nowrap px-3 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-[10px] xl:text-[11px] font-display font-bold tracking-normal flex items-center gap-1.5 hover:opacity-90 shrink-0"
            >
              <Menu className="w-3.5 h-3.5 shrink-0" />
              <span>MENU</span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Awwwards Architectural Index Curtain (All 11 Routes) */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)' }}
            animate={{ opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            exit={{ opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0%, 0 0%)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] bg-[#070910] text-[#f6f4ee] overflow-y-auto"
          >
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-8 min-h-screen flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3 pb-6 border-b border-white/15">
                <div className="flex items-center gap-2.5 min-w-0 shrink-0">
                  <img
                    src={EXTERNAL_LINKS.logo}
                    alt="InteractUp Logo"
                    width={30}
                    height={30}
                    className="w-7 h-7 rounded-full bg-white p-0.5 object-contain shrink-0"
                  />
                  <span className="font-display font-extrabold text-xs sm:text-sm tracking-wide whitespace-nowrap">
                    INTERACTUP
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIndexOpen(false);
                      onOpenTeamLogin();
                    }}
                    className="whitespace-nowrap px-3 sm:px-4 py-2 rounded-full border border-white/20 text-[11px] sm:text-xs font-display font-bold tracking-wider hover:bg-white/10"
                  >
                    TEAM LOGIN
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndexOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#070910] transition-colors shrink-0"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>

              {/* Numbered Editorial Directory */}
              <nav aria-label="Full Ecosystem Directory" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-white/10 my-8">
                {NAV_ROUTES.map((item, idx) => {
                  const isActive =
                    activeRoute === item.id ||
                    (item.id === 'committee' && activeRoute === 'committee-benefits');
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`group text-left p-6 border-b border-r border-white/10 transition-colors ${
                        isActive ? 'bg-white text-[#070910]' : 'hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="font-mono-tech text-xs opacity-50">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <div className="font-display text-lg sm:text-xl font-extrabold mt-2 tracking-tight group-hover:translate-x-1 transition-transform">
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </nav>

              <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
                <span>GLOBAL &amp; PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES</span>
                <div className="flex items-center gap-4">
                  <a
                    href={EXTERNAL_LINKS.whatsappGroup}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    Join Official WhatsApp
                  </a>
                  <a
                    href={EXTERNAL_LINKS.linkedinCompany}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={EXTERNAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
