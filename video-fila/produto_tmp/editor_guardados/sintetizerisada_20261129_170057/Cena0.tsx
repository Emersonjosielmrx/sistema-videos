import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface Cena0Props {
  fontFamily: string;
}

export const Cena0: React.FC<Cena0Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera (>4% de variação) + push-in suave no conjunto
  const bgScale = interpolate(frame, [0, 146], [1.02, 1.18], {
    extrapolateRight: 'clamp',
  });
  const bgTranslateY = interpolate(frame, [0, 146], [0, -35], {
    extrapolateRight: 'clamp',
  });
  const sceneScale = interpolate(frame, [0, 146], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Fade out de saída para transição com a Cena 1 (overlap de 11 frames)
  const fadeOut = interpolate(frame, [135, 146], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Badge de topo
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, mass: 0.8},
  });

  // Linhas do título cinético sincronizadas com a fala
  // Fala: "Passa o dia inteiro" (frame ~10)
  const linha1Spring = spring({
    frame: frame - 10,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // Fala: "digitando horário" (frame ~40)
  const linha2Spring = spring({
    frame: frame - 40,
    fps,
    config: {damping: 11, mass: 0.7},
  });

  // Fala: "vago" (frame ~66)
  const linha3Spring = spring({
    frame: frame - 66,
    fps,
    config: {damping: 12, mass: 0.8},
  });

  // Fala: "no WhatsApp?" (frame ~80)
  const linha4Spring = spring({
    frame: frame - 80,
    fps,
    config: {damping: 10, mass: 0.7},
  });

  // Balões de clientes escalonados ao longo dos 4s (0.6s, 1.75s, 2.85s) para manter tela viva
  const balao1Spring = spring({
    frame: frame - 18,
    fps,
    config: {damping: 12, mass: 0.75},
  });
  const balao2Spring = spring({
    frame: frame - 52,
    fps,
    config: {damping: 12, mass: 0.75},
  });
  const balao3Spring = spring({
    frame: frame - 86,
    fps,
    config: {damping: 12, mass: 0.75},
  });

  // Alerta de acúmulo no final do gancho (~3.5s, frame 106) para movimento até o corte
  const alertaSpring = spring({
    frame: frame - 106,
    fps,
    config: {damping: 11, mass: 0.7},
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        opacity: fadeOut,
      }}
    >
      {/* Imagem de Fundo com Zoom Contínuo */}
      <img
        src={staticFile('img_0.jpg')}
        alt="Fundo"
        style={{
          position: 'absolute',
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateY(${bgTranslateY}px)`,
        }}
      />

      {/* Véu escuro equilibrado para manter o ambiente real visível com alto contraste */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 35%, rgba(255, 169, 77, 0.08) 0%, rgba(15, 23, 42, 0.42) 55%, rgba(11, 15, 25, 0.74) 100%)',
        }}
      />

      {/* Grid sutil decorativo de fundo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(rgba(255, 169, 77, 0.15) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.4,
        }}
      />

      {/* Tag de Topo (y=175) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${badgeSpring})`,
          opacity: Math.min(1, Math.max(0, badgeSpring)),
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: '#FFA94D',
            background: 'rgba(15, 23, 42, 0.94)',
            padding: '12px 28px',
            borderRadius: 30,
            border: '1.5px solid rgba(255, 169, 77, 0.45)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: '#FFA94D',
              boxShadow: '0 0 10px #FFA94D',
            }}
          />
          ROTINA DE ATENDIMENTO
        </div>
      </div>

      {/* Bloco Cinético Central Unificado - Paleta da marca (branco e laranja, sem verde neon) */}
      <div
        style={{
          position: 'absolute',
          top: 270,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        <div
          style={{
            width: '100%',
            background: 'rgba(15, 23, 42, 0.88)',
            border: '2px solid rgba(255, 169, 77, 0.45)',
            borderRadius: 28,
            padding: '28px 34px',
            boxShadow: '0 18px 45px rgba(0, 0, 0, 0.78)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            textAlign: 'center',
            transform: `scale(${interpolate(badgeSpring, [0, 1], [0.96, 1])})`,
            opacity: 1,
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 56,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1.15,
              letterSpacing: '0.01em',
              textWrap: 'balance',
            }}
          >
            PASSA O DIA INTEIRO
          </div>
          <div
            style={{
              fontFamily,
              fontSize: 58,
              fontWeight: 900,
              color: '#1F2937',
              background: '#FFA94D',
              padding: '6px 26px',
              borderRadius: 16,
              textTransform: 'uppercase',
              lineHeight: 1.15,
              transform: `scale(${1 + Math.sin(frame * 0.14) * 0.015})`,
            }}
          >
            DIGITANDO HORÁRIO
          </div>
          <div
            style={{
              fontFamily,
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1.15,
            }}
          >
            VAGO NO <span style={{color: '#FFA94D'}}>WHATSAPP?</span>
          </div>
        </div>
      </div>

      {/* Visual da dor: Mensagens e notificações acumuladas de clientes (y=740 a y=1280) */}
      <div
        style={{
          position: 'absolute',
          top: 730,
          left: 70,
          right: 70,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          transform: `scale(${sceneScale})`,
          transformOrigin: 'center top',
          zIndex: 15,
        }}
      >
        {/* Balão 1 */}
        {balao1Spring > 0.01 && (
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: 720,
              background: 'rgba(255, 255, 255, 0.96)',
              borderRadius: '24px 24px 24px 4px',
              padding: '18px 28px',
              boxShadow: '0 14px 35px rgba(0, 0, 0, 0.65)',
              transform: `translateX(${interpolate(balao1Spring, [0, 1], [-80, 0])}px) translateY(${Math.sin(frame * 0.08) * 5}px) scale(${balao1Spring})`,
              opacity: Math.min(1, balao1Spring),
              border: '1.5px solid rgba(0,0,0,0.08)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                M
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#1E293B',
                }}
              >
                Mariana
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  color: '#64748B',
                  marginLeft: 'auto',
                }}
              >
                09:14
              </span>
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 600,
                color: '#0F172A',
                lineHeight: 1.25,
              }}
            >
              "Oi! Tem horário livre pra hoje?"
            </div>
          </div>
        )}

        {/* Balão 2 */}
        {balao2Spring > 0.01 && (
          <div
            style={{
              alignSelf: 'flex-end',
              maxWidth: 720,
              background: 'rgba(255, 255, 255, 0.96)',
              borderRadius: '24px 24px 4px 24px',
              padding: '18px 28px',
              boxShadow: '0 14px 35px rgba(0, 0, 0, 0.65)',
              transform: `translateX(${interpolate(balao2Spring, [0, 1], [80, 0])}px) translateY(${Math.sin(frame * 0.08 + 1.5) * 5}px) scale(${balao2Spring})`,
              opacity: Math.min(1, balao2Spring),
              border: '1.5px solid rgba(0,0,0,0.08)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                L
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#1E293B',
                }}
              >
                Lucas
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  color: '#64748B',
                  marginLeft: 'auto',
                }}
              >
                11:32
              </span>
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 600,
                color: '#0F172A',
                lineHeight: 1.25,
              }}
            >
              "Qual a próxima vaga à tarde?"
            </div>
          </div>
        )}

        {/* Balão 3 */}
        {balao3Spring > 0.01 && (
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: 720,
              background: 'rgba(255, 255, 255, 0.96)',
              borderRadius: '24px 24px 24px 4px',
              padding: '18px 28px',
              boxShadow: '0 14px 35px rgba(0, 0, 0, 0.65)',
              transform: `translateX(${interpolate(balao3Spring, [0, 1], [-80, 0])}px) translateY(${Math.sin(frame * 0.08 + 3) * 5}px) scale(${balao3Spring})`,
              opacity: Math.min(1, balao3Spring),
              border: '1.5px solid rgba(0,0,0,0.08)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: '#64748B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  fontSize: 22,
                  fontWeight: 800,
                }}
              >
                C
              </div>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#1E293B',
                }}
              >
                Camila
              </span>
              <span
                style={{
                  fontFamily,
                  fontSize: 32,
                  color: '#64748B',
                  marginLeft: 'auto',
                }}
              >
                14:05
              </span>
            </div>
            <div
              style={{
                fontFamily,
                fontSize: 34,
                fontWeight: 600,
                color: '#0F172A',
                lineHeight: 1.25,
              }}
            >
              "Tem vaga amanhã às 15h?"
            </div>
          </div>
        )}
        {/* Alerta de acúmulo no fim da cena para movimento contínuo */}
        {alertaSpring > 0.01 && (
          <div
            style={{
              alignSelf: 'center',
              background: 'rgba(15, 23, 42, 0.94)',
              border: '2px solid #FFA94D',
              borderRadius: 24,
              padding: '12px 28px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.75)',
              transform: `scale(${alertaSpring * (1 + Math.sin(frame * 0.18) * 0.025)})`,
              opacity: Math.min(1, alertaSpring),
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{fontSize: 32}}>💬</span>
            <span
              style={{
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFA94D',
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
              }}
            >
              Mensagens sem parar...
            </span>
          </div>
        )}
      </div>

      {/* Fim da Cena 0 */}
    </div>
  );
};
