import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const progress = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        overflow: 'hidden',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          borderRadius: 4,
          background: 'linear-gradient(90deg, #EC4899 0%, #F43F5E 70%, #FFFFFF 100%)',
          boxShadow: '0 0 14px rgba(236, 72, 153, 0.9)',
        }}
      />
    </div>
  );
};
