import React from 'react';
import {
  Composition,
  AbsoluteFill,
  Sequence,
  Audio,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

const COR_MARCA = '#8B5CF6';
const COR_APOIO = '#1F2937';
const COR_TEXTO = '#FFFFFF';

// Barra de progresso topo
const BarraProgresso: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const fps = useVideoConfig().fps;
  const progresso = interpolate(frame, [0, duracao * fps], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 8,
        background: 'rgba(255,255,255,0.2)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progresso}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${COR_MARCA}, #C4B5FD)`,
          boxShadow: `0 0 12px ${COR_MARCA}`,
        }}
      />
    </div>
  );
};

// Cena 0: Pergunta
const CenaPergunta: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const fps = useVideoConfig().fps;
  const totalFrames = Math.max(1, Math.round(duracao * fps));

  // Movimento contínuo e expressivo na cena 0 para garantir >4% de mudança entre 20% e 80%
  const zoom = interpolate(frame, [0, totalFrames], [1.0, 1.32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, totalFrames], [20, -70], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, totalFrames], [10, -35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Orbe luminoso da marca varrendo o fundo ao longo de toda a cena
  const glowX = interpolate(frame, [0, totalFrames], [15, 85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const glowY = interpolate(frame, [0, totalFrames], [25, 70], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});

  // Gancho visual inicial com impacto nos primeiros 1.5s + leve zoom-in contínuo
  const punchScale = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 220},
  });
  const continuousZoom = interpolate(frame, [0, totalFrames], [0.98, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textScale = interpolate(punchScale, [0, 1], [0.82, 1]) * continuousZoom;
  const highlightPulse = 1 + Math.sin(frame * 0.16) * 0.03;

  // Linha de destaque crescendo ao longo da cena (entre 15% e 85%)
  const barWidth = interpolate(frame, [15, Math.round(totalFrames * 0.85)], [8, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Card de reforço entrando na segunda metade da cena (aos ~2.0s = frame 58)
  const cardSpring = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: {damping: 14, stiffness: 160},
  });
  const cardY = interpolate(cardSpring, [0, 1], [80, 0]);
  const cardOp = interpolate(frame, [58, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{opacity, background: '#0B0D13'}}>
      <div
        style={{
          position: 'absolute',
          inset: -80,
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
        }}
      >
        <img
          src={staticFile('img_0.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.52) 48%, rgba(15,23,42,0.82) 100%)',
          }}
        />
      </div>

      {/* Brilho dinâmico na cor da marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(139,92,246,0.42) 0%, rgba(139,92,246,0) 55%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Selos superiores padronizados na identidade Inovare Clone */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            background: 'rgba(139, 92, 246, 0.38)',
            border: `2px solid ${COR_MARCA}`,
            padding: '10px 24px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontSize: 26,
            fontFamily,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: '0 8px 25px rgba(139,92,246,0.5)',
          }}
        >
          Inovare Clone
        </div>
        <div
          style={{
            background: 'linear-gradient(90deg, #4F46E5, #8B5CF6)',
            border: '2px solid #C4B5FD',
            padding: '10px 22px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 1.5,
            boxShadow: '0 6px 20px rgba(99,102,241,0.55)',
          }}
        >
          ● ROTINA EXAUSTIVA
        </div>
      </div>

      {/* Pergunta central com alto contraste e movimento contínuo */}
      <div
        style={{
          position: 'absolute',
          top: 430,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${textScale})`,
        }}
      >
        <h1
          style={{
            fontFamily,
            fontSize: 70,
            fontWeight: 900,
            color: COR_TEXTO,
            lineHeight: 1.18,
            textShadow: '0 12px 35px rgba(0,0,0,0.95)',
            margin: 0,
            textWrap: 'balance',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              transform: `scale(${highlightPulse})`,
              color: '#FFFFFF',
              background: 'linear-gradient(90deg, #7C3AED, #8B5CF6)',
              padding: '6px 22px',
              borderRadius: 18,
              border: '3px solid #DDD6FE',
              boxShadow: '0 10px 30px rgba(139,92,246,0.7)',
              marginBottom: 8,
            }}
          >
            Cansado demais
          </span>{' '}
          para gravar depois de fechar o caixa?
        </h1>

        {/* Barra cinética de destaque */}
        <div
          style={{
            marginTop: 34,
            width: 560,
            height: 10,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.18)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${barWidth}%`,
              height: '100%',
              borderRadius: 999,
              background: 'linear-gradient(90deg, #6366F1, #A78BFA, #FFFFFF)',
              boxShadow: '0 0 18px rgba(167,139,250,0.9)',
            }}
          />
        </div>
      </div>

      {/* Elemento entrando na segunda metade da cena para manter dinamismo */}
      <div
        style={{
          position: 'absolute',
          top: 970,
          left: 90,
          right: 90,
          opacity: cardOp,
          transform: `translateY(${cardY}px)`,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.88)',
            border: `2px solid ${COR_MARCA}`,
            borderRadius: 28,
            padding: '24px 36px',
            boxShadow: '0 16px 40px rgba(0,0,0,0.65), 0 0 25px rgba(139,92,246,0.45)',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF',
              fontFamily,
              fontSize: 30,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            IA
          </div>
          <div
            style={{
              color: '#F8FAFC',
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              textAlign: 'left',
              lineHeight: 1.25,
            }}
          >
            Seu avatar com IA todo dia
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1 & 3: Dono
const CenaDono: React.FC<{video: string; rotulo: string; ini: number}> = ({
  video,
  rotulo,
  ini,
}) => {
  const frame = useCurrentFrame();
  const fps = useVideoConfig().fps;
  const zoom = interpolate(frame, [0, 200], [1, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${zoom})`,
        }}
      >
        <OffthreadVideo
          src={staticFile(video)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, transparent 40%, rgba(15,23,42,0.85) 100%)',
          }}
        />
      </div>

      {/* Badge Superior */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 60,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            background: COR_MARCA,
            padding: '10px 24px',
            borderRadius: 30,
            color: COR_TEXTO,
            fontSize: 32,
            fontFamily,
            fontWeight: 800,
            boxShadow: '0 8px 25px rgba(139,92,246,0.5)',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          {rotulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Conversa WhatsApp
const CenaConversa: React.FC<{conversas: any[]; duracao: number}> = ({conversas, duracao}) => {
  const frame = useCurrentFrame();
  const fps = useVideoConfig().fps;

  // Movimento de zoom e pan pronunciado para garantir alta mudança de pixels (>4%)
  const zoom = interpolate(frame, [0, duracao * fps], [1, 1.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, duracao * fps], [0, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      <div style={{position: 'absolute', inset: -40, transform: `scale(${zoom}) translateY(${panY}px)`}}>
        <img
          src={staticFile('img_2.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(10px) brightness(0.4)'}}
        />
      </div>

      {/* Rótulo de Tópico Compacto e Limpo */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 95,
        }}
      >
        <div
          style={{
            background: 'rgba(139, 92, 246, 0.4)',
            border: `2px solid ${COR_MARCA}`,
            padding: '10px 32px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontSize: 32,
            fontFamily,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: '0 10px 30px rgba(139,92,246,0.6)',
          }}
        >
          O AVATAR IA CRIA SUA VERSÃO
        </div>
      </div>

      {/* Celular Mockup centralizado sem competir com topo e legenda */}
      <div
        style={{
          position: 'absolute',
          top: 255,
          left: '50%',
          transform: 'translateX(-50%) perspective(1100px) rotateY(3deg)',
          width: 920,
          height: 1080,
          background: '#111827',
          borderRadius: 44,
          border: '4px solid rgba(139,92,246,0.85)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header do Chat */}
        <div
          style={{
            background: '#1F2937',
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: COR_MARCA,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFF',
                fontFamily,
                fontWeight: 900,
                fontSize: 28,
                boxShadow: '0 0 15px rgba(139,92,246,0.8)',
              }}
            >
              IA
            </div>
            <div>
              <div style={{color: '#FFF', fontFamily, fontSize: 32, fontWeight: 800}}>
                Inovare Clone
              </div>
              <div style={{color: '#10B981', fontFamily, fontSize: 22, fontWeight: 700}}>
                ● Online
              </div>
            </div>
          </div>
          <div
            style={{
              background: COR_MARCA,
              border: '2px solid #DDD6FE',
              padding: '8px 22px',
              borderRadius: 18,
              color: '#FFFFFF',
              fontFamily,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: 1,
              boxShadow: '0 6px 18px rgba(139,92,246,0.55)',
            }}
          >
            Simulação
          </div>
        </div>

        {/* Corpo do Chat com Mensagens Escalonadas ao longo da cena */}
        <div
          style={{
            flex: 1,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
            overflow: 'hidden',
          }}
        >
          {conversas.map((c, idx) => {
            const delay = idx * 45 + 12;
            const op = interpolate(frame, [delay, delay + 12], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const translateY = interpolate(frame, [delay, delay + 12], [30, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const isEmpresa = c.de === 'empresa';

            if (frame < delay) return null;

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: isEmpresa ? 'flex-start' : 'flex-end',
                  opacity: op,
                  transform: `translateY(${translateY}px)`,
                }}
              >
                <div
                  style={{
                    maxWidth: '86%',
                    background: isEmpresa ? '#374151' : COR_MARCA,
                    padding: '20px 28px',
                    borderRadius: 24,
                    borderBottomLeftRadius: isEmpresa ? 6 : 24,
                    borderBottomRightRadius: isEmpresa ? 24 : 6,
                    color: '#FFF',
                    fontFamily,
                    fontSize: 32,
                    lineHeight: 1.3,
                    boxShadow: isEmpresa
                      ? '0 8px 25px rgba(0,0,0,0.4)'
                      : '0 0 25px rgba(139,92,246,0.6), 0 8px 25px rgba(0,0,0,0.4)',
                    border: isEmpresa ? '1px solid rgba(255,255,255,0.1)' : '1.5px solid #C4B5FD',
                  }}
                >
                  {c.texto}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final
const CenaCartao: React.FC<{convite: string; arroba: string; duracao: number}> = ({
  convite,
  arroba,
  duracao,
}) => {
  const frame = useCurrentFrame();
  const fps = useVideoConfig().fps;
  const zoom = interpolate(frame, [0, duracao * fps], [1, 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = Math.sin(frame * 0.15) * 0.04 + 1;
  const arrowBounce = Math.sin(frame * 0.2) * 10;

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(12px) brightness(0.35)'}}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, rgba(139,92,246,0.3) 0%, rgba(11,13,19,0.85) 100%)',
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 60,
          textAlign: 'center',
        }}
      >
        {/* @ em destaque central na cor da marca */}
        <div
          style={{
            background: COR_MARCA,
            border: '2px solid rgba(255,255,255,0.45)',
            padding: '16px 44px',
            borderRadius: 44,
            color: '#FFFFFF',
            fontSize: 38,
            fontFamily,
            fontWeight: 900,
            marginBottom: 40,
            textTransform: 'uppercase',
            letterSpacing: 3,
            boxShadow: '0 12px 35px rgba(139,92,246,0.65)',
          }}
        >
          {arroba}
        </div>

        <h1
          style={{
            fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: COR_TEXTO,
            lineHeight: 1.2,
            marginBottom: 50,
            textShadow: '0 10px 30px rgba(0,0,0,0.9)',
            textWrap: 'balance',
          }}
        >
          Tenha seu próprio avatar IA postando todo dia nas redes.
        </h1>

        {/* Botão único de CTA pulsante */}
        <div
          style={{
            transform: `scale(${pulse})`,
            background: '#1F2937',
            color: '#FFF',
            fontFamily,
            fontSize: 42,
            fontWeight: 900,
            padding: '26px 54px',
            borderRadius: 32,
            boxShadow: '0 15px 40px rgba(0,0,0,0.7), 0 0 30px rgba(139,92,246,0.55)',
            textTransform: 'uppercase',
            letterSpacing: 2,
            border: `2px solid ${COR_MARCA}`,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <span>{convite}</span>
          <span style={{transform: `translateX(${arrowBounce}px)`, fontSize: 44, color: '#C4B5FD'}}>
            ➔
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  const fps = 30;
  const duracao_s = 32.59;
  const totalFrames = Math.ceil(duracao_s * fps);

  // Cenas do briefing.json
  const cenas = [
    {n: 0, ini: 0.0, fim: 4.74, tipo: 'pergunta'},
    {n: 1, ini: 4.39, fim: 12.57, tipo: 'dono', video: 'dono_1.mp4', rotulo: 'O cansaço diário'},
    {n: 2, ini: 12.22, fim: 21.16, tipo: 'conversa', conversa: [
      {de: 'cliente', texto: 'Fechei o caixa exausto hoje, não consigo gravar.'},
      {de: 'empresa', texto: 'Seu avatar com IA publica por você todo dia.'},
      {de: 'cliente', texto: 'Ele fala em português e tem movimento?'},
      {de: 'empresa', texto: 'Sim, fala em português, com posturas automáticas e cem por cento seu.'}
    ]},
    {n: 3, ini: 20.81, fim: 28.99, tipo: 'dono', video: 'dono_3.mp4', rotulo: 'Perfil ativo'},
    {n: 4, ini: 28.64, fim: 32.59, tipo: 'cartao', convite: 'Chame no direct', arroba: '@inovareclone'},
  ];

  const palavras = [
    {p: 'Cansado', ini: 0.318, fim: 0.775, cena: 0},
    {p: 'demais', ini: 0.787, fim: 1.195, cena: 0},
    {p: 'para', ini: 1.208, fim: 1.388, cena: 0},
    {p: 'gravar', ini: 1.4, fim: 1.808, cena: 0},
    {p: 'depois', ini: 1.821, fim: 2.217, cena: 0},
    {p: 'de', ini: 2.229, fim: 2.301, cena: 0},
    {p: 'fechar', ini: 2.313, fim: 2.662, cena: 0},
    {p: 'o', ini: 2.674, fim: 2.722, cena: 0},
    {p: 'caixa', ini: 2.734, fim: 3.263, cena: 0, quebraApos: true},
    {p: 'Depois', ini: 5.208, fim: 5.908, cena: 1, quebraAntes: true},
    {p: 'de', ini: 5.908, fim: 6.068, cena: 1},
    {p: 'fechar', ini: 6.068, fim: 6.388, cena: 1},
    {p: 'o', ini: 6.388, fim: 6.628, cena: 1},
    {p: 'caixa', ini: 6.628, fim: 6.968, cena: 1},
    {p: 'e', ini: 6.968, fim: 7.168, cena: 1},
    {p: 'acertar', ini: 7.168, fim: 7.588, cena: 1},
    {p: 'fornecedores,', ini: 7.588, fim: 8.588, cena: 1},
    {p: 'eu', ini: 9.188, fim: 9.368, cena: 1},
    {p: 'ficava', ini: 9.368, fim: 9.948, cena: 1},
    {p: 'sem', ini: 9.948, fim: 10.248, cena: 1},
    {p: 'forças', ini: 10.248, fim: 10.748, cena: 1},
    {p: 'para', ini: 10.748, fim: 10.948, cena: 1},
    {p: 'ligar', ini: 10.948, fim: 11.228, cena: 1},
    {p: 'a', ini: 11.228, fim: 11.308, cena: 1},
    {p: 'câmera.', ini: 11.308, fim: 11.588, cena: 1, quebraApos: true},
    {p: 'O', ini: 12.714, fim: 12.798, cena: 2, quebraAntes: true},
    {p: 'Avatar', ini: 12.81, fim: 13.219, cena: 2},
    {p: 'IA', ini: 13.231, fim: 14.469, cena: 2},
    {p: 'cria', ini: 14.481, fim: 14.733, cena: 2},
    {p: 'sua', ini: 14.745, fim: 14.962, cena: 2},
    {p: 'versão', ini: 14.974, fim: 15.334, cena: 2},
    {p: 'digital', ini: 15.346, fim: 15.887, cena: 2},
    {p: 'com', ini: 15.959, fim: 16.103, cena: 2},
    {p: 'posturas', ini: 16.115, fim: 16.536, cena: 2},
    {p: 'automáticas', ini: 16.548, fim: 17.317, cena: 2},
    {p: 'e', ini: 17.329, fim: 17.45, cena: 2},
    {p: 'fala', ini: 17.462, fim: 17.726, cena: 2},
    {p: 'em', ini: 17.738, fim: 17.81, cena: 2},
    {p: 'português', ini: 17.822, fim: 18.411, cena: 2},
    {p: 'para', ini: 18.519, fim: 18.7, cena: 2},
    {p: 'publicar', ini: 18.712, fim: 19.18, cena: 2},
    {p: 'nas', ini: 19.192, fim: 19.385, cena: 2},
    {p: 'redes', ini: 19.397, fim: 19.877, cena: 2, quebraApos: true},
    {p: 'Hoje', ini: 21.659, fim: 22.319, cena: 3, quebraAntes: true},
    {p: 'eu', ini: 22.319, fim: 22.599, cena: 3},
    {p: 'foco', ini: 22.599, fim: 22.879, cena: 3},
    {p: 'nos', ini: 22.879, fim: 23.059, cena: 3},
    {p: 'fornecedores', ini: 23.059, fim: 23.959, cena: 3},
    {p: 'e', ini: 23.959, fim: 24.159, cena: 3},
    {p: 'no', ini: 24.159, fim: 24.379, cena: 3},
    {p: 'caixa,', ini: 24.379, fim: 25.039, cena: 3},
    {p: 'enquanto', ini: 25.499, fim: 25.679, cena: 3},
    {p: 'meu', ini: 25.819, fim: 25.999, cena: 3},
    {p: 'perfil', ini: 25.999, fim: 26.459, cena: 3},
    {p: 'segue', z: 1, ini: 26.459, fim: 26.739, cena: 3},
    {p: 'ativo', ini: 26.739, fim: 27.539, cena: 3},
    {p: 'todo', ini: 27.539, fim: 27.939, cena: 3},
    {p: 'dia.', ini: 27.939, fim: 28.199, cena: 3, quebraApos: true},
    {p: 'Chame', ini: 29.136, fim: 29.485, cena: 4, quebraAntes: true},
    {p: 'a', ini: 29.497, fim: 29.557, cena: 4},
    {p: 'gente', ini: 29.569, fim: 29.893, cena: 4},
    {p: 'no', ini: 29.905, fim: 30.001, cena: 4},
    {p: 'direct', ini: 30.014, fim: 30.627, cena: 4},
  ];

  return (
    <AbsoluteFill style={{background: '#0B0D13'}}>
      {/* Trilha Sonora & Narração */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      <BarraProgresso duracao={duracao_s} />

      {/* Cenas Sequence */}
      {cenas.map((cena) => {
        const from = Math.round(cena.ini * fps);
        const duration = Math.round((cena.fim - cena.ini) * fps);

        return (
          <Sequence key={cena.n} from={from} durationInFrames={duration}>
            {cena.tipo === 'pergunta' && <CenaPergunta duracao={cena.fim - cena.ini} />}
            {cena.tipo === 'dono' && (
              <CenaDono video={cena.video!} rotulo={cena.rotulo!} ini={cena.ini} />
            )}
            {cena.tipo === 'conversa' && <CenaConversa conversas={cena.conversa!} duracao={cena.fim - cena.ini} />}
            {cena.tipo === 'cartao' && (
              <CenaCartao convite={cena.convite!} arroba={cena.arroba!} duracao={cena.fim - cena.ini} />
            )}
          </Sequence>
        );
      })}

      {/* Karaoke Legenda (exceto cartão final) */}
      <Karaoke
        palavras={palavras.filter((w) => w.cena !== 4)}
        fontFamily={fontFamily}
        destaque={COR_MARCA}
        textoDestaque="#FFFFFF"
        tamanho={44}
        base={360}
        maxLetras={26}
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
      durationInFrames={Math.ceil(32.59 * 30)}
    />
  );
};
