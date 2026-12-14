import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../constants';

export const GradientBackground: React.FC<{ variant?: 'dark' | 'indigo' | 'emerald' }> = ({
  variant = 'dark',
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const shift = interpolate(frame, [0, Math.max(durationInFrames, 1)], [0, 140], {
    extrapolateRight: 'clamp',
  });

  const base = variant === 'indigo' ? '#1e1b4b' : C.bg;
  const glowA = variant === 'emerald' ? 'rgba(34, 197, 94, 0.24)' : 'rgba(139, 92, 246, 0.28)';
  const glowB = variant === 'indigo' ? 'rgba(67, 56, 202, 0.55)' : 'rgba(67, 56, 202, 0.22)';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: base,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 980,
          height: 980,
          borderRadius: 9999,
          left: -180 + shift,
          top: -280,
          background: `radial-gradient(circle, ${glowA} 0%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: 9999,
          right: -200 - shift * 0.5,
          bottom: -260,
          background: `radial-gradient(circle, ${glowB} 0%, transparent 65%)`,
        }}
      />
    </div>
  );
};
