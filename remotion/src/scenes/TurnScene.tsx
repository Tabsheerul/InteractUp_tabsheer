import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { BrowserFrame } from '../components/BrowserFrame';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

export const TurnScene: React.FC = () => {
  const frame = useCurrentFrame();

  const logoScale = interpolate(frame, [0, 22], [1.18, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <GradientBackground variant="indigo" />

      <div
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
          padding: '0 84px',
        }}
      >
        {/* Left Editorial Brand Turn */}
        <div style={{ width: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 999,
              background: C.dayBg,
              padding: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              scale: `${logoScale}`,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
            }}
          >
            <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>

          <div
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 15,
              color: '#c7d2fe',
              letterSpacing: '0.18em',
            }}
          >
            CURVED HERO • 3D ASTROLABE
          </div>

          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontWeight: 900,
              fontSize: 54,
              lineHeight: 1.05,
              color: C.ink,
              letterSpacing: '-0.03em',
            }}
          >
            Meet InteractUp.
          </div>

          <div style={{ fontSize: 21, color: '#e0e7ff', lineHeight: 1.5 }}>
            100% free speaking labs, debates, live projects &amp; an engaging Gen-Z campus stage.
          </div>
        </div>

        {/* Right Browser Showcase of Live Redesigned Home Hero */}
        <BrowserFrame url="interactup.in" enterDelaySec={0.25} width={1160} height={740}>
          <Img
            src={staticFile('screens/hero-daylight.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
          />
        </BrowserFrame>
      </div>

      <SyncedCaption scene="turn" />
    </div>
  );
};
