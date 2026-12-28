import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';

export const FotoViva: React.FC<{ src: string; dur: number; panX?: number; panY?: number; de?: number; ate?: number; }>
 = ({src, dur, panX = 0, panY = 0, de = 1, ate = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durationInFrames = Math.ceil(dur * fps);

  const panXValue = interpolate(frame, [0, durationInFrames], [0, panX]);
  const panYValue = interpolate(frame, [0, durationInFrames], [0, panY]);
  const scale = interpolate(frame, [0, durationInFrames], [de, ate]);

  return (
    <Img
      src={staticFile(src)}
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: `translate(${panXValue}px, ${panYValue}px) scale(${scale})`,
      }}
    />
  );
};

export const Entrar: React.FC<{em: number; de: string; children: React.ReactNode}> = ({em, de, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const startFrame = Math.ceil(em * fps);

  const opacity = interpolate(frame, [startFrame - 10, startFrame], [0, 1]);

  let transform = '';
  switch (de) {
    case 'subir':
      transform = `translateY(${interpolate(frame, [startFrame - 10, startFrame], [50, 0])}px)`;
      break;
    case 'zoomDesfoque':
      const scale = interpolate(frame, [startFrame - 10, startFrame], [0.8, 1]);
      transform = `scale(${scale})`;
      break;
    default:
      transform = 'translateY(0px)';
  }

  return (
    <div
      style={{
        opacity,
        transform: `${transform} scale(${de === 'zoomDesfoque' ? interpolate(frame, [startFrame - 10, startFrame], [0.8, 1]) : 1})`,
        filter: de === 'zoomDesfoque' ? `blur(${interpolate(frame, [startFrame - 10, startFrame], [10, 0])}px)` : 'none',
      }}
    >
      {children}
    </div>
  );
};

export const Flutuar: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const translateY = interpolate(frame, [0, fps * 2], [0, -10], {
    extrapolate: 'clamp',
    easing: spring({fps, duration: 2, delay: 0, config: {damping: 10}}),
  });

  return <div style={{transform: `translateY(${translateY}px)`}}>{children}</div>;
};

export const Pulsar: React.FC<{children: React.ReactNode}> = ({children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame: frame,
    fps: fps,
    from: 1,
    to: 1.08,
    config: {damping: 10, mass: 1, stiffness: 100},
    durationInFrames: fps,
  });

  return <div style={{transform: `scale(${scale})`}}>{children}</div>;
};

// Placeholder for other effects if needed from EDITOR.md
// export const Parallax = ({ fundo, frente, dur, lado }) => { ... };
