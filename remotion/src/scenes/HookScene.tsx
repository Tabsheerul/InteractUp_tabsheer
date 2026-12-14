import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrowOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [6, 26], [38, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const titleOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const bars = [0.45, 0.85, 0.65, 1.0, 0.72, 0.92, 0.55, 0.8, 0.48];

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <GradientBackground variant="dark" />

      <div
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 140px',
          textAlign: 'center',
          gap: 32,
        }}
      >
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 999,
            border: '1px solid rgba(139, 92, 246, 0.45)',
            background: 'rgba(139, 92, 246, 0.14)',
            color: '#c4b5fd',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            letterSpacing: '0.18em',
            opacity: eyebrowOpacity,
          }}
        >
          6,000+ MEMBERS • 45+ CAMPUSES
        </div>

        <h1
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 900,
            fontSize: 82,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: C.ink,
            margin: 0,
            maxWidth: 1280,
            opacity: titleOpacity,
            translate: `0px ${titleY}px`,
          }}
        >
          Great ideas die in{' '}
          <span style={{ color: C.violet }}>silence</span> before they ever reach the mic.
        </h1>

        {/* Acoustic waveform visual pulsing at FPS without CSS animation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 64 }}>
          {bars.map((amp, i) => {
            const wave = Math.abs(Math.sin((frame / fps) * 4.5 + i * 0.7)) * amp;
            const h = Math.round(14 + wave * 48);
            return (
              <div
                key={i}
                style={{
                  width: 8,
                  height: h,
                  borderRadius: 99,
                  background: i % 2 === 0 ? C.violet : C.green,
                }}
              />
            );
          })}
        </div>
      </div>

      <SyncedCaption scene="hook" />
    </div>
  );
};
