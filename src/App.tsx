import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Toaster } from 'sonner';
import { ScrollTrigger } from './lib/gsap';
import { NAV_ROUTES, type RouteId } from './data/interactupData';
import { LogoPreloader } from './components/chrome/LogoPreloader';
import { AwwwardsNav } from './components/chrome/AwwwardsNav';
import { CurvedStageRail } from './components/chrome/CurvedStageRail';
import { InkBleedOverlay, type InkBleedHandle } from './components/chrome/InkBleedOverlay';
import { EstrelaPageTransition } from './components/chrome/EstrelaPageTransition';
import { StageFooter } from './components/chrome/StageFooter';
import {
  CollaborateModal,
  CompetitionsModal,
  TeamLoginModal,
} from './components/chrome/StageModals';
import { HomeView } from './views/HomeView';

// Route-level lazy loaders + eager idle prefetch for zero-stutter page transitions
const loadSpeakerBooth = () =>
  import('./views/SpeakerBoothView').then((m) => ({ default: m.SpeakerBoothView }));
const loadStreakArena = () =>
  import('./views/StreakArenaView').then((m) => ({ default: m.StreakArenaView }));
const loadMatchmaker = () =>
  import('./views/MatchmakerView').then((m) => ({ default: m.MatchmakerView }));
const loadImmersion = () =>
  import('./views/ImmersionView').then((m) => ({ default: m.ImmersionView }));
const loadCommittee = () =>
  import('./views/CommitteeView').then((m) => ({ default: m.CommitteeView }));
const loadSecondaryViews = () => import('./views/SecondaryViews');

const SpeakerBoothView = lazy(loadSpeakerBooth);
const StreakArenaView = lazy(loadStreakArena);
const MatchmakerView = lazy(loadMatchmaker);
const ImmersionView = lazy(loadImmersion);
const CommitteeView = lazy(loadCommittee);
const GalleryView = lazy(() =>
  loadSecondaryViews().then((m) => ({ default: m.GalleryView }))
);
const AnnouncementsView = lazy(() =>
  loadSecondaryViews().then((m) => ({ default: m.AnnouncementsView }))
);
const StartupLaunchpadView = lazy(() =>
  loadSecondaryViews().then((m) => ({ default: m.StartupLaunchpadView }))
);
const MindNutrientsView = lazy(() =>
  loadSecondaryViews().then((m) => ({ default: m.MindNutrientsView }))
);
const ImpactReportView = lazy(() =>
  loadSecondaryViews().then((m) => ({ default: m.ImpactReportView }))
);

function preloadRoute(target: RouteId) {
  switch (target) {
    case 'booth':
      void loadSpeakerBooth();
      break;
    case 'streak':
      void loadStreakArena();
      break;
    case 'matchmaker':
      void loadMatchmaker();
      break;
    case 'immersion':
      void loadImmersion();
      break;
    case 'committee':
    case 'committee-benefits':
      void loadCommittee();
      break;
    case 'gallery':
    case 'announcements':
    case 'startup':
    case 'nutrients':
    case 'impact':
      void loadSecondaryViews();
      break;
    default:
      break;
  }
}

function getRouteOrderIndex(id: RouteId | 'not-found'): number {
  if (id === 'committee-benefits') {
    const idx = NAV_ROUTES.findIndex((r) => r.id === 'committee');
    return idx + 0.5;
  }
  const idx = NAV_ROUTES.findIndex((r) => r.id === id);
  return idx >= 0 ? idx : 99;
}

function resolveRouteFromLocation(): RouteId | 'not-found' {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (path === '/immersion.html' || path === '/immersion' || hash === 'immersion') {
    return 'immersion';
  }
  if (path === '/committee-benefits' || hash === 'committee-benefits') {
    return 'committee-benefits';
  }
  if (path === '/' || path === '') {
    if (
      !hash ||
      hash === 'home' ||
      hash === 'portal' ||
      hash === 'home-live-projects-section' ||
      hash === 'home-initiatives-section' ||
      hash === 'home-public-speaking-faq'
    ) {
      return 'home';
    }
    const matchHash = NAV_ROUTES.find((r) => r.id === hash);
    return matchHash ? matchHash.id : 'home';
  }
  const matchPath = NAV_ROUTES.find((r) => r.path === path);
  return matchPath ? matchPath.id : 'not-found';
}

export function App() {
  const [route, setRoute] = useState<RouteId | 'not-found'>(resolveRouteFromLocation());
  const [direction, setDirection] = useState<1 | -1>(1);
  const [theme, setTheme] = useState<'daylight' | 'midnight'>('daylight');
  const [competitionsOpen, setCompetitionsOpen] = useState(false);
  const [collaborateOpen, setCollaborateOpen] = useState(false);
  const [collaborateTrack, setCollaborateTrack] = useState<string | undefined>(undefined);
  const [teamLoginOpen, setTeamLoginOpen] = useState(false);

  const prevRouteRef = useRef<RouteId | 'not-found'>(route);
  const inkBleedRef = useRef<InkBleedHandle>(null);
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    const prefetchAll = () => {
      void loadSpeakerBooth();
      void loadImmersion();
      void loadCommittee();
      void loadStreakArena();
      void loadSecondaryViews();
      void loadMatchmaker();
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const idleId = w.requestIdleCallback(prefetchAll, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(prefetchAll, 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'daylight' ? '#f5f2ea' : '#070910');
    }
  }, [theme]);

  useEffect(() => {
    if (route === 'not-found') {
      document.title = '404 | InteractUp';
      return;
    }
    if (route === 'committee-benefits') {
      document.title = 'Benefits of National Core Committee Member | InteractUp';
      return;
    }
    const meta = NAV_ROUTES.find((r) => r.id === route);
    if (meta) document.title = meta.title;
  }, [route]);

  const applyRouteChange = useCallback((next: RouteId | 'not-found') => {
    const prevIdx = getRouteOrderIndex(prevRouteRef.current);
    const nextIdx = getRouteOrderIndex(next);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    prevRouteRef.current = next;
    setRoute(next);
  }, []);

  useEffect(() => {
    const onPopState = () => applyRouteChange(resolveRouteFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [applyRouteChange]);

  const navigate = useCallback(
    (target: RouteId, sectionId?: string) => {
      if (target === route) {
        if (sectionId) {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      preloadRoute(target);
      pendingSectionRef.current = sectionId ?? null;
      const nextPath =
        target === 'committee-benefits'
          ? '/committee-benefits'
          : NAV_ROUTES.find((r) => r.id === target)?.path || '/';
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
      // Keep current scroll position during exit so the current section transitions smoothly;
      // scroll resets invisibly in handleExitComplete right before the incoming page enters.
      applyRouteChange(target);
    },
    [applyRouteChange, route]
  );

  const handleExitComplete = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const targetSection = pendingSectionRef.current;
    pendingSectionRef.current = null;
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (targetSection) {
        window.setTimeout(() => {
          document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    });
  }, []);

  const openCollaborate = (defaultTrack?: string) => {
    setCollaborateTrack(defaultTrack);
    setCollaborateOpen(true);
  };

  const handleInkBleedToggle = useCallback(
    (origin: { x: number; y: number }) => {
      const targetTheme = theme === 'daylight' ? 'midnight' : 'daylight';
      if (inkBleedRef.current) {
        inkBleedRef.current.trigger(origin, targetTheme, () => {
          setTheme(targetTheme);
        });
      } else {
        setTheme(targetTheme);
      }
    },
    [theme]
  );

  const renderView = () => {
    switch (route) {
      case 'home':
        return (
          <HomeView
            theme={theme}
            onNavigate={navigate}
            onOpenCompetitions={() => setCompetitionsOpen(true)}
            onOpenCollaborate={openCollaborate}
          />
        );
      case 'booth':
        return <SpeakerBoothView />;
      case 'streak':
        return <StreakArenaView />;
      case 'matchmaker':
        return <MatchmakerView />;
      case 'immersion':
        return <ImmersionView />;
      case 'committee':
        return <CommitteeView showBenefits={false} onNavigate={navigate} />;
      case 'committee-benefits':
        return <CommitteeView showBenefits={true} onNavigate={navigate} />;
      case 'gallery':
        return <GalleryView />;
      case 'announcements':
        return <AnnouncementsView />;
      case 'startup':
        return <StartupLaunchpadView />;
      case 'nutrients':
        return <MindNutrientsView />;
      case 'impact':
        return <ImpactReportView onOpenCollaborate={openCollaborate} onNavigate={navigate} />;
      default:
        return (
          <div className="max-w-3xl mx-auto px-6 pt-32 pb-24 text-center space-y-4">
            <h1 className="font-display text-3xl font-black">Page Not Found</h1>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-5 py-2.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-bold"
            >
              Return Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <LogoPreloader />
      <InkBleedOverlay ref={inkBleedRef} />

      <AwwwardsNav
        activeRoute={route === 'not-found' ? 'home' : route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={handleInkBleedToggle}
        onOpenTeamLogin={() => setTeamLoginOpen(true)}
      />

      <CurvedStageRail
        activeRoute={route === 'not-found' ? 'home' : route}
        onNavigate={navigate}
      />

      <main className="flex-1 w-full">
        <EstrelaPageTransition
          routeKey={route}
          direction={direction}
          onExitComplete={handleExitComplete}
        >
          <Suspense
            fallback={
              <div className="min-h-[80vh] flex items-center justify-center pt-28 font-mono-tech text-xs text-[var(--text-muted)]">
                INTERACTUP
              </div>
            }
          >
            <div className={route === 'home' ? '' : 'xl:pl-[256px]'}>{renderView()}</div>
            <StageFooter onNavigate={navigate} />
          </Suspense>
        </EstrelaPageTransition>
      </main>

      <CompetitionsModal open={competitionsOpen} onClose={() => setCompetitionsOpen(false)} />
      <CollaborateModal
        open={collaborateOpen}
        onClose={() => setCollaborateOpen(false)}
        defaultTrack={collaborateTrack}
      />
      <TeamLoginModal open={teamLoginOpen} onClose={() => setTeamLoginOpen(false)} />

      <Toaster position="bottom-right" theme={theme === 'midnight' ? 'dark' : 'light'} richColors />
    </div>
  );
}

export default App;
