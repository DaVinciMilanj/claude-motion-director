// One composition, scenes as <Sequence>s. Later sequences paint on top; overlap 2–5 frames for transitions.
import React from 'react';
import { Composition, Sequence, AbsoluteFill } from 'remotion';
import { useFonts } from './lib.jsx';
import { ExampleScene } from './ExampleScene.jsx';

const FPS = 30;
const SCENES = [
  // [Component, fromFrame, durationInFrames]
  [ExampleScene, 0, 6 * FPS],
];

const Reel = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#030406' }}>
      {SCENES.map(([C, from, dur], i) => <Sequence key={i} from={from} durationInFrames={dur}><C /></Sequence>)}
    </AbsoluteFill>
  );
};

export const Root = () => (
  <Composition id="Reel" component={Reel} durationInFrames={6 * FPS} fps={FPS} width={1080} height={1920} />
);
