import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplitType from 'split-type';
import { ArrowUpRight, ChevronDown, Plus, Minus } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { useGSAP } from '@gsap/react';
import { useScrollParallax } from '../lib/useScrollParallax';
import {
  COMPETITIONS,
  EXTERNAL_LINKS,
  HERO_ROTATING_SLIDES,
  HUB_CITIES,
  INITIATIVES,
  LIVE_PROJECT_TRACKS,
  PUBLIC_SPEAKING_FAQS,
  STATS_ITEMS,
  type InitiativeCategory,
  type RouteId,
} from '../data/interactupData';

const HeroStageAudit3D = lazy(() =>
  import('../components/three/HeroStageAudit3D').then((m) => ({ default: m.HeroStageAudit3D }))
);
const GlobalPulseGlobe = lazy(() =>
  import('../components/three/GlobalPulseGlobe').then((m) => ({ default: m.GlobalPulseGlobe }))
);

interface HomeViewProps {
  theme: 'daylight' | 'midnight';
  onNavigate: (route: RouteId) => void;
  onOpenCompetitions: () => void;
  onOpenCollaborate: (defaultTrack?: string) => void;
}

const REVEAL_STATEMENT_WORDS =
  'Speak with clarity. Debate under pressure. Build real ventures — 100% free across 45+ campuses.'.split(
    ' '
  );

function HeroPromptSlider() {
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(
      () => setHeroSlideIdx((i) => (i + 1) % HERO_ROTATING_SLIDES.length),
      4500
    );
    return () => window.clearInterval(t);
  }, []);

  const heroSlide = HERO_ROTATING_SLIDES[heroSlideIdx];
  return (
    <div className="iu-glass rounded-2xl p-5 sm:p-6 space-y-2.5 max-w-md ml-auto">
      <div className="flex items-center justify-between text-[11px] font-mono-tech text-[var(--accent-violet)]">
        <span>LIVE SPOTLIGHT</span>
        <div className="flex items-center gap-1.5">
          {HERO_ROTATING_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setHeroSlideIdx(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === heroSlideIdx ? 'w-5 bg-[var(--accent-violet)]' : 'w-1.5 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>
      </div>
      <div className="font-display font-bold text-sm sm:text-base">{heroSlide.title}</div>
      <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
        {heroSlide.subtitle}
      </p>
    </div>
  );
}

function FeaturedEventCard() {
  const [featuredEventIdx, setFeaturedEventIdx] = useState(5);

  useEffect(() => {
    const t = window.setInterval(() => setFeaturedEventIdx((i) => ((i + 1) % 3) + 3), 5500);
    return () => window.clearInterval(t);
  }, []);

  const featuredEvent = COMPETITIONS[featuredEventIdx] ?? COMPETITIONS[5];
  return (
    <div className="iu-card rounded-3xl p-7 sm:p-10 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block px-3 py-1 rounded-full border iu-hairline text-[11px] font-mono-tech text-[var(--accent-green)]">
          {featuredEvent.status}
        </span>
        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">UNSTOP LIVE</span>
      </div>
      <h3 className="font-editorial text-3xl sm:text-4xl leading-tight">{featuredEvent.title}</h3>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
        {featuredEvent.details}
      </p>
      <div className="pt-2">
        <a
          href={featuredEvent.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90 transition-opacity"
        >
          <span>Register on Unstop</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function HomeView({
  theme,
  onNavigate,
  onOpenCompetitions,
  onOpenCollaborate,
}: HomeViewProps) {
  const pageRootRef = useRef<HTMLDivElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const leftCornerRef = useRef<SVGSVGElement>(null);
  const rightCornerRef = useRef<SVGSVGElement>(null);
  const heroCaptionRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const wordRevealRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const tickerAltRef = useRef<HTMLDivElement>(null);
  const dropProgressRef = useRef<number>(0);

  const [selectedTrackId, setSelectedTrackId] = useState(LIVE_PROJECT_TRACKS[0].id);
  const [focusCity, setFocusCity] = useState(HUB_CITIES[0].name);
  const [initFilter, setInitFilter] = useState<InitiativeCategory>('all');
  const [expandedInitId, setExpandedInitId] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useScrollParallax(pageRootRef);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let split: SplitType | null = null;

      if (heroTitleRef.current && !reduced) {
        split = new SplitType(heroTitleRef.current, { types: 'lines,words' });
        gsap.from(split.words, {
          yPercent: 105,
          opacity: 0,
          duration: 0.72,
          stagger: 0.02,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      if (reduced) return () => split?.revert();

      // 1. Joby-Pro Bottom-Curve Hero Scroll with smooth 0.6s scrubbed inertia
      const applyHeroPose = (p: number) => {
        dropProgressRef.current = p;
        const isSmall = window.innerWidth < 768;
        const maxOffset = isSmall ? 38 : 48;

        let offsetY = 0;
        let curveScale = 0;

        if (p < 0.3) {
          const entryT = p / 0.3;
          const eased = 1 - Math.pow(1 - entryT, 2.2);
          curveScale = 1 - eased;
          offsetY = -maxOffset * (1 - eased);
        } else if (p <= 0.7) {
          curveScale = 0;
          offsetY = 0;
        } else {
          const exitT = (p - 0.7) / 0.3;
          const eased = exitT * exitT;
          curveScale = eased;
          offsetY = -(maxOffset * 1.65) * eased;
        }

        if (heroCardRef.current) {
          heroCardRef.current.style.transform = `translate3d(0, ${offsetY}px, 0)`;
        }
        if (leftCornerRef.current) {
          leftCornerRef.current.style.transform = `scale(${curveScale})`;
        }
        if (rightCornerRef.current) {
          rightCornerRef.current.style.transform = `scale(${curveScale})`;
        }
        if (heroCaptionRef.current) {
          heroCaptionRef.current.style.opacity = String(
            p < 0.25 ? Math.max(0.25, 1 - p * 3.4) : p > 0.72 ? Math.min(1, (p - 0.72) * 3.5) : 0
          );
        }
      };

      // Set exact Joby initial curved resting state immediately
      applyHeroPose(0);

      if (heroWrapRef.current) {
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => applyHeroPose(proxy.p),
          scrollTrigger: {
            trigger: heroWrapRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
          },
        });
      }

      // 2. Scroll-Opacity Word-by-Word Reveal (Joby Section 1 style)
      if (wordRevealRef.current) {
        const words = wordRevealRef.current.querySelectorAll('.reveal-word');
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: wordRevealRef.current,
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: 0.4,
            },
          }
        );
      }

      // 3. Opposing Double-Track Horizontal Scrubbed Ribbons
      if (tickerRef.current) {
        gsap.fromTo(
          tickerRef.current,
          { xPercent: 0 },
          {
            xPercent: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: tickerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );
      }
      if (tickerAltRef.current) {
        gsap.fromTo(
          tickerAltRef.current,
          { xPercent: -18 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: tickerAltRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          }
        );
      }

      return () => {
        split?.revert();
      };
    },
    { scope: pageRootRef }
  );

  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.id === selectedTrackId) ?? LIVE_PROJECT_TRACKS[0];
  const filteredInitiatives =
    initFilter === 'all' ? INITIATIVES : INITIATIVES.filter((i) => i.category === initFilter);

  return (
    <div ref={pageRootRef} className="pb-12">
      {/* =========================================================
          A. JOBY-INSPIRED CURVED HERO DROP + STUDIO MICROPHONE
         ========================================================= */}
      <section ref={heroWrapRef} className="relative min-h-[210vh] bg-[#4338ca]">
        <div
          ref={heroCardRef}
          className="sticky top-0 z-10 h-screen bg-[var(--bg-primary)] overflow-hidden flex items-center will-change-transform"
        >
          <Suspense fallback={null}>
            <HeroStageAudit3D theme={theme} dropProgressRef={dropProgressRef} />
          </Suspense>

          {/* Architectural left scrim for effortless reading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[62%]"
            style={{
              background:
                theme === 'daylight'
                  ? 'linear-gradient(90deg, rgba(245,242,234,0.97) 0%, rgba(245,242,234,0.88) 58%, rgba(245,242,234,0) 100%)'
                  : 'linear-gradient(90deg, rgba(7,9,16,0.97) 0%, rgba(7,9,16,0.86) 58%, rgba(7,9,16,0) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 xl:pl-[256px] pt-28 sm:pt-32 pb-16 sm:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 max-w-[490px]">
              <div className="inline-block px-3.5 py-1 rounded-full border iu-hairline bg-[var(--bg-elevated)] text-[10px] sm:text-[11px] font-mono-tech font-semibold tracking-wider text-[var(--accent-violet)]">
                GLOBAL &amp; PAN-INDIA • 6,000+ MEMBERS • 45+ CAMPUSES
              </div>

              <h1
                ref={heroTitleRef}
                className="font-display text-[1.6rem] sm:text-[2.1rem] xl:text-[2.38rem] font-extrabold leading-[1.08] tracking-[-0.03em]"
              >
                YOU DON&apos;T HAVE TO BE{' '}
                <span className="underline decoration-[var(--accent-violet)] decoration-4 underline-offset-4 sm:underline-offset-8">
                  GREAT TO START,
                </span>{' '}
                BUT YOU HAVE TO{' '}
                <span className="underline decoration-[var(--accent-green)] decoration-4 underline-offset-4 sm:underline-offset-8">
                  START TO BE GREAT.
                </span>
              </h1>

              <p className="text-xs sm:text-sm xl:text-base text-[var(--text-secondary)] leading-relaxed max-w-md">
                Free speaking labs, high-stakes debates, live startup sprints, and ambitious student
                circles across India and worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('matchmaker')}
                  className="px-5 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs sm:text-sm font-display font-bold tracking-wide hover:opacity-90 transition-opacity"
                >
                  Find Your Circle
                </button>
                <a
                  href={EXTERNAL_LINKS.whatsappGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-full bg-[#16a34a] text-white text-xs sm:text-sm font-display font-bold tracking-wide hover:opacity-90 transition-opacity"
                >
                  Join Official WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 hidden sm:block">
              <HeroPromptSlider />
            </div>
          </div>

          {/* GPU SVG Bottom Corner Masks -> crisp Joby 10.25vw rounded bottom curve */}
          <svg
            ref={leftCornerRef}
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ transformOrigin: 'bottom left' }}
            className="pointer-events-none absolute bottom-0 left-0 z-20 w-16 h-16 sm:w-[10.25vw] sm:h-[10.25vw] max-w-[144px] max-h-[144px] will-change-transform"
          >
            <path d="M 0 0 L 0 100 L 100 100 A 100 100 0 0 1 0 0 Z" fill="#4338ca" />
          </svg>
          <svg
            ref={rightCornerRef}
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ transformOrigin: 'bottom right' }}
            className="pointer-events-none absolute bottom-0 right-0 z-20 w-16 h-16 sm:w-[10.25vw] sm:h-[10.25vw] max-w-[144px] max-h-[144px] will-change-transform"
          >
            <path d="M 100 0 L 100 100 L 0 100 A 100 100 0 0 0 100 0 Z" fill="#4338ca" />
          </svg>
        </div>

        {/* Fixed bottom band caption revealed beneath Hero Curve (like Joby's "The future of aviation...") */}
        <div
          ref={heroCaptionRef}
          className="pointer-events-none sticky bottom-3.5 sm:bottom-5 z-0 text-center px-3 font-mono-tech text-[9.5px] sm:text-xs tracking-[0.14em] sm:tracking-[0.22em] text-[#f5f4df] whitespace-nowrap"
        >
          CONQUER STAGE FEAR • BUILD IN PUBLIC • LEAD ON CAMPUS
        </div>
      </section>

      {/* =========================================================
          B. SIGNATURE #4338CA ARCH BRIDGE -> EDITORIAL WORD REVEAL
         ========================================================= */}
      <section className="relative bg-[#4338ca] text-[#f5f4df] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:pl-[256px] text-center space-y-10">
          <div data-parallax="-20" className="font-mono-tech text-xs tracking-[0.2em] text-[#f5f4df]/75">
            THE STUDENT STAGE FOR DOERS
          </div>
          <div
            ref={wordRevealRef}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-[-0.03em]"
          >
            {REVEAL_STATEMENT_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="reveal-word inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </div>

          <div
            data-parallax="24"
            className="pt-4 grid grid-cols-3 gap-4 max-w-2xl mx-auto border-t border-white/20"
          >
            {STATS_ITEMS.slice(0, 3).map((stat) => (
              <div key={stat.label} className="pt-6">
                <div className="font-display text-2xl sm:text-4xl font-extrabold">{stat.value}</div>
                <div className="font-mono-tech text-[10px] sm:text-xs text-[#f5f4df]/75 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inverted Curved Transition Arch into Main Canvas */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="pointer-events-none block absolute bottom-0 left-0 w-full h-12 sm:h-20"
        >
          <path
            d="M0,80 Q720,0 1440,80 L1440,80 L0,80 Z"
            fill="var(--bg-primary)"
          />
        </svg>
      </section>

      {/* =========================================================
          C. PARALLAX 3-PILLAR STAGE SHOWCASE (01 / 02 / 03)
         ========================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:pl-[256px] pt-24 sm:pt-32 pb-16 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div data-parallax="18" className="space-y-2">
            <span className="font-mono-tech text-xs text-[var(--accent-violet)]">
              THREE CORE HABITS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em]">
              LEARN BY STEPPING UP
            </h2>
          </div>
          <p data-parallax="-12" className="text-sm text-[var(--text-secondary)] max-w-sm">
            Zero theory fluff. Pick your stage and build momentum in 30 seconds a day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('booth')}
            data-parallax="24"
            className="iu-card iu-card-interactive rounded-3xl p-8 text-left space-y-6 group"
          >
            <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--text-muted)]">
              <span>01</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold">Speak Booth</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                30-second recorded speaking sprints &amp; voice pacing feedback.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('streak')}
            data-parallax="48"
            className="iu-card iu-card-interactive rounded-3xl p-8 text-left space-y-6 group"
          >
            <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--accent-amber)]">
              <span>02</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold">Streak Arena</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Daily stage reps, debate streaks &amp; national recognition tiers.
              </p>
            </div>
          </button>

          <a
            href="#home-live-projects-section"
            data-parallax="104"
            className="iu-card iu-card-interactive rounded-3xl p-8 text-left space-y-6 group block"
          >
            <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--accent-green)]">
              <span>03</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold">Live Projects</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Real startup, finance &amp; impact execution alongside top campuses.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* =========================================================
          D. DUAL COUNTER-SCRUBBED KINETIC PARALLAX RIBBONS
         ========================================================= */}
      <div className="border-y iu-hairline py-6 overflow-hidden select-none my-8 space-y-2">
        <div
          ref={tickerRef}
          className="flex whitespace-nowrap gap-10 font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.02em] text-[var(--text-muted)] will-change-transform"
        >
          <span>PUBLIC SPEAKING</span>
          <span className="text-[var(--accent-violet)]">•</span>
          <span>PARLIAMENTARY DEBATE</span>
          <span className="text-[var(--accent-green)]">•</span>
          <span>LIVE INDUSTRY SPRINTS</span>
          <span className="text-[var(--accent-amber)]">•</span>
          <span>STARTUP LAUNCHPAD</span>
          <span className="text-[var(--accent-violet)]">•</span>
          <span>45+ CAMPUSES</span>
          <span className="text-[var(--accent-green)]">•</span>
          <span>PUBLIC SPEAKING</span>
        </div>
        <div
          ref={tickerAltRef}
          className="flex whitespace-nowrap gap-10 font-mono-tech text-xs sm:text-sm tracking-[0.22em] text-[var(--accent-violet)]/80 will-change-transform"
        >
          <span>FLUENCY LABS</span>
          <span>//</span>
          <span>MOCK PRESS</span>
          <span>//</span>
          <span>MYSTERY AUDITS</span>
          <span>//</span>
          <span>CONNECT CIRCLES</span>
          <span>//</span>
          <span>INTERACTUP INTERNATIONAL</span>
          <span>//</span>
          <span>WEIRDO THEATRE</span>
          <span>//</span>
          <span>MIND NUTRIENTS</span>
        </div>
      </div>

      {/* =========================================================
          E. COMPETITIONS SPOTLIGHT + LIVE TRACKS / GLOBE PARALLAX
         ========================================================= */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:pl-[256px] space-y-32 pt-20 overflow-hidden">
        {/* Competitions Split */}
        <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div
            aria-hidden="true"
            data-parallax="-70"
            data-parallax-x="40"
            className="pointer-events-none hidden lg:block absolute -top-12 right-8 font-display font-extrabold text-[8.5rem] leading-none text-[var(--text-primary)]/[0.04] select-none"
          >
            01
          </div>
          <div data-parallax="-26" className="lg:col-span-5 space-y-6">
            <span className="font-mono-tech text-xs text-[var(--accent-amber)]">
              ACTIVE COMPETITIONS
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.04]">
              DON&apos;T JUST WATCH. JUMP IN!
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-md">
              Pitch ideas, argue policy, and solve live case challenges on Unstop with free peer
              prep.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenCompetitions}
                className="px-6 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90"
              >
                View All List
              </button>
              <button
                type="button"
                onClick={() => onNavigate('impact')}
                className="px-5 py-3 rounded-full border iu-hairline text-xs font-display font-bold hover:border-[var(--border-strong)]"
              >
                🌟 Our Impact
              </button>
            </div>
          </div>

          <div data-parallax="38" data-parallax-scale="1" className="lg:col-span-7">
            <FeaturedEventCard />
          </div>
        </section>

        {/* Live Sprints + Pan-India Reach Globe */}
        <section
          id="home-live-projects-section"
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div
            aria-hidden="true"
            data-parallax="-60"
            data-parallax-x="-36"
            className="pointer-events-none hidden lg:block absolute -top-12 left-0 font-display font-extrabold text-[8.5rem] leading-none text-[var(--text-primary)]/[0.04] select-none"
          >
            02
          </div>
          <div data-parallax="-20" className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="font-mono-tech text-xs text-[var(--accent-green)]">
                LIVE EXECUTION SPRINTS
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
                REAL PROJECTS BEYOND TEXTBOOKS
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {LIVE_PROJECT_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`px-4 py-2 rounded-full text-xs font-display font-bold border transition-colors ${
                    selectedTrackId === track.id
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {track.buttonLabel}
                </button>
              ))}
            </div>

            <div className="iu-card rounded-2xl p-6 space-y-4">
              <div className="font-mono-tech text-[11px] text-[var(--accent-green)]">
                {activeTrack.previewBadge}
              </div>
              <div className="font-display font-bold text-lg">{activeTrack.previewTitle}</div>
              <p className="text-sm text-[var(--text-secondary)]">
                {activeTrack.previewDescription}
              </p>
              <button
                type="button"
                onClick={() => onOpenCollaborate(activeTrack.previewTitle)}
                className="inline-flex items-center gap-2 text-xs font-display font-bold text-[var(--accent-violet)] hover:underline"
              >
                <span>Join This Track</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            data-parallax="36"
            data-parallax-scale="1"
            className="lg:col-span-6 rounded-3xl bg-[#0b0f1b] text-[#f8fafc] p-8 sm:p-10 space-y-6 border border-white/10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[11px] text-emerald-400">PAN-INDIA PULSE</div>
                <div className="font-display text-2xl font-extrabold mt-1">
                  Delhi NCR • Mumbai • Bengaluru • Global
                </div>
              </div>
            </div>

            <Suspense fallback={<div className="w-[270px] h-[270px] mx-auto" />}>
              <GlobalPulseGlobe focusCityName={focusCity} theme="midnight" />
            </Suspense>

            <div className="flex flex-wrap justify-center gap-2">
              {HUB_CITIES.map((city) => (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => setFocusCity(city.name)}
                  className={`px-3 py-1 rounded-full text-xs font-mono-tech border transition-colors ${
                    focusCity === city.name
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                      : 'border-white/15 text-slate-300 hover:border-white/40'
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            F. AIRY 13-ECOSYSTEM INDEX (CLEAN ACCORDION CARDS)
           ========================================================= */}
        <section
          id="home-initiatives-section"
          className="relative space-y-10"
        >
          <div
            aria-hidden="true"
            data-parallax="-55"
            data-parallax-x="45"
            className="pointer-events-none hidden lg:block absolute -top-10 right-0 font-display font-extrabold text-[8.5rem] leading-none text-[var(--text-primary)]/[0.04] select-none"
          >
            03
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div data-parallax="-22" className="space-y-2 max-w-xl">
              <div className="font-mono-tech text-xs text-[var(--accent-violet)]">
                13 SPECIALIZED ECOSYSTEMS
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em]">
                EVERYTHING UNDER ONE ROOF
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'all', label: 'All (13)' },
                  { key: 'soft', label: '🎙️ Stage' },
                  { key: 'hard', label: '📊 Careers' },
                  { key: 'startups', label: '🚀 Startups' },
                  { key: 'wellness', label: '🤍 Global' },
                ] as { key: InitiativeCategory; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setInitFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs font-display font-bold border transition-colors ${
                    initFilter === tab.key
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div data-parallax="18" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {filteredInitiatives.map((item) => {
              const isOpen = expandedInitId === item.id;
              return (
                <div key={item.id} className="iu-card rounded-2xl overflow-hidden self-start">
                  <button
                    type="button"
                    onClick={() => setExpandedInitId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left hover:bg-[var(--bg-surface)] transition-colors duration-200 ease-in-out"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="font-mono-tech text-[10px] text-[var(--accent-violet)]">
                        {item.kicker}
                      </div>
                      <div className="font-display text-base sm:text-lg font-extrabold truncate">
                        {item.title}
                      </div>
                    </div>
                    {isOpen ? (
                      <Minus className="w-4 h-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 ease-in-out" />
                    ) : (
                      <Plus className="w-4 h-4 shrink-0 text-[var(--text-muted)] transition-transform duration-300 ease-in-out" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="drawer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.42, 0, 0.58, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-3 space-y-3 border-t iu-hairline">
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            {item.description}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenCollaborate(item.title)}
                            className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[var(--accent-violet)] hover:underline"
                          >
                            <span>Explore / Apply</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================
            G. CAMPUS CHAPTERS + CONCISE FAQ ACCORDION
           ========================================================= */}
        <section
          id="home-campus-collab-section"
          data-parallax="26"
          data-parallax-scale="1"
          className="rounded-3xl border iu-hairline bg-[var(--bg-elevated)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono-tech text-xs text-[var(--accent-violet)]">
              COLLEGE PARTNERSHIPS
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.02em]">
              Launch an InteractUp Chapter on Your Campus
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Bring debates, live startup projects, and national student visibility straight to your
              college.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenCollaborate('🏛️ College Collaboration / Campus Chapter')}
              className="px-6 py-3.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90"
            >
              Open a College Collab
            </button>
            <button
              type="button"
              onClick={() => onNavigate('committee-benefits')}
              className="px-5 py-3.5 rounded-full border iu-hairline text-xs font-display font-bold hover:border-[var(--border-strong)]"
            >
              See 7 Benefits →
            </button>
          </div>
        </section>

        <section id="home-public-speaking-faq" className="space-y-6 max-w-4xl mx-auto">
          <div data-parallax="-18" className="text-center space-y-2">
            <div className="font-mono-tech text-xs text-[var(--accent-violet)]">QUICK ANSWERS</div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold">
              COMMONLY ASKED QUESTIONS
            </h2>
          </div>

          <div data-parallax="16" className="divide-y iu-hairline border-y iu-hairline">
            {PUBLIC_SPEAKING_FAQS.map((faq, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base hover:text-[var(--accent-violet)] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ease-in-out ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="faq-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.42, 0, 0.58, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
