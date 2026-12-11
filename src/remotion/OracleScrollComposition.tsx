import { useLayoutEffect, useRef } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { drawJournalFrame, JournalFrame } from '../utils/storyChoreography';

export function OracleScrollComposition(props: JournalFrame) {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (context) drawJournalFrame(context, width, height, frame / Math.max(1, durationInFrames - 1), props);
  }, [frame, durationInFrames, width, height, props]);

  return <AbsoluteFill><canvas ref={canvas} width={width} height={height} style={{ width: '100%', height: '100%' }} /></AbsoluteFill>;
}
