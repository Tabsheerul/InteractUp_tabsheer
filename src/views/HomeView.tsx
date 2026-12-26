import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import SplitType from 'split-type';
import { ArrowUpRight, Award, Briefcase, ChevronDown, ChevronLeft, ChevronRight, Landmark, Mic, Shuffle, Timer, RotateCcw, Sparkles } from 'lucide-react';
import {
  CompetitionStatusBadge,
  IndiaTricolorMark,
  VectorIcon,
  type IconToken,
} from '../components/chrome/VectorIcons';
import { gsap } from '../lib/gsap';
import { useGSAP } from '@gsap/react';
import { useScrollParallax } from '../lib/useScrollParallax';
import {
  APPLICATION_PORTAL,
  CAMPUS_BENEFITS,
  COMPETITIONS,
  EXTERNAL_LINKS,
  HERO_ROTATING_SLIDES,
  HUB_CITIES,
  INITIATIVES,
  LIVE_PROJECT_TRACKS,
  PUBLIC_SPEAKING_FAQS,
  STATS_ITEMS,
  WORK_PROMISE_CARDS,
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
  'A 100% free global public speaking & leadership community built for students across every discipline to conquer stage fear and execute live industry projects.'.split(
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
    <div className="iu-glass rounded-2xl p-4 sm:p-5 space-y-3 max-w-[430px] ml-auto">
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border iu-hairline bg-[#090d18]">
        <img
          src={heroSlide.image}
          alt={heroSlide.title}
          className="w-full h-full object-cover object-[50%_18%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono-tech text-emerald-300">
          <span>6,000+ Community Members</span>
          <div className="flex items-center gap-1.5">
            {HERO_ROTATING_SLIDES.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setHeroSlideIdx(idx)}
                className={`h-1.5 rounded-full cursor-pointer transition-all ${
                  idx === heroSlideIdx ? 'w-5 bg-emerald-400' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-1">
        <div className="font-display font-bold text-sm sm:text-base flex items-center gap-2">
          <VectorIcon name={heroSlide.icon} className="w-4 h-4 text-[var(--accent-violet)] shrink-0" />
          <span>{heroSlide.title}</span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          {heroSlide.subtitle}
        </p>
      </div>
    </div>
  );
}

function FeaturedEventCard() {
  const [featuredEventIdx, setFeaturedEventIdx] = useState(0);

  useEffect(() => {
    const t = window.setInterval(
      () => setFeaturedEventIdx((i) => (i + 1) % COMPETITIONS.length),
      5200
    );
    return () => window.clearInterval(t);
  }, []);

  const featuredEvent = COMPETITIONS[featuredEventIdx] ?? COMPETITIONS[0];
  return (
    <div className="iu-card rounded-3xl p-7 sm:p-10 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-block px-3 py-1 rounded-full border iu-hairline text-[11px] font-mono-tech text-[var(--accent-green)]">
          <CompetitionStatusBadge status={featuredEvent.status} isHot={featuredEvent.isHot} />
        </span>
        <div className="flex items-center gap-1.5">
          {COMPETITIONS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              aria-label={`Competition ${idx + 1}`}
              onClick={() => setFeaturedEventIdx(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === featuredEventIdx ? 'w-5 bg-[var(--accent-violet)]' : 'w-1.5 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>
      </div>
      <h3 className="font-editorial text-2xl sm:text-4xl leading-tight">{featuredEvent.title}</h3>
      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-4">
        {featuredEvent.details}
      </p>
      <div className="pt-2">
        <a
          href={featuredEvent.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90 transition-opacity"
        >
          <span>Apply Now &amp; Register</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

const GENZ_PROMPT_DECKS: {
  id: string;
  label: string;
  icon: IconToken;
  prompts: string[];
}[] = [
  {
    id: 'hottake',
    label: 'Hot Take Debate',
    icon: 'flame',
    prompts: [
      'Should AI coding & writing tools be allowed in college exams—or do they dull original thinking?',
      'Are campus grades losing weight compared to building real public projects in college?',
      'Should first-year students optimize for clubs & speaking before chasing corporate internships?',
      'Unpopular opinion: Listening calmly wins more debates than speaking loudly.',
    ],
  },
  {
    id: 'pitch',
    label: '30s Startup Pitch',
    icon: 'rocket',
    prompts: [
      'Pitch a late-night campus peer tutoring app to an impatient seed investor in 30 seconds.',
      'Your micro-brand got 10k reels views but zero sales—pitch your turnaround plan right now.',
      'Explain why an ordinary college problem deserves a national startup.',
      'Turn your favorite hostel frustration into a venture idea in three crisp sentences.',
    ],
  },
  {
    id: 'curveball',
    label: 'Panel Curveball',
    icon: 'briefcase',
    prompts: [
      'An interviewer interrupts you mid-answer: "Everyone says that. Give me your real story." Go.',
      'Defend your biggest failure from last semester as your best leadership lesson.',
      'A teammate freezes on stage during a live pitch—smoothly bridge the mic in 20 seconds.',
      'Convince a skeptical dean why students across Engineering, Medical, Law & Arts need one speaking club.',
    ],
  },
  {
    id: 'openmic',
    label: 'Campus Open Mic',
    icon: 'mic',
    prompts: [
      'The moment I walked onto a stage scared—and what happened right after I spoke.',
      'One city or campus memory that completely rewired how you talk to strangers.',
      'What a 10-minute conversation with a random peer taught you that no textbook covered.',
      'Tell the room one ambitious goal you refuse to downplay anymore.',
    ],
  },
];

const GENZ_VIBE_POLLS = [
  {
    id: 'stage-vs-script',
    question: 'Fastest cheat-code to beat stage fear?',
    options: [
      { key: 'a', label: 'Raw 60s weekend extempore', baseVotes: 142 },
      { key: 'b', label: 'Mirror rehearsing 10 times', baseVotes: 64 },
    ],
  },
  {
    id: 'linkedin-signal',
    question: 'What actually gets replies from seniors & founders?',
    options: [
      { key: 'a', label: 'Proof of work + real curiosity', baseVotes: 189 },
      { key: 'b', label: 'Formal copy-paste templates', baseVotes: 38 },
    ],
  },
  {
    id: 'weekend-energy',
    question: 'Pick your ideal Saturday cohort room:',
    options: [
      { key: 'a', label: 'Spicy debate + chai meetup', baseVotes: 164 },
      { key: 'b', label: 'Live startup roast & pitch', baseVotes: 118 },
    ],
  },
];

function GenZStageLounge({ onOpenBooth }: { onOpenBooth: () => void }) {
  const [deckIdx, setDeckIdx] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [seconds, setSeconds] = useState(30);
  const [timerActive, setTimerActive] = useState(false);
  const [votes, setVotes] = useState<Record<string, 'a' | 'b'>>(() => {
    try {
      const saved = window.localStorage.getItem('interactup_genz_polls_v1');
      return saved ? (JSON.parse(saved) as Record<string, 'a' | 'b'>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    if (!timerActive) return;
    if (seconds <= 0) {
      setTimerActive(false);
      return;
    }
    const id = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerActive, seconds]);

  const deck = GENZ_PROMPT_DECKS[deckIdx];
  const currentPrompt = deck.prompts[promptIdx % deck.prompts.length];

  const spinPrompt = () => {
    setTimerActive(false);
    setSeconds(30);
    setPromptIdx((i) => (i + 1) % deck.prompts.length);
  };

  const castVote = (pollId: string, option: 'a' | 'b') => {
    setVotes((prev) => {
      const next = { ...prev, [pollId]: option };
      try {
        window.localStorage.setItem('interactup_genz_polls_v1', JSON.stringify(next));
      } catch {
        // Ignore private browsing quota errors
      }
      return next;
    });
  };

  const launchBoothWithPrompt = () => {
    try {
      window.sessionStorage.setItem('interactup_booth_prompt', currentPrompt);
    } catch {
      // Ignore storage failures
    }
    onOpenBooth();
  };

  return (
    <section id="home-genz-lounge" className="relative space-y-8">
      <div
        aria-hidden="true"
        data-parallax="-55"
        data-parallax-x="-32"
        className="pointer-events-none hidden lg:block absolute -top-10 left-0 font-display font-extrabold text-[8.5rem] leading-none text-[var(--text-primary)]/[0.04] select-none"
      >
        04
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent-green)]">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>INTERACTIVE STAGE WARMUP • FOR STUDENTS &amp; GEN-Z BUILDERS</span>
          </div>
          <h2 className="font-display text-[1.42rem] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em]">
            SPIN A STAGE PROMPT. CHECK THE VIBE.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Warm up before joining a weekend debate or fluency batch: draw an impromptu prompt,
            beat the 30-second countdown, or vote on what campus creators actually care about.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Prompt Roulette + Live 30s Mini Timer */}
        <div
          data-parallax="18"
          className="lg:col-span-7 iu-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 border-[var(--accent-violet)]/35"
        >
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {GENZ_PROMPT_DECKS.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setDeckIdx(idx);
                    setPromptIdx(0);
                    setTimerActive(false);
                    setSeconds(30);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-display font-bold border cursor-pointer transition-colors ${
                    deckIdx === idx
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <VectorIcon name={d.icon} className="w-3.5 h-3.5 shrink-0" />
                  <span>{d.label}</span>
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-[var(--bg-subtle)] border iu-hairline p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px] text-[var(--text-muted)]">
                <span>
                  PROMPT {promptIdx + 1} / {deck.prompts.length}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border iu-hairline font-bold tabular-nums ${
                    timerActive
                      ? 'text-[var(--accent-amber)] border-[var(--accent-amber)]/50'
                      : 'text-[var(--accent-green)]'
                  }`}
                >
                  {String(seconds).padStart(2, '0')}s
                </span>
              </div>

              <div className="font-editorial text-xl sm:text-2xl leading-snug text-[var(--text-primary)] min-h-[72px]">
                &ldquo;{currentPrompt}&rdquo;
              </div>

              <div className="h-1.5 w-full rounded-full bg-black/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent-violet)] to-[var(--accent-green)] transition-all duration-300"
                  style={{ width: `${(seconds / 30) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={spinPrompt}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border iu-hairline bg-[var(--bg-elevated)] text-xs font-display font-bold cursor-pointer hover:border-[var(--border-strong)]"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Spin Prompt</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (seconds <= 0) setSeconds(30);
                setTimerActive((v) => !v);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--accent-violet)] text-white text-xs font-display font-bold cursor-pointer hover:opacity-90"
            >
              <Timer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{timerActive ? 'Pause 30s' : seconds <= 0 ? 'Restart 30s' : 'Start 30s Drill'}</span>
            </button>
            {seconds < 30 && (
              <button
                type="button"
                aria-label="Reset 30s timer"
                onClick={() => {
                  setTimerActive(false);
                  setSeconds(30);
                }}
                className="p-2.5 rounded-full border iu-hairline cursor-pointer hover:border-[var(--border-strong)]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={launchBoothWithPrompt}
              className="ml-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold cursor-pointer hover:opacity-90"
            >
              <span>Practice in Speak Booth</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Campus Vibe Polls */}
        <div data-parallax="-14" className="lg:col-span-5 flex flex-col justify-between gap-4">
          {GENZ_VIBE_POLLS.map((poll) => {
            const chosen = votes[poll.id];
            const totalA = poll.options[0].baseVotes + (chosen === 'a' ? 1 : 0);
            const totalB = poll.options[1].baseVotes + (chosen === 'b' ? 1 : 0);
            const total = totalA + totalB;
            const pctA = Math.round((totalA / total) * 100);
            const pctB = 100 - pctA;

            return (
              <div key={poll.id} className="iu-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-display font-bold text-sm">{poll.question}</div>
                  {chosen && (
                    <span className="font-mono-tech text-[10px] text-[var(--accent-green)] shrink-0">
                      {total} votes
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {poll.options.map((opt) => {
                    const pct = opt.key === 'a' ? pctA : pctB;
                    const isSelected = chosen === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => castVote(poll.id, opt.key as 'a' | 'b')}
                        className={`relative w-full text-left rounded-xl border px-3.5 py-2.5 overflow-hidden cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-[var(--accent-violet)]'
                            : 'iu-hairline hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {chosen && (
                          <span
                            aria-hidden="true"
                            className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                              isSelected ? 'bg-[var(--accent-violet)]/20' : 'bg-[var(--bg-subtle)]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-between gap-3 text-xs">
                          <span className={isSelected ? 'font-bold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>
                            {opt.label}
                          </span>
                          {chosen && (
                            <span className="font-mono-tech font-bold text-[11px] tabular-nums">
                              {pct}%
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeView({
  theme,
  onNavigate,
  onOpenCompetitions,
  onOpenCollaborate,
}: HomeViewProps) {
  const pageRootRef = useRef<HTMLDivElement>(null);
  const heroWrapRef = useRef<HTMLElement>(null);
  const curveArchRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const wordRevealRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const tickerAltRef = useRef<HTMLDivElement>(null);
  const dropProgressRef = useRef<number>(0);

  const [selectedTrackId, setSelectedTrackId] = useState(LIVE_PROJECT_TRACKS[0].id);
  const [focusCity, setFocusCity] = useState(HUB_CITIES[0].name);
  const [initFilter, setInitFilter] = useState<InitiativeCategory>('all');
  const [benefitIdx, setBenefitIdx] = useState(0);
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

      // Direct smooth scroll animation without pinning or trapping scroll
      if (heroWrapRef.current) {
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => {
            dropProgressRef.current = proxy.p;
          },
          scrollTrigger: {
            trigger: heroWrapRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      }

      if (curveArchRef.current && heroWrapRef.current) {
        gsap.fromTo(
          curveArchRef.current,
          { scale: 1, y: 0 },
          {
            scale: 0.985,
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: heroWrapRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.45,
            },
          }
        );
      }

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
  const activeBenefit = CAMPUS_BENEFITS[benefitIdx] ?? CAMPUS_BENEFITS[0];

  return (
    <div ref={pageRootRef} className="pb-12">
      {/* =========================================================
          A. SWEEPING BOTTOM-CURVED HERO STAGE + ROYAL INDIGO BAR (JOBY SILHOUETTE)
         ========================================================= */}
      <section ref={heroWrapRef} className="relative bg-[#4338ca] flex flex-col">
        <div
          ref={curveArchRef}
          className="relative bg-[var(--bg-primary)] rounded-b-[48px] sm:rounded-b-[76px] lg:rounded-b-[108px] shadow-[0_24px_60px_rgba(10,12,28,0.2)] overflow-hidden min-h-[calc(100vh-74px)] sm:min-h-[calc(100vh-84px)] flex items-center pt-20 sm:pt-24 pb-10 sm:pb-12 will-change-transform"
        >
          <Suspense fallback={null}>
            <HeroStageAudit3D theme={theme} dropProgressRef={dropProgressRef} />
          </Suspense>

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

          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 xl:pl-[256px] py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-4 max-w-[530px]">
              <div className="inline-block px-3 py-1 rounded-full border iu-hairline bg-[var(--bg-elevated)] text-[10px] font-mono-tech font-semibold tracking-wider text-[var(--accent-violet)]">
                GLOBAL &amp; PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES
              </div>

              <h1
                ref={heroTitleRef}
                className="font-display text-[1.5rem] sm:text-[1.95rem] xl:text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.03em]"
              >
                YOU DON&apos;T HAVE TO BE{' '}
                <span className="underline decoration-[var(--accent-violet)] decoration-4 underline-offset-4">
                  GREAT TO START,
                </span>{' '}
                BUT YOU HAVE TO{' '}
                <span className="underline decoration-[var(--accent-green)] decoration-4 underline-offset-4">
                  START TO BE GREAT.
                </span>
              </h1>

              <p className="text-xs sm:text-[13px] xl:text-sm text-[var(--text-secondary)] leading-relaxed">
                A 100% free global public speaking &amp; leadership community built for students
                across every discipline (Engineering, Medical, Law, Management, Commerce, Arts &amp;
                Sciences), working professionals, and founders to conquer stage fear, master
                impromptu speaking and debates, execute live industry projects, and connect
                worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => onNavigate('matchmaker')}
                  className="px-4 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold tracking-wide cursor-pointer hover:opacity-90 transition-opacity"
                >
                  Find Your Circle
                </button>
                <a
                  href={EXTERNAL_LINKS.whatsappGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-[#16a34a] text-white text-xs font-display font-bold tracking-wide hover:opacity-90 transition-opacity"
                >
                  Join Official WhatsApp
                </a>
                <a
                  href={EXTERNAL_LINKS.linkedinCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full border iu-hairline bg-[var(--bg-elevated)] text-xs font-display font-bold tracking-wide hover:border-[var(--border-strong)]"
                >
                  Follow on LinkedIn
                </a>
              </div>

              {/* Verbatim 3-Column Audience Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 border-t iu-hairline pt-2.5 gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('booth')}
                  className="text-left cursor-pointer hover:text-[var(--accent-violet)] transition-colors"
                >
                  <div className="font-display font-bold text-[11px] inline-flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
                    <span>For Students</span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    Free Clubs &amp; Debates
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('immersion')}
                  className="text-left cursor-pointer hover:text-[var(--accent-violet)] transition-colors"
                >
                  <div className="font-display font-bold text-[11px] inline-flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
                    <span>For Colleges</span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">Campus Chapters</div>
                </button>
                <a
                  href="#home-live-projects-section"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('home-live-projects-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-left block hover:text-[var(--accent-violet)] transition-colors"
                >
                  <div className="font-display font-bold text-[11px] inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
                    <span>Live Projects</span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">Pan-India Execution</div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 hidden sm:block">
              <HeroPromptSlider />
            </div>
          </div>
        </div>

        {/* Clean Unclipped Royal Indigo Footer Strip Beneath Rounded Hero */}
        <div className="bg-[#4338ca] text-[#f5f4df] py-5 sm:py-6 px-4 text-center">
          <div className="font-mono-tech text-[9.5px] sm:text-xs tracking-[0.16em] sm:tracking-[0.22em]">
            CONQUER STAGE FEAR • BUILD IN PUBLIC • LEAD ON CAMPUS
          </div>
        </div>
      </section>

      {/* =========================================================
          B. SIGNATURE #4338CA ARCH BRIDGE -> ALL 8 VERBATIM STATS
         ========================================================= */}
      <section className="relative bg-[#4338ca] text-[#f5f4df] pt-16 sm:pt-24 pb-28 sm:pb-36 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:pl-[256px] text-center space-y-10">
          <div data-parallax="-20" className="font-mono-tech text-xs tracking-[0.2em] text-[#f5f4df]/80">
            OUR WORK PROMISE • GLOBAL &amp; PAN-INDIA ECOSYSTEM
          </div>
          <div
            ref={wordRevealRef}
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] tracking-[-0.03em] max-w-4xl mx-auto"
          >
            {REVEAL_STATEMENT_WORDS.map((word, idx) => (
              <span key={`${word}-${idx}`} className="reveal-word inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </div>

          <div
            data-parallax="24"
            className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 border-t border-white/20 text-left sm:text-center"
          >
            {STATS_ITEMS.map((stat) => (
              <div key={stat.label} className="pt-2 space-y-1">
                <div className="font-display text-base sm:text-xl md:text-2xl font-extrabold leading-tight">
                  {stat.value}
                </div>
                <div className="font-mono-tech text-[11px] text-[#f5f4df]/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="pointer-events-none block absolute bottom-0 left-0 w-full h-12 sm:h-20"
        >
          <path d="M0,80 Q720,0 1440,80 L1440,80 L0,80 Z" fill="var(--bg-primary)" />
        </svg>
      </section>

      {/* =========================================================
          C. OUR WORK PROMISE — DEVELOPMENT & HAPPINESS (ALL 3 CARDS)
         ========================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:pl-[256px] pt-24 sm:pt-32 pb-16 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div data-parallax="-18" className="space-y-2">
            <span className="font-mono-tech text-xs text-[var(--accent-violet)]">
              OUR WORK PROMISE
            </span>
            <h2 className="font-display text-[1.42rem] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em]">
              DEVELOPMENT &amp; HAPPINESS
            </h2>
          </div>
          <p data-parallax="14" className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
            Dedicated pathways built to accelerate career readiness, real-world execution, and
            authentic growth for every member.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {WORK_PROMISE_CARDS.map((card, idx) => (
            <div
              key={card.badge}
              data-parallax={24 + idx * 24}
              className="iu-card rounded-3xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px]">
                <span className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-[var(--accent-violet)] font-semibold whitespace-nowrap">
                  {card.badge}
                </span>
                <span className="text-[var(--text-muted)] shrink-0 tabular-nums">0{idx + 1}</span>
              </div>
              <h3 className="font-display text-xl font-extrabold">{card.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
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
          <span>LIVE INDUSTRY PROJECTS</span>
          <span className="text-[var(--accent-amber)]">•</span>
          <span>45+ CAMPUSES</span>
          <span className="text-[var(--accent-violet)]">•</span>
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
          <span>MIND NUTRIENTS</span>
        </div>
      </div>

      {/* =========================================================
          E. COMPETITIONS SPOTLIGHT + LIVE PROJECTS & GLOBE
         ========================================================= */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:pl-[256px] space-y-28 pt-16 overflow-hidden">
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
              Active Competitions
            </span>
            <h2 className="font-display text-[1.42rem] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.04]">
              DON&apos;T JUST WATCH. JUMP IN!
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('impact')}
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border iu-hairline text-xs font-display font-bold hover:border-[var(--border-strong)]"
              >
                <Award className="w-3.5 h-3.5 text-[var(--accent-amber)] shrink-0" aria-hidden="true" />
                <span>Our Impact</span>
              </button>
              <button
                type="button"
                onClick={onOpenCompetitions}
                className="px-6 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90"
              >
                View All List
              </button>
            </div>
          </div>

          <div data-parallax="38" data-parallax-scale="1" className="lg:col-span-7">
            <FeaturedEventCard />
          </div>
        </section>

        {/* Live Projects & Pan-India Reach Globe */}
        <section
          id="home-live-projects-section"
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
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
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 text-[11px] font-mono-tech">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-[var(--accent-green)]">
                  <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>LIVE PROJECTS &amp; REAL-WORLD EXECUTION</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline">
                  <IndiaTricolorMark />
                  <span>Pan-India Reach (45+ Cities)</span>
                </span>
              </div>
              <h2 className="font-display text-[1.42rem] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
                Hands-On Live Projects Beyond Textbooks
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Bridging academics and the real corporate world—our vetted pan-India cohorts of
                multidisciplinary student leaders across all branches execute structured on-ground
                assignments across Indian cities.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenCollaborate('Pan-India Live Project & Field Audits')}
                  className="px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90"
                >
                  Explore Live Project Collaborations →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('committee')}
                  className="px-5 py-2.5 rounded-full border iu-hairline text-xs font-display font-bold hover:border-[var(--border-strong)]"
                >
                  Meet National Committees
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                Past &amp; Active Live Project Tracks • Click any track to preview
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {LIVE_PROJECT_TRACKS.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrackId(track.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-colors ${
                      selectedTrackId === track.id
                        ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                        : 'iu-card iu-hairline hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="font-display font-bold text-xs flex items-center gap-2">
                      <VectorIcon
                        name={track.icon}
                        className={`w-3.5 h-3.5 shrink-0 ${
                          selectedTrackId === track.id
                            ? 'text-[var(--bg-primary)]'
                            : 'text-[var(--accent-violet)]'
                        }`}
                      />
                      <span>{track.buttonLabel}</span>
                    </div>
                    <div
                      className={`text-[11px] mt-1 ${
                        selectedTrackId === track.id
                          ? 'text-[var(--bg-primary)]/75'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {track.buttonSub}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="iu-card rounded-2xl p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent-green)] font-semibold">
                  <VectorIcon
                    name={activeTrack.badgeKind === 'verified' ? 'check-circle' : 'star'}
                    className="w-3.5 h-3.5 shrink-0"
                  />
                  <span>{activeTrack.previewBadge}</span>
                </span>
                <span className="text-[var(--text-muted)]">{activeTrack.previewCohort}</span>
              </div>
              <div className="font-display font-bold text-lg">{activeTrack.previewTitle}</div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeTrack.previewDescription}
              </p>
            </div>
          </div>

          <div
            data-parallax="36"
            data-parallax-scale="1"
            className="lg:col-span-6 rounded-3xl bg-[#0b0f1b] text-[#f8fafc] p-8 sm:p-10 space-y-6 border border-white/10"
          >
            <div>
              <div className="font-mono-tech text-[11px] text-emerald-400 inline-flex items-center gap-2">
                <IndiaTricolorMark />
                <span>PAN-INDIA REACH (45+ CITIES)</span>
              </div>
              <div className="font-display text-2xl font-extrabold mt-1">
                Delhi NCR • Mumbai • Bengaluru • Pune • Kolkata
              </div>
            </div>

            <Suspense fallback={<div className="w-[280px] h-[280px] mx-auto" />}>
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
            F. 13+ SPECIALIZED ECOSYSTEMS WITH ALL REAL IMAGES & VERBATIM COPY
           ========================================================= */}
        <section id="home-initiatives-section" className="relative space-y-10">
          <div
            aria-hidden="true"
            data-parallax="-55"
            data-parallax-x="45"
            className="pointer-events-none hidden lg:block absolute -top-10 right-0 font-display font-extrabold text-[8.5rem] leading-none text-[var(--text-primary)]/[0.04] select-none"
          >
            03
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div data-parallax="-22" className="space-y-2 max-w-2xl">
              <div className="font-mono-tech text-xs text-[var(--accent-violet)]">
                13+ Specialized Ecosystems
              </div>
              <h2 className="font-display text-[1.42rem] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em]">
                EVERYTHING UNDER ONE ROOF
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                From conquering stage fear and financial valuation to live industry projects and
                global exchanges—every initiative is built for holistic growth.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'all', label: 'All Initiatives (13)', icon: 'layers' },
                  { key: 'soft', label: 'Soft Skills & Stage', icon: 'mic' },
                  { key: 'hard', label: 'Hard Skills & Careers', icon: 'bar-chart' },
                  { key: 'startups', label: 'Execution & Startups', icon: 'rocket' },
                  { key: 'wellness', label: 'Wellness & Global', icon: 'heart' },
                ] as { key: InitiativeCategory; label: string; icon: IconToken }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setInitFilter(tab.key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-display font-bold border transition-colors ${
                    initFilter === tab.key
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <VectorIcon name={tab.icon} className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div data-parallax="18" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredInitiatives.map((item) => (
              <div
                key={item.id}
                className="iu-card iu-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#0b0e18] relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_20%]"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <div className="font-mono-tech text-[10px] text-[var(--accent-violet)]">
                      {item.kicker}
                    </div>
                    <h3 className="font-display text-lg font-extrabold">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5">
                  {item.applyUrl ? (
                    <a
                      href={item.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[var(--accent-violet)] hover:underline"
                    >
                      <span>Open Initiative Link</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenCollaborate(item.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[var(--accent-violet)] hover:underline"
                    >
                      <span>Explore Live Projects</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            F2. GEN-Z STAGE LOUNGE — PROMPT ROULETTE & CAMPUS VIBE CHECK
           ========================================================= */}
        <GenZStageLounge onOpenBooth={() => onNavigate('booth')} />

        {/* =========================================================
            G. CAMPUS CHAPTERS & ALL 7 BENEFITS THAT YOU CANNOT IGNORE
           ========================================================= */}
        <section
          id="home-campus-collab-section"
          data-parallax="24"
          className="rounded-3xl border iu-hairline bg-[var(--bg-elevated)] p-8 sm:p-12 space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono-tech text-xs text-[var(--accent-violet)]">
                College &amp; University Partnerships
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.02em]">
                Launch an Official InteractUp College Chapter on Your Campus
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Partner with our National Committees to bring verified campus visibility,
                student-support R&amp;D, live industry projects, curated internships, and
                international delegation pathways directly to students across every academic stream
                on your campus.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => onOpenCollaborate('College Collaboration / Campus Chapter')}
                className="px-6 py-3.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold hover:opacity-90"
              >
                Open a College Collab
              </button>
              <button
                type="button"
                onClick={() => onOpenCollaborate('Pan-India Live Project & Field Audits')}
                className="px-5 py-3.5 rounded-full border iu-hairline text-xs font-display font-bold hover:border-[var(--border-strong)]"
              >
                Brand &amp; Audit Partnerships
              </button>
            </div>
          </div>

          <div className="border-t iu-hairline pt-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-extrabold">
                  Benefits That You Cannot Ignore
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  What partner colleges unlock for students across every discipline, plus ongoing
                  opportunities disclosed directly to official chapters.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono-tech text-xs font-bold text-[var(--accent-violet)] whitespace-nowrap shrink-0">
                  {benefitIdx + 1} / {CAMPUS_BENEFITS.length}
                </span>
                <button
                  type="button"
                  aria-label="Previous benefit"
                  onClick={() =>
                    setBenefitIdx((i) => (i - 1 + CAMPUS_BENEFITS.length) % CAMPUS_BENEFITS.length)
                  }
                  className="p-2 rounded-full border iu-hairline hover:border-[var(--border-strong)]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next benefit"
                  onClick={() => setBenefitIdx((i) => (i + 1) % CAMPUS_BENEFITS.length)}
                  className="p-2 rounded-full border iu-hairline hover:border-[var(--border-strong)]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="iu-card rounded-2xl p-6 space-y-2 border-[var(--accent-violet)]/35">
              <div className="font-mono-tech text-[11px] text-[var(--accent-violet)]">
                {activeBenefit.tag}
              </div>
              <div className="font-display text-xl font-extrabold">{activeBenefit.title}</div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {activeBenefit.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {CAMPUS_BENEFITS.map((b, idx) => (
                <button
                  key={b.title}
                  type="button"
                  onClick={() => setBenefitIdx(idx)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    idx === benefitIdx
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div
                    className={`font-mono-tech text-[10px] ${
                      idx === benefitIdx ? 'text-emerald-300' : 'text-[var(--accent-violet)]'
                    }`}
                  >
                    {idx + 1} / {CAMPUS_BENEFITS.length} • {b.tag}
                  </div>
                  <div className="font-display font-bold text-xs mt-1">{b.title}</div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenCollaborate('College Collaboration / Campus Chapter')}
              className="px-5 py-3 rounded-full bg-[var(--accent-violet)] text-white text-xs font-display font-bold hover:opacity-90"
            >
              Request Partner Chapter Details
            </button>
          </div>
        </section>

        {/* =========================================================
            H. PUBLIC SPEAKING GUIDE & FAQ (100% VERBATIM)
           ========================================================= */}
        <section id="home-public-speaking-faq" className="space-y-6 max-w-4xl mx-auto">
          <div data-parallax="-18" className="text-center space-y-2">
            <div className="font-mono-tech text-xs text-[var(--accent-violet)]">
              PUBLIC SPEAKING GUIDE &amp; FAQ
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold">
              LEARN &amp; PRACTICE PUBLIC SPEAKING GLOBALLY
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl mx-auto">
              Everything you need to start conquering stage fear, building fluency, and speaking
              confidently on any global stage.
            </p>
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

        {/* =========================================================
            I. CONNECT WITH INTERACTUP & IMMERSION HIGHLIGHT BANNER
           ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 iu-card rounded-3xl p-7 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <h3 className="font-display text-xl font-extrabold">Connect With InteractUp</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Official community updates, live project announcements &amp; campus highlights.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={EXTERNAL_LINKS.linkedinCompany}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-[#0a66c2] text-white text-xs font-display font-bold"
              >
                LinkedIn ↗
              </a>
              <a
                href={EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full border iu-hairline text-xs font-display font-bold hover:border-[var(--border-strong)]"
              >
                Instagram ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 iu-card rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="font-mono-tech text-xs text-[var(--accent-amber)] inline-flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>University Immersion Program • New Delhi Edition</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Institutional Experiential Learning • Pedagogy, Market Sprints, Mind Games &amp;
                Cultural Immersion
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('immersion')}
              className="shrink-0 px-5 py-3 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-display font-bold"
            >
              Open Full Page ↗
            </button>
          </div>
        </section>

        {/* =========================================================
            J. CENTRALIZED APPLICATION PORTAL (ALL 9 VERBATIM FORMS)
           ========================================================= */}
        <section id="portal" className="space-y-8">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="font-display text-[1.42rem] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em]">
              CENTRALIZED APPLICATION PORTAL
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Access open registration forms and contact community admins directly. All student
              matches are completely free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {APPLICATION_PORTAL.map((portal) => (
              <a
                key={portal.title}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="iu-card iu-card-interactive rounded-2xl p-6 flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base group-hover:text-[var(--accent-violet)] transition-colors">
                      {portal.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--text-muted)]" />
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {portal.description}
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] text-[var(--accent-violet)] font-semibold">
                  Apply / Open Form →
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
