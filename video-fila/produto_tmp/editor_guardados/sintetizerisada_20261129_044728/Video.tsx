import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const DURACAO_S = 32.19;
const FPS = 30;
const TOTAL_FRAMES = Math.ceil(DURACAO_S * FPS);

const COR = {
  marca: '#FFA94D',
  apoio: '#1F2937',
  fundoEscuro: '#111827',
  textoSobreMarca: '#1F2937',
  branco: '#FFFFFF',
  suave: '#E5E7EB',
  verde: '#22C55E',
  alerta: '#EF4444',
};

const PALAVRAS_RAW: (PalavraK & {cena: number})[] = [
  {p: 'Seu', ini: 0.319, fim: 0.576, cena: 0},
  {p: 'cliente', ini: 0.589, fim: 0.956, cena: 0},
  {p: 'desiste', ini: 0.969, fim: 1.446, cena: 0},
  {p: 'quando', ini: 1.459, fim: 1.728, cena: 0},
  {p: 'precisa', ini: 1.741, fim: 2.219, cena: 0},
  {p: 'remarcar', ini: 2.231, fim: 2.709, cena: 0},
  {p: 'um', ini: 2.721, fim: 2.795, cena: 0},
  {p: 'horário', ini: 2.807, fim: 3.125, cena: 0},
  {p: 'marcado?', ini: 3.138, fim: 4.55, cena: 0, quebraApos: true},

  {p: 'Trocar', ini: 5.488, fim: 6.268, cena: 1, quebraAntes: true},
  {p: 'horários', ini: 6.268, fim: 6.688, cena: 1},
  {p: 'manualmente', ini: 6.688, fim: 7.288, cena: 1},
  {p: 'pelo', ini: 7.288, fim: 7.488, cena: 1},
  {p: 'WhatsApp', ini: 7.488, fim: 8.088, cena: 1},
  {p: 'travava', ini: 8.088, fim: 8.768, cena: 1, quebraLinha: true},
  {p: 'a rotina', ini: 8.768, fim: 9.228, cena: 1},
  {p: 'da', ini: 9.228, fim: 9.448, cena: 1},
  {p: 'recepção', ini: 9.448, fim: 10.128, cena: 1},
  {p: 'e', ini: 10.128, fim: 10.528, cena: 1},
  {p: 'gerava', ini: 10.528, fim: 10.788, cena: 1},
  {p: 'desencontros', ini: 10.788, fim: 11.568, cena: 1},
  {p: 'constantes.', ini: 11.568, fim: 12.248, cena: 1, quebraApos: true},

  {p: 'A', ini: 12.701, fim: 13.121, cena: 2, quebraAntes: true},
  {p: 'IA', ini: 13.121, fim: 13.501, cena: 2},
  {p: 'agenda,', ini: 13.501, fim: 14.041, cena: 2},
  {p: 'confirma', ini: 14.461, fim: 14.901, cena: 2},
  {p: 'e', ini: 14.901, fim: 15.181, cena: 2},
  {p: 'reagenda', ini: 15.181, fim: 15.961, cena: 2},
  {p: 'sozinha', ini: 15.961, fim: 16.581, cena: 2},
  {p: 'no', ini: 16.581, fim: 16.681, cena: 2},
  {p: 'WhatsApp,', ini: 16.681, fim: 17.221, cena: 2},
  {p: 'sem', ini: 17.661, fim: 17.821, cena: 2, quebraAntes: true},
  {p: 'conflito', ini: 17.821, fim: 18.501, cena: 2},
  {p: 'e', ini: 18.501, fim: 18.821, cena: 2, quebraAntes: true},
  {p: 'sem', ini: 18.821, fim: 19.101, cena: 2},
  {p: 'duplo', ini: 19.101, fim: 19.421, cena: 2},
  {p: 'agendamento.', ini: 19.421, fim: 20.25, cena: 2, quebraApos: true},

  {p: 'Minha', ini: 21.059, fim: 21.719, cena: 3, quebraAntes: true},
  {p: 'empresa', ini: 21.719, fim: 22.099, cena: 3},
  {p: 'tem', ini: 22.099, fim: 22.319, cena: 3},
  {p: 'agendamentos', ini: 22.319, fim: 22.919, cena: 3},
  {p: 'automáticos', ini: 22.919, fim: 23.599, cena: 3},
  {p: '24', ini: 23.599, fim: 24.039, cena: 3},
  {p: 'horas,', ini: 24.039, fim: 24.719, cena: 3},
  {p: 'mantendo', ini: 25.199, fim: 25.919, cena: 3},
  {p: 'a', ini: 25.919, fim: 26.119, cena: 3},
  {p: 'grade', ini: 26.119, fim: 26.399, cena: 3},
  {p: 'sempre', ini: 26.399, fim: 27.019, cena: 3},
  {p: 'certa', ini: 27.019, fim: 27.359, cena: 3},
  {p: 'sem', ini: 27.359, fim: 27.679, cena: 3},
  {p: 'esforço.', ini: 27.679, fim: 28.239, cena: 3, quebraApos: true},
];

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [0, TOTAL_FRAMES], [0, 100], {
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
        height: 8,
        borderRadius: 99,
        background: 'rgba(255,255,255,0.22)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          borderRadius: 99,
          background: `linear-gradient(90deg, ${COR.marca}, #FFD08A)`,
          boxShadow: `0 0 14px ${COR.marca}`,
        }}
      />
    </div>
  );
};

/* ---------------- CENA 0: PERGUNTA (0.00s - 5.22s) ---------------- */
const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(frame, [0, 157], [1.0, 1.14], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 157], [0, -28], {extrapolateRight: 'clamp'});
  const auraPulse = 0.28 + Math.sin(frame * 0.14) * 0.1;

  const cardIn = spring({frame: frame - 2, fps, config: {damping: 14, stiffness: 190}});
  const desistePop = spring({frame: frame - Math.round(0.95 * fps), fps, config: {damping: 12, stiffness: 200}});
  const remarcarPop = spring({frame: frame - Math.round(2.2 * fps), fps, config: {damping: 12, stiffness: 200}});
  const phoneIn = spring({frame: frame - 4, fps, config: {damping: 14, stiffness: 175}});
  const msg1In = spring({frame: frame - 8, fps, config: {damping: 11, stiffness: 195}});
  const msg2In = spring({frame: frame - Math.round(1.5 * fps), fps, config: {damping: 11, stiffness: 195}});
  const alertaStart = Math.round(2.75 * fps);
  const alertaVisivel = frame >= alertaStart;
  const alertaIn = spring({frame: frame - alertaStart, fps, config: {damping: 13, stiffness: 220}});
  const alertaOpacity = interpolate(frame, [alertaStart, alertaStart + 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const alertaPulse = 1 + Math.sin(frame * 0.22) * 0.03;
  const phoneFloat = Math.sin(frame * 0.14) * 7;
  const groupZoom = interpolate(frame, [0, 157], [0.98, 1.07], {extrapolateRight: 'clamp'});

  const saida = interpolate(t, [4.87, 5.22], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: saida, overflow: 'hidden', background: COR.fundoEscuro}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translateX(${panX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 35%, rgba(255,169,77,${auraPulse}), rgba(17,24,39,0.88) 72%)`,
        }}
      />

      {/* Grafismo de grade sutil em movimento */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,169,77,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,169,77,0.07) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          backgroundPosition: `${-frame * 0.6}px ${-frame * 0.4}px`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          bottom: 375,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 30,
          transform: `scale(${groupZoom})`,
        }}
      >
        {/* Selo gancho_tela fixo desde o início */}
        <div
          style={{
            opacity: cardIn,
            transform: `translateY(${interpolate(cardIn, [0, 1], [-14, 0])}px)`,
            background: COR.marca,
            color: COR.textoSobreMarca,
            fontFamily,
            fontWeight: 900,
            fontSize: 34,
            padding: '10px 28px',
            borderRadius: 999,
            letterSpacing: 0.4,
            boxShadow: '0 10px 28px rgba(255,169,77,0.38)',
          }}
        >
          Remarcar horário no WhatsApp
        </div>

        {/* Título GIGANTE sem redundância */}
        <div
          style={{
            width: '100%',
            background: 'rgba(17, 24, 39, 0.92)',
            border: `2px solid rgba(255, 169, 77, 0.45)`,
            borderRadius: 32,
            padding: '34px 36px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
            transform: `scale(${interpolate(cardIn, [0, 1], [0.92, 1])}) translateY(${interpolate(cardIn, [0, 1], [24, 0])}px)`,
            opacity: cardIn,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 58,
              fontWeight: 900,
              lineHeight: 1.16,
              color: COR.branco,
              textAlign: 'center',
              textWrap: 'balance',
            }}
          >
            Seu cliente{' '}
            <span
              style={{
                display: 'inline-block',
                background: desistePop > 0.05 ? COR.marca : 'transparent',
                color: desistePop > 0.05 ? COR.textoSobreMarca : COR.branco,
                padding: desistePop > 0.05 ? '2px 14px' : '2px 0px',
                borderRadius: 14,
                transform: `scale(${interpolate(desistePop, [0, 1], [0.95, 1])})`,
              }}
            >
              desiste
            </span>{' '}
            quando precisa{' '}
            <span
              style={{
                display: 'inline-block',
                background: remarcarPop > 0.05 ? COR.marca : 'transparent',
                color: remarcarPop > 0.05 ? COR.textoSobreMarca : COR.branco,
                padding: remarcarPop > 0.05 ? '2px 14px' : '2px 0px',
                borderRadius: 14,
                transform: `scale(${interpolate(remarcarPop, [0, 1], [0.95, 1])})`,
              }}
            >
              remarcar
            </span>{' '}
            um horário?
          </div>
        </div>

        {/* Mockup animado de smartphone já no segundo 0 preenchendo a metade inferior */}
        <div
          style={{
            width: 840,
            opacity: phoneIn,
            transform: `translateY(${interpolate(phoneIn, [0, 1], [48, 0]) + phoneFloat}px) perspective(1100px) rotateY(-4deg)`,
            background: '#0F172A',
            border: '4px solid rgba(255,255,255,0.2)',
            borderRadius: 38,
            padding: '22px 26px 26px',
            boxShadow: '0 26px 60px rgba(0,0,0,0.65)',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {/* Cabeçalho WhatsApp */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
              paddingBottom: 14,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: '#22C55E',
                  color: '#052E16',
                  fontFamily,
                  fontWeight: 900,
                  fontSize: 28,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                C
              </div>
              <div style={{fontFamily, color: COR.branco, fontSize: 32, fontWeight: 800}}>
                Cliente · WhatsApp
              </div>
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.12)',
                color: COR.suave,
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                padding: '4px 16px',
                borderRadius: 999,
              }}
            >
              Simulação
            </div>
          </div>

          {/* Mensagem 1 do cliente */}
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '88%',
              opacity: msg1In,
              transform: `translateY(${interpolate(msg1In, [0, 1], [18, 0])}px)`,
              background: '#1E293B',
              border: '1.5px solid rgba(255,255,255,0.12)',
              borderRadius: '22px 22px 22px 6px',
              padding: '16px 22px',
              fontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COR.branco,
              lineHeight: 1.25,
            }}
          >
            Oi, preciso remarcar meu horário...
          </div>

          {/* Mensagem 2 de desistência */}
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '88%',
              opacity: msg2In,
              transform: `translateY(${interpolate(msg2In, [0, 1], [22, 0])}px)`,
              background: '#450A0A',
              border: `2px solid #F87171`,
              borderRadius: '22px 22px 22px 6px',
              padding: '16px 22px',
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.25,
            }}
          >
            Ninguém responde, deixa pra lá.
          </div>

          {/* Alerta de desistência — entra limpo sem ghosting */}
          {alertaVisivel && (
            <div
              style={{
                opacity: alertaOpacity,
                transform: `translateY(${interpolate(alertaIn, [0, 1], [15, 0])}px) scale(${alertaPulse})`,
                background: 'rgba(127, 29, 29, 0.96)',
                border: `2px solid ${COR.alerta}`,
                borderRadius: 18,
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                fontFamily,
                color: COR.branco,
                fontSize: 32,
                fontWeight: 800,
              }}
            >
              <span style={{color: '#FCA5A5'}}>✕</span> Atendimento perdido na recepção
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- CENA 1: DONO — O PROBLEMA (4.87s - 13.05s) ---------------- */
const Cena1Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 4.87 + frame / fps;

  // Transição rápida de entrada (whip-in + zoom-through suave nos primeiros 10 frames)
  const entrada = interpolate(frame, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const entradaX = interpolate(entrada, [0, 1], [140, 0]);
  const entradaZoom = interpolate(entrada, [0, 1], [1.14, 1.0]);

  const fase2 = tAbs >= 8.05;
  const fase3 = tAbs >= 10.75;

  // Punch-in digital seco de 1.13x na transição para 'Recepção travada' e 1.17x em 'Desencontros'
  const punchScale = fase3 ? 1.17 : fase2 ? 1.13 : 1.0;
  const punchY = fase3 ? 72 : fase2 ? 62 : 44;
  const baseZoom = interpolate(frame, [0, 246], [1.0, 1.05], {extrapolateRight: 'clamp'});
  const zoom = baseZoom * punchScale * entradaZoom;

  const headerIn = spring({frame: frame - 4, fps, config: {damping: 15, stiffness: 180}});
  const popFase = spring({
    frame: fase3
      ? frame - Math.round((10.75 - 4.87) * fps)
      : fase2
      ? frame - Math.round((8.05 - 4.87) * fps)
      : frame - 8,
    fps,
    config: {damping: 13, stiffness: 200},
  });

  const pulseDot = 0.75 + Math.sin(frame * 0.28) * 0.25;
  const titulo = fase3
    ? 'Desencontros constantes'
    : fase2
    ? 'Recepção travada'
    : 'Troca manual no WhatsApp';

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: COR.fundoEscuro, opacity: entrada}}>
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateX(${entradaX}px) translateY(${punchY}px) scale(${zoom})`,
        }}
      />
      {/* Vinheta superior leve para contraste do header sem tocar no rosto */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 430,
          background: 'linear-gradient(180deg, rgba(17,24,39,0.82) 0%, rgba(17,24,39,0) 100%)',
        }}
      />

      {/* Faixa superior segura: y = 172..370 (headroom livre acima do cabelo) */}
      <div
        style={{
          position: 'absolute',
          top: 172,
          left: 60,
          right: 60,
          opacity: headerIn,
          transform: `translateY(${interpolate(headerIn, [0, 1], [-24, 0])}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div
            style={{
              background: COR.marca,
              color: COR.textoSobreMarca,
              fontFamily,
              fontWeight: 900,
              fontSize: 32,
              padding: '7px 22px',
              borderRadius: 12,
              letterSpacing: 0.6,
            }}
          >
            01 · O PROBLEMA
          </div>
        </div>

        <div
          style={{
            background: 'rgba(17, 24, 39, 0.92)',
            border: `2px solid rgba(255, 169, 77, 0.65)`,
            borderRadius: 22,
            padding: '18px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
            transform: `scale(${interpolate(popFase, [0, 1], [0.94, 1])})`,
            boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: COR.marca,
                opacity: pulseDot,
                boxShadow: `0 0 14px ${COR.marca}`,
                flexShrink: 0,
              }}
            />
            <div
              style={{
                fontFamily,
                fontSize: 40,
                fontWeight: 900,
                color: COR.branco,
                lineHeight: 1.15,
              }}
            >
              {titulo}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- CENA 2: DONO — COMO FUNCIONA (12.70s - 20.72s) ---------------- */
const Cena2ComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 12.7 + frame / fps;

  // Plano vertical contínuo com headroom livre e overlays elegantes no terço inferior
  const zoom = interpolate(frame, [0, 241], [1.0, 1.06], {extrapolateRight: 'clamp'});
  const headerIn = spring({frame: frame - 2, fps, config: {damping: 15, stiffness: 185}});
  const badgeConfirmPulse = 1 + Math.sin(frame * 0.24) * 0.025;

  const etapas = [
    {num: '1', texto: 'Agenda', ativo: tAbs >= 13.45},
    {num: '2', texto: 'Confirma', ativo: tAbs >= 14.4},
    {num: '3', texto: 'Reagenda', ativo: tAbs >= 15.15},
  ];

  const trocaFrame = Math.round((17.55 - 12.7) * fps);
  const etapasOut = interpolate(frame, [trocaFrame - 6, trocaFrame + 4], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const semConflitoIn = spring({
    frame: frame - trocaFrame,
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const semConflitoOpacity = interpolate(frame, [trocaFrame, trocaFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Simulação de WhatsApp animada em cascata (faixa inferior, abaixo do rosto e acima da legenda)
  const chatIn = spring({frame: frame - 8, fps, config: {damping: 15, stiffness: 170}});
  const m1In = spring({frame: frame - Math.round((13.4 - 12.7) * fps), fps, config: {damping: 14, stiffness: 190}});
  const m2In = spring({frame: frame - Math.round((14.4 - 12.7) * fps), fps, config: {damping: 14, stiffness: 190}});
  const m3In = spring({frame: frame - Math.round((15.3 - 12.7) * fps), fps, config: {damping: 14, stiffness: 190}});

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: COR.fundoEscuro}}>
      {/* Apresentador em plano vertical contínuo (headroom amplo e rosto/queixo 100% livres acima dos overlays) */}
      <OffthreadVideo
        src={staticFile('dono_2.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 18%',
          transform: `translateY(-230px) scale(${zoom})`,
        }}
      />

      {/* Vinheta superior leve para o rótulo e inferior para os overlays */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 300,
          background: 'linear-gradient(180deg, rgba(17,24,39,0.78) 0%, rgba(17,24,39,0) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 1080,
          background: 'linear-gradient(0deg, rgba(17,24,39,0.92) 0%, rgba(17,24,39,0.65) 55%, rgba(17,24,39,0) 100%)',
        }}
      />

      {/* Faixa superior: tag 02 · COMO FUNCIONA */}
      <div
        style={{
          position: 'absolute',
          top: 172,
          left: 60,
          right: 60,
          opacity: headerIn,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            background: COR.marca,
            color: COR.textoSobreMarca,
            fontFamily,
            fontWeight: 900,
            fontSize: 32,
            padding: '7px 22px',
            borderRadius: 12,
            display: 'inline-block',
          }}
        >
          02 · COMO FUNCIONA
        </div>
      </div>

      {/* Barra de etapas com transição suave (slide vertical + fade) para Sem conflito */}
      <div
        style={{
          position: 'absolute',
          top: 1005,
          left: 60,
          right: 60,
          height: 76,
        }}
      >
        {etapasOut > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              gap: 12,
              width: '100%',
              opacity: etapasOut,
              transform: `translateY(${interpolate(etapasOut, [0, 1], [-18, 0])}px)`,
            }}
          >
            {etapas.map((et) => {
              const pulse = et.ativo ? 1 + Math.sin(frame * 0.2) * 0.02 : 1;
              return (
                <div
                  key={et.num}
                  style={{
                    flex: 1,
                    background: et.ativo ? 'rgba(17, 24, 39, 0.94)' : 'rgba(31, 41, 55, 0.82)',
                    border: `2.5px solid ${et.ativo ? COR.marca : 'rgba(255,255,255,0.2)'}`,
                    borderRadius: 18,
                    padding: '13px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    transform: `scale(${pulse})`,
                    boxShadow: et.ativo ? '0 10px 26px rgba(255,169,77,0.28)' : 'none',
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: et.ativo ? COR.marca : 'rgba(255,255,255,0.16)',
                      color: et.ativo ? COR.textoSobreMarca : COR.branco,
                      fontFamily,
                      fontWeight: 900,
                      fontSize: 26,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {et.ativo ? '✓' : et.num}
                  </div>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 33,
                      fontWeight: 900,
                      color: et.ativo ? COR.branco : '#CBD5E1',
                    }}
                  >
                    {et.texto}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {semConflitoOpacity > 0.01 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              opacity: semConflitoOpacity,
              transform: `translateY(${interpolate(semConflitoIn, [0, 1], [18, 0])}px) scale(${interpolate(semConflitoIn, [0, 1], [0.96, 1])})`,
              background: 'rgba(17, 24, 39, 0.95)',
              border: `2.5px solid ${COR.marca}`,
              borderRadius: 18,
              padding: '14px 22px',
              fontFamily,
              fontSize: 34,
              fontWeight: 900,
              color: COR.branco,
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 28px rgba(255,169,77,0.28)',
            }}
          >
            ✓ Sem conflito · Sem duplo agendamento
          </div>
        )}
      </div>

      {/* Overlay inferior: Card de conversa WhatsApp com perspectiva coerente (Cliente à esquerda, IA à direita) */}
      <div
        style={{
          position: 'absolute',
          top: 1096,
          left: 60,
          right: 60,
          opacity: chatIn,
          transform: `translateY(${interpolate(chatIn, [0, 1], [40, 0])}px)`,
          background: 'rgba(15, 23, 42, 0.94)',
          border: `2px solid rgba(255, 169, 77, 0.55)`,
          borderRadius: 26,
          padding: '18px 22px',
          boxShadow: '0 22px 48px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontFamily, fontSize: 32, fontWeight: 900, color: COR.marca}}>
            Cliente · WhatsApp
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,0.12)',
              color: COR.suave,
              fontFamily,
              fontSize: 32,
              fontWeight: 700,
              padding: '2px 14px',
              borderRadius: 999,
            }}
          >
            Simulação
          </div>
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            opacity: m1In,
            transform: `translateX(${interpolate(m1In, [0, 1], [-18, 0])}px)`,
            background: '#1E293B',
            color: COR.branco,
            fontFamily,
            fontSize: 32,
            fontWeight: 700,
            padding: '10px 18px',
            borderRadius: '18px 18px 18px 4px',
          }}
        >
          Posso remarcar para quinta às 15h?
        </div>

        <div
          style={{
            alignSelf: 'flex-end',
            opacity: m2In,
            transform: `translateX(${interpolate(m2In, [0, 1], [18, 0])}px) scale(${m2In > 0.9 ? badgeConfirmPulse : 1})`,
            background: '#14532D',
            border: `1.5px solid ${COR.verde}`,
            color: COR.branco,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            padding: '10px 18px',
            borderRadius: '18px 18px 4px 18px',
          }}
        >
          ✓ Horário reagendado e confirmado!
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- CENA 3: DONO — O RESULTADO (20.37s - 28.55s) ---------------- */
const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 20.37 + frame / fps;

  // Entrada em close-up (punch-in 1.12x) + slow push-in contínuo até 1.19x para diferenciar da Cena 1
  const gradeCerta = tAbs >= 25.2;
  const zoom = interpolate(frame, [0, 246], [1.12, 1.19], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 246], [-10, 10], {extrapolateRight: 'clamp'});
  const headerIn = spring({frame: frame - 4, fps, config: {damping: 15, stiffness: 180}});
  const checkPop = spring({
    frame: gradeCerta ? frame - Math.round((25.2 - 20.37) * fps) : frame - 10,
    fps,
    config: {damping: 10, stiffness: 220},
  });

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: COR.fundoEscuro}}>
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateY(64px) scale(${zoom}) translateX(${panX}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 440,
          background: 'linear-gradient(180deg, rgba(17,24,39,0.82) 0%, rgba(17,24,39,0) 100%)',
        }}
      />

      {/* Faixa superior segura: y = 175..405 */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          opacity: headerIn,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center'}}>
          <div
            style={{
              background: COR.marca,
              color: COR.textoSobreMarca,
              fontFamily,
              fontWeight: 900,
              fontSize: 32,
              padding: '7px 22px',
              borderRadius: 12,
            }}
          >
            03 · O RESULTADO
          </div>
        </div>

        <div
          style={{
            background: 'rgba(17, 24, 39, 0.94)',
            border: `2.5px solid ${COR.marca}`,
            borderRadius: 24,
            padding: '18px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            boxShadow: '0 14px 34px rgba(0,0,0,0.45)',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 39,
              fontWeight: 900,
              color: COR.branco,
              lineHeight: 1.15,
            }}
          >
            {gradeCerta ? 'Grade sempre certa, sem esforço' : 'Agendamentos automáticos 24h'}
          </div>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 14,
              background: COR.marca,
              color: COR.textoSobreMarca,
              fontFamily,
              fontWeight: 900,
              fontSize: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${interpolate(checkPop, [0, 1], [0.55, 1])})`,
              boxShadow: '0 0 22px rgba(255,169,77,0.55)',
            }}
          >
            ✓
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- CENA 4: CARTÃO FINAL (28.20s - 32.19s) ---------------- */
const Cena4CartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoom = interpolate(frame, [0, 120], [1.0, 1.16], {extrapolateRight: 'clamp'});
  const cardZoom = interpolate(frame, [0, 120], [0.98, 1.08], {extrapolateRight: 'clamp'});
  const logoIn = spring({frame: frame - 1, fps, config: {damping: 9, stiffness: 165}});
  const logoRot = interpolate(logoIn, [0, 1], [-18, 0]);
  const fraseIn = spring({frame: frame - 4, fps, config: {damping: 14, stiffness: 180}});
  const btnIn = spring({frame: frame - 6, fps, config: {damping: 11, stiffness: 185}});
  const arrobaIn = spring({frame: frame - 2, fps, config: {damping: 14, stiffness: 180}});

  const floatY = Math.sin(frame * 0.18) * 10;
  const floatRot = Math.sin(frame * 0.12) * 3;
  const btnPulse = 1.02 + Math.sin(frame * 0.24) * 0.02;
  const brilhoX = interpolate(frame % 36, [0, 36], [-220, 720]);

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: COR.apoio}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(14px)',
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, rgba(255,169,77,0.22), rgba(31,41,55,0.94) 68%)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 260,
          bottom: 340,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 42,
          transform: `scale(${cardZoom})`,
        }}
      >
        {/* Ícone calendário entrando com rotação elástica e flutuando */}
        <div
          style={{
            opacity: logoIn,
            transform: `translateY(${floatY}px) rotate(${logoRot + floatRot}deg) scale(${interpolate(logoIn, [0, 1], [0.65, 1])})`,
            width: 148,
            height: 148,
            borderRadius: 36,
            background: COR.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 50px rgba(255,169,77,0.42)',
          }}
        >
          <svg width="82" height="82" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="3" stroke={COR.textoSobreMarca} strokeWidth="2.3" />
            <path d="M16 3v4M8 3v4M3 10h18" stroke={COR.textoSobreMarca} strokeWidth="2.3" strokeLinecap="round" />
            <path d="M9 15l2 2 4-4" stroke={COR.textoSobreMarca} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Nome da marca */}
        <div
          style={{
            opacity: logoIn,
            fontFamily,
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: -1.5,
            color: COR.branco,
            textAlign: 'center',
            lineHeight: 1.05,
          }}
        >
          AGENDA <span style={{color: COR.marca}}>IA</span>
        </div>

        {/* 1 frase do produto */}
        <div
          style={{
            opacity: fraseIn,
            transform: `translateY(${interpolate(fraseIn, [0, 1], [20, 0])}px)`,
            fontFamily,
            fontSize: 44,
            fontWeight: 700,
            color: COR.suave,
            textAlign: 'center',
            lineHeight: 1.3,
            maxWidth: 860,
            textWrap: 'balance',
          }}
        >
          Agendamentos automáticos 24h direto no WhatsApp
        </div>

        {/* Botão CTA pulsando com brilho */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            opacity: btnIn,
            transform: `scale(${interpolate(btnIn, [0, 1], [0.82, 1]) * btnPulse})`,
            background: COR.marca,
            color: COR.textoSobreMarca,
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            padding: '30px 64px',
            borderRadius: 999,
            boxShadow: '0 18px 46px rgba(255,169,77,0.48)',
            letterSpacing: 0.8,
          }}
        >
          CHAME NO DIRECT
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: brilhoX,
              width: 110,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
              transform: 'skewX(-22deg)',
            }}
          />
        </div>

        {/* @conta */}
        <div
          style={{
            opacity: arrobaIn,
            transform: `translateY(${interpolate(arrobaIn, [0, 1], [16, 0])}px)`,
            background: 'rgba(17, 24, 39, 0.88)',
            border: '2px solid rgba(255,255,255,0.2)',
            borderRadius: 999,
            padding: '14px 36px',
            fontFamily,
            fontSize: 38,
            fontWeight: 800,
            color: COR.branco,
          }}
        >
          @sintetizerisada
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const volumeTrilha = (f: number) => {
    const seg = f / FPS;
    const fadeIn = interpolate(seg, [0, 0.8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const fadeOut = interpolate(seg, [DURACAO_S - 1.2, DURACAO_S], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const baseVol = seg >= 28.2 ? 0.2 : 0.1;
    return baseVol * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{background: COR.fundoEscuro}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volumeTrilha} />

      <Sequence from={0} durationInFrames={Math.ceil(5.22 * FPS)}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={Math.round(4.87 * FPS)} durationInFrames={Math.ceil((13.05 - 4.87) * FPS)}>
        <Cena1Problema />
      </Sequence>

      <Sequence from={Math.round(12.7 * FPS)} durationInFrames={Math.ceil((20.72 - 12.7) * FPS)}>
        <Cena2ComoFunciona />
      </Sequence>

      <Sequence from={Math.round(20.37 * FPS)} durationInFrames={Math.ceil((28.55 - 20.37) * FPS)}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={Math.round(28.2 * FPS)} durationInFrames={TOTAL_FRAMES - Math.round(28.2 * FPS)}>
        <Cena4CartaoFinal />
      </Sequence>

      <BarraProgresso />

      {/* Karaoke em todas as cenas exceto cartão final */}
      {t < 28.2 && (
        <Karaoke
          palavras={PALAVRAS_RAW}
          fontFamily={fontFamily}
          destaque={COR.marca}
          textoDestaque={COR.textoSobreMarca}
          tamanho={46}
          base={360}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoPrincipal}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={TOTAL_FRAMES}
    />
  );
};
