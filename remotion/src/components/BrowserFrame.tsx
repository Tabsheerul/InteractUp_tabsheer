import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../constants';

interface BrowserFrameProps {
  url: string;
  children: React.ReactNode;
  enterDelaySec?: number;
  width?: number;
  height?: number;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  url,
  children,
  enterDelaySec = 0,
  width = 1140,
  height = 700,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - enterDelaySec * fps);

  const opacity = interpolate(localFrame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const y = interpolate(localFrame, [0, 20], [42, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const sc = interpolate(localFrame, [0, 20], [0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        overflow: 'hidden',
        border: '1px solid rgba(246, 244, 238, 0.16)',
        background: C.surface,
        boxShadow: '0 32px 90px rgba(0, 0, 0, 0.55)',
        display: 'flex',
        flexDirection: 'column',
        opacity,
        translate: `0px ${y}px`,
        scale: `${sc}`,
      }}
    >
      {/* Clean Chrome-style address bar */}
      <div
        style={{
          height: 44,
          background: '#111422',
          borderBottom: '1px solid rgba(246, 244, 238, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 18px',
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#ef4444' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#f59e0b' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#22c55e' }} />
        </div>
        <div
          style={{
            padding: '4px 18px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.06)',
            color: C.soft,
            fontSize: 13,
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          {url}
        </div>
        <div style={{ width: 44 }} />
      </div>

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: C.bg }}>
        {children}
      </div>
    </div>
  );
};
