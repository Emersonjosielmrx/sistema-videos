import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  color?: string;
};

export const ProgressBar: React.FC<Props> = ({color = '#F59E0B'}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = Math.min(1, Math.max(0, frame / durationInFrames));
  const width = Math.round(progress * 1080);

  return (
    <div
      style={{
        position: 'absolute',
        top: 152,
        left: 0,
        width: 1080,
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width,
          height: '100%',
          backgroundColor: color,
          boxShadow: `0 0 12px ${color}`,
          borderRadius: '0 3px 3px 0',
        }}
      />
    </div>
  );
};
