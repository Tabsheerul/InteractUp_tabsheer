import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { AUDIO_TIMING } from '../timing';
import { C } from '../constants';

export const SyncedCaption: React.FC<{ scene: string }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;
  const timing = AUDIO_TIMING[scene];
  if (!timing) return null;

  const entryOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 46,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 100px',
        opacity: entryOpacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '6px 9px',
          background: 'rgba(7, 9, 16, 0.84)',
          border: '1px solid rgba(246, 244, 238, 0.14)',
          borderRadius: 999,
          padding: '14px 28px',
          maxWidth: '78%',
        }}
      >
        {timing.words.map((word, idx) => {
          const isCurrent = currentTime >= word.start && currentTime <= word.end + 0.08;
          const isSpoken = currentTime >= word.start;
          return (
            <span
              key={`${word.text}-${idx}`}
              style={{
                color: isCurrent ? C.green : isSpoken ? C.ink : 'rgba(246, 244, 238, 0.38)',
                fontWeight: isCurrent ? 800 : 500,
                fontSize: 25,
                fontFamily: 'Inter, system-ui, sans-serif',
                letterSpacing: '-0.01em',
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
