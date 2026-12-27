import {AbsoluteFill, Audio, staticFile, Sequence, useVideoConfig, useCurrentFrame, interpolate, spring, Img} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovareagenda_20261227_053901/public/briefing.json';

loadFont();

const {marca, cores} = briefing as any;

const PalavrasFormatadas = briefing.palavras.map((p: any) => ({
  p: p.p,
  ini: p.ini,
  fim: p.fim,
  quebraApos: false,
}));

export const Raiz: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: cores.fundo_escuro}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.1} />

      {briefing.cenas.map((cena: any, index: number) => (
        <Sequence
          key={index}
          from={cena.ini * fps}
          durationInFrames={(cena.fim - cena.ini) * fps}
        >
          <SceneContent cena={cena} />
        </Sequence>
      ))}

      <Karaoke
        palavras={PalavrasFormatadas}
        fontFamily="Montserrat"
        destaque={cores.destaque}
        textoDestaque={cores.texto_sobre_marca}
      />
    </AbsoluteFill>
  );
};

const SceneContent: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Movimento de zoom/pan para todas as cenas
  const scale = interpolate(frame, [0, durationInFrames], [1, 1.05]);

  if (cena.tipo === 'pergunta') {
    return (
      <AbsoluteFill>
        <div style={{height: '50%', overflow: 'hidden'}}>
            <Img src={staticFile(cena.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`}} />
        </div>
        <AbsoluteFill style={{top: '50%', backgroundColor: cores.fundo_escuro, justifyContent: 'center', alignItems: 'center', padding: 60}}>
          <div style={{color: 'white', fontSize: 60, fontWeight: 900, textAlign: 'center', textTransform: 'uppercase'}}>
            {cena.fala}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'dono') {
    return (
      <AbsoluteFill style={{transform: `scale(${scale})`}}>
        <video src={staticFile(cena.video)} style={{width: '100%', height: '100%', objectFit: 'cover'}} autoPlay muted />
        <div style={{
          position: 'absolute', top: 150, left: 60, right: 60,
          color: cores.marca, fontSize: 50, fontWeight: 800, textAlign: 'center',
          backgroundColor: 'rgba(31, 41, 55, 0.8)', padding: 20, borderRadius: 20
        }}>
          {cena.rotulo}
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'veo') {
    return (
      <AbsoluteFill style={{transform: `scale(${scale})`}}>
        <video src={staticFile(cena.video)} style={{width: '100%', height: '100%', objectFit: 'cover'}} autoPlay muted />
        {/* Placeholder para os cards do plano */}
        <div style={{position: 'absolute', bottom: 400, left: 60, right: 60, color: 'white', fontSize: 40, backgroundColor: 'rgba(0,0,0,0.5)', padding: 20, borderRadius: 20}}>
            IA agenda, confirma e reagenda sozinha.
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'cartao') {
      const pulse = spring({frame: frame % 30, fps: 30, config: {stiffness: 100}});
      return (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', backgroundColor: cores.fundo_escuro}}>
            <Img src={staticFile(cena.foto)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(10px) brightness(0.4)'}} />
            <div style={{position: 'absolute', top: '30%', color: cores.marca, fontSize: 80, fontWeight: 900}}>{marca}</div>
            <div style={{
                position: 'absolute', top: '50%', color: cores.texto_sobre_marca, fontSize: 40, fontWeight: 800,
                backgroundColor: cores.marca, padding: '20px 40px', borderRadius: 40, transform: `scale(${1 + pulse * 0.1})`
            }}>
                {briefing.convite.toUpperCase()}
            </div>
        </AbsoluteFill>
      )
  }

  return <div />;
};
