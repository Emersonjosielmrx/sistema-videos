import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {THEME} from './types';

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progresso = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.16)',
        borderRadius: 3,
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso * 100}%`,
          height: '100%',
          backgroundColor: THEME.marca,
          boxShadow: `0 0 12px ${THEME.marca}`,
          borderRadius: 3,
        }}
      />
    </div>
  );
};
