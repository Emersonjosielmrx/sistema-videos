import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {CORES} from './constants';

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progresso = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <div
      style={{
        position: 'absolute',
        top: 152,
        left: 60,
        right: 60,
        height: 6,
        borderRadius: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        overflow: 'hidden',
        zIndex: 95,
      }}
    >
      <div
        style={{
          width: `${progresso * 100}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${CORES.marca}, #F472B6)`,
          boxShadow: `0 0 10px ${CORES.marca}`,
          borderRadius: 3,
        }}
      />
    </div>
  );
};
