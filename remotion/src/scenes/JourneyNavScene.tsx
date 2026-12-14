import React from 'react';
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserFrame } from '../components/BrowserFrame';
import { GradientBackground } from '../components/GradientBackground';
import { SyncedCaption } from '../components/SyncedCaption';
import { C } from '../constants';

const PILLS = [
  '01 HOME LOUNGE',
  '02 IMMERSION',
  '03 SPEAK BOOTH',
  '04 EVENT GALLERY',
  '05 STREAK ARENA',
  '06 CIRCLE MATCHES',
  '07 ANNOUNCEMENTS',
  '08 COMMITTEE',
  '09 STARTUP LAUNCH',
  '10 MIND NUTRIENTS',
  '11 IMPACT & BRAND',
];

export const JourneyNavScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scrollPan = interpolate(frame, [0, 5.5 * fps], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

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
          gap: 52,
          padding: '0 80px',
        }}
      >
        {/* Left Curved Rail Showcase */}
        <div style={{ width: 420, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, color: C.green }}>
            SPATIAL ORBITAL RAIL + INK-BLEED GLSL
          </div>
          <div style={{ fontWeight: 900, fontSize: 44, lineHeight: 1.08, color: C.ink }}>
            11 Stages. Zero Guesswork.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {PILLS.map((label, idx) => {
              const t = idx / (PILLS.length - 1);
              const bowX = Math.round(Math.sin(t * Math.PI) * 24);
              const active = idx === Math.min(10, Math.floor(frame / 18));
              return (
                <div
                  key={label}
                  style={{
                    translate: `${bowX}px 0px`,
                    padding: '7px 14px',
                    borderRadius: 999,
                    width: 'fit-content',
                    background: active ? C.ink : 'rgba(255,255,255,0.06)',
                    color: active ? C.dayInk : C.soft,
                    border: '1px solid rgba(255,255,255,0.12)',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Live Screen with Subtle Motion Pan */}
        <BrowserFrame url="interactup.in/#home" width={1140} height={720}>
          <Img
            src={staticFile('screens/pillars.png')}
            style={{
              width: '100%',
              height: '125%',
              objectFit: 'cover',
              translate: `0px ${scrollPan}px`,
            }}
          />
        </BrowserFrame>
      </div>

      <SyncedCaption scene="journeyNav" />
    </div>
  );
};
