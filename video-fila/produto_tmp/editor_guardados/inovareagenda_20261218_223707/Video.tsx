import {
  AbsoluteFill,
  Audio,
  Composition,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovareagenda_20261218_223707/public/briefing.json';

const {fontFamily} = loadFont();

// Cores do briefing
const COR_MARCA = briefing.cores.marca; // #F59E0B
const COR_APOIO = briefing.cores.apoio; // #1F2937
const COR_TEXTO = '#FFFFFF';

// Componente de Fundo com Ken Burns (zoom + pan suave)
const FundoFoto: React.FC<{
  src: string;
  duracaoFrames: number;
  zoomFim?: number;
  panX?: number;
  panY?: number;
}> = ({src, duracaoFrames, zoomFim = 1.18, panX = -30, panY = -15}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duracaoFrames], [1.0, zoomFim], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tx = interpolate(frame, [0, duracaoFrames], [0, panX], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ty = interpolate(frame, [0, duracaoFrames], [0, panY], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
        }}
        alt="Fundo"
      />
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.68) 50%, rgba(15,23,42,0.92) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

// Barra de Progresso no Topo
const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progresso = (frame / durationInFrames) * 100;
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 6,
        background: 'rgba(255,255,255,0.2)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso}%`,
          height: '100%',
          background: COR_MARCA,
          boxShadow: `0 0 12px ${COR_MARCA}`,
        }}
      />
    </div>
  );
};

// Badge de Contexto / Topo
const BadgeTopo: React.FC<{texto: string}> = ({texto}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const spr = spring({frame, fps, config: {damping: 12}});
  const translateY = interpolate(spr, [0, 1], [-40, 0]);
  const opacity = interpolate(spr, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 80,
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          background: 'rgba(31, 41, 55, 0.85)',
          border: `1.5px solid ${COR_MARCA}`,
          borderRadius: 30,
          padding: '10px 28px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: COR_MARCA,
            boxShadow: `0 0 10px ${COR_MARCA}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 800,
            color: COR_TEXTO,
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}
        >
          {texto}
        </span>
      </div>
    </div>
  );
};

// Cena 0: Pergunta
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const spr = spring({frame, fps, config: {damping: 12, stiffness: 120}});
  const entryScale = interpolate(spr, [0, 1], [0.82, 1]);
  const continuousScale = interpolate(frame, [0, 141], [1.0, 1.07], {extrapolateRight: 'clamp'});
  const cardTranslateY = interpolate(frame, [0, 141], [18, -18], {extrapolateRight: 'clamp'});
  const opacity = interpolate(spr, [0, 1], [0, 1]);

  // Selo de gancho entrando na segunda metade da cena para manter movimento contínuo
  const sprGancho = spring({frame: frame - 68, fps, config: {damping: 12}});
  const ganchoOpacity = interpolate(sprGancho, [0, 1], [0, 1]);
  const ganchoY = interpolate(sprGancho, [0, 1], [35, 0]);

  // Barra de destaque animada abaixo da pergunta
  const barWidth = interpolate(frame, [15, 115], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Destaque progressivo nas palavras-chave sincronizado com a fala
  const hlAprovar = frame >= 22;
  const hlHorario = frame >= 82;

  return (
    <AbsoluteFill>
      <FundoFoto src="img_0.jpg" duracaoFrames={141} zoomFim={1.26} panX={-55} panY={-30} />
      <BadgeTopo texto="Inovare Agenda" />
      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 70,
          right: 70,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 28,
          textAlign: 'center',
          transform: `scale(${entryScale * continuousScale}) translateY(${cardTranslateY}px)`,
          opacity,
          zIndex: 50,
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.72)',
            border: `2.5px solid ${COR_MARCA}`,
            borderRadius: 28,
            padding: '40px 42px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 54,
              fontWeight: 900,
              color: COR_TEXTO,
              lineHeight: 1.25,
              textTransform: 'uppercase',
              textShadow: '0 4px 12px rgba(0,0,0,0.8)',
            }}
          >
            Preciso{' '}
            <span style={{color: hlAprovar ? COR_MARCA : COR_TEXTO}}>aprovar</span>{' '}
            toda vez que o cliente muda o{' '}
            <span style={{color: hlHorario ? COR_MARCA : COR_TEXTO}}>horário?</span>
          </span>
          <div
            style={{
              marginTop: 26,
              height: 6,
              width: '100%',
              background: 'rgba(255,255,255,0.15)',
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${barWidth}%`,
                background: COR_MARCA,
                boxShadow: `0 0 14px ${COR_MARCA}`,
              }}
            />
          </div>
        </div>

        <div
          style={{
            opacity: ganchoOpacity,
            transform: `translateY(${ganchoY}px)`,
            background: COR_MARCA,
            borderRadius: 18,
            padding: '16px 32px',
            boxShadow: '0 14px 35px rgba(245, 158, 11, 0.4)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              color: '#121216',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {briefing.gancho_tela}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (O imprevisto)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scaleVideo = interpolate(frame, [0, 225], [1.0, 1.06], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleVideo})`,
          filter: 'contrast(1.14) saturate(1.08) brightness(1.03)',
        }}
      />
      {/* Vinheta lateral e gradiente cinematográfico para destacar o apresentador */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(15,23,42,0) 42%, rgba(10,15,28,0.72) 100%)',
        }}
      />
      {/* Recorte de luz (hair light sutil) para separar o apresentador do fundo */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(245, 158, 11, 0.22) 0%, rgba(255, 255, 255, 0.08) 22%, rgba(0, 0, 0, 0) 52%)',
          mixBlendMode: 'screen',
        }}
      />
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.22) 38%, rgba(15,23,42,0.86) 100%)',
        }}
      />
      <BadgeTopo texto="O imprevisto" />
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 60,
          right: 60,
          background: 'rgba(31, 41, 55, 0.9)',
          borderLeft: `6px solid ${COR_MARCA}`,
          borderRadius: '0 16px 16px 0',
          padding: '24px 30px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          zIndex: 50,
        }}
      >
        <p
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 800,
            color: COR_TEXTO,
            margin: 0,
            lineHeight: 1.3,
            textShadow: '0 2px 6px rgba(0,0,0,0.8)',
          }}
        >
          Troca longa de mensagens para remarcar.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Veo / Conversa WhatsApp Simulada
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo no fundo e no mockup ao longo de toda a cena (283 frames)
  const bgScale = interpolate(frame, [0, 283], [1.0, 1.24], {extrapolateRight: 'clamp'});
  const bgPanX = interpolate(frame, [0, 283], [0, -45], {extrapolateRight: 'clamp'});
  const phoneEntry = spring({frame, fps, config: {damping: 14}});
  const phoneScale = interpolate(frame, [0, 283], [0.97, 1.03], {extrapolateRight: 'clamp'});
  const phoneY = interpolate(phoneEntry, [0, 1], [50, 0]) + interpolate(frame, [0, 283], [10, -14], {extrapolateRight: 'clamp'});

  // Animação escalonada dos balões sincronizada com a fala ao longo de toda a cena
  const b1 = spring({frame: frame - 65, fps, config: {damping: 12, stiffness: 120}});
  const typingVisible = frame >= 115 && frame < 155;
  const typingSpr = spring({frame: frame - 115, fps, config: {damping: 14}});
  const b2 = spring({frame: frame - 155, fps, config: {damping: 12, stiffness: 120}});
  const b3 = spring({frame: frame - 205, fps, config: {damping: 12, stiffness: 110}});
  const seloPulso = frame >= 205 ? 1 + Math.sin((frame - 205) / 10) * 0.03 : 1;

  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile('video_2.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgPanX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: 'rgba(10, 15, 28, 0.88)',
        }}
      />
      <BadgeTopo texto="Como funciona — WhatsApp" />

      {/* Mockup do Celular com Chat */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          bottom: 410,
          background: '#081024',
          border: '2px solid rgba(245, 158, 11, 0.45)',
          borderRadius: 32,
          padding: '32px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          boxShadow: '0 28px 70px rgba(0,0,0,0.85)',
          zIndex: 50,
          overflow: 'hidden',
          transform: `translateY(${phoneY}px) scale(${phoneScale})`,
          opacity: interpolate(phoneEntry, [0, 1], [0, 1]),
        }}
      >
        {/* Topo do Chat */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            borderBottom: '1px solid rgba(255,255,255,0.14)',
            paddingBottom: 18,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              background: COR_MARCA,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily,
              fontWeight: 900,
              fontSize: 26,
              color: '#121216',
            }}
          >
            IA
          </div>
          <div>
            <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFF'}}>
              Agenda IA
            </div>
            <div style={{fontFamily, fontSize: 22, fontWeight: 700, color: COR_MARCA}}>
              Online • Resposta automática
            </div>
          </div>
        </div>

        {/* Balão 1: Cliente (slide-up + fade-in) */}
        <div
          style={{
            opacity: interpolate(b1, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(b1, [0, 1], [45, 0])}px)`,
            alignSelf: 'flex-start',
            background: '#1E293B',
            borderRadius: '22px 22px 22px 4px',
            padding: '22px 26px',
            maxWidth: '88%',
            border: '1.5px solid rgba(255,255,255,0.22)',
            boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          }}
        >
          <p style={{fontFamily, fontSize: 34, color: '#FFFFFF', margin: 0, fontWeight: 800, lineHeight: 1.3}}>
            Preciso mudar meu horário para amanhã às 15h.
          </p>
        </div>

        {/* Indicador Digitando... */}
        {typingVisible && (
          <div
            style={{
              opacity: interpolate(typingSpr, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(typingSpr, [0, 1], [24, 0])}px)`,
              alignSelf: 'flex-end',
              background: 'rgba(6, 95, 70, 0.55)',
              borderRadius: '20px 20px 4px 20px',
              padding: '16px 24px',
              border: '1px solid rgba(245, 158, 11, 0.45)',
            }}
          >
            <span style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#FDE68A'}}>
              Agenda IA digitando...
            </span>
          </div>
        )}

        {/* Balão 2: Resposta Automática (slide-up + fade-in) */}
        <div
          style={{
            opacity: interpolate(b2, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(b2, [0, 1], [45, 0])}px)`,
            alignSelf: 'flex-end',
            background: '#064E3B',
            borderRadius: '22px 22px 4px 22px',
            padding: '22px 26px',
            maxWidth: '88%',
            border: `2px solid ${COR_MARCA}`,
            boxShadow: '0 12px 28px rgba(0,0,0,0.5)',
          }}
        >
          <p style={{fontFamily, fontSize: 34, color: '#FFFFFF', margin: 0, fontWeight: 800, lineHeight: 1.3}}>
            ✓ Vaga remarcada com sucesso para amanhã às 15h! Sem conflito.
          </p>
        </div>

        {/* Balão 3: Selo Simulação (slide-up + pulso) */}
        <div
          style={{
            opacity: interpolate(b3, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(b3, [0, 1], [35, 0])}px) scale(${seloPulso})`,
            alignSelf: 'center',
            marginTop: 'auto',
            background: 'rgba(245, 158, 11, 0.22)',
            border: `1.5px dashed ${COR_MARCA}`,
            borderRadius: 16,
            padding: '12px 24px',
          }}
        >
          <span style={{fontFamily, fontSize: 26, fontWeight: 800, color: COR_MARCA, textTransform: 'uppercase'}}>
            [ Simulação • Sem intervenção humana ]
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono / O Resultado + Checklist
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scaleVideo = interpolate(frame, [0, 245], [1.0, 1.06], {extrapolateRight: 'clamp'});

  const c1 = spring({frame: frame - 15, fps, config: {damping: 12}});
  const c2 = spring({frame: frame - 60, fps, config: {damping: 12}});
  const c3 = spring({frame: frame - 105, fps, config: {damping: 12}});

  return (
    <AbsoluteFill>
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleVideo})`,
        }}
      />
      <AbsoluteFill
        style={{
          background: 'linear-gradient(180deg, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.4) 40%, rgba(15,23,42,0.9) 100%)',
        }}
      />
      <BadgeTopo texto="O resultado" />

      {/* Checklist Lateral / Superior */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          zIndex: 50,
        }}
      >
        {[
          {txt: 'Sem aprovação manual de remarcações', spr: c1},
          {txt: 'Atendimento inteligente 24 horas', spr: c2},
          {txt: 'Zero conflito ou duplo agendamento', spr: c3},
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              opacity: interpolate(item.spr, [0, 1], [0, 1]),
              transform: `translateX(${interpolate(item.spr, [0, 1], [-30, 0])}px)`,
              background: 'rgba(31, 41, 55, 0.92)',
              border: `2px solid ${COR_MARCA}`,
              borderRadius: 16,
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: COR_MARCA,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontWeight: 900,
                fontSize: 22,
                color: '#121216',
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: COR_TEXTO,
                textTransform: 'uppercase',
              }}
            >
              {item.txt}
            </span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const spr = spring({frame, fps, config: {damping: 10}});
  const scale = interpolate(spr, [0, 1], [0.85, 1]);
  const opacity = interpolate(spr, [0, 1], [0, 1]);

  // Pulso do botão
  const pulso = Math.sin(frame / 8) * 0.04 + 1;

  return (
    <AbsoluteFill>
      <FundoFoto src="img_4.jpg" duracaoFrames={120} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
          textAlign: 'center',
          zIndex: 50,
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 64,
            fontWeight: 900,
            color: COR_MARCA,
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: 20,
            textShadow: '0 4px 15px rgba(0,0,0,0.9)',
          }}
        >
          Agenda IA
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 800,
            color: COR_TEXTO,
            marginBottom: 50,
            lineHeight: 1.3,
            textShadow: '0 3px 10px rgba(0,0,0,0.8)',
          }}
        >
          Agendamentos automáticos com IA direto no WhatsApp.
        </div>

        {/* Botão Pulsando */}
        <div
          style={{
            background: COR_MARCA,
            borderRadius: 30,
            padding: '24px 50px',
            boxShadow: `0 15px 40px rgba(245, 158, 11, 0.5)`,
            transform: `scale(${pulso})`,
            marginBottom: 30,
            border: '2px solid #FFF',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 38,
              fontWeight: 900,
              color: '#121216',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: 'rgba(255,255,255,0.9)',
            textShadow: '0 2px 6px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente Principal Raiz
export const Raiz: React.FC = () => {
  const duracaoFrames = Math.ceil(briefing.duracao_s * 30);

  return (
    <AbsoluteFill style={{background: COR_APOIO, fontFamily}}>
      <BarraProgresso />
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Sequenciamento exato das cenas conforme briefing.json */}
      <Sequence from={0} durationInFrames={Math.ceil((4.69 - 0.0) * 30)}>
        <Cena0 />
      </Sequence>

      <Sequence from={Math.round(4.34 * 30)} durationInFrames={Math.ceil((11.85 - 4.34) * 30)}>
        <Cena1 />
      </Sequence>

      <Sequence from={Math.round(11.50 * 30)} durationInFrames={Math.ceil((20.92 - 11.50) * 30)}>
        <Cena2 />
      </Sequence>

      <Sequence from={Math.round(20.57 * 30)} durationInFrames={Math.ceil((28.75 - 20.57) * 30)}>
        <Cena3 />
      </Sequence>

      <Sequence from={Math.round(28.40 * 30)} durationInFrames={Math.ceil((32.35 - 28.40) * 30)}>
        <Cena4 />
      </Sequence>

      {/* Legenda Karaoke Global (exceto no cartão final) */}
      <Sequence from={0} durationInFrames={Math.round(28.40 * 30)}>
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          tamanho={46}
          base={360}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Raiz}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
