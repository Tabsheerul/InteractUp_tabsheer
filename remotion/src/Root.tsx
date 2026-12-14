import React from 'react';
import { Composition } from 'remotion';
import { DemoVideo } from './DemoVideo';
import { FPS, HEIGHT, WIDTH } from './constants';
import { SCENES } from './timing';

export const RemotionRoot: React.FC = () => {
  const lastScene = Object.values(SCENES).reduce((a, b) =>
    a.start + a.dur > b.start + b.dur ? a : b
  );
  const totalFrames = Math.ceil((lastScene.start + lastScene.dur) * FPS);

  return (
    <Composition
      id="InteractUpWalkthrough"
      component={DemoVideo}
      durationInFrames={totalFrames}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
