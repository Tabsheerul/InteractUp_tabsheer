import { lazy, Suspense, useRef, useState } from 'react';
import { ArrowRight, Gem, Handshake, Landmark, LayoutGrid, Orbit } from 'lucide-react';
import { VectorIcon } from '../components/chrome/VectorIcons';
import { useScrollParallax } from '../lib/useScrollParallax';
import {
  COMMITTEE_MEMBERS,
  COMMITTEE_PRIVILEGES,
  EXTERNAL_LINKS,
  type RouteId,
} from '../data/interactupData';

const CommitteeOrbital3D = lazy(() =>
  import('../components/three/CommitteeOrbital3D').then((m) => ({ default: m.CommitteeOrbital3D }))
);

interface CommitteeViewProps {
  showBenefits?: boolean;
  onNavigate: (route: RouteId) => void;
}

export function CommitteeView({ showBenefits = false, onNavigate }: CommitteeViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollParallax(rootRef, [showBenefits, false]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [orbitalMode, setOrbitalMode] = useState(false);

  if (showBenefits) {
    return (
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-10">
        <button
          type="button"
          onClick={() => onNavigate('committee')}
          className="px-4 py-2 rounded-xl border iu-hairline text-xs font-bold"
        >
          ← Back to National Core Committee Directory
        </button>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline">
              <Landmark className="w-3.5 h-3.5 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
              <span>EXECUTIVE &amp; VOLUNTEER PRIVILEGE CHARTER</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-[var(--accent-amber)]">
              <Gem className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>CAREER VAULT &amp; ANNUAL COMMUNITY ENDOWMENT</span>
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-black">
            Benefits of National Core Committee Member
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            If you are a member of National Core Committee and are volunteering for the NGO, you will
            get following benefits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMMITTEE_PRIVILEGES.map((p) => (
            <div key={p.title} className="iu-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--bg-subtle)] border iu-hairline flex items-center justify-center text-[var(--accent-violet)]">
                  <VectorIcon name={p.icon} className="w-5 h-5" />
                </div>
                <div className="text-[11px] font-bold text-[var(--accent-violet)]">{p.kicker}</div>
                <h2 className="font-display font-bold text-lg">{p.title}</h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {p.description}
                </p>
              </div>
              <div className="pt-3 border-t iu-hairline text-xs font-medium text-[var(--text-muted)]">
                {p.foot}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('committee')}
            className="px-4 py-2.5 rounded-xl border iu-hairline text-xs font-bold"
          >
            ← Return to Core Committee Members
          </button>
          <a
            href={EXTERNAL_LINKS.whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
          >
            <Handshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Want to volunteer for NGO &amp; become Core Committee Member</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  const selected = COMMITTEE_MEMBERS[activeIdx] ?? COMMITTEE_MEMBERS[0];

  return (
    <div ref={rootRef} className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-10">
      <div data-parallax="-16" className="space-y-2">
        <div className="text-xs font-display font-bold tracking-wider text-[var(--accent-violet)]">
          LEADERSHIP &amp; GOVERNANCE
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-black">
          NATIONAL CORE COMMITTEE MEMBERS
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
          Recognizing our dedicated student and alumni leadership who steered InteractUp across
          diverse operational tenures.
        </p>
      </div>

      <div data-parallax="18" className="iu-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-display font-bold text-lg flex items-center gap-2">
            <Landmark className="w-4 h-4 text-[var(--accent-violet)] shrink-0" aria-hidden="true" />
            <span>National Core Committee Directory</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Recognizing dedicated student leadership and alumni who steered InteractUp across
            diverse operational tenures.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('committee-benefits')}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
        >
          <Gem className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Benefits of National Core Committee Member</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-display font-bold text-sm text-[var(--text-muted)]">
          Tenure 2026 - 2027
        </span>
        <button
          type="button"
          onClick={() => setOrbitalMode((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border iu-hairline text-xs font-bold"
        >
          {orbitalMode ? (
            <>
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>See All</span>
            </>
          ) : (
            <>
              <Orbit className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Return to 3D Orbital Animation</span>
            </>
          )}
        </button>
      </div>

      {orbitalMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 iu-card rounded-3xl p-4">
            <Suspense fallback={<div className="h-[300px] sm:h-[360px]" />}>
              <CommitteeOrbital3D
                members={COMMITTEE_MEMBERS}
                activeIndex={activeIdx}
                onSelect={setActiveIdx}
              />
            </Suspense>
          </div>
          <div className="lg:col-span-5 iu-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-16 h-16 rounded-2xl object-cover object-top border iu-hairline bg-white shrink-0"
              />
              <div>
                <span className="text-xs font-bold text-[var(--accent-violet)]">
                  {selected.role}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-black">{selected.name}</h2>
              </div>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">{selected.tagline}</p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {COMMITTEE_MEMBERS.map((m, i) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    i === activeIdx
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline text-[var(--text-secondary)]'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMMITTEE_MEMBERS.map((m) => (
            <div key={m.name} className="iu-card rounded-2xl p-5 flex items-start gap-4">
              <img
                src={m.image}
                alt={m.name}
                loading="lazy"
                className="w-16 h-16 rounded-2xl object-cover object-top border iu-hairline bg-white shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div className="text-xs font-bold text-[var(--accent-violet)]">{m.role}</div>
                <h3 className="font-display text-lg font-extrabold truncate">{m.name}</h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{m.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Banner */}
      <div className="iu-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-bold text-[var(--accent-amber)]">MEET THE TEAM</div>
          <h3 className="font-display text-xl font-black">NATIONAL CORE COMMITTEE MEMBERS</h3>
          <p className="text-sm text-[var(--text-secondary)]">
            Meet the people who make it happen — members united by a shared purpose of empowering
            individuals, nurturing talent, and creating opportunities for growth.
          </p>
        </div>
        <a
          href={EXTERNAL_LINKS.linkedinCompany}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-4 py-2.5 rounded-xl border iu-hairline text-xs font-bold"
        >
          @INTERACTUP ↗
        </a>
      </div>
    </div>
  );
}
