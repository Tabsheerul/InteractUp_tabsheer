import { useRef, useState } from 'react';
import { useScrollParallax } from '../lib/useScrollParallax';
import {
  DELHI_LANDMARKS,
  EXTERNAL_LINKS,
  IMMERSION_ITINERARY,
  IMMERSION_SIMULATIONS,
} from '../data/interactupData';

type SimFilter = 'All' | 'Strategy & Logic' | 'Technical & Market' | 'Leadership & Ethics';

export function ImmersionView() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [simFilter, setSimFilter] = useState<SimFilter>('All');
  const [showAllLandmarks, setShowAllLandmarks] = useState(false);
  const [itineraryIdx, setItineraryIdx] = useState(0);
  const [cohortSize, setCohortSize] = useState(20);
  const [durationDays, setDurationDays] = useState(2);

  // Proposal modal state
  const [proposalOpen, setProposalOpen] = useState(false);
  const [uniName, setUniName] = useState('');
  const [facultyName, setFacultyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [modalCohort, setModalCohort] = useState('20');
  const [preferredMonth, setPreferredMonth] = useState('');

  const filteredSims =
    simFilter === 'All'
      ? IMMERSION_SIMULATIONS
      : IMMERSION_SIMULATIONS.filter((s) => s.group === simFilter);

  const visibleLandmarks = showAllLandmarks ? DELHI_LANDMARKS : DELHI_LANDMARKS.slice(0, 5);
  const perStudent = durationDays * 3000;
  const totalCohort = cohortSize * perStudent;
  const fmt = (n: number) => n.toLocaleString('en-IN');

  useScrollParallax(rootRef);

  const continueToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hello InteractUp! Requesting University Immersion Proposal.\nUniversity: ${uniName || 'N/A'}\nCoordinator: ${facultyName || 'N/A'}\nEmail: ${email || 'N/A'}\nPhone: ${phone || 'N/A'}\nCohort Size: ${modalCohort}\nDuration: ${durationDays} days\nPreferred Month: ${preferredMonth || 'N/A'}`
    );
    window.open(`${EXTERNAL_LINKS.whatsappDirect}?text=${msg}`, '_blank', 'noopener,noreferrer');
    setProposalOpen(false);
  };

  return (
    <div ref={rootRef} className="max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 space-y-16">
      {/* Sticky In-Page Anchor Bar */}
      <div className="iu-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <a href="#pedagogy" className="hover:text-[var(--accent-violet)]">Pedagogy</a>
          <a href="#workshops" className="hover:text-[var(--accent-violet)]">Workshops</a>
          <a href="#simulations" className="hover:text-[var(--accent-violet)]">Simulations</a>
          <a href="#delhi" className="hover:text-[var(--accent-violet)]">Delhi Exposure</a>
          <a href="#itinerary" className="hover:text-[var(--accent-violet)]">Itinerary</a>
          <a href="#investment" className="hover:text-[var(--accent-violet)]">Investment</a>
        </div>
        <button
          type="button"
          onClick={() => setProposalOpen(true)}
          className="px-4 py-2 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
        >
          Request Proposal
        </button>
      </div>

      {/* HERO */}
      <section data-parallax="18" className="iu-card rounded-3xl p-7 sm:p-10 space-y-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-display font-bold text-[var(--accent-amber)]">
              Institutional Experiential Learning • New Delhi
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium leading-tight">
              Where academic theory meets <span className="italic">real-world</span> execution.
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              InteractUp partners with universities and colleges to deliver customizable, multi-day
              immersion programmes in New Delhi—combining live market challenges, strategic mind
              games, and structured behavioural observation.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => setProposalOpen(true)}
                className="px-5 py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
              >
                Partner With Us
              </button>
              <a
                href="#investment"
                className="px-5 py-3 rounded-xl border iu-hairline text-xs font-bold"
              >
                Estimate Cohort Investment
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border iu-hairline bg-[#0b0e18] aspect-[16/11]">
            <img
              src="/assets/immersion/hero-leadership.jpg"
              alt="University students collaborating in an experiential leadership workshop"
              className="w-full h-full object-cover object-[50%_22%]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t iu-hairline">
          <div>
            <div className="text-xs text-[var(--text-muted)]">Duration</div>
            <div className="font-display font-bold text-base mt-0.5">2–7 Days (Flexible)</div>
          </div>
          <div>
            <div className="text-xs text-[var(--text-muted)]">Cohort Size</div>
            <div className="font-display font-bold text-base mt-0.5">20+ Students</div>
          </div>
          <div>
            <div className="text-xs text-[var(--text-muted)]">Location</div>
            <div className="font-display font-bold text-base mt-0.5">New Delhi</div>
          </div>
          <div>
            <div className="text-xs text-[var(--text-muted)]">Starting From</div>
            <div className="font-display font-bold text-base text-[var(--accent-amber)] mt-0.5">
              ₹3,000 / student / day
            </div>
          </div>
        </div>

        <div className="text-xs text-[var(--text-muted)] flex flex-wrap justify-between gap-2">
          <span>Practical Learning • Real-World Exposure • Personal Growth</span>
          <span>Customizable per department</span>
        </div>
      </section>

      {/* 01 — Pedagogical Architecture */}
      <section id="pedagogy" className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-bold text-[var(--accent-amber)]">
            01 — Pedagogical Architecture
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
            Designed for Deans, IQAC &amp; Placement Cells
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Every module follows a four-stage experiential learning cycle—ensuring students do not
            merely participate in activities, but internalize habits of leadership and rigour.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '01', title: 'Applied Simulation', desc: 'Students navigate ambiguous briefs, live markets, and constrained resources.' },
            { num: '02', title: 'Facilitated Debrief', desc: 'External trainers dissect decision-making, biases, and team dynamics after each round.' },
            { num: '03', title: '360° Observation', desc: 'Continuous tracking of leadership, composure, and analytical clarity beyond grades.' },
            { num: '04', title: 'Faculty Insights', desc: 'Partner institutions receive a qualitative cohort summary of strengths and growth areas.' },
          ].map((s) => (
            <div key={s.num} className="iu-card rounded-2xl p-5 space-y-2">
              <div className="text-xs font-bold text-[var(--accent-amber)]">{s.num}</div>
              <h3 className="font-display font-bold text-base">{s.title}</h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="iu-card rounded-2xl p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display font-bold text-base">
              Core Competencies &amp; Technical Capabilities
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              Calibrated for Management, Engineering, Law &amp; Liberal Arts cohorts
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              'Leadership & Decision-Making',
              'Teamwork & Collaboration',
              'Critical Thinking & Logic',
              'Communication & Negotiation',
              'Creativity & Innovation',
              'Adaptability & Composure',
              'Entrepreneurial Initiative',
              'Analytical & Data Reasoning',
              'Digital & Technical Fluency',
              'Ethical Judgement',
              'Executive Stage Presence',
              'Crisis & Resource Management',
            ].map((pill) => (
              <span
                key={pill}
                className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-xs"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Workshops & Performance Arenas */}
      <section id="workshops" className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-amber)]">
              02 — Workshops &amp; Performance Arenas
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
              High-Accountability Stages
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Expert-led sessions on Personality Development, Youth Empowerment, Soft Skills, and
              Personal Effectiveness paired with competitive formats:
            </p>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border iu-hairline aspect-[16/10]">
            <img
              src="/assets/immersion/workshops-pitch.jpg"
              alt="Student delivering a persuasive business pitch on stage"
              loading="lazy"
              className="w-full h-full object-cover object-[50%_20%]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Personality & Leadership Workshops',
              desc: 'Expert-led sessions with external trainers focused on self-awareness and executive presence.',
            },
            {
              title: 'AdMack',
              desc: 'Transform an unexpected product brief into a persuasive, high-impact advertising campaign.',
            },
            {
              title: 'Business Pitch',
              desc: 'Convert a raw concept into a structured, defensible business pitch under time constraints.',
            },
            {
              title: 'The Spotlight Arena & Creative Showdown',
              desc: 'Spontaneous public speaking on stage alongside unconventional team execution challenges.',
            },
          ].map((w) => (
            <div key={w.title} className="iu-card rounded-2xl p-6 space-y-2">
              <h3 className="font-display font-bold text-lg">{w.title}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{w.desc}</p>
            </div>
          ))}
        </div>

        <div className="iu-card rounded-2xl p-6 space-y-3">
          <div className="text-xs font-bold text-[var(--accent-amber)]">Assessment System</div>
          <h3 className="font-display font-bold text-xl">
            Individual Tracking &amp; InteractUp Credits
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-3xl">
            Participants are observed across behavioural dimensions beyond classroom exams.
            Performance across every round earns InteractUp Credits—our exclusive fictional currency
            driving strategic resource allocation, accountability, and final honours.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              'Leadership & Ownership',
              'Confidence & Expression',
              'Initiative & Risk-Taking',
              'Emotional Intelligence',
              'Negotiation & Tact',
              'Pressure Decisions',
              'Team Accountability',
              'Final Standings & Awards',
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Flagship Field Simulation & 10 Mind Games */}
      <section id="simulations" className="space-y-6">
        <div className="iu-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold text-[var(--accent-amber)]">
              03 — Flagship Field Simulation
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
              The Real Delhi Market Challenge
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Teams receive a starting seed amount and are challenged to multiply its value through
              real-world tasks in a live market environment—applying unit economics, customer
              discovery, technical problem-solving, and live negotiation.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                'Entrepreneurial Opportunity Spotting',
                'Quantitative Pricing & Margins',
                'Live Stakeholder Negotiation',
                'Resource & Capital Optimisation',
                'Customer & Market Discovery',
                'Digital & Pitch Analytics',
              ].map((sk) => (
                <span
                  key={sk}
                  className="px-3 py-1 rounded-full bg-[var(--bg-subtle)] border iu-hairline text-xs"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl overflow-hidden border iu-hairline aspect-[16/10]">
              <img
                src="/assets/immersion/delhi-market-challenge.jpg"
                alt="Students strategizing outdoors during the Real Delhi Market Challenge"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border iu-hairline aspect-[16/10]">
              <img
                src="/assets/immersion/simulations-mind-games.jpg"
                alt="Students solving strategic mind games and sealed briefs"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[var(--accent-amber)]">
                Strategic &amp; Technical Competitions
              </div>
              <h3 className="font-display text-2xl font-black mt-1">
                Curated Mind Games &amp; Applied Arenas
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                ['All', 'Strategy & Logic', 'Technical & Market', 'Leadership & Ethics'] as SimFilter[]
              ).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setSimFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${
                    simFilter === f
                      ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                      : 'iu-hairline text-[var(--text-secondary)]'
                  }`}
                >
                  {f === 'All' ? 'All (10)' : f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredSims.map((sim) => (
              <div key={sim.num} className="iu-card rounded-2xl p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--accent-amber)]">{sim.category}</span>
                  <span className="text-[var(--text-muted)]">{sim.fit}</span>
                </div>
                <h4 className="font-display font-bold text-base">{sim.title}</h4>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{sim.description}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[var(--text-muted)]">
            And many more custom formats—calibrated to your department&apos;s academic goals before
            the cohort arrives.
          </p>
        </div>
      </section>

      {/* 04 — City & Cultural Exposure */}
      <section id="delhi" className="space-y-6">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-bold text-[var(--accent-amber)]">
            04 — City &amp; Cultural Exposure
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
            Delhi Sightseeing &amp; Iconic Landmarks
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Curated heritage, governance, and commercial landmarks across New Delhi—tailored to your
            cohort&apos;s academic focus and total immersion days.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleLandmarks.map((l) => (
            <div key={l.name} className="iu-card rounded-2xl overflow-hidden flex flex-col">
              {l.image && (
                <div className="h-44 overflow-hidden border-b iu-hairline bg-[#0b0e18]">
                  <img
                    src={l.image}
                    alt={l.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-5 space-y-1.5">
                <div className="text-[11px] font-bold text-[var(--accent-amber)]">{l.tag}</div>
                <h3 className="font-display font-bold text-base">{l.name}</h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAllLandmarks((s) => !s)}
          className="px-4 py-2 rounded-xl border iu-hairline text-xs font-bold"
        >
          {showAllLandmarks ? 'Show Fewer Destinations' : 'See More Destinations (+7)'}
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="iu-card rounded-2xl overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden border-b iu-hairline">
              <img
                src="/assets/immersion/evenings-finale.jpg"
                alt="University students at an acoustic live music evening and awards celebration"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_22%]"
              />
            </div>
            <div className="p-6 space-y-2.5">
              <div className="text-xs font-bold text-[var(--accent-amber)]">
                Evenings &amp; Celebration
              </div>
              <h3 className="font-display font-bold text-lg">Live Music, Jam &amp; Grand Finale</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-primary)]">Live Singer &amp; Jamming:</strong>{' '}
                  Invited artist performance followed by an interactive student sing-along.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Open-Stage Showcase:</strong>{' '}
                  Informal platform for student expression and cross-team bonding.
                </li>
                <li>
                  <strong className="text-[var(--text-primary)]">Grand Finale &amp; Awards:</strong>{' '}
                  Recognition of standout performers and InteractUp Credit honours.
                </li>
              </ul>
            </div>
          </div>

          <div className="iu-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-bold text-[var(--accent-amber)]">
              Beyond The Immersion
            </div>
            <h3 className="font-display font-bold text-lg">Post-Immersion Pathways</h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              <li>
                <strong className="text-[var(--text-primary)]">
                  International Youth Summit (Dec Edition):
                </strong>{' '}
                Global themes, discussions, and cross-university collaboration.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">
                  Special Winners&apos; Arena:
                </strong>{' '}
                Top performers compete alongside winners from other InteractUp platforms.
              </li>
              <li className="text-xs text-[var(--text-muted)]">
                Subject to respective event eligibility &amp; selection.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 05 — Modular Schedule */}
      <section id="itinerary" className="iu-card rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-bold text-[var(--accent-amber)]">05 — Modular Schedule</div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
            Flexible &amp; Extendable Programme Structure
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Start with our signature 2-day core or extend up to 7 days with industry visits,
            technical sprints, and deeper Delhi circuits.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {IMMERSION_ITINERARY.map((day, idx) => (
            <button
              key={day.tab}
              type="button"
              onClick={() => setItineraryIdx(idx)}
              className={`px-4 py-2 rounded-full text-xs font-bold border ${
                itineraryIdx === idx
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent'
                  : 'iu-hairline text-[var(--text-secondary)]'
              }`}
            >
              {day.tab}
            </button>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-[var(--bg-subtle)] border iu-hairline space-y-3">
          <h3 className="font-display font-bold text-lg">
            {IMMERSION_ITINERARY[itineraryIdx].title}
          </h3>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
            {IMMERSION_ITINERARY[itineraryIdx].items.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 — Institutional Investment */}
      <section id="investment" className="space-y-8">
        <div className="iu-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--accent-amber)]">
              06 — Institutional Investment
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
              Cohort Budget Estimator
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              All-inclusive programmes starting from ₹3,000 per student per day.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span>Cohort Size</span>
                  <span>{cohortSize} students</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={120}
                  step={5}
                  value={cohortSize}
                  onChange={(e) => setCohortSize(Number(e.target.value))}
                  className="w-full accent-[var(--accent-amber)]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span>Immersion Duration (Extendable)</span>
                  <span>{durationDays} days</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={7}
                  step={1}
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full accent-[var(--accent-amber)]"
                />
                <div className="flex justify-between text-[11px] text-[var(--text-muted)] mt-1">
                  <span>2 Days</span>
                  <span>4 Days</span>
                  <span>7 Days</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border iu-hairline">
                  <div className="text-xs text-[var(--text-muted)]">Starting rate per student</div>
                  <div className="font-display text-2xl font-black mt-1">₹{fmt(perStudent)}</div>
                </div>
                <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border iu-hairline">
                  <div className="text-xs text-[var(--text-muted)]">
                    Estimated Cohort Total (Starting)
                  </div>
                  <div className="font-display text-2xl font-black text-[var(--accent-amber)] mt-1">
                    ₹{fmt(totalCohort)}
                  </div>
                </div>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Final institutional quotes scale with accommodation tier, custom technical
                workshops, and extended Delhi/NCR industry visits.
              </p>
              <button
                type="button"
                onClick={() => {
                  setModalCohort(String(cohortSize));
                  setProposalOpen(true);
                }}
                className="w-full py-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
              >
                Request Tailored Proposal
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="iu-card rounded-2xl p-6 space-y-3">
            <h3 className="font-display font-bold text-lg">All-Inclusive Programme Coverage</h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>• Student accommodation arrangements</li>
              <li>• Meals throughout the programme</li>
              <li>• Structured immersion &amp; market challenges</li>
              <li>• Expert-led workshops &amp; facilitators</li>
              <li>• Behavioural tracking &amp; InteractUp Credits</li>
              <li>• Curated mind games &amp; technical sprints</li>
              <li>• Guided Delhi sightseeing itinerary</li>
              <li>• On-ground coordination &amp; all materials</li>
            </ul>
          </div>

          <div className="iu-card rounded-2xl p-6 space-y-3">
            <h3 className="font-display font-bold text-lg">
              Institutional &amp; Student Learning Outcomes
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>01. Stronger confidence &amp; public communication</li>
              <li>02. Practical teamwork &amp; leadership</li>
              <li>03. Sharper analytical decision-making</li>
              <li>04. Adaptability in unfamiliar environments</li>
              <li>05. Entrepreneurial &amp; quantitative thinking</li>
              <li>06. Clear awareness of personal strengths</li>
              <li>07. Cross-campus &amp; metropolitan exposure</li>
              <li>08. Access to future summits &amp; arenas</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Request University Proposal Modal */}
      {proposalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request University Proposal"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setProposalOpen(false)}
        >
          <div
            className="w-full max-w-lg iu-card rounded-2xl p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-[var(--accent-amber)]">
                  INTERACTUP • For Institutions
                </div>
                <h3 className="font-display text-xl font-black mt-1">
                  Request University Proposal
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  Share your cohort details to receive a customized itinerary and institutional quote.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setProposalOpen(false)}
                className="w-8 h-8 rounded-full border iu-hairline flex items-center justify-center"
              >
                ×
              </button>
            </div>

            <form onSubmit={continueToWhatsApp} className="space-y-3 text-xs">
              <label className="block font-bold">
                University / College Name
                <input
                  type="text"
                  value={uniName}
                  onChange={(e) => setUniName(e.target.value)}
                  placeholder="e.g. School of Management / Engineering"
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
                />
              </label>
              <label className="block font-bold">
                Faculty / Coordinator
                <input
                  type="text"
                  value={facultyName}
                  onChange={(e) => setFacultyName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block font-bold">
                  Official Email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="faculty@university.edu"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
                  />
                </label>
                <label className="block font-bold">
                  Phone / WhatsApp Number
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block font-bold">
                  Cohort Size
                  <input
                    type="number"
                    value={modalCohort}
                    onChange={(e) => setModalCohort(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
                  />
                </label>
                <label className="block font-bold">
                  Preferred Month
                  <input
                    type="text"
                    value={preferredMonth}
                    onChange={(e) => setPreferredMonth(e.target.value)}
                    placeholder="e.g. November / January"
                    className="mt-1 w-full px-3 py-2 rounded-lg bg-[var(--bg-primary)] border iu-hairline text-sm font-normal"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#22c55e] text-white text-xs font-bold mt-2"
              >
                Continue to WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
