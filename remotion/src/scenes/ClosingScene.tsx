import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

const STACK = [
  'React 18 + TypeScript',
  'Three.js Astrolabe & Forge',
  'WebGL2 Ink-Bleed GLSL',
  'GSAP ScrollTrigger Parallax',
  'Cobe Spherical Globe',
  'Remotion + Edge TTS',
];

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, 22], [0.9, 1], {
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
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 140px',
          gap: 30,
          textAlign: 'center',
          scale: `${scale}`,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 999,
            background: C.dayBg,
            padding: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img src={staticFile('logo.png')} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>

        <h2
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 900,
            fontSize: 72,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: C.ink,
            margin: 0,
          }}
        >
          Start To Be <span style={{ color: C.green }}>Great.</span>
        </h2>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 12,
            maxWidth: 1080,
          }}
        >
          {STACK.map((badge) => (
            <div
              key={badge}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                background: 'rgba(7, 9, 16, 0.55)',
                border: '1px solid rgba(246, 244, 238, 0.22)',
                color: '#e0e7ff',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              {badge}
            </div>
          ))}
        </div>

        <div
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            color: C.green,
            marginTop: 8,
            letterSpacing: '0.14em',
          }}
        >
          INTERACTUP.IN • 100% FREE GLOBAL COMMUNITY
        </div>
      </div>

      <SyncedCaption scene="closing" />
    </div>
  );
};
