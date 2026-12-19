import React from 'react';
import {
  Composition,
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Audio,
  OffthreadVideo,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

const COR_MARCA = briefing.cores.marca; // '#0284C7'
const COR_APOIO = briefing.cores.apoio; // '#0F172A'

// Cena 0: Pergunta (0.0s - 6.3s)
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 6.3], [1.0, 1.16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(t, [0, 6.3], [-24, 24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const entry = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  const hookEntry = spring({
    frame,
    fps,
    config: {damping: 10, stiffness: 180},
  });
  const alertEntry = spring({
    frame: Math.max(0, frame - Math.round(0.15 * fps)),
    fps,
    config: {damping: 11, stiffness: 160},
  });
  const notif1 = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: {damping: 12, stiffness: 140},
  });
  const notif2 = spring({
    frame: Math.max(0, frame - Math.round(1.05 * fps)),
    fps,
    config: {damping: 12, stiffness: 140},
  });
  const notif3 = spring({
    frame: Math.max(0, frame - Math.round(1.85 * fps)),
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const highlightRapido = spring({
    frame: Math.max(0, frame - Math.round(3.4 * fps)),
    fps,
    config: {damping: 12, stiffness: 140},
  });

  const pulseDot = 0.65 + Math.sin(t * 7) * 0.35;
  const alertPulse = 1 + Math.sin(t * 9) * 0.025;
  const alertGlow = 0.35 + Math.sin(t * 9) * 0.25;
  const hookPulse = 1 + Math.sin(t * 8) * 0.03;
  const cascadeShiftY = interpolate(t, [0, 6.3], [14, -14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0B1120', overflow: 'hidden'}}>
      {/* Fundo sutil + grade tecnológica de painel */}
      <div
        style={{
          position: 'absolute',
          inset: -30,
          transform: `scale(${scale}) translateX(${panX}px)`,
        }}
      >
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.22) saturate(1.1)',
          }}
          alt=""
        />
      </div>

      {/* Gradiente de alto contraste com foco vermelho de urgência */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 62%, rgba(239,68,68,0.22) 0%, rgba(2,132,199,0.16) 42%, rgba(11,17,32,0.92) 85%)',
        }}
      />

      {/* Chamada de dor visceral no topo (gancho imediato) */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `translateY(${(1 - hookEntry) * -36}px) scale(${hookPulse * (0.88 + hookEntry * 0.12)})`,
          opacity: hookEntry,
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #DC2626 0%, #EA580C 100%)',
            border: '3px solid #FEF08A',
            padding: '12px 30px',
            borderRadius: 18,
            fontFamily,
            fontSize: 36,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 1.8,
            boxShadow: '0 12px 34px rgba(220, 38, 38, 0.65)',
          }}
        >
          TEMPO PERDIDO COM TICKET?
        </div>
      </div>

      {/* Pergunta Dinâmica */}
      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 60,
          right: 60,
          textAlign: 'center',
          transform: `scale(${interpolate(entry, [0, 1], [0.9, 1])})`,
          opacity: entry,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.2,
            textShadow: '0 10px 30px rgba(0,0,0,0.9)',
            textWrap: 'balance',
          }}
        >
          A IA pode ajudar o atendente a{' '}
          <span
            style={{
              backgroundColor: `rgba(2, 132, 199, ${0.25 + highlightRapido * 0.75})`,
              color: '#FFFFFF',
              padding: '2px 14px',
              borderRadius: 12,
              display: 'inline-block',
            }}
          >
            responder mais rápido
          </span>{' '}
          os tickets?
        </div>
      </div>

      {/* Painel dinâmico de tickets Chatwoot com alerta vermelho de urgência */}
      <div
        style={{
          position: 'absolute',
          top: 675,
          left: 60,
          right: 60,
          background: 'rgba(15, 23, 42, 0.96)',
          border: '2px solid rgba(56, 189, 248, 0.45)',
          borderRadius: 28,
          padding: 24,
          boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: alertEntry,
          transform: `translateY(${(1 - alertEntry) * 40}px) scale(${0.94 + alertEntry * 0.06})`,
        }}
      >
        {/* Barra superior do painel Chatwoot */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: 14,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                backgroundColor: '#EF4444',
                boxShadow: '0 0 12px #EF4444',
                opacity: pulseDot,
              }}
            />
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              Painel Chatwoot • Tickets
            </div>
          </div>
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.22)',
              border: '2px solid #EF4444',
              borderRadius: 12,
              padding: '4px 14px',
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              color: '#FCA5A5',
            }}
          >
            URGENTE
          </div>
        </div>

        {/* Alerta Vermelho de Urgência pulsando */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.34) 0%, rgba(127, 29, 29, 0.55) 100%)',
            border: '2px solid #EF4444',
            borderRadius: 20,
            padding: '18px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            boxShadow: `0 0 28px rgba(239, 68, 68, ${alertGlow})`,
            transform: `scale(${alertPulse})`,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: '#EF4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              flexShrink: 0,
            }}
          >
            !
          </div>
          <div style={{flex: 1}}>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 900,
                color: '#FCA5A5',
                letterSpacing: 0.5,
              }}
            >
              ALERTA DE TICKET COMPLEXO
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.2,
              }}
            >
              Fila acumulada sem histórico unificado
            </div>
          </div>
        </div>

        {/* Fila de tickets entrando ao longo da cena */}
        {[
          {
            anim: notif1,
            tag: 'NOVO TICKET',
            texto: 'Cliente aguardando retorno sobre histórico',
            cor: '#F59E0B',
          },
          {
            anim: notif2,
            tag: 'CHAMADO COMPLEXO',
            texto: 'Atendente buscando dados em várias telas',
            cor: '#EF4444',
          },
          {
            anim: notif3,
            tag: 'COM IA NO CRM',
            texto: 'Histórico unificado e resposta ágil',
            cor: '#10B981',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              background: 'rgba(30, 41, 59, 0.92)',
              border: `2px solid ${item.cor}`,
              borderRadius: 18,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: item.anim,
              transform: `translateX(${(1 - item.anim) * (idx % 2 === 0 ? -70 : 70)}px) scale(${0.92 + item.anim * 0.08})`,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 8,
                backgroundColor: item.cor,
                opacity: idx === 2 ? 1 : pulseDot,
                flexShrink: 0,
              }}
            />
            <div style={{flex: 1}}>
              <div
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: item.cor,
                  letterSpacing: 0.8,
                }}
              >
                {item.tag}
              </div>
              <div
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#F8FAFC',
                  lineHeight: 1.2,
                }}
              >
                {item.texto}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: O Problema / Dono (5.95s - 13.53s)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 7.58], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const anim = spring({
    frame,
    fps,
    config: {damping: 14},
  });

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Vídeo do Dono em tela cheia */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scale})`,
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Overlay escuro sutil para contraste */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(15,23,42,0.68) 0%, transparent 35%, rgba(15,23,42,0.82) 85%)',
        }}
      />

      {/* Rótulo no topo com círculo numerado */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          transform: `translateX(${(1 - anim) * -40}px)`,
          opacity: anim,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            backgroundColor: COR_MARCA,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            boxShadow: '0 6px 20px rgba(2,132,199,0.5)',
          }}
        >
          1
        </div>
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.88)',
            border: '2px solid #0284C7',
            padding: '10px 24px',
            borderRadius: 20,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
            boxShadow: '0 6px 20px rgba(0,0,0,0.8)',
          }}
        >
          O Problema
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Como Funciona (13.18s - 22.98s, duração 9.8s)
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(t, [0, 9.8], [1.0, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panelEntry = spring({
    frame,
    fps,
    config: {damping: 14, stiffness: 100},
  });

  // Palavras: "histórico" ~4.8s na cena; "usa a IA" ~5.9s; "agilizar a resposta" ~7.3s
  const histEntry = spring({
    frame: Math.max(0, frame - Math.round(1.8 * fps)),
    fps,
    config: {damping: 14, stiffness: 110},
  });

  const histItem2 = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: {damping: 14, stiffness: 110},
  });

  const btnEntry = spring({
    frame: Math.max(0, frame - Math.round(4.4 * fps)),
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Cursor movendo até o botão "Resumo com IA" entre 5.0s e 6.0s e clicando em 6.1s
  const cursorAppear = interpolate(t, [4.8, 5.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorX = interpolate(t, [5.0, 6.0], [760, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(t, [5.0, 6.0], [1160, 920], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isClicked = t >= 6.1;
  const clickScale = interpolate(t, [6.0, 6.12, 6.28], [1, 0.82, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const btnPulse = !isClicked && t > 4.6 ? 1 + Math.sin(t * 7) * 0.03 : 1;

  const iaResultEntry = spring({
    frame: Math.max(0, frame - Math.round(6.3 * fps)),
    fps,
    config: {damping: 13, stiffness: 120},
  });

  // Movimento contínuo no painel durante toda a cena
  const panelZoom = interpolate(t, [0, 9.8], [0.98, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgePulse = 1 + Math.sin(t * 5) * 0.04;

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Vídeo Veo de fundo com zoom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${bgScale})`,
        }}
      >
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.32)',
          }}
        />
      </div>

      {/* Overlay gradiente */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 45%, rgba(2,132,199,0.22) 0%, rgba(15,23,42,0.88) 75%)',
        }}
      />

      {/* Rótulo no topo com círculo numerado e scale-in */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: panelEntry,
          transform: `translateX(${(1 - panelEntry) * -40}px) scale(${0.86 + panelEntry * 0.14})`,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            backgroundColor: COR_MARCA,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            transform: `scale(${badgePulse})`,
          }}
        >
          2
        </div>
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.28)',
            border: '2px solid #38BDF8',
            padding: '10px 24px',
            borderRadius: 20,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          Como Funciona
        </div>
      </div>

      {/* Painel Interativo do CRM Chatwoot IA */}
      <div
        style={{
          position: 'absolute',
          top: 295,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `perspective(1100px) rotateY(${interpolate(
            panelEntry,
            [0, 1],
            [14, 0]
          )}deg) translateY(${(1 - panelEntry) * 50}px) scale(${panelZoom})`,
          opacity: panelEntry,
        }}
      >
        <div
          style={{
            width: '100%',
            background: 'rgba(15, 23, 42, 0.95)',
            border: '2px solid rgba(56, 189, 248, 0.55)',
            borderRadius: 28,
            padding: 32,
            boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {/* Header do Chatwoot */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(255,255,255,0.14)',
              paddingBottom: 16,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: COR_MARCA,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                IC
              </div>
              <div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  CRM Chatwoot IA
                </div>
                <div
                  style={{
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    color: '#38BDF8',
                  }}
                >
                  Tickets e histórico unificados
                </div>
              </div>
            </div>
          </div>

          {/* Bloco 1: Histórico do Cliente */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.07)',
              padding: '20px 24px',
              borderRadius: 18,
              borderLeft: '6px solid #0284C7',
              opacity: histEntry,
              transform: `translateY(${(1 - histEntry) * 24}px) scale(${0.92 + histEntry * 0.08})`,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#94A3B8',
                marginBottom: 6,
              }}
            >
              Histórico do Cliente
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.25,
              }}
            >
              Atendimentos e tickets em um só lugar
            </div>
          </div>

          {/* Bloco 2: Contexto carregado */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '18px 24px',
              borderRadius: 18,
              borderLeft: '6px solid #38BDF8',
              opacity: histItem2,
              transform: `translateY(${(1 - histItem2) * 24}px) scale(${0.92 + histItem2 * 0.08})`,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#E2E8F0',
              }}
            >
              Integração CRM + Helpdesk ativa
            </div>
          </div>

          {/* Botão interativo "Resumo com IA" */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: 6,
              opacity: btnEntry,
              transform: `scale(${0.88 + btnEntry * 0.12})`,
            }}
          >
            <div
              style={{
                background: isClicked
                  ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)'
                  : 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
                border: '2px solid #FFFFFF',
                borderRadius: 20,
                padding: '18px 36px',
                fontFamily,
                fontSize: 34,
                fontWeight: 900,
                color: '#FFFFFF',
                boxShadow: isClicked
                  ? '0 0 30px rgba(16, 185, 129, 0.65)'
                  : '0 10px 28px rgba(2, 132, 199, 0.5)',
                transform: `scale(${clickScale * btnPulse})`,
              }}
            >
              {isClicked ? '✓ Resumo com IA ativo' : '✦ Resumo com IA'}
            </div>
          </div>

          {/* Resposta sugerida pela IA após o clique */}
          <div
            style={{
              background: 'rgba(2, 132, 199, 0.22)',
              padding: '20px 24px',
              borderRadius: 18,
              border: '2px solid #38BDF8',
              opacity: iaResultEntry,
              transform: `translateY(${(1 - iaResultEntry) * 28}px) scale(${0.95 + iaResultEntry * 0.05})`,
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#38BDF8',
                marginBottom: 6,
              }}
            >
              Sugestão da IA
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.25,
              }}
            >
              Resposta pronta com base no histórico do cliente.
            </div>
          </div>
        </div>
      </div>

      {/* Cursor simulando clique no botão Resumo com IA */}
      {cursorAppear > 0 && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            opacity: cursorAppear,
            transform: `scale(${clickScale})`,
            pointerEvents: 'none',
            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.75))',
          }}
        >
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 3L19 12L12 14L9 21L5 3Z"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Cena 3: O Resultado (22.63s - 30.03s, duração 7.4s)
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 7.4], [1.02, 1.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(t, [0, 7.4], [-48, 48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(t, [0, 7.4], [28, -48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardsShiftY = interpolate(t, [0, 7.4], [24, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const headerAnim = spring({
    frame,
    fps,
    config: {damping: 14},
  });

  const items = [
    {
      delay: 0.5,
      titulo: 'Rapidez nos Chamados',
      desc: 'Resolução ágil para tickets complexos',
    },
    {
      delay: 2.6,
      titulo: 'Atendimento Organizado',
      desc: 'Histórico e tickets em um só lugar',
    },
    {
      delay: 4.3,
      titulo: 'Eficiência com IA',
      desc: 'CRM personalizado a partir do Chatwoot',
    },
  ];

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Fundo com foto, zoom e pan contínuos fortes */}
      <div
        style={{
          position: 'absolute',
          inset: -60,
          transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
        }}
      >
        <img
          src={staticFile('img_3.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.52) contrast(1.06)',
          }}
          alt=""
        />
      </div>

      {/* Gradiente */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.35) 100%)',
        }}
      />

      {/* Rótulo no topo com círculo numerado */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: headerAnim,
          transform: `translateX(${(1 - headerAnim) * -40}px)`,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            backgroundColor: '#10B981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
          }}
        >
          3
        </div>
        <div
          style={{
            background: 'rgba(16, 185, 129, 0.25)',
            border: '2px solid #10B981',
            padding: '10px 24px',
            borderRadius: 20,
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          O Resultado
        </div>
      </div>

      {/* Cards de Benefícios entrando escalonados conforme a fala */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          transform: `translateY(${cardsShiftY}px)`,
        }}
      >
        {items.map((item, idx) => {
          const itemAnim = spring({
            frame: Math.max(0, frame - Math.round(item.delay * fps)),
            fps,
            config: {damping: 13, stiffness: 115},
          });
          const checkScale = spring({
            frame: Math.max(0, frame - Math.round((item.delay + 0.2) * fps)),
            fps,
            config: {damping: 10, stiffness: 160},
          });
          const barWidth = interpolate(
            t,
            [item.delay, item.delay + 1.6],
            [0, 100],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }
          );
          return (
            <div
              key={idx}
              style={{
                background: 'rgba(15, 23, 42, 0.92)',
                border: '2px solid rgba(56, 189, 248, 0.6)',
                borderRadius: 24,
                padding: '26px 30px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                boxShadow: '0 18px 40px rgba(0,0,0,0.75)',
                opacity: itemAnim,
                transform: `translateX(${(1 - itemAnim) * -90}px) scale(${0.92 + itemAnim * 0.08})`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 29,
                    background: COR_MARCA,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily,
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    flexShrink: 0,
                    transform: `scale(${checkScale})`,
                  }}
                >
                  ✓
                </div>
                <div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 36,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      marginBottom: 6,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.titulo}
                  </div>
                  <div
                    style={{
                      fontFamily,
                      fontSize: 32,
                      fontWeight: 600,
                      color: '#38BDF8',
                      lineHeight: 1.25,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
              {/* Barra de preenchimento animada */}
              <div
                style={{
                  width: '100%',
                  height: 8,
                  borderRadius: 4,
                  background: 'rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${barWidth}%`,
                    height: '100%',
                    borderRadius: 4,
                    background: 'linear-gradient(90deg, #0284C7 0%, #10B981 100%)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (29.68s - 33.63s, duração 3.95s)
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 3.95], [1.0, 1.14], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const anim = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  const ctaAnim = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: {damping: 12, stiffness: 120},
  });

  const pulse = Math.sin(t * 7) * 0.045 + 1.0;
  const floatY = Math.sin(t * 3.5) * 8;
  const shineX = interpolate(t % 2.0, [0, 2.0], [-250, 700]);

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO, overflow: 'hidden'}}>
      {/* Fundo com foto e desfoque + zoom contínuo */}
      <div
        style={{
          position: 'absolute',
          inset: -20,
          transform: `scale(${scale})`,
        }}
      >
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.32) blur(6px)',
          }}
          alt=""
        />
      </div>

      {/* Véu escuro da marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 42%, rgba(2,132,199,0.28) 0%, rgba(15,23,42,0.92) 72%)',
        }}
      />

      {/* Conteúdo Central */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '180px 60px 200px 60px',
          textAlign: 'center',
          transform: `scale(${interpolate(anim, [0, 1], [0.9, 1])})`,
          opacity: anim,
        }}
      >
        {/* Badge / Ícone da Marca flutuando */}
        <div
          style={{
            width: 116,
            height: 116,
            borderRadius: 30,
            background: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
            boxShadow: '0 20px 50px rgba(2, 132, 199, 0.55)',
            marginBottom: 32,
            transform: `translateY(${floatY}px)`,
          }}
        >
          IC
        </div>

        {/* Marca / Logo */}
        <div
          style={{
            fontFamily,
            fontSize: 66,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 3,
            marginBottom: 20,
            textShadow: '0 8px 28px rgba(0,0,0,0.6)',
          }}
        >
          {briefing.marca}
        </div>

        {/* Promessa principal enxuta (estritamente fatos permitidos) */}
        <div
          style={{
            fontFamily,
            fontSize: 38,
            fontWeight: 700,
            color: '#E0F2FE',
            marginBottom: 52,
            maxWidth: 800,
            lineHeight: 1.3,
            textWrap: 'balance',
          }}
        >
          CRM personalizado com IA a partir do Chatwoot.
        </div>

        {/* Botão Pulsando com brilho passando */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
            border: '3px solid #38BDF8',
            padding: '28px 56px',
            borderRadius: 40,
            fontFamily,
            fontSize: 38,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: '0 18px 45px rgba(2, 132, 199, 0.65)',
            transform: `scale(${pulse * (0.9 + ctaAnim * 0.1)})`,
            opacity: ctaAnim,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 120,
              left: shineX,
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          {briefing.convite}
        </div>

        {/* @conta obrigatório em evidência máxima */}
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.24)',
            border: '3px solid #38BDF8',
            borderRadius: 28,
            padding: '16px 44px',
            fontFamily,
            fontSize: 44,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: 1.5,
            boxShadow: '0 12px 32px rgba(2, 132, 199, 0.45)',
            opacity: ctaAnim,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Componente Raiz Principal
export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <AbsoluteFill style={{backgroundColor: COR_APOIO}}>
      {/* Áudio da Narração / Trilha */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {/* Sequenciamento de Cenas */}
      <Sequence from={0} durationInFrames={190}>
        <Cena0 />
      </Sequence>

      <Sequence from={178} durationInFrames={230}>
        <Cena1 />
      </Sequence>

      <Sequence from={395} durationInFrames={295}>
        <Cena2 />
      </Sequence>

      <Sequence from={679} durationInFrames={223}>
        <Cena3 />
      </Sequence>

      <Sequence from={890} durationInFrames={120}>
        <Cena4 />
      </Sequence>

      {/* Barra de progresso fina no topo (y = 152) */}
      <div
        style={{
          position: 'absolute',
          top: 152,
          left: 60,
          right: 60,
          height: 8,
          borderRadius: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            backgroundColor: COR_MARCA,
            borderRadius: 4,
          }}
        />
      </div>

      {/* Legenda Karaokê Pronta (exceto no cartão final) */}
      <Karaoke
        palavras={briefing.palavras.filter((w) => w.cena < 4)}
        fontFamily={fontFamily}
        destaque={COR_MARCA}
        textoDestaque="#FFFFFF"
        tamanho={42}
        maxLetras={24}
        base={350}
      />
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
