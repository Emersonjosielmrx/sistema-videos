import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke, PalavraK} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovareagenda_20261210_215939/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const DURACAO_S = briefing.duracao_s;
const TOTAL_FRAMES = Math.ceil(DURACAO_S * FPS);

const COR = {
  marca: briefing.cores.marca,
  apoio: briefing.cores.apoio,
  fundo: briefing.cores.fundo_escuro,
  destaque: briefing.cores.destaque,
  textoSobreMarca: briefing.cores.texto_sobre_marca,
  branco: '#FFFFFF',
  cinzaClaro: '#E5E7EB',
  alerta: '#EF4444',
  verdeWa: '#22C55E',
};

const CENA0 = briefing.cenas[0];
const CENA1 = briefing.cenas[1];
const CENA2 = briefing.cenas[2];
const CENA3 = briefing.cenas[3];
const CENA4 = briefing.cenas[4];

const PALAVRAS_KARAOKE: PalavraK[] = briefing.palavras
  .filter((w) => w.cena < 4)
  .map((w, idx, arr) => ({
    p: w.p,
    ini: w.ini,
    fim: w.fim,
    quebraAntes: idx > 0 && arr[idx - 1].cena !== w.cena,
    fimBloco:
      idx === arr.length - 1
        ? CENA4.ini - 0.05
        : arr[idx + 1].cena !== w.cena
          ? Math.min(w.fim + 0.35, arr[idx + 1].ini - 0.05)
          : undefined,
  }));

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const progresso = interpolate(frame, [0, TOTAL_FRAMES - 1], [0, 100], {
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
        backgroundColor: 'rgba(255,255,255,0.22)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso}%`,
          height: '100%',
          backgroundColor: COR.marca,
          borderRadius: 99,
          boxShadow: `0 0 12px ${COR.marca}`,
        }}
      />
    </div>
  );
};

const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const durFrames = Math.round(CENA0.fim * fps);

  const scaleBg = interpolate(frame, [0, durFrames], [1.0, 1.15], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, durFrames], [0, -28], {
    extrapolateRight: 'clamp',
  });

  const badgeIn = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 180},
  });

  const palavrasPergunta: {texto: string; ini: number; destaque?: boolean}[] = [
    {texto: 'E SE', ini: 0.25},
    {texto: 'MUITAS PESSOAS', ini: 0.55, destaque: true},
    {texto: 'MANDAREM MENSAGEM', ini: 1.38},
    {texto: 'AO MESMO TEMPO?', ini: 2.36, destaque: true},
  ];

  const notificacoes = [
    {nome: 'Ana Paula', msg: 'Tem horário hoje?', ini: 1.1, top: 940},
    {nome: 'Carlos M.', msg: 'Quero agendar consulta', ini: 2.1, top: 1085},
    {nome: 'Juliana S.', msg: 'Ainda tem vaga amanhã?', ini: 3.1, top: 1230},
  ];

  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: saidaOp, backgroundColor: COR.fundo}}>
      <Img
        src={staticFile(CENA0.foto)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleBg}) translateX(${panX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.82) 0%, rgba(31,41,55,0.78) 55%, rgba(18,18,22,0.92) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 60,
          transform: `translateY(${interpolate(badgeIn, [0, 1], [-24, 0])}px) scale(${interpolate(badgeIn, [0, 1], [0.9, 1])})`,
          opacity: badgeIn,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: COR.marca,
          color: COR.textoSobreMarca,
          padding: '12px 26px',
          borderRadius: 99,
          fontFamily,
          fontWeight: 900,
          fontSize: 32,
          letterSpacing: 0.5,
          boxShadow: '0 10px 28px rgba(0,0,0,0.4)',
        }}
      >
        <span>INOVARE AGENDA</span>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {palavrasPergunta.map((bloco, i) => {
          const pFrame = Math.max(0, frame - Math.round(bloco.ini * fps));
          const pop = spring({
            frame: pFrame,
            fps,
            config: {damping: 13, stiffness: 200},
          });
          const visivel = t >= bloco.ini - 0.05;
          return (
            <div
              key={i}
              style={{
                opacity: visivel ? pop : 0,
                transform: `translateY(${interpolate(pop, [0, 1], [36, 0])}px)`,
                display: 'flex',
              }}
            >
              <span
                style={{
                  fontFamily,
                  fontWeight: 900,
                  fontSize: bloco.destaque ? 72 : 64,
                  lineHeight: 1.08,
                  color: bloco.destaque ? COR.textoSobreMarca : COR.branco,
                  backgroundColor: bloco.destaque ? COR.marca : 'transparent',
                  padding: bloco.destaque ? '8px 22px' : '0px 4px',
                  borderRadius: 16,
                  textShadow: bloco.destaque ? 'none' : '0 6px 20px rgba(0,0,0,0.65)',
                  textWrap: 'balance',
                }}
              >
                {bloco.texto}
              </span>
            </div>
          );
        })}
      </div>

      {notificacoes.map((n, idx) => {
        const startF = Math.round(n.ini * fps);
        const s = spring({
          frame: Math.max(0, frame - startF),
          fps,
          config: {damping: 15, stiffness: 190},
        });
        const show = frame >= startF;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: n.top,
              left: 60,
              right: 60,
              opacity: show ? s : 0,
              transform: `translateX(${interpolate(s, [0, 1], [120, 0])}px)`,
              backgroundColor: 'rgba(18, 22, 30, 0.92)',
              border: '2px solid rgba(245, 158, 11, 0.55)',
              borderRadius: 22,
              padding: '18px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 14px 32px rgba(0,0,0,0.55)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: COR.marca,
                  color: COR.textoSobreMarca,
                  fontFamily,
                  fontWeight: 900,
                  fontSize: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {n.nome[0]}
              </div>
              <div>
                <div
                  style={{
                    fontFamily,
                    fontWeight: 800,
                    fontSize: 32,
                    color: COR.branco,
                    lineHeight: 1.15,
                  }}
                >
                  {n.nome}
                </div>
                <div
                  style={{
                    fontFamily,
                    fontWeight: 600,
                    fontSize: 32,
                    color: COR.cinzaClaro,
                    lineHeight: 1.2,
                  }}
                >
                  {n.msg}
                </div>
              </div>
            </div>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 9,
                backgroundColor: COR.marca,
                flexShrink: 0,
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Cena1Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = CENA1.ini + frame / fps;
  const durFrames = Math.round((CENA1.fim - CENA1.ini) * fps);

  const entradaX = interpolate(frame, [0, 10], [1080, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scaleBg = interpolate(frame, [0, durFrames], [1.04, 1.18], {
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, durFrames], [-20, 26], {
    extrapolateRight: 'clamp',
  });

  const card1Start = Math.round((4.85 - CENA1.ini) * fps);
  const card1In = spring({
    frame: Math.max(0, frame - card1Start),
    fps,
    config: {damping: 14, stiffness: 180},
  });

  const ocupado = tAbs >= 6.08;
  const ocupadoPulse = ocupado ? 0.94 + 0.06 * Math.sin(frame * 0.45) : 1;
  const barraCarga = interpolate(tAbs, [4.85, 7.5], [38, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const card2Start = Math.round((7.62 - CENA1.ini) * fps);
  const varredura = spring({
    frame: Math.max(0, frame - card2Start),
    fps,
    config: {damping: 15, stiffness: 160},
  });

  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${entradaX}px)`,
        opacity: saidaOp,
        backgroundColor: COR.fundo,
      }}
    >
      <Img
        src={staticFile(CENA1.foto)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleBg}) translateX(${panX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.88) 0%, rgba(31,41,55,0.82) 55%, rgba(18,18,22,0.94) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span
            style={{
              backgroundColor: COR.alerta,
              color: COR.branco,
              fontFamily,
              fontWeight: 900,
              fontSize: 32,
              padding: '8px 22px',
              borderRadius: 99,
            }}
          >
            01 • O PROBLEMA
          </span>
        </div>
        <div
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: 56,
            lineHeight: 1.12,
            color: COR.branco,
            textWrap: 'balance',
          }}
        >
          {briefing.gancho_tela}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 60,
          right: 60,
          opacity: card1In,
          transform: `translateY(${interpolate(card1In, [0, 1], [40, 0])}px)`,
          backgroundColor: 'rgba(18, 22, 30, 0.94)',
          border: `3px solid ${ocupado ? COR.alerta : COR.marca}`,
          borderRadius: 28,
          padding: 34,
          boxShadow: '0 20px 48px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 22,
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily,
              fontWeight: 800,
              fontSize: 34,
              color: COR.branco,
            }}
          >
            HORÁRIO DE PICO
          </span>
          <span
            style={{
              transform: `scale(${ocupadoPulse})`,
              backgroundColor: ocupado ? COR.alerta : COR.marca,
              color: ocupado ? COR.branco : COR.textoSobreMarca,
              fontFamily,
              fontWeight: 900,
              fontSize: 32,
              padding: '8px 20px',
              borderRadius: 14,
            }}
          >
            {ocupado ? 'LINHA OCUPADA' : 'EM ESPERA'}
          </span>
        </div>

        <div
          style={{
            width: '100%',
            height: 24,
            backgroundColor: 'rgba(255,255,255,0.12)',
            borderRadius: 99,
            overflow: 'hidden',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: `${barraCarga}%`,
              height: '100%',
              backgroundColor: ocupado ? COR.alerta : COR.marca,
              borderRadius: 99,
            }}
          />
        </div>

        <div
          style={{
            fontFamily,
            fontWeight: 600,
            fontSize: 34,
            color: COR.cinzaClaro,
            lineHeight: 1.3,
          }}
        >
          {ocupado
            ? 'Telefone só dá ocupado quando mais clientes ligam.'
            : 'Vários pacientes tentando marcar ao mesmo tempo.'}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 840,
          left: 60,
          width: `${interpolate(varredura, [0, 1], [0, 960])}px`,
          height: 6,
          backgroundColor: COR.marca,
          borderRadius: 99,
          boxShadow: `0 0 18px ${COR.marca}`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 890,
          left: 60,
          right: 60,
          opacity: tAbs >= 7.55 ? varredura : 0,
          transform: `translateY(${interpolate(varredura, [0, 1], [50, 0])}px)`,
          backgroundColor: 'rgba(31, 41, 55, 0.95)',
          border: '3px solid rgba(245, 158, 11, 0.7)',
          borderRadius: 28,
          padding: 34,
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          boxShadow: '0 20px 48px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 22,
            backgroundColor: 'rgba(239, 68, 68, 0.18)',
            border: `2px solid ${COR.alerta}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 3H19C20.1 3 21 3.9 21 5V19C21 20.1 20.1 21 19 21H15M10 17L15 12L10 7M15 12H3"
              stroke={COR.alerta}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <div
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: 38,
              color: COR.marca,
              lineHeight: 1.15,
              marginBottom: 8,
            }}
          >
            PACIENTE DESISTE
          </div>
          <div
            style={{
              fontFamily,
              fontWeight: 600,
              fontSize: 34,
              color: COR.branco,
              lineHeight: 1.25,
            }}
          >
            Acaba procurando outro consultório para agendar.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena2Conversa: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = CENA2.ini + frame / fps;
  const durFrames = Math.round((CENA2.fim - CENA2.ini) * fps);

  const entrada = spring({
    frame,
    fps,
    config: {damping: 15, stiffness: 160},
  });

  const scaleBg = interpolate(frame, [0, durFrames], [1.02, 1.15], {
    extrapolateRight: 'clamp',
  });

  const rotY = interpolate(frame, [0, durFrames], [14, -4], {
    extrapolateRight: 'clamp',
  });
  const rotX = interpolate(frame, [0, durFrames], [4, 1], {
    extrapolateRight: 'clamp',
  });

  const msgs = CENA2.conversa || [];
  const temposMsg = [11.6, 13.8, 15.4, 17.0];

  const digitando =
    (tAbs >= 12.7 && tAbs < 13.8) || (tAbs >= 16.2 && tAbs < 17.0);

  const confirmadoStart = Math.round((17.85 - CENA2.ini) * fps);
  const confirmadoIn = spring({
    frame: Math.max(0, frame - confirmadoStart),
    fps,
    config: {damping: 13, stiffness: 200},
  });

  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity: saidaOp, backgroundColor: COR.fundo}}>
      <Img
        src={staticFile(CENA2.foto)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(6px)',
          transform: `scale(${scaleBg})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.88) 0%, rgba(31,41,55,0.86) 55%, rgba(18,18,22,0.95) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: entrada,
        }}
      >
        <span
          style={{
            backgroundColor: COR.marca,
            color: COR.textoSobreMarca,
            fontFamily,
            fontWeight: 900,
            fontSize: 32,
            padding: '8px 22px',
            borderRadius: 99,
          }}
        >
          02 • COMO FUNCIONA
        </span>
        <span
          style={{
            backgroundColor: 'rgba(255,255,255,0.14)',
            border: '1.5px solid rgba(255,255,255,0.28)',
            color: COR.branco,
            fontFamily,
            fontWeight: 700,
            fontSize: 32,
            padding: '6px 20px',
            borderRadius: 99,
          }}
        >
          Simulação
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 275,
          left: 70,
          right: 70,
          perspective: 1400,
        }}
      >
        <div
          style={{
            width: '100%',
            backgroundColor: '#0F172A',
            borderRadius: 42,
            border: '4px solid rgba(245, 158, 11, 0.75)',
            overflow: 'hidden',
            boxShadow: '0 28px 65px rgba(0,0,0,0.72)',
            transform: `translateY(${interpolate(entrada, [0, 1], [60, 0])}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: COR.apoio,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '2px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 29,
                  backgroundColor: COR.marca,
                  color: COR.textoSobreMarca,
                  fontFamily,
                  fontWeight: 900,
                  fontSize: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                IA
              </div>
              <div>
                <div
                  style={{
                    fontFamily,
                    fontWeight: 800,
                    fontSize: 34,
                    color: COR.branco,
                    lineHeight: 1.1,
                  }}
                >
                  Agenda IA
                </div>
                <div
                  style={{
                    fontFamily,
                    fontWeight: 600,
                    fontSize: 32,
                    color: COR.verdeWa,
                    lineHeight: 1.15,
                  }}
                >
                  {digitando ? 'digitando...' : 'online no WhatsApp'}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '24px 26px 30px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              minHeight: 740,
              backgroundColor: '#111827',
            }}
          >
            {msgs.map((m, idx) => {
              const tMsg = temposMsg[idx] ?? 12 + idx * 1.5;
              const startF = Math.round((tMsg - CENA2.ini) * fps);
              const pop = spring({
                frame: Math.max(0, frame - startF),
                fps,
                config: {damping: 15, stiffness: 200},
              });
              if (tAbs < tMsg) return null;
              const isEmpresa = m.de === 'empresa';
              return (
                <div
                  key={idx}
                  style={{
                    alignSelf: isEmpresa ? 'flex-end' : 'flex-start',
                    maxWidth: '88%',
                    opacity: pop,
                    transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(pop, [0, 1], [0.95, 1])})`,
                    backgroundColor: isEmpresa ? COR.marca : '#1F2937',
                    color: isEmpresa ? COR.textoSobreMarca : COR.branco,
                    padding: '16px 22px',
                    borderRadius: isEmpresa
                      ? '24px 24px 6px 24px'
                      : '24px 24px 24px 6px',
                    fontFamily,
                    fontWeight: isEmpresa ? 800 : 600,
                    fontSize: 32,
                    lineHeight: 1.22,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                  }}
                >
                  {m.texto}
                </div>
              );
            })}

            {digitando && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  backgroundColor: 'rgba(245, 158, 11, 0.2)',
                  border: `2px solid ${COR.marca}`,
                  padding: '14px 24px',
                  borderRadius: '20px 20px 6px 20px',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                {[0, 1, 2].map((d) => {
                  const yOff = Math.sin(frame * 0.4 + d * 1.2) * 5;
                  return (
                    <div
                      key={d}
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: COR.marca,
                        transform: `translateY(${yOff}px)`,
                      }}
                    />
                  );
                })}
              </div>
            )}

            {tAbs >= 17.85 && (
              <div
                style={{
                  marginTop: 6,
                  alignSelf: 'center',
                  opacity: confirmadoIn,
                  transform: `scale(${interpolate(confirmadoIn, [0, 1], [0.85, 1])})`,
                  backgroundColor: COR.verdeWa,
                  color: '#052E16',
                  fontFamily,
                  fontWeight: 900,
                  fontSize: 32,
                  padding: '10px 24px',
                  borderRadius: 99,
                  boxShadow: '0 10px 24px rgba(34,197,94,0.35)',
                }}
              >
                ✓ Agendado sozinha • Sem conflito
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = CENA3.ini + frame / fps;
  const durFrames = Math.round((CENA3.fim - CENA3.ini) * fps);

  const entradaY = interpolate(frame, [0, 10], [80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entradaOp = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scaleBg = interpolate(frame, [0, durFrames], [1.02, 1.16], {
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, durFrames], [0, -30], {
    extrapolateRight: 'clamp',
  });

  const beneficios = [
    {
      titulo: 'Nenhum contato sem resposta',
      desc: 'Todos os pacientes atendidos no WhatsApp',
      ini: 20.1,
    },
    {
      titulo: 'Pronta para horários de pico',
      desc: 'Vários atendimentos ao mesmo tempo',
      ini: 22.35,
    },
    {
      titulo: 'Atendimento automático 24h',
      desc: 'Agenda, confirma e reagenda sozinha',
      ini: 24.58,
    },
  ];

  const saidaOp = interpolate(frame, [durFrames - 10, durFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: entradaOp * saidaOp,
        backgroundColor: COR.fundo,
      }}
    >
      <Img
        src={staticFile(CENA3.foto)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scaleBg}) translateY(${panY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,22,0.88) 0%, rgba(31,41,55,0.82) 55%, rgba(18,18,22,0.95) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          right: 60,
          transform: `translateY(${entradaY}px)`,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div>
          <span
            style={{
              backgroundColor: COR.marca,
              color: COR.textoSobreMarca,
              fontFamily,
              fontWeight: 900,
              fontSize: 32,
              padding: '8px 22px',
              borderRadius: 99,
            }}
          >
            03 • O RESULTADO
          </span>
        </div>
        <div
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: 58,
            lineHeight: 1.1,
            color: COR.branco,
            textWrap: 'balance',
          }}
        >
          Sua agenda organizada sem perder clientes
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 480,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {beneficios.map((b, idx) => {
          const startF = Math.round((b.ini - CENA3.ini) * fps);
          const pop = spring({
            frame: Math.max(0, frame - startF),
            fps,
            config: {damping: 14, stiffness: 180},
          });
          const ativo = tAbs >= b.ini - 0.05;
          const checkDash = interpolate(frame - startF, [4, 16], [40, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={idx}
              style={{
                opacity: ativo ? pop : 0,
                transform: `translateX(${interpolate(pop, [0, 1], [-80, 0])}px)`,
                backgroundColor: 'rgba(18, 22, 30, 0.94)',
                borderLeft: `10px solid ${COR.marca}`,
                borderRadius: 24,
                padding: '28px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: 26,
                boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 36,
                  backgroundColor: COR.marca,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13L9 17L19 7"
                    stroke={COR.textoSobreMarca}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="40"
                    strokeDashoffset={checkDash}
                  />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontFamily,
                    fontWeight: 900,
                    fontSize: 38,
                    color: COR.branco,
                    lineHeight: 1.15,
                    marginBottom: 6,
                  }}
                >
                  {b.titulo}
                </div>
                <div
                  style={{
                    fontFamily,
                    fontWeight: 600,
                    fontSize: 32,
                    color: COR.cinzaClaro,
                    lineHeight: 1.2,
                  }}
                >
                  {b.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Cena4Cartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const durFrames = Math.round((CENA4.fim - CENA4.ini) * fps);

  const entrada = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 170},
  });

  const scaleBg = interpolate(frame, [0, durFrames], [1.05, 1.2], {
    extrapolateRight: 'clamp',
  });
  const floatY = Math.sin(frame * 0.14) * 10;
  const ringRot = interpolate(frame, [0, durFrames], [0, 90]);
  const btnPulse = 1 + 0.045 * Math.sin(frame * 0.25);
  const sheenX = interpolate(frame % 55, [0, 55], [-260, 760]);

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Img
        src={staticFile(CENA4.foto)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(14px)',
          transform: `scale(${scaleBg})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(31,41,55,0.82) 0%, rgba(18,18,22,0.95) 80%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 760,
          height: 760,
          marginLeft: -380,
          marginTop: -420,
          borderRadius: 380,
          border: '3px dashed rgba(245, 158, 11, 0.28)',
          transform: `rotate(${ringRot}deg)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 36,
          opacity: entrada,
          transform: `scale(${interpolate(entrada, [0, 1], [0.9, 1])})`,
        }}
      >
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: 42,
            backgroundColor: COR.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateY(${floatY}px)`,
            boxShadow: '0 22px 50px rgba(245, 158, 11, 0.45)',
          }}
        >
          <svg width="92" height="92" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="4"
              width="18"
              height="18"
              rx="3"
              stroke={COR.textoSobreMarca}
              strokeWidth="2.4"
            />
            <path
              d="M16 2V6M8 2V6M3 10H21M9 15L11 17L15 13"
              stroke={COR.textoSobreMarca}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div>
          <div
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: 76,
              color: COR.branco,
              letterSpacing: 1,
              lineHeight: 1.05,
            }}
          >
            INOVARE
          </div>
          <div
            style={{
              fontFamily,
              fontWeight: 900,
              fontSize: 76,
              color: COR.marca,
              letterSpacing: 1,
              lineHeight: 1.05,
            }}
          >
            AGENDA
          </div>
        </div>

        <div
          style={{
            fontFamily,
            fontWeight: 600,
            fontSize: 38,
            color: COR.cinzaClaro,
            lineHeight: 1.3,
            maxWidth: 820,
            textWrap: 'balance',
          }}
        >
          Agendamentos automáticos 24h direto no WhatsApp
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            transform: `scale(${btnPulse})`,
            backgroundColor: COR.marca,
            color: COR.textoSobreMarca,
            fontFamily,
            fontWeight: 900,
            fontSize: 44,
            padding: '28px 64px',
            borderRadius: 99,
            boxShadow: '0 18px 45px rgba(245, 158, 11, 0.5)',
            marginTop: 12,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: sheenX,
              width: 120,
              height: '100%',
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          <span style={{position: 'relative', zIndex: 2}}>CHAME NO DIRECT</span>
        </div>

        <div
          style={{
            fontFamily,
            fontWeight: 800,
            fontSize: 40,
            color: COR.branco,
            letterSpacing: 0.5,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const falando = briefing.palavras.some(
    (w) => t >= w.ini - 0.15 && t <= w.fim + 0.15
  );
  const volBase = falando ? 0.1 : 0.22;
  const fadeIn = interpolate(frame, [0, 20], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut = interpolate(frame, [TOTAL_FRAMES - 25, TOTAL_FRAMES], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const c0Dur = Math.round(CENA0.fim * FPS);
  const c1From = Math.round(CENA1.ini * FPS);
  const c1Dur = Math.round((CENA1.fim - CENA1.ini) * FPS);
  const c2From = Math.round(CENA2.ini * FPS);
  const c2Dur = Math.round((CENA2.fim - CENA2.ini) * FPS);
  const c3From = Math.round(CENA3.ini * FPS);
  const c3Dur = Math.round((CENA3.fim - CENA3.ini) * FPS);
  const c4From = Math.round(CENA4.ini * FPS);
  const c4Dur = TOTAL_FRAMES - c4From;

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={volBase * fadeIn * fadeOut} />

      <Sequence from={0} durationInFrames={c0Dur}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={c1From} durationInFrames={c1Dur}>
        <Cena1Problema />
      </Sequence>

      <Sequence from={c2From} durationInFrames={c2Dur}>
        <Cena2Conversa />
      </Sequence>

      <Sequence from={c3From} durationInFrames={c3Dur}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={c4From} durationInFrames={c4Dur}>
        <Cena4Cartao />
      </Sequence>

      <BarraProgresso />

      {frame < c4From && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={COR.destaque}
          textoDestaque={COR.textoSobreMarca}
          tamanho={44}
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
