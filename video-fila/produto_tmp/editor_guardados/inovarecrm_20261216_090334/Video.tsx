import React from 'react';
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
import briefing from '../../../trabalhos/inovarecrm_20261216_090334/public/briefing.json';

const {fontFamily} = loadFont();

// Cores da marca
const CORES = {
  marca: '#0284C7',
  apoio: '#0F172A',
  fundo: '#0F172A',
  destaque: '#0284C7',
  texto: '#FFFFFF',
};

// Barra de progresso topo (zona segura y >= 150)
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = (frame / durationInFrames) * 100;
  return (
    <div
      style={{
        position: 'absolute',
        top: 150,
        left: 60,
        right: 60,
        height: 6,
        borderRadius: 3,
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.18)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #0284C7, #38BDF8)',
        }}
      />
    </div>
  );
};

// Cena 0: Pergunta (0.00s - 5.29s)
const Cena0: React.FC<{palavras: any[]}> = ({palavras}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Zoom e pan mais dinâmicos ao longo de toda a cena para garantir variação de movimento (>4%)
  const zoom = interpolate(frame, [0, 158], [1.05, 1.38], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 158], [0, -45], {extrapolateRight: 'clamp'});
  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  // Piscar de alertas vermelhos da planilha caótica logo nos primeiros 2 segundos
  const blinkFast = Math.sin(frame / 4) > 0 ? 1 : 0.45;
  const blinkAlt = Math.sin(frame / 5 + 1.8) > 0 ? 1 : 0.4;
  const gridScrollY = interpolate(frame, [0, 158], [0, -90], {extrapolateRight: 'clamp'});

  // Elementos entram escalonados ao longo da cena inteira (impacto imediato no 1º segundo)
  const lineAnim1 = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 120},
  });

  const lineAnim2 = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: {damping: 12, stiffness: 110},
  });

  const lineAnim3 = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: {damping: 12, stiffness: 110},
  });

  const alertPop = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: {damping: 11, stiffness: 130},
  });

  const linhasPlanilha = [
    {col1: 'CH-104', col2: 'SEM RETORNO', erro: true},
    {col1: 'CH-105', col2: '#REF! ERRO', erro: true},
    {col1: 'CH-106', col2: 'PENDENTE', erro: false},
    {col1: 'CH-107', col2: 'DUPLICADO', erro: true},
    {col1: 'CH-108', col2: 'SEM DONO', erro: true},
    {col1: 'CH-109', col2: '#VALOR! ERRO', erro: true},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo, opacity}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '120%',
            height: '120%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translateX(${panX}px)`,
            filter: 'brightness(0.28) contrast(1.15)',
          }}
        />
      </div>

      {/* Simulação de planilha caótica em perspectiva com linhas vermelhas piscando */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 40,
          right: 40,
          height: 1180,
          overflow: 'hidden',
          opacity: 0.42,
          transform: `perspective(900px) rotateX(10deg) rotateZ(-3deg) translateY(${gridScrollY}px)`,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid rgba(239, 68, 68, 0.7)',
            borderRadius: 20,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid rgba(255,255,255,0.15)', paddingBottom: 12}}>
            <span style={{fontFamily, color: '#94A3B8', fontSize: 32, fontWeight: 800}}>CHAMADO</span>
            <span style={{fontFamily, color: '#FCA5A5', fontSize: 32, fontWeight: 800}}>STATUS</span>
          </div>
          {linhasPlanilha.map((row, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 18px',
                borderRadius: 12,
                background: row.erro
                  ? `rgba(239, 68, 68, ${idx % 2 === 0 ? 0.38 * blinkFast : 0.35 * blinkAlt})`
                  : 'rgba(30, 41, 59, 0.7)',
                border: row.erro ? '2px solid rgba(239, 68, 68, 0.85)' : '1px solid rgba(148, 163, 184, 0.25)',
              }}
            >
              <span style={{fontFamily, color: '#F8FAFC', fontSize: 32, fontWeight: 700}}>{row.col1}</span>
              <span style={{fontFamily, color: row.erro ? '#FECACA' : '#CBD5E1', fontSize: 32, fontWeight: 900}}>{row.col2}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Gradiente de leitura dinâmico */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.82) 0%, rgba(15,23,42,0.52) 50%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      {/* Notificação de erro em destaque logo no 1º segundo */}
      <div
        style={{
          position: 'absolute',
          top: 215,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          opacity: lineAnim1,
          transform: `translateY(${(1 - lineAnim1) * 24}px)`,
        }}
      >
        <div
          style={{
            background: 'rgba(220, 38, 38, 0.92)',
            border: '2px solid #FCA5A5',
            padding: '12px 26px',
            borderRadius: 16,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            boxShadow: `0 0 ${24 * blinkFast}px rgba(239, 68, 68, 0.85)`,
          }}
        >
          ⚠ ERRO: Planilha_Paralela.xlsx
        </div>
      </div>

      {/* Gancho fixo no topo com entrada progressiva */}
      <div
        style={{
          position: 'absolute',
          top: 315,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: lineAnim2,
          transform: `scale(${lineAnim2})`,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.42)',
            border: '2px solid #38BDF8',
            padding: '14px 30px',
            borderRadius: 30,
            boxShadow: '0 8px 25px rgba(2, 132, 199, 0.45)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}
          >
            Chamados perdidos em planilhas?
          </span>
        </div>
      </div>

      {/* Texto Central / Pergunta com escala contínua */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: 70,
          right: 70,
          textAlign: 'center',
          transform: `translateY(${(1 - lineAnim3) * 30}px)`,
          opacity: lineAnim3,
        }}
      >
        <h1
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.2,
            textShadow: '0 4px 20px rgba(0,0,0,0.95)',
            margin: 0,
            textWrap: 'balance' as any,
          }}
        >
          Ainda controla os{' '}
          <span
            style={{
              color: '#FFFFFF',
              background: '#0284C7',
              padding: '2px 14px',
              borderRadius: 10,
            }}
          >
            chamados
          </span>{' '}
          dos clientes em planilhas paralelas?
        </h1>
      </div>

      {/* Segunda notificação de alerta piscando abaixo da pergunta */}
      <div
        style={{
          position: 'absolute',
          top: '68%',
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: alertPop * blinkAlt,
          transform: `scale(${0.92 + alertPop * 0.08})`,
        }}
      >
        <div
          style={{
            background: 'rgba(127, 29, 29, 0.9)',
            border: '2px solid #EF4444',
            padding: '12px 26px',
            borderRadius: 16,
            color: '#FECACA',
            fontFamily,
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          ✖ Pendência sem atualização
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono - O problema (4.94s - 12.74s)
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Zoom-in gradual (Ken Burns) + pan sutil contínuo para dinamismo desde o início
  const zoom = interpolate(frame, [0, 234], [1.02, 1.14], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, 234], [0, -18], {extrapolateRight: 'clamp'});

  const entrance = spring({
    frame,
    fps,
    config: {damping: 14},
  });

  const badgePulse = 1 + Math.sin(frame / 10) * 0.025;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_1.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translateY(${panY}px)`,
            // Color grading corporativo mais nítido e iluminado no rosto do apresentador
            filter: 'contrast(1.12) saturate(1.15) brightness(1.07)',
          }}
        />
      </div>

      {/* Vinheta superior/inferior para contraste (rosto sempre livre) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.82) 0%, transparent 32%, transparent 68%, rgba(15,23,42,0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo no Topo (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          display: 'flex',
          transform: `scale(${entrance * badgePulse})`,
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.9)',
            border: '2px solid #0284C7',
            padding: '12px 28px',
            borderRadius: 22,
            boxShadow: '0 6px 20px rgba(0,0,0,0.7)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#38BDF8',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            O problema
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: VEO / Como funciona (12.39s - 21.98s)
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Zoom ampliado na área central da interface Chatwoot IA para leitura clara no celular
  const zoom = interpolate(frame, [0, 287], [1.18, 1.45], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 287], [-15, 25], {extrapolateRight: 'clamp'});

  const card1Anim = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 14, stiffness: 110},
  });

  const card2Anim = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: {damping: 14, stiffness: 110},
  });

  const badgeAnim = spring({
    frame,
    fps,
    config: {damping: 15, stiffness: 120},
  });

  // Foco e cursor animado destacando o card de histórico do cliente quando a fala cita (~18.9s -> frame ~190)
  const focoHistorico = interpolate(frame, [150, 185], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cursorX = interpolate(frame, [60, 175], [320, 760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cursorY = interpolate(frame, [60, 175], [760, 1020], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cursorOpacity = interpolate(frame, [50, 70, 265, 285], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const focoPulse = 1 + Math.sin(frame / 7) * 0.03;

  // Notificações flutuantes sutis ao longo da cena
  const floatAnim = Math.sin(frame / 12) * 10;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('video_2.mp4')}
          muted
          style={{
            width: '120%',
            height: '120%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translateX(${panX}px)`,
            filter: 'brightness(0.58) contrast(1.08)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.75) 0%, rgba(15,23,42,0.45) 50%, rgba(15,23,42,0.85) 100%)',
        }}
      />

      {/* Elementos flutuantes de notificação Chatwoot enriquecendo o motion design */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          right: 60,
          background: 'rgba(2, 132, 199, 0.9)',
          padding: '10px 20px',
          borderRadius: 16,
          boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          transform: `translateY(${floatAnim}px)`,
          opacity: interpolate(frame, [60, 80], [0, 1], {extrapolateRight: 'clamp'}),
        }}
      >
        <span style={{fontFamily, color: '#fff', fontSize: 32, fontWeight: 800}}>Novo Ticket Chatwoot IA</span>
      </div>

      {/* Rótulo Superior (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          transform: `scale(${badgeAnim})`,
        }}
      >
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.32)',
            border: '2px solid #0284C7',
            padding: '12px 28px',
            borderRadius: 22,
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#38BDF8',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            Como funciona
          </span>
        </div>
      </div>

      {/* Cards de Vantagens Flutuantes 3D sincronizados com a fala */}
      <div
        style={{
          position: 'absolute',
          top: '34%',
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          transform: `perspective(1000px) rotateY(${interpolate(frame, [0, 287], [-4, 4])}deg)`,
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.92)',
            border: '2px solid rgba(2, 132, 199, 0.7)',
            padding: '28px 32px',
            borderRadius: 24,
            boxShadow: '0 15px 35px rgba(0,0,0,0.8)',
            transform: `translateY(${(1 - card1Anim) * 50}px)`,
            opacity: card1Anim,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 14, background: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 32, fontWeight: 900}}>✓</div>
            <div>
              <div style={{fontFamily, color: '#fff', fontSize: 36, fontWeight: 900}}>Atendimento + Tickets</div>
              <div style={{fontFamily, color: '#CBD5E1', fontSize: 32, fontWeight: 600}}>Tudo em uma só plataforma</div>
            </div>
          </div>
        </div>

        <div
          style={{
            background: 'rgba(15, 23, 42, 0.95)',
            border: focoHistorico > 0.5 ? '3px solid #38BDF8' : '2px solid rgba(2, 132, 199, 0.7)',
            padding: '28px 32px',
            borderRadius: 24,
            boxShadow: focoHistorico > 0.5 ? '0 0 36px rgba(56, 189, 248, 0.65)' : '0 15px 35px rgba(0,0,0,0.8)',
            transform: `translateY(${(1 - card2Anim) * 50}px) scale(${1 + focoHistorico * 0.03 * focoPulse})`,
            opacity: card2Anim,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 14, background: '#0284C7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 32, fontWeight: 900}}>✓</div>
            <div>
              <div style={{fontFamily, color: '#fff', fontSize: 36, fontWeight: 900}}>CRM Chatwoot IA</div>
              <div style={{fontFamily, color: '#CBD5E1', fontSize: 32, fontWeight: 600}}>Histórico do cliente ao lado</div>
            </div>
          </div>
        </div>
      </div>

      {/* Cursor e anel de foco guiando o olhar para os tickets e o histórico do cliente */}
      <div
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
          opacity: cursorOpacity,
          pointerEvents: 'none',
          zIndex: 50,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: '50%',
            border: '3px solid #38BDF8',
            background: 'rgba(56, 189, 248, 0.2)',
            transform: `scale(${focoPulse})`,
          }}
        />
        <svg width="44" height="44" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5">
          <path d="M4 3l7.5 18 2.8-6.5L21 11.5 4 3z" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Dono - O resultado (21.63s - 29.73s)
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, 243], [1.02, 1.14], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, 243], [0, -18], {extrapolateRight: 'clamp'});

  const entrance = spring({
    frame,
    fps,
    config: {damping: 14},
  });

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile('dono_3.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoom}) translateY(${panY}px)`,
            filter: 'contrast(1.12) saturate(1.15) brightness(1.07)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, transparent 40%, transparent 60%, rgba(15,23,42,0.9) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo Superior (y >= 150) */}
      <div
        style={{
          position: 'absolute',
          top: 185,
          left: 60,
          transform: `scale(${entrance})`,
        }}
      >
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.9)',
            border: '2px solid #22C55E',
            padding: '12px 28px',
            borderRadius: 22,
            boxShadow: '0 6px 20px rgba(0,0,0,0.7)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#4ADE80',
              fontSize: 32,
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            O resultado
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (29.38s - 33.32s)
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pulse = Math.sin(frame / 8) * 0.05 + 1.0;
  const bgZoom = interpolate(frame, [0, 120], [1.05, 1.18], {extrapolateRight: 'clamp'});
  const floatY = Math.sin(frame / 10) * 8;
  const entrance = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 100},
  });

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(0.35)',
            transform: `scale(${bgZoom})`,
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.95) 100%)',
        }}
      />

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
          transform: `scale(${entrance})`,
        }}
      >
        {/* Logo / Nome da Marca */}
        <div
          style={{
            background: 'rgba(2, 132, 199, 0.2)',
            border: '2px solid #0284C7',
            padding: '14px 36px',
            borderRadius: 30,
            marginBottom: 24,
            boxShadow: '0 10px 30px rgba(2, 132, 199, 0.3)',
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#38BDF8',
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            Inovare CRM
          </span>
        </div>

        <h1
          style={{
            fontFamily,
            color: '#FFFFFF',
            fontSize: 48,
            fontWeight: 900,
            lineHeight: 1.25,
            marginBottom: 30,
            textShadow: '0 4px 25px rgba(0,0,0,0.9)',
          }}
        >
          CRM Chatwoot IA:<br />Gestão Completa de Tickets
        </h1>

        {/* Botão Pulsando com chamada correta */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
            padding: '22px 45px',
            borderRadius: 28,
            boxShadow: '0 15px 40px rgba(2, 132, 199, 0.6)',
            transform: `scale(${pulse})`,
            border: '2px solid rgba(255,255,255,0.3)',
            marginBottom: 24,
          }}
        >
          <span
            style={{
              fontFamily,
              color: '#FFFFFF',
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: '1px',
              textTransform: 'uppercase',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        <div
          style={{
            fontFamily,
            color: '#CBD5E1',
            fontSize: 34,
            fontWeight: 700,
            letterSpacing: '1px',
            transform: `translateY(${floatY}px)`,
          }}
        >
          @inovarecrm
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
      <ProgressBar />

      {/* Trilha Sonora & Narração */}
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {/* Cenas baseadas exatamente no briefing */}
      <Sequence from={0} durationInFrames={Math.ceil(5.29 * 30)}>
        <Cena0 palavras={briefing.palavras} />
      </Sequence>

      <Sequence from={Math.floor(4.94 * 30)} durationInFrames={Math.ceil((12.74 - 4.94) * 30)}>
        <Cena1 />
      </Sequence>

      <Sequence from={Math.floor(12.39 * 30)} durationInFrames={Math.ceil((21.98 - 12.39) * 30)}>
        <Cena2 />
      </Sequence>

      <Sequence from={Math.floor(21.63 * 30)} durationInFrames={Math.ceil((29.73 - 21.63) * 30)}>
        <Cena3 />
      </Sequence>

      <Sequence from={Math.floor(29.38 * 30)} durationInFrames={Math.ceil((33.32 - 29.38) * 30)}>
        <Cena4 />
      </Sequence>

      {/* Legenda Karaokê Pronta (apenas até o fim da cena 3, nunca no cartão final) */}
      <Sequence from={0} durationInFrames={Math.floor(29.38 * 30)}>
        <Karaoke
          palavras={briefing.palavras.filter((w: any) => w.cena < 4)}
          fontFamily={fontFamily}
          destaque="#38BDF8"
          textoDestaque="#0F172A"
          tamanho={46}
          base={320}
        />
      </Sequence>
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
