import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserFrame } from '../components/BrowserFrame';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

const FEATURE_BLOCKS = [
  {
    kicker: '01 • GEN-Z STAGE LOUNGE',
    title: 'Prompt Roulette & Vibe Polls',
    metric: 'Spin & Warm Up in 30s',
    color: C.green,
  },
  {
    kicker: '02 • LIVE VOICE CADENCE',
    title: '30-Second Speak Booth',
    metric: 'Direct Prompt Handoff',
    color: C.violet,
  },
  {
    kicker: '03 • TROPHY FORGE & GLOBE',
    title: 'Streak Arena & 45+ Hubs',
    metric: 'Three.js + Cobe Shader',
    color: C.amber,
  },
];

export const JourneyToolsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulseScale = 1 + Math.sin((frame / fps) * 4) * 0.06;

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <GradientBackground variant="emerald" />

      <div
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          padding: '0 80px',
        }}
      >
        <div style={{ width: 470, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, color: C.green }}>
            GEN-Z LOUNGE • 3D &amp; AUDIO INSTRUMENTS
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontWeight: 900,
              fontSize: 44,
              color: C.ink,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
            }}
          >
            Built to Practice, Spin &amp; Connect
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 8 }}>
            {FEATURE_BLOCKS.map((item, idx) => {
              const local = Math.max(0, frame - idx * 0.5 * fps);
              const opacity = interpolate(local, [0, 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const y = interpolate(local, [0, 16], [24, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              });
              return (
                <div
                  key={item.title}
                  style={{
                    borderRadius: 20,
                    padding: '18px 22px',
                    background: C.card,
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    opacity,
                    translate: `0px ${y}px`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 13,
                      color: item.color,
                    }}
                  >
                    {item.kicker}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 22, color: C.ink, lineHeight: 1.2 }}>
                    {item.title}
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      color: item.color,
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 13,
                      fontWeight: 700,
                      scale: idx === 0 ? `${pulseScale}` : '1',
                      transformOrigin: 'left center',
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: 99,
                        background: item.color,
                      }}
                    />
                    {item.metric}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <BrowserFrame url="interactup.in/#home-genz-lounge" width={1140} height={720}>
          <Img
            src={staticFile('screens/genz-lounge.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
        </BrowserFrame>
      </div>

      <SyncedCaption scene="journeyTools" />
    </div>
  );
};
