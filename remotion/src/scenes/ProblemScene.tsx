import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

const PAIN_CARDS = [
  { tag: '01', title: 'Scattered WhatsApp Threads', sub: 'Links buried under spam, zero structured reps' },
  { tag: '02', title: 'Static Theory Webinars', sub: 'Passive slides with zero real stage pressure' },
  { tag: '03', title: 'Zero Pacing Diagnostics', sub: 'Students enter interviews without voice metrics' },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
          gap: 48,
        }}
      >
        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontWeight: 900,
            fontSize: 64,
            letterSpacing: '-0.03em',
            color: C.ink,
            textAlign: 'center',
          }}
        >
          Why traditional student clubs stall out
        </div>

        <div style={{ display: 'flex', gap: 28, width: '100%', maxWidth: 1420 }}>
          {PAIN_CARDS.map((card, i) => {
            const delay = i * 0.65 * fps;
            const local = Math.max(0, frame - delay);
            const opacity = interpolate(local, [0, 14], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const y = interpolate(local, [0, 18], [32, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });
            return (
              <div
                key={card.tag}
                style={{
                  flex: 1,
                  padding: 36,
                  borderRadius: 24,
                  background: C.surface,
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  opacity,
                  translate: `0px ${y}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 15,
                    color: '#f87171',
                    marginBottom: 14,
                  }}
                >
                  PAIN POINT {card.tag}
                </div>
                <div
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontWeight: 800,
                    fontSize: 28,
                    color: C.ink,
                    marginBottom: 12,
                  }}
                >
                  {card.title}
                </div>
                <div style={{ fontSize: 19, color: C.soft, lineHeight: 1.5 }}>{card.sub}</div>
              </div>
            );
          })}
        </div>
      </div>

      <SyncedCaption scene="problem" />
    </div>
  );
};
