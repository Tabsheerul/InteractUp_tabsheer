import { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { HUB_CITIES } from '../../data/interactupData';

interface GlobalPulseGlobeProps {
  focusCityName: string;
  theme: 'daylight' | 'midnight';
}

/**
 * Exact spherical projection matching cobe's GLSL shader:
 *   theta = lat (radians)
 *   phi   = -PI/2 - lng (radians)
 */
function cityToAngles(lat: number, lng: number): { phi: number; theta: number } {
  return {
    phi: -Math.PI / 2 - (lng * Math.PI) / 180,
    theta: (lat * Math.PI) / 180,
  };
}

function shortestAngleDiff(from: number, to: number): number {
  const twoPi = Math.PI * 2;
  let diff = (((to - from + Math.PI) % twoPi) + twoPi) % twoPi - Math.PI;
  if (diff < -Math.PI) diff += twoPi;
  return diff;
}

export function GlobalPulseGlobe({ focusCityName, theme }: GlobalPulseGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const initialCity = HUB_CITIES.find((c) => c.name === focusCityName) ?? HUB_CITIES[0];
  const targetAnglesRef = useRef(cityToAngles(initialCity.lat, initialCity.lng));
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '240px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const city = HUB_CITIES.find((c) => c.name === focusCityName) ?? HUB_CITIES[0];
    targetAnglesRef.current = cityToAngles(city.lat, city.lng);
  }, [focusCityName]);

  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let currentPhi = targetAnglesRef.current.phi;
    let currentTheta = targetAnglesRef.current.theta;
    let width = canvas.offsetWidth || 280;

    const onResize = () => {
      if (canvas) width = canvas.offsetWidth || 280;
    };
    window.addEventListener('resize', onResize);

    const isDark = theme === 'midnight';
    // Static markers array ONLY (never reassign state.markers in onRender due to cobe's half-count bug)
    const staticMarkers = HUB_CITIES.map((city, idx) => ({
      location: [city.lat, city.lng] as [number, number],
      size: 0.062,
      color: (
        idx % 2 === 0 ? [0.16, 0.95, 0.58] : [0.42, 0.85, 0.98]
      ) as [number, number, number],
    }));

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: currentPhi,
      theta: currentTheta,
      dark: isDark ? 1 : 0,
      diffuse: 1.55,
      scale: 1.06,
      mapSamples: 9500,
      mapBrightness: isDark ? 8.5 : 4.2,
      mapBaseBrightness: isDark ? 0.06 : 0.02,
      baseColor: isDark ? [0.14, 0.19, 0.34] : [0.88, 0.86, 0.8],
      markerColor: [0.16, 0.95, 0.58],
      glowColor: isDark ? [0.26, 0.32, 0.68] : [0.95, 0.94, 0.9],
      markers: staticMarkers,
      onRender: (state) => {
        // Settle tightly onto exact city coordinates with zero off-target drift
        currentPhi += shortestAngleDiff(currentPhi, targetAnglesRef.current.phi) * 0.12;
        currentTheta += (targetAnglesRef.current.theta - currentTheta) * 0.12;

        state.phi = currentPhi;
        state.theta = currentTheta;
        state.width = width * dpr;
        state.height = width * dpr;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, [theme, inView]);

  return (
    <div ref={containerRef} className="relative w-full max-w-[280px] aspect-square mx-auto">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Exact (50%, 50%) center reticle — label sits below outside the centering transform */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <span className="relative flex h-7 w-7 items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full border border-emerald-400/80 animate-ping" />
          <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-300 bg-emerald-400/25 shadow-[0_0_12px_#34d399]" />
        </span>
        <div className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-emerald-400/50 font-mono-tech text-[9px] text-emerald-300 whitespace-nowrap shadow-md">
          {focusCityName}
        </div>
      </div>
    </div>
  );
}
