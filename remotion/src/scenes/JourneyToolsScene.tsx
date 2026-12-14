import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserFrame } from '../components/BrowserFrame';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

const FEATURE_BLOCKS = [
  {
    kicker: '01 • LIVE VOICE CADENCE',
    title: '30-Second Speak Booth',
    metric: '132 WPM • Filler Audit',
    color: C.violet,
  },
  {
    kicker: '02 • THREE.JS TROPHY FORGE',
    title: 'Certificate Streak Arena',
    metric: 'Verified Rank Tiers',
    color: C.amber,
  },
  {
    kicker: '03 • COBE SPHERICAL SHADER',
    title: 'Pan-India Pulse Globe',
    metric: 'Delhi • Mumbai • Pune • Kolkata',
    color: C.green,
  },
];

export const JourneyToolsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulseScale = 1 + Math.sin((frame / fps) * 4) * 0.08;

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <GradientBackground variant="emerald" />

      <div
        style={{
          position: 'relative',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
          padding: '0 100px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, color: C.green }}>
            INTERACTIVE 3D &amp; AUDIO INSTRUMENTS
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontWeight: 900,
              fontSize: 58,
              color: C.ink,
              letterSpacing: '-0.03em',
              marginTop: 8,
            }}
          >
            Built to Practice, Measure &amp; Connect
          </div>
        </div>

        <BrowserFrame url="interactup.in/#streak" width={1480} height={540}>
          <div
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'stretch',
              gap: 28,
              padding: 40,
              background: '#090c17',
            }}
          >
            {FEATURE_BLOCKS.map((item, idx) => {
              const local = Math.max(0, frame - idx * 0.55 * fps);
              const opacity = interpolate(local, [0, 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const y = interpolate(local, [0, 16], [28, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              });
              return (
                <div
                  key={item.title}
                  style={{
                    flex: 1,
                    borderRadius: 24,
                    padding: 34,
                    background: C.card,
                    border: `1px solid rgba(255,255,255,0.12)`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    opacity,
                    translate: `0px ${y}px`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 14,
                        color: item.color,
                        marginBottom: 14,
                      }}
                    >
                      {item.kicker}
                    </div>
                    <div style={{ fontWeight: 900, fontSize: 32, color: C.ink, lineHeight: 1.15 }}>
                      {item.title}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 16px',
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.06)',
                      width: 'fit-content',
                      color: item.color,
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: 14,
                      fontWeight: 700,
                      scale: idx === 2 ? `${pulseScale}` : '1',
                    }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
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
        </BrowserFrame>
      </div>

      <SyncedCaption scene="journeyTools" />
    </div>
  );
};
