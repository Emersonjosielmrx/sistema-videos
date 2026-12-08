import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

export const RecorteVivo: React.FC<{
  fundo: string;
  recorte: string;
  caixa: [number, number, number, number];
  dur: number;
  como: string;
  contorno?: string;
}> = ({fundo, recorte, caixa, dur, como, contorno}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durationInFrames = Math.ceil(dur * fps);

  const [x, y, width, height] = caixa;

  // Basic animation based on 'como'
  let transform = '';
  let opacity = 1;

  if (frame < durationInFrames) {
    const progress = frame / durationInFrames;
    switch (como) {
      case 'aproximar':
        transform = `scale(${interpolate(frame, [0, durationInFrames], [0.8, 1])})`;
        opacity = interpolate(frame, [0, durationInFrames / 4], [0, 1]); // Fade in
        break;
      case 'saltar':
        transform = `translateY(${interpolate(frame, [0, durationInFrames / 2, durationInFrames], [20, -10, 0])}px)`;
        break;
      // Add other cases like 'impacto', 'entrarLado', 'balancar', 'flutuar', 'batida' if needed
      default:
        transform = 'scale(1)';
    }
  }

  return (
    <AbsoluteFill>
      <Img
        src={staticFile(fundo)}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${x}px`,
          top: `${y}px`,
          width: `${width - x}px`,
          height: `${height - y}px`,
          transform: transform,
          opacity: opacity,
          border: contorno ? `4px solid ${contorno}` : 'none',
          boxSizing: 'border-box',
        }}
      >
        <Img
          src={staticFile(recorte)}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'contain', // Use 'contain' to prevent distortion
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Placeholder for other vivo components if needed
// export const Camadas25D = ({camadas, dur, movimento}) => { ... };
// export const Profundidade = ({src, profundidade, dur, movimento, forca}) => { ... };
// export const Impacto = ({em, estilo, cor}) => { ... };
// export const Onda = ({}) => { ... };
// export const Ambiente = ({}) => { ... };
