import {AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, staticFile, useVideoConfig, Img, interpolate, spring, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {briefing} from './briefing';
import {Karaoke} from '../../lib/karaoke';
import React from 'react';

const {fontFamily} = loadFont();

const Fundo = ({src, opacity}: {src: string, opacity?: number}) => (
  <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: opacity ?? 0.6}} />
  </AbsoluteFill>
);

const VideoDono = ({src, rotulo}: {src: string, rotulo: string}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 30 * 10], [1, 1.06]);
  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom})`
        }}
      />
      <div style={{
        position: 'absolute', top: 150, left: 60, right: 60,
        textAlign: 'center', fontSize: 48, fontWeight: 900, color: briefing.cores.texto_sobre_marca,
        background: briefing.cores.marca, padding: '10px 20px', borderRadius: 16
      }}>
        {rotulo}
      </div>
    </AbsoluteFill>
  );
};

const CenaPergunta = ({fala, foto}: {fala: string, foto: string}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 15], [0.9, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Fundo src={foto} opacity={0.3} />
      <div style={{
        position: 'absolute', top: 300, left: 60, right: 60,
        fontSize: 96, fontWeight: 900, color: 'white', textAlign: 'center',
        transform: `scale(${scale})`, textShadow: '0 5px 15px rgba(0,0,0,0.5)'
      }}>
        {fala}
      </div>
    </AbsoluteFill>
  );
};

const CenaCartao = () => {
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', background: briefing.cores.fundo_escuro}}>
      <Fundo src="img_4.jpg" opacity={0.2} />
      <div style={{
        fontSize: 80, fontWeight: 900, color: briefing.cores.texto_sobre_marca,
        textAlign: 'center', marginBottom: 40
      }}>
        {briefing.marca}
      </div>
      <div style={{
        background: briefing.cores.marca, color: briefing.cores.texto_sobre_marca,
        fontSize: 48, fontWeight: 900, padding: '20px 40px', borderRadius: 30
      }}>
        {briefing.convite}
      </div>
      <div style={{marginTop: 40, fontSize: 32, color: briefing.cores.apoio}}>
        {briefing.arroba}
      </div>
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoContent}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};

const VideoContent: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.1} />

      {briefing.cenas.map((cena) => (
        <Sequence key={cena.n} from={Math.floor(cena.ini * fps)} durationInFrames={Math.ceil((cena.fim - cena.ini) * fps)}>
          {cena.tipo === 'pergunta' && <CenaPergunta fala={cena.fala} foto={cena.foto!} />}
          {cena.tipo === 'dono' && <VideoDono src={cena.video!} rotulo={cena.rotulo!} />}
          {cena.tipo === 'cartao' && <CenaCartao />}
        </Sequence>
      ))}

      {/* Não mostrar Karaoke no cartão final (cena 4) */}
      <Sequence from={0} durationInFrames={Math.floor(25.84 * fps)}>
        <Karaoke
          palavras={briefing.palavras.filter(p => p.cena < 4)}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          base={360}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
