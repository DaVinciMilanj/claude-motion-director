import React from 'react';
import { Composition, Sequence, AbsoluteFill } from 'remotion';
import { useFonts } from './lib.jsx';
import { S1Glyphs } from './S1Glyphs.jsx';
import { S2Fan } from './S2Fan.jsx';
import { S3Damage } from './S3Damage.jsx';
import { S4Ring } from './S4Ring.jsx';
import { S5Prompt } from './S5Prompt.jsx';
import { S6Editor } from './S6Editor.jsx';
import { S7Paper } from './S7Paper.jsx';
import { S8Sky } from './S8Sky.jsx';

const SEQ = [
  [S1Glyphs, 0, 87], [S2Fan, 77, 166], [S3Damage, 243, 338], [S4Ring, 579, 44],
  [S5Prompt, 620, 295], [S6Editor, 913, 157], [S7Paper, 1063, 215], [S8Sky, 1278, 330],
];

const Reel = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#030406' }}>
      {SEQ.map(([C, from, dur], i) => <Sequence key={i} from={from} durationInFrames={dur}><C /></Sequence>)}
    </AbsoluteFill>
  );
};

export const Root = () => <Composition id="Reel" component={Reel} durationInFrames={1608} fps={30} width={1080} height={1920} />;
