import { useState } from 'react';
import { Clapperboard, Lightbulb, Play, Search } from 'lucide-react';
import {
  EXTERNAL_LINKS,
  GALLERY_CLIPS,
  IMPACT_METRICS,
  IMPACT_MILESTONES,
  IMPACT_PILLARS,
  IMPACT_TESTIMONIALS,
  type GalleryClip,
  type RouteId,
} from '../data/interactupData';

/* =========================================================
   /gallery — THE LIVE EXPERIENCE GALLERY
   ========================================================= */
export function GalleryView() {
  const categories = [
    'All Archive',
    'Leader Talks',
    'Debates & Battles',
    'Reels & Clips',
    'Workshops & Meetups',
  ] as const;
  const [filter, setFilter] = useState<(typeof categories)[number]>('All Archive');
  const [activeClip, setActiveClip] = useState<GalleryClip | null>(null);

  const visible =
    filter === 'All Archive'
      ? GALLERY_CLIPS
      : GALLERY_CLIPS.filter((c) => c.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-violet)]">
          COMMUNITY LIVE ARCHIVE
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black">
          THE LIVE EXPERIENCE GALLERY
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Real-life glimpses of our masterclasses, mock presses, debate battles, and offline
          networking chapters.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold border ${
              filter === cat
                ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                : 'iu-hairline text-[var(--text-secondary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((clip) => (
          <div
            key={clip.id}
            className="iu-card iu-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div>
              {clip.imageSrc ? (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveClip(clip)}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveClip(clip)}
                  className="h-48 overflow-hidden bg-[#0b0e18] cursor-pointer"
                >
                  <img
                    src={clip.imageSrc}
                    alt={clip.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_20%] hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="h-48 bg-gradient-to-br from-[#4338ca] via-[#6d28d9] to-[#0b0e18] flex flex-col items-center justify-center p-4 text-center text-white gap-2">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                    <Clapperboard className="w-6 h-6 text-violet-200" aria-hidden="true" />
                  </div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-violet-200">
                    Video Simulation Reel
                  </span>
                </div>
              )}
              <div className="p-5 space-y-2">
                <div className="text-[11px] font-bold text-[var(--accent-violet)]">
                  {clip.category}
                </div>
                <h2 className="font-display font-bold text-lg">{clip.title}</h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {clip.description}
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() => setActiveClip(clip)}
                className="w-fit inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
              >
                {clip.isReel ? (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span>Click to Play Reel</span>
                  </>
                ) : (
                  <>
                    <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>View Highlight</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeClip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeClip.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveClip(null)}
        >
          <div
            className="w-full max-w-2xl iu-card rounded-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-bold">{activeClip.title}</h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveClip(null)}
                className="w-8 h-8 rounded-full border iu-hairline flex items-center justify-center"
              >
                ×
              </button>
            </div>
            {activeClip.videoSrc ? (
              <video
                src={activeClip.videoSrc}
                controls
                playsInline
                autoPlay
                className="w-full max-h-[420px] rounded-xl bg-black"
              />
            ) : activeClip.imageSrc ? (
              <img
                src={activeClip.imageSrc}
                alt={activeClip.title}
                className="w-full max-h-[420px] rounded-xl object-contain bg-[#0b0e18]"
              />
            ) : null}
            <p className="text-sm text-[var(--text-secondary)]">{activeClip.description}</p>
            <a
              href={EXTERNAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2.5 rounded-xl bg-[var(--accent-violet)] text-white text-xs font-bold"
            >
              Watch on Instagram
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   /announcements — ANNOUNCEMENTS & NEWSLETTERS
   ========================================================= */
export function AnnouncementsView() {
  const items = [
    {
      badge: 'Active Slots',
      date: 'May 2026',
      title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
      description:
        'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics.',
      cta: 'Book Slot Allocation',
      url: EXTERNAL_LINKS.forms.fluencyCoaching,
    },
    {
      badge: 'Community Update',
      date: 'May 2026',
      title: 'Connect Circle: City Chapter Bangalore Meetup',
      description:
        'Announcing the offline Bangalore Chapter mixer for students and professionals across all streams next weekend. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.',
      cta: 'Request Invite',
      url: EXTERNAL_LINKS.forms.connectCircle,
    },
    {
      badge: 'Global Achievement',
      date: 'May 2026',
      title: 'InteractUp Crosses 5,000 Confident Builders',
      description:
        'We are thrilled to celebrate reaching 5,000 active members in our virtual community! Together, we have solved over 400 business casing outlines and helped 300+ students conquer stage anxiety.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-violet)]">
          LIVE HUB CONSOLE
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black">
          ANNOUNCEMENTS &amp; NEWSLETTERS
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Stay updated with live community milestones, debate schedules, and open workshop slots.
        </p>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.title}
            className="iu-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-[var(--accent-green)]">
                  {item.badge}
                </span>
                <span className="text-[var(--text-muted)]">{item.date}</span>
              </div>
              <h2 className="font-display text-xl font-bold">{item.title}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{item.description}</p>
            </div>
            {item.cta && item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
              >
                {item.cta}
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   /startup — STARTUP LAUNCHPAD
   ========================================================= */
export function StartupLaunchpadView() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-violet)]">
          BUILDERS LAUNCHPAD
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black">STARTUP LAUNCHPAD</h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Turn theories into real execution. Co-create early-stage products and track operational
          checklists.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="iu-card rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold">Startup Check-in Guidelines</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Our weekly peer checking session focuses on getting early feedback, resolving launch
            roadblocks, and building minimum viable products. Zero transactional card-swapping. Just
            peer ownership.
          </p>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">MVP Testing:</strong> Launch a
              functional, simple mockup of your business to the community.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Co-Founder Matchmaking:</strong>{' '}
              Interconnect with peers across engineering, medicine, law, design, and business who
              complement your operating qualities.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Venture Pitching:</strong> Share
              outlines and pitch files inside safe weekend showcases.
            </li>
          </ul>
        </div>

        <div className="iu-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold">Co-Founder Matching Portal</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Submit your startup idea outline and list what operational skills you are seeking. Our
              system matches you directly with compatible builder profiles.
            </p>
          </div>
          <a
            href={EXTERNAL_LINKS.forms.blueprintStartup}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-fit px-5 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
          >
            Submit Pitch Deck
          </a>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   /nutrients — MIND NUTRIENTS
   ========================================================= */
export function MindNutrientsView() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-violet)]">
          PEER INTELLECTUAL HUB
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black">MIND NUTRIENTS</h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Weekly peer-learning batches where members across every discipline take turns teaching
          practical modern frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="iu-card rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold">How Mind Nutrients Operates</h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Every week, groups of 6-7 student builders pick complex modern topics (AI workflows,
            policy &amp; law, healthcare/tech systems, strategy, valuation) to study independently
            and then teach in 10 minutes.
          </p>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Refines rapid thought structuring under strict timers.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Accelerates upskilling by teaching others what you learn.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[var(--accent-amber)] shrink-0 mt-0.5" aria-hidden="true" />
              <span>Builds lasting, zero-jealousy professional networks.</span>
            </li>
          </ul>
        </div>

        <div className="iu-card rounded-3xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold">Apply to Invite-Only Circle</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              To preserve high-quality sharing Batches are strictly invite-only. Apply to the
              weekend active showcase to secure your invitation badge.
            </p>
          </div>
          <a
            href={EXTERNAL_LINKS.forms.mindNutrients}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-fit px-5 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
          >
            Apply for Invite Allocation
          </a>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   /impact — IMPACT & BRAND
   ========================================================= */
interface ImpactReportViewProps {
  onOpenCollaborate: (defaultTrack?: string) => void;
  onNavigate: (route: RouteId) => void;
}

export function ImpactReportView({ onOpenCollaborate }: ImpactReportViewProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-4xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-xs font-bold text-[var(--accent-violet)]">
            Global Movement - 6,000+ Voices
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-black leading-tight">
            WHERE NERVOUS TALKERS BECOME NATIONAL LEADERS.
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            InteractUp was born with a singular mission: to eradicate stage anxiety, dismantle
            transactional networking, and build a peer-led sanctuary where college students, young
            MBAs, and aspiring professionals discover the power of their voice.
          </p>
        </div>
        <img
          src={EXTERNAL_LINKS.badge}
          alt="InteractUp Official Gold Badge"
          className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
        />
      </div>

      {/* 01 / Verifiable Scale */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-[var(--text-muted)]">
          01 / Verifiable Scale — National Footprint &amp; Ecosystem Metrics
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {IMPACT_METRICS.map((m) => (
            <div key={m.title} className="iu-card rounded-2xl p-5 space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-black text-[var(--accent-violet)]">
                {m.value}
              </div>
              <div className="font-display font-bold text-xs sm:text-sm">{m.title}</div>
              <div className="text-xs text-[var(--text-muted)]">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 / Institutional Foundations */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-[var(--text-muted)]">
          02 / Institutional Foundations — The Goodwill Pillars of InteractUp
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {IMPACT_PILLARS.map((p) => (
            <div key={p.title} className="iu-card rounded-2xl p-6 space-y-2">
              <h2 className="font-display font-bold text-lg">{p.title}</h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 / Institutional Track Record */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-[var(--text-muted)]">
          03 / Institutional Track Record — Landmark Milestones &amp; Hall of Fame
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {IMPACT_MILESTONES.map((m) => (
            <div key={m.title} className="iu-card rounded-2xl p-6 space-y-2">
              <div className="text-xs font-bold text-[var(--accent-amber)]">{m.tag}</div>
              <h3 className="font-display font-bold text-base">{m.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 / Member Outcomes */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-[var(--text-muted)]">
          04 / Member Outcomes — Voices of Transformation
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {IMPACT_TESTIMONIALS.map((t) => (
            <div key={t.author} className="iu-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{t.quote}</p>
              <div className="text-xs">
                <strong className="text-[var(--text-primary)]">{t.author}</strong>
                <div className="text-[var(--text-muted)]">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="iu-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <h3 className="font-display font-black text-xl">Ready to Experience the Movement?</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Join 5,000+ ambitious students across India. Participate in our next impromptu speaking
            challenge or bring an InteractUp chapter to your college.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={EXTERNAL_LINKS.whatsappGroup}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#22c55e] text-white text-xs font-bold"
          >
            Join WhatsApp Community
          </a>
          <button
            type="button"
            onClick={() => onOpenCollaborate('College Collaboration / Campus Chapter')}
            className="px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
          >
            Partner / Start a Chapter
          </button>
        </div>
      </section>
    </div>
  );
}
