import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  cor?: string;
  brilho?: string;
};

export const ProgressBar: React.FC<Props> = ({
  cor = '#E11D48',
  brilho = '#FACC15',
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        borderRadius: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        overflow: 'hidden',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${cor} 0%, ${brilho} 100%)`,
          borderRadius: 3,
          boxShadow: `0 0 10px ${cor}`,
        }}
      />
    </div>
  );
};
