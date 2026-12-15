import { lazy, Suspense, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import { useScrollParallax } from '../lib/useScrollParallax';
import { STREAK_TIERS, EXTERNAL_LINKS } from '../data/interactupData';

const TrophyForge3D = lazy(() =>
  import('../components/three/TrophyForge3D').then((m) => ({ default: m.TrophyForge3D }))
);

const ACCOMPLISHMENTS = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate',
  'Solved a corporate case study casing challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea at Hub',
];

export function StreakArenaView() {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollParallax(rootRef);
  const [wins, setWins] = useState(0);
  const [feed, setFeed] = useState(
    'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.'
  );
  const [accomplishment, setAccomplishment] = useState(ACCOMPLISHMENTS[0]);
  const [oneSentence, setOneSentence] = useState('');
  const [postText, setPostText] = useState(
    'Click "Generate" to format your custom personal branding post...'
  );

  const currentTier = STREAK_TIERS[Math.min(wins, STREAK_TIERS.length - 1)];

  const onWin = () => {
    const next = Math.min(wins + 1, STREAK_TIERS.length - 1);
    setWins(next);
    const tier = STREAK_TIERS[next];
    setFeed(`Victory! Current Level: ${tier.rank} (Win Streak: ${next})`);
    if (next > wins) {
      confetti({ particleCount: 45, spread: 60, origin: { y: 0.65 } });
      toast.success(`Promoted to ${tier.rank}!`);
    }
  };

  const onLose = () => {
    setFeed(
      `Streak paused at ${currentTier.rank}. Losing does NOT reset your rank! Your level is saved.`
    );
  };

  const onReset = () => {
    setWins(0);
    setFeed(
      'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.'
    );
  };

  const generatePost = () => {
    const summary =
      oneSentence.trim() || 'Showed up consistently and sharpened impromptu speaking with peers.';
    setPostText(
      `Milestone Unlocked: ${accomplishment}\n\nCurrent InteractUp Streak Rank: ${currentTier.rank}\n${summary}\n\nVerified through InteractUp's Streak Rewards Ladder.\n#InteractUp #PublicSpeaking #Leadership`
    );
  };

  const copyPost = async () => {
    await navigator.clipboard.writeText(postText);
    toast.success('Copied Post Content');
  };

  return (
    <div ref={rootRef} className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-10">
      <div data-parallax="-14" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-amber)]">
            STREAK REWARDS LADDER
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-black">CERTIFICATE STREAK SYSTEM</h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
            Consistent winning requires extreme discipline. Win soft-skill competitions, fluency
            debates, and active showcases to move up the ladder and claim secure, verified achievement
            certificates.
          </p>
        </div>
        <img
          src={EXTERNAL_LINKS.badge}
          alt="InteractUp Gold Badge"
          className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="iu-card rounded-2xl p-4 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Pauses on Loss:</strong> Losing does NOT
          reset your rank! Your level is saved.
        </div>
        <div className="iu-card rounded-2xl p-4 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Resume Journey:</strong> Your next victory
          picks up exactly where your streak paused.
        </div>
        <div className="iu-card rounded-2xl p-4 text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">LinkedIn Verification:</strong> Every
          certificate includes a secure database verification ID for resumes and job applications.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 3D Trophy + Streak Simulator */}
        <div data-parallax="24" className="lg:col-span-6 iu-card rounded-3xl p-6 space-y-5">
          <h2 className="font-display text-xl font-extrabold">Streak Simulator</h2>

          <Suspense fallback={<div className="h-[320px] sm:h-[380px]" />}>
            <TrophyForge3D tier={currentTier} streakCount={wins} />
          </Suspense>

          <div className="flex items-center justify-between text-sm font-bold border-y iu-hairline py-3">
            <span>Current Level: {currentTier.rank}</span>
            <span>Win Streak: {wins}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {STREAK_TIERS.slice(1).map((t) => (
              <div
                key={t.rank}
                className={`p-3 rounded-xl border text-xs ${
                  wins >= t.winsRequired
                    ? 'border-[var(--accent-amber)] bg-[var(--bg-subtle)]'
                    : 'iu-hairline opacity-65'
                }`}
              >
                <div className="font-display font-bold">{t.rank}</div>
                <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{t.label}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onWin}
              className="px-4 py-2.5 rounded-xl bg-[var(--accent-green)] text-white text-xs font-bold"
            >
              Win Match
            </button>
            <button
              type="button"
              onClick={onLose}
              className="px-4 py-2.5 rounded-xl border iu-hairline text-xs font-bold"
            >
              Lose Match
            </button>
            <button
              type="button"
              onClick={onReset}
              className="px-4 py-2.5 rounded-xl border iu-hairline text-xs font-bold text-[var(--text-secondary)]"
            >
              Reset
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border iu-hairline text-xs text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Simulation Feed:</strong> {feed}
          </div>
        </div>

        {/* Right: Viral LinkedIn Portfolio Builder */}
        <div className="lg:col-span-6 iu-card rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#0a66c2] text-white font-display font-black text-sm flex items-center justify-center">
              in
            </span>
            <h2 className="font-display text-xl font-extrabold">VIRAL LINKEDIN PORTFOLIO BUILDER</h2>
          </div>

          <p className="text-sm text-[var(--text-secondary)]">
            Convert your upskilling streaks and weekly casing wins into highly engaging personal
            branding content instantly.
          </p>

          <div className="space-y-3">
            <label className="block text-xs font-bold">
              Select Your Accomplishment
              <select
                value={accomplishment}
                onChange={(e) => setAccomplishment(e.target.value)}
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
              >
                {ACCOMPLISHMENTS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-bold">
              Describe Your Win in 1 Sentence
              <input
                type="text"
                value={oneSentence}
                onChange={(e) => setOneSentence(e.target.value)}
                placeholder="Write 1 sentence about your session..."
                className="mt-1.5 w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={generatePost}
            className="px-5 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
          >
            Generate Copywriter Post
          </button>

          <div className="p-5 rounded-2xl bg-[var(--bg-subtle)] border iu-hairline space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[var(--accent-violet)] text-white font-display font-bold text-xs flex items-center justify-center">
                IB
              </div>
              <div>
                <div className="font-display font-bold text-sm">InteractUp Student Builder</div>
                <div className="text-xs text-[var(--text-muted)]">
                  Upskilling in Soft Skills &amp; Impromptu Debating
                </div>
              </div>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {postText}
            </pre>

            <button
              type="button"
              onClick={copyPost}
              className="px-4 py-2 rounded-lg border iu-hairline text-xs font-bold hover:border-[var(--border-strong)]"
            >
              Copy Post Content
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
