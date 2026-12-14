import { useMemo, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { ACTIVE_PEERS, EXTERNAL_LINKS } from '../data/interactupData';

const STEP1_OPTIONS = [
  'Undergraduate Student (All Streams & Disciplines)',
  'Postgraduate or Specialized Degree (Any Field)',
  'Early Stage Founder or Entrepreneur',
  'General Corporate Working Professional',
  'Creative Writer, Actor, or Artist',
];

const STEP2_OPTIONS = [
  'Impromptu Speaking, Stage Fear & Fluency',
  'Personal Branding & LinkedIn Networks',
  'Mental Wellness, Support & True Friends',
  'Structured Problem-Solving, Casework & Analytical Skills',
  'Pitching Startups & Raising Venture Funding',
];

const STEP3_OPTIONS = [
  'Highly consistent: Active weekly meetings',
  'Flexible: Bi-weekly workshops & panels',
  'Casual: Weekend debates & open DMs',
];

const CURATED_INITIATIVES = [
  {
    title: 'Fluency Sessions',
    badge: 'Free Coaching',
    description:
      'Interactive, small-group sessions led by certified trainer Mrs. Shweta Shukla to eliminate public speaking anxiety and stage fear. (Commitment: Weekly batches)',
    url: EXTERNAL_LINKS.forms.fluencyCoaching,
  },
  {
    title: 'Theatre & Creative Arts',
    badge: 'Free',
    description:
      'Our creative theatre collective built for scriptwriters, actors, and artists to express their voices and conquer speaking anxiety. (Commitment: Weekend practice)',
    url: EXTERNAL_LINKS.forms.weirdoTheatre,
  },
  {
    title: 'Weekend Active Showcases',
    badge: 'Free Community',
    description:
      'Interactive weekend debates, speech contests, and open fluency rounds. Your direct gateway to the exclusive community Inner Circle. (Commitment: Every Weekend)',
    url: EXTERNAL_LINKS.whatsappGroup,
  },
];

export function MatchmakerView() {
  const [step1, setStep1] = useState(STEP1_OPTIONS[0]);
  const [step2, setStep2] = useState(STEP2_OPTIONS[0]);
  const [step3, setStep3] = useState(STEP3_OPTIONS[0]);
  const [showResults, setShowResults] = useState(true);

  const matchingPeers = useMemo(() => {
    const filtered = ACTIVE_PEERS.filter((p) => p.profile === step1 || p.focus === step2);
    return filtered.length >= 2 ? filtered : ACTIVE_PEERS.slice(0, 4);
  }, [step1, step2]);

  const graphData = useMemo(() => {
    const nodes = [
      { id: 'you', name: step1, group: 'you' },
      ...CURATED_INITIATIVES.map((c) => ({ id: c.title, name: c.title, group: 'circle' })),
      ...matchingPeers.map((p) => ({ id: p.name, name: `${p.name} (${p.city})`, group: 'peer' })),
    ];
    const links = [
      ...CURATED_INITIATIVES.map((c) => ({ source: 'you', target: c.title })),
      ...matchingPeers.map((p, idx) => ({
        source: CURATED_INITIATIVES[idx % CURATED_INITIATIVES.length].title,
        target: p.name,
      })),
    ];
    return { nodes, links };
  }, [step1, matchingPeers]);

  const resetQuiz = () => {
    setStep1(STEP1_OPTIONS[0]);
    setStep2(STEP2_OPTIONS[0]);
    setStep3(STEP3_OPTIONS[0]);
    setShowResults(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-10">
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-5xl font-black">FIND YOUR PERFECT CIRCLE</h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Answer 3 brief questions to determine which InteractUp initiatives suit your immediate
          goals.
        </p>
      </div>

      {/* 3-Question Flow */}
      <div className="iu-card rounded-3xl p-6 sm:p-8 space-y-7">
        <div className="space-y-2.5">
          <div className="font-display font-bold text-sm">1. What is your current profile?</div>
          <div className="flex flex-wrap gap-2">
            {STEP1_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setStep1(opt);
                  setShowResults(true);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  step1 === opt
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                    : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="font-display font-bold text-sm">
            2. What is your highest upskilling priority?
          </div>
          <div className="flex flex-wrap gap-2">
            {STEP2_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setStep2(opt);
                  setShowResults(true);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  step2 === opt
                    ? 'bg-[var(--accent-violet)] text-white border-transparent'
                    : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="font-display font-bold text-sm">
            3. What is your weekly commitment capability?
          </div>
          <div className="flex flex-wrap gap-2">
            {STEP3_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setStep3(opt);
                  setShowResults(true);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  step3 === opt
                    ? 'bg-[var(--accent-green)] text-white border-transparent'
                    : 'iu-hairline text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {showResults && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-black">Your Curated Initiatives Match</h2>
            <button
              type="button"
              onClick={resetQuiz}
              className="px-4 py-2 rounded-xl border iu-hairline text-xs font-bold"
            >
              Restart Quiz
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CURATED_INITIATIVES.map((item) => (
              <div
                key={item.title}
                className="iu-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-[11px] font-bold text-[var(--accent-green)]">
                    {item.badge}
                  </span>
                  <h3 className="font-display font-bold text-lg">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-fit px-4 py-2 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
                >
                  Quick Register
                </a>
              </div>
            ))}
          </div>

          {/* Active Peers Online + Constellation Graph */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 iu-card rounded-3xl p-6 space-y-4">
              <h3 className="font-display text-lg font-extrabold">
                ACTIVE PEERS ONLINE NOW MATCHING YOUR PROFILE
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Connect casually with these modern student builders on WhatsApp to discuss
                upskilling or attend a weekend table together.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchingPeers.map((peer) => (
                  <div
                    key={peer.name}
                    className="p-4 rounded-xl bg-[var(--bg-subtle)] border iu-hairline space-y-1"
                  >
                    <div className="font-display font-bold text-sm">{peer.name}</div>
                    <div className="text-xs text-[var(--text-secondary)]">{peer.city}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{peer.focus}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 iu-card rounded-3xl p-4 overflow-hidden">
              <div className="h-[310px] w-full rounded-2xl bg-[var(--bg-subtle)] border iu-hairline flex items-center justify-center">
                <ForceGraph2D
                  graphData={graphData}
                  width={480}
                  height={310}
                  backgroundColor="rgba(0,0,0,0)"
                  nodeLabel="name"
                  nodeColor={(n: { group?: string }) =>
                    n.group === 'you' ? '#6d28d9' : n.group === 'circle' ? '#16a34a' : '#d97706'
                  }
                  linkColor={() => 'rgba(100,116,139,0.3)'}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
