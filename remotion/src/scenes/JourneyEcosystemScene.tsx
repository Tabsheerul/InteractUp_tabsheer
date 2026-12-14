import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserFrame } from '../components/BrowserFrame';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

const PILLS = [
  'Fluency & Weekend Sessions',
  'Mystery & Fixed Asset Audits',
  'Startup Launchpad Circles',
  'Weirdo Theatre Collective',
  'National Core Committee',
  'University Immersion Cohorts',
];

export const JourneyEcosystemScene: React.FC = () => {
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
          alignItems: 'center',
          justifyContent: 'center',
          gap: 50,
          padding: '0 80px',
        }}
      >
        <BrowserFrame url="interactup.in/immersion" width={1140} height={720}>
          <Img
            src={staticFile('screens/immersion.png')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left' }}
          />
        </BrowserFrame>

        <div style={{ width: 470, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, color: C.amber }}>
            13 ECOSYSTEMS • CAMPUS IMMERSION
          </div>
          <div style={{ fontWeight: 900, fontSize: 44, lineHeight: 1.08, color: C.ink }}>
            Every Pathway Open On Demand.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 10 }}>
            {PILLS.map((label, idx) => {
              const local = Math.max(0, frame - idx * 0.45 * fps);
              const opacity = interpolate(local, [0, 12], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const x = interpolate(local, [0, 14], [28, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              });
              return (
                <div
                  key={label}
                  style={{
                    padding: '14px 20px',
                    borderRadius: 16,
                    background: C.card,
                    border: '1px solid rgba(246,244,238,0.12)',
                    color: C.ink,
                    fontWeight: 700,
                    fontSize: 19,
                    opacity,
                    translate: `${x}px 0px`,
                  }}
                >
                  <span style={{ color: C.violet, marginRight: 10 }}>0{idx + 1}</span>
                  {label}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SyncedCaption scene="journeyEcosystem" />
    </div>
  );
};
