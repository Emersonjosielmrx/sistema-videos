import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COR} from './consts';

type Props = {
  fontFamily: string;
};

export const Cena0Pergunta: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Zoom e pan contínuos e fortes no fundo (para garantir >4% de mudança entre 20% e 80%)
  const bgScale = interpolate(frame, [0, 150], [1.08, 1.28], {extrapolateRight: 'clamp'});
  const bgX = interpolate(frame, [0, 150], [0, -65], {extrapolateRight: 'clamp'});
  const bgY = interpolate(frame, [0, 150], [0, -35], {extrapolateRight: 'clamp'});
  const gridOffset = interpolate(frame, [0, 150], [0, 140]);

  // Entrada do badge e título
  const badgeIn = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const titleIn = spring({frame: Math.max(0, frame - 2), fps, config: {damping: 14, stiffness: 140}});

  // Marca-texto acendendo na hora exata da fala
  const hlChatwoot = interpolate(t, [0.41, 0.70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hlSoltas = interpolate(t, [2.41, 2.85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Cascata rápida e dinâmica de mensagens de clientes no 1º segundo (0.0s a 1.2s)
  // Preenche a tela e evidencia o caos de atendimento sem controle
  const msg1Pop = spring({frame: Math.max(0, frame - 4), fps, config: {damping: 12, stiffness: 190}});
  const msg2Pop = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 12, stiffness: 190}});
  const msg3Pop = spring({frame: Math.max(0, frame - 25), fps, config: {damping: 12, stiffness: 190}});
  const msg4Pop = spring({frame: Math.max(0, frame - 36), fps, config: {damping: 12, stiffness: 190}});

  // Alerta dinâmico de sobrecarga surgindo na fala 'responder' (frame 55 ~ 1.83s)
  const alertOverload = spring({frame: Math.max(0, frame - 55), fps, config: {damping: 12, stiffness: 170}});

  // Badge de acumulação no final da pergunta (frame 72 ~ 2.4s)
  const badgeExtra = spring({frame: Math.max(0, frame - 72), fps, config: {damping: 12, stiffness: 170}});

  // Flutuação contínua e dinâmica para os balões ficarem vivos a cena inteira
  const float1 = Math.sin(t * 3.5) * 8;
  const float2 = Math.cos(t * 3.1) * 8;
  const float3 = Math.sin(t * 2.8 + 1.2) * 8;
  const float4 = Math.cos(t * 3.8 + 0.8) * 8;
  const pulseAlert = 0.8 + 0.2 * Math.sin(frame * 0.25);

  // Saída suave para cena 1
  const exitOpacity = interpolate(frame, [139, 149], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exitScale = interpolate(frame, [139, 149], [1, 0.96], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COR.fundoEscuro,
        opacity: exitOpacity,
        transform: `scale(${exitScale})`,
      }}
    >
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translate(${bgX}px, ${bgY}px)`,
        }}
      />

      {/* Véu de contraste da marca */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.74) 45%, rgba(15,23,42,0.92) 100%)',
        }}
      />

      {/* Grid sutil dinâmico de tecnologia */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          backgroundPosition: `${gridOffset}px ${gridOffset * 0.6}px`,
        }}
      />

      {/* Bloco superior: Pergunta cinética (sem duplicar na legenda inferior) */}
      <div
        style={{
          position: 'absolute',
          top: 200,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 28px',
            borderRadius: 999,
            backgroundColor: COR.marca,
            boxShadow: '0 10px 28px rgba(2, 132, 199, 0.5)',
            transform: `scale(${interpolate(badgeIn, [0, 1], [0.8, 1])})`,
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 800,
              color: COR.branco,
              letterSpacing: 1.5,
            }}
          >
            ? DÚVIDA COMUM
          </span>
        </div>

        {/* Pergunta cinética com marca-texto */}
        <div
          style={{
            fontFamily,
            fontSize: 58,
            fontWeight: 900,
            lineHeight: 1.22,
            color: COR.branco,
            textAlign: 'center',
            textWrap: 'balance',
            transform: `translateY(${interpolate(titleIn, [0, 1], [30, 0])}px)`,
            textShadow: '0 6px 24px rgba(0,0,0,0.7)',
          }}
        >
          O{' '}
          <span
            style={{
              display: 'inline-block',
              padding: '2px 14px',
              borderRadius: 12,
              backgroundColor: `rgba(2, 132, 199, ${hlChatwoot})`,
              transition: 'background-color 0.1s ease',
            }}
          >
            Chatwoot
          </span>{' '}
          não serve só para responder{' '}
          <span
            style={{
              display: 'inline-block',
              padding: '2px 14px',
              borderRadius: 12,
              backgroundColor: `rgba(2, 132, 199, ${hlSoltas})`,
              transition: 'background-color 0.1s ease',
            }}
          >
            mensagens soltas?
          </span>
        </div>
      </div>

      {/* Selo discreto obrigatório de simulação com contador dinâmico */}
      <div
        style={{
          position: 'absolute',
          top: 715,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            padding: '8px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.88)',
            border: '1.5px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 32,
              fontWeight: 700,
              color: COR.textoMut,
              letterSpacing: 0.5,
            }}
          >
            Simulação de mensagens soltas
          </span>
        </div>

        {/* Alerta de sobrecarga dinâmico na fala 'responder' */}
        {frame >= 55 && (
          <div
            style={{
              padding: '8px 20px',
              borderRadius: 999,
              backgroundColor: 'rgba(239, 68, 68, 0.22)',
              border: '1.5px solid rgba(239, 68, 68, 0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              transform: `scale(${interpolate(alertOverload, [0, 1], [0.85, 1])})`,
              opacity: interpolate(alertOverload, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: '#EF4444',
                opacity: pulseAlert,
              }}
            />
            <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FCA5A5'}}>
              Fila desordenada
            </span>
          </div>
        )}
      </div>

      {/* Cascata rápida de balões de clientes (0.0s a 1.2s) evidenciando o caos */}
      {/* Mensagem 1 (entra aos ~0.13s) */}
      {frame >= 4 && (
        <div
          style={{
            position: 'absolute',
            top: 785 + float1,
            left: 60,
            width: 670,
            padding: '18px 24px',
            borderRadius: 24,
            borderTopLeftRadius: 6,
            backgroundColor: 'rgba(17, 27, 33, 0.96)',
            border: '2px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 18px 45px rgba(0,0,0,0.6)',
            transform: `scale(${interpolate(msg1Pop, [0, 1], [0.75, 1])})`,
            opacity: interpolate(msg1Pop, [0, 1], [0, 1]),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
            <span style={{fontFamily, fontSize: 32, fontWeight: 700, color: COR.marcaClaro}}>
              Cliente 1 · 09:41
            </span>
            <span
              style={{
                padding: '2px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: COR.alerta,
              }}
            >
              ⚠️ Aguardando
            </span>
          </div>
          <div style={{fontFamily, fontSize: 35, fontWeight: 800, color: COR.branco, lineHeight: 1.25}}>
            Tem alguém para me atender aqui?
          </div>
        </div>
      )}

      {/* Mensagem 2 (entra aos ~0.47s) */}
      {frame >= 14 && (
        <div
          style={{
            position: 'absolute',
            top: 940 + float2,
            right: 60,
            width: 670,
            padding: '18px 24px',
            borderRadius: 24,
            borderTopRightRadius: 6,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: '2px solid rgba(2, 132, 199, 0.55)',
            boxShadow: '0 18px 45px rgba(0,0,0,0.6)',
            transform: `scale(${interpolate(msg2Pop, [0, 1], [0.75, 1])})`,
            opacity: interpolate(msg2Pop, [0, 1], [0, 1]),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
            <span style={{fontFamily, fontSize: 32, fontWeight: 700, color: COR.marcaClaro}}>
              Cliente 2 · 09:42
            </span>
            <span
              style={{
                padding: '2px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#F87171',
              }}
            >
              🔴 Sem resposta
            </span>
          </div>
          <div style={{fontFamily, fontSize: 35, fontWeight: 800, color: COR.branco, lineHeight: 1.25}}>
            Cadê o meu pedido? Mandei mensagem ontem!
          </div>
        </div>
      )}

      {/* Mensagem 3 (entra aos ~0.83s) */}
      {frame >= 25 && (
        <div
          style={{
            position: 'absolute',
            top: 1095 + float3,
            left: 60,
            width: 670,
            padding: '18px 24px',
            borderRadius: 24,
            borderTopLeftRadius: 6,
            backgroundColor: 'rgba(17, 27, 33, 0.96)',
            border: '2px solid rgba(56, 189, 248, 0.45)',
            boxShadow: '0 18px 45px rgba(0,0,0,0.6)',
            transform: `scale(${interpolate(msg3Pop, [0, 1], [0.75, 1])})`,
            opacity: interpolate(msg3Pop, [0, 1], [0, 1]),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
            <span style={{fontFamily, fontSize: 32, fontWeight: 700, color: COR.marcaClaro}}>
              Cliente 3 · 09:43
            </span>
            <span
              style={{
                padding: '2px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                fontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: COR.alerta,
              }}
            >
              ⏱️ Fila de espera
            </span>
          </div>
          <div style={{fontFamily, fontSize: 35, fontWeight: 800, color: COR.branco, lineHeight: 1.25}}>
            Qual o valor do plano? Ninguém responde?
          </div>
        </div>
      )}

      {/* Mensagem 4 (entra aos ~1.20s) */}
      {frame >= 36 && (
        <div
          style={{
            position: 'absolute',
            top: 1250 + float4,
            right: 60,
            width: 670,
            padding: '18px 24px',
            borderRadius: 24,
            borderTopRightRadius: 6,
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            border: '2px solid rgba(248, 113, 113, 0.65)',
            boxShadow: '0 18px 45px rgba(0,0,0,0.6)',
            transform: `scale(${interpolate(msg4Pop, [0, 1], [0.75, 1])})`,
            opacity: interpolate(msg4Pop, [0, 1], [0, 1]),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6}}>
            <span style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#F87171'}}>
              Cliente 4 · 09:44
            </span>
            <span
              style={{
                padding: '2px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(239, 68, 68, 0.25)',
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#EF4444',
              }}
            >
              🚨 Mensagem perdida
            </span>
          </div>
          <div style={{fontFamily, fontSize: 35, fontWeight: 800, color: COR.branco, lineHeight: 1.25}}>
            Estou esperando há horas! Alguém me ajuda?
          </div>
        </div>
      )}

      {/* Alerta de encerramento da pergunta (frame >= 72 ~2.4s) */}
      {frame >= 72 && (
        <div
          style={{
            position: 'absolute',
            top: 1410,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: 'rgba(239, 68, 68, 0.95)',
              boxShadow: '0 8px 25px rgba(239, 68, 68, 0.45)',
              transform: `scale(${interpolate(badgeExtra, [0, 1], [0.85, 1])})`,
              opacity: interpolate(badgeExtra, [0, 1], [0, 1]),
            }}
          >
            <span style={{fontFamily, fontSize: 32, fontWeight: 900, color: COR.branco}}>
              ⚠️ Solicitações se misturando sem controle
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
