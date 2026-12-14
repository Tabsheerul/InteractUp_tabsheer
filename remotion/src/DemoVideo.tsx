import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { FPS } from './constants';
import { SCENES } from './timing';
import { HookScene } from './scenes/HookScene';
import { ProblemScene } from './scenes/ProblemScene';
import { TurnScene } from './scenes/TurnScene';
import { JourneyNavScene } from './scenes/JourneyNavScene';
import { JourneyToolsScene } from './scenes/JourneyToolsScene';
import { JourneyEcosystemScene } from './scenes/JourneyEcosystemScene';
import { ClosingScene } from './scenes/ClosingScene';

const SCENE_LIST: { id: string; Component: React.FC }[] = [
  { id: 'hook', Component: HookScene },
  { id: 'problem', Component: ProblemScene },
  { id: 'turn', Component: TurnScene },
  { id: 'journeyNav', Component: JourneyNavScene },
  { id: 'journeyTools', Component: JourneyToolsScene },
  { id: 'journeyEcosystem', Component: JourneyEcosystemScene },
  { id: 'closing', Component: ClosingScene },
];

export const DemoVideo: React.FC = () => {
  return (
    <div style={{ width: '100%', height: '100%', background: '#070910' }}>
      {SCENE_LIST.map(({ id, Component }) => {
        const meta = SCENES[id];
        if (!meta) return null;
        const from = Math.round(meta.start * FPS);
        const durationInFrames = Math.max(30, Math.round(meta.dur * FPS));
        return (
          <Sequence key={id} from={from} durationInFrames={durationInFrames}>
            <Audio src={staticFile(`audio/${id}.mp3`)} />
            <Component />
          </Sequence>
        );
      })}
    </div>
  );
};
