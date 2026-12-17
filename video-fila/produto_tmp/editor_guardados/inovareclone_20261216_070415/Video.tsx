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

const {fontFamily} = loadFont();

const CORES = {
  marca: '#8B5CF6',
  apoio: '#1F2937',
  fundo: '#111827',
  destaque: '#8B5CF6',
  texto: '#FFFFFF',
};

// Barra de progresso superior
const BarraProgresso: React.FC<{duracao: number}> = ({duracao}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progresso = (frame / (duracao * fps)) * 100;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 6,
        background: 'rgba(255,255,255,0.15)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${Math.min(100, Math.max(0, progresso))}%`,
          height: '100%',
          background: CORES.marca,
          boxShadow: `0 0 12px ${CORES.marca}`,
        }}
      />
    </div>
  );
};

// Cena 0: Pergunta (0.0 - 4.67s) -> WhatsApp pop-up animado com pergunta do cliente e gancho dinâmico
const CenaPergunta: React.FC<{palavras: any[]}> = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const zoom = interpolate(t, [0, 4.67], [1.02, 1.32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(t, [0, 4.67], [0, -50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardSpr = spring({frame, fps, config: {damping: 12, stiffness: 140}});
  const cardScale = interpolate(cardSpr, [0, 1], [0.8, 1.0]) + interpolate(t, [0.3, 4.67], [0, 0.04], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cardY = interpolate(cardSpr, [0, 1], [80, 0]);
  const opacidadeSaida = interpolate(t, [4.3, 4.67], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo, overflow: 'hidden'}}>
      {/* Fundo com foto desfocada + zoom e pan intensos */}
      <div
        style={{
          position: 'absolute',
          inset: -30,
          transform: `scale(${zoom}) translateY(${panY}px)`,
        }}
      >
        <img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'blur(12px) brightness(0.6)',
          }}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 45%, rgba(17,24,39,0.5) 0%, rgba(17,24,39,0.95) 85%)',
          }}
        />
      </div>

      {/* Cartão de Pergunta Inicial estilo WhatsApp Pop-up / Caixa de Mensagem Real */}
      <div
        style={{
          position: 'absolute',
          top: 320,
          left: 50,
          right: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: cardSpr * opacidadeSaida,
          transform: `translateY(${cardY}px) scale(${cardScale})`,
        }}
      >
        {/* Cabeçalho do balão simulando notificação de cliente */}
        <div
          style={{
            background: '#1F2937',
            border: `2px solid ${CORES.marca}`,
            borderRadius: 36,
            padding: '42px 38px',
            boxShadow: '0 25px 65px rgba(0,0,0,0.7)',
            width: '100%',
            position: 'relative',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22}}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: CORES.marca,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily,
                fontWeight: 900,
                color: '#FFF',
                fontSize: 22,
                boxShadow: `0 0 12px ${CORES.marca}`,
              }}
            >
              ?
            </div>
            <div>
              <div style={{fontFamily, fontWeight: 800, color: '#FFF', fontSize: 26}}>Pergunta de Cliente</div>
              <div style={{fontFamily, fontSize: 18, color: '#10B981', fontWeight: 600}}>WhatsApp • agora</div>
            </div>
          </div>

          <h1
            style={{
              fontFamily,
              fontSize: 58,
              fontWeight: 900,
              color: CORES.texto,
              lineHeight: 1.22,
              margin: 0,
              textWrap: 'balance',
              textShadow: '0 4px 16px rgba(0,0,0,0.6)',
            }}
          >
            Como aparecer nas redes se eu{' '}
            <span
              style={{
                color: '#C4B5FD',
                backgroundColor: 'rgba(139, 92, 246, 0.28)',
                padding: '2px 12px',
                borderRadius: 12,
                border: '1px solid rgba(139, 92, 246, 0.5)',
              }}
            >
              travo
            </span>{' '}
            na frente da câmera?
          </h1>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 1: Dono (4.32 - 10.40s) -> Vídeo do dono em tela cheia com transição Ken Burns/Zoom e rótulo no alto
const CenaDono: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 6.08], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(t, [0, 6.08], [0, 20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const enterSpr = spring({frame, fps, config: {damping: 14}});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo, overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scale}) translateX(${panX}px)`,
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
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(17,24,39,0.75) 0%, transparent 38%, rgba(17,24,39,0.8) 82%)',
          }}
        />
      </div>

      {/* Rótulo / Etiqueta no alto com animação de entrada */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          opacity: enterSpr,
          transform: `translateY(${interpolate(enterSpr, [0, 1], [-30, 0])}px)`,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: CORES.marca,
            boxShadow: `0 0 12px ${CORES.marca}`,
          }}
        />
        <span
          style={{
            fontFamily,
            fontSize: 30,
            fontWeight: 800,
            color: CORES.texto,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            textShadow: '0 2px 6px rgba(0,0,0,0.8)',
          }}
        >
          O Problema
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Cena 2: Conversa (10.05 - 18.77s) -> Celular com WhatsApp animado
const CenaConversa: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps; // tempo local dentro do Sequence

  const bgZoom = interpolate(t, [0, 8.72], [1.02, 1.24], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bgPan = interpolate(t, [0, 8.72], [0, -45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const phoneSpr = spring({frame, fps, config: {damping: 14, stiffness: 110}});
  const phoneY = interpolate(phoneSpr, [0, 1], [70, 0]) + Math.sin(t * 2.2) * 5;
  const phoneRotY = interpolate(t, [0, 8.72], [-4, 4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Mensagens simuladas entrando escalonadas ao longo de toda a cena
  const mensagens = [
    {de: 'cliente', texto: 'Vi seu vídeo novo hoje, ficou muito natural!', tempo: 0.4},
    {de: 'empresa', texto: 'Obrigado! É o meu avatar com IA postando por mim.', tempo: 2.3},
    {de: 'cliente', texto: 'Sério? A postura e a fala em português estão ótimas.', tempo: 4.4},
    {de: 'empresa', texto: 'Pois é, assim consigo aparecer todo dia nas redes.', tempo: 6.4},
  ];

  const digitando = (t >= 1.4 && t < 2.3) || (t >= 5.5 && t < 6.4);

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo, overflow: 'hidden'}}>
      {/* Fundo com foto, blur e zoom/pan contínuo */}
      <div style={{position: 'absolute', inset: -25, opacity: 0.42, transform: `scale(${bgZoom}) translateX(${bgPan}px)`}}>
        <img
          src={staticFile('img_2.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(8px)'}}
          alt=""
        />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.82)'}} />

      {/* Rótulo no alto */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          zIndex: 10,
        }}
      >
        <div style={{width: 16, height: 16, borderRadius: '50%', background: CORES.marca, boxShadow: `0 0 12px ${CORES.marca}`}} />
        <span
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: CORES.texto,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
          }}
        >
          Como Funciona
        </span>
      </div>

      {/* Mockup de Celular com respiro visual para a legenda embaixo */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          bottom: 500,
          background: '#1F2937',
          borderRadius: 36,
          border: '3px solid rgba(139, 92, 246, 0.5)',
          boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.75)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: phoneSpr,
          transform: `perspective(1200px) rotateY(${phoneRotY}deg) translateY(${phoneY}px) scale(${interpolate(phoneSpr, [0, 1], [0.92, 1])})`,
        }}
      >
        {/* Barra superior WhatsApp com miniatura realista */}
        <div
          style={{
            background: '#111827',
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `2px solid ${CORES.marca}`,
                boxShadow: `0 0 10px ${CORES.marca}`,
                backgroundColor: CORES.marca,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={staticFile('img_0.jpg')}
                style={{width: '100%', height: '100%', objectFit: 'cover'}}
                alt=""
              />
            </div>
            <div>
              <div style={{fontFamily, fontWeight: 800, color: '#FFF', fontSize: 30}}>
                Inovare Clone
              </div>
              <div style={{fontFamily, fontSize: 22, color: '#10B981', fontWeight: 600}}>
                {digitando ? 'digitando...' : 'online'}
              </div>
            </div>
          </div>
          <div
            style={{
              background: 'rgba(139, 92, 246, 0.25)',
              border: '1px solid rgba(139, 92, 246, 0.6)',
              padding: '8px 18px',
              borderRadius: 14,
              fontFamily,
              fontSize: 22,
              fontWeight: 700,
              color: '#DDD6FE',
            }}
          >
            Simulação
          </div>
        </div>

        {/* Corpo das mensagens */}
        <div
          style={{
            flex: 1,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            overflow: 'hidden',
          }}
        >
          {mensagens.map((msg, idx) => {
            if (t < msg.tempo) return null;
            const spr = spring({
              frame: Math.max(0, (t - msg.tempo) * fps),
              fps,
              config: {damping: 13, stiffness: 130},
            });

            const isEmpresa = msg.de === 'empresa';

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: isEmpresa ? 'flex-end' : 'flex-start',
                  transform: `translateY(${interpolate(spr, [0, 1], [36, 0])}px) scale(${interpolate(spr, [0, 1], [0.9, 1])})`,
                  opacity: spr,
                }}
              >
                <div
                  style={{
                    maxWidth: '88%',
                    padding: '18px 24px',
                    borderRadius: 24,
                    borderBottomLeftRadius: isEmpresa ? 24 : 6,
                    borderBottomRightRadius: isEmpresa ? 6 : 24,
                    background: isEmpresa ? '#8B5CF6' : '#374151',
                    color: '#FFFFFF',
                    fontFamily,
                    fontSize: 32,
                    fontWeight: 600,
                    lineHeight: 1.28,
                    boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
                  }}
                >
                  {msg.texto}
                </div>
              </div>
            );
          })}

          {digitando && (
            <div style={{display: 'flex', justifyContent: 'flex-end'}}>
              <div
                style={{
                  background: 'rgba(139, 92, 246, 0.35)',
                  padding: '14px 24px',
                  borderRadius: 20,
                  color: '#EDE9FE',
                  fontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                }}
              >
                digitando...
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 3: Imagem / Resultado (18.42 - 26.30s) -> Fundo com pan/zoom dinâmico acentuado e cards flutuantes
const CenaImagem: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps; // tempo local dentro do Sequence

  const bgZoom = interpolate(t, [0, 7.88], [1.02, 1.32], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bgPanX = interpolate(t, [0, 7.88], [0, -45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bgPanY = interpolate(t, [0, 7.88], [0, -65], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const sprCard1 = spring({frame: Math.max(0, (t - 0.3) * fps), fps, config: {damping: 14}});
  const sprCard2 = spring({frame: Math.max(0, (t - 2.2) * fps), fps, config: {damping: 14}});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo, overflow: 'hidden'}}>
      {/* Fundo com foto e Ken Burns dinâmico acentuado */}
      <div style={{position: 'absolute', inset: -35, transform: `scale(${bgZoom}) translateX(${bgPanX}px) translateY(${bgPanY}px)`}}>
        <img
          src={staticFile('img_3.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.65, filter: 'brightness(0.9)'}}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(17,24,39,0.96) 0%, rgba(17,24,39,0.6) 50%, rgba(17,24,39,0.85) 100%)',
          }}
        />
      </div>

      {/* Rótulo no alto */}
      <div
        style={{
          position: 'absolute',
          top: 155,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          zIndex: 10,
        }}
      >
        <div style={{width: 16, height: 16, borderRadius: '50%', background: CORES.marca, boxShadow: `0 0 12px ${CORES.marca}`}} />
        <span
          style={{
            fontFamily,
            fontSize: 34,
            fontWeight: 800,
            color: CORES.texto,
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
          }}
        >
          O Resultado
        </span>
      </div>

      {/* Card de Topo Superior Esquerdo Simplificado e Direto */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          background: 'rgba(17, 24, 39, 0.92)',
          border: `2px solid rgba(139, 92, 246, 0.75)`,
          borderRadius: 28,
          padding: '32px 36px',
          transform: `translateY(${interpolate(sprCard1, [0, 1], [-40, 0])}px) scale(${interpolate(sprCard1, [0, 1], [0.94, 1])})`,
          opacity: sprCard1,
          boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
          zIndex: 10,
        }}
      >
        <div style={{fontFamily, fontSize: 30, color: '#C4B5FD', fontWeight: 800, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '1px'}}>
          ✓ Praticidade Total
        </div>
        <div style={{fontFamily, fontSize: 44, color: '#FFF', fontWeight: 900, lineHeight: 1.25, textWrap: 'balance'}}>
          Publica todo dia sem gravar.
        </div>
      </div>

      {/* Card de Apoio Inferior */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: 60,
          right: 60,
          background: 'rgba(31, 41, 55, 0.90)',
          border: '2px solid rgba(255,255,255,0.2)',
          borderRadius: 26,
          padding: '28px 36px',
          transform: `translateY(${interpolate(sprCard2, [0, 1], [50, 0])}px)`,
          opacity: sprCard2,
          boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
          zIndex: 10,
        }}
      >
        <div style={{fontFamily, fontSize: 32, color: '#34D399', fontWeight: 800, marginBottom: 6}}>
          Cem por cento seu
        </div>
        <div style={{fontFamily, fontSize: 36, color: '#E5E7EB', fontWeight: 700, lineHeight: 1.25}}>
          Seu avatar com IA em português, postando sozinho.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Cena 4: Cartão Final (25.95 - 29.89s) -> CTA Pulsante, Marca e @ em destaque
const CenaCartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps; // tempo local dentro do Sequence

  const bgZoom = interpolate(t, [0, 3.94], [1.02, 1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const spr = spring({frame, fps, config: {damping: 12, stiffness: 120}});
  const pulso = Math.sin(t * 6) * 0.045 + 1.0;
  const flutua = Math.sin(t * 3) * 6;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo, overflow: 'hidden'}}>
      {/* Fundo com foto desfocada, zoom e véu da marca */}
      <div style={{position: 'absolute', inset: -20, transform: `scale(${bgZoom})`}}>
        <img
          src={staticFile('img_4.jpg')}
          style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35, filter: 'blur(8px)'}}
          alt=""
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, rgba(139,92,246,0.4) 0%, rgba(17,24,39,0.92) 100%)',
          }}
        />
      </div>

      {/* Conteúdo do Cartão Final */}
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
          zIndex: 10,
          transform: `scale(${interpolate(spr, [0, 1], [0.9, 1])})`,
          opacity: spr,
        }}
      >
        {/* Selo/Logo da Marca */}
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 28,
            background: CORES.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily,
            fontSize: 42,
            fontWeight: 900,
            color: '#FFFFFF',
            boxShadow: '0 12px 32px rgba(139, 92, 246, 0.55)',
            marginBottom: 24,
            transform: `translateY(${flutua}px)`,
          }}
        >
          IC
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: 18,
            textShadow: '0 4px 16px rgba(0,0,0,0.6)',
          }}
        >
          Inovare Clone
        </div>

        <h1
          style={{
            fontFamily,
            fontSize: 54,
            fontWeight: 800,
            color: '#E5E7EB',
            lineHeight: 1.18,
            margin: '0 0 44px 0',
            textWrap: 'balance',
            textShadow: '0 5px 15px rgba(0,0,0,0.8)',
          }}
        >
          Tenha seu próprio Avatar IA postando todo dia.
        </h1>

        {/* Botão CTA Pulsante com destaque e brilho sutil */}
        <div
          style={{
            background: `linear-gradient(135deg, ${CORES.marca} 0%, #7C3AED 100%)`,
            padding: '28px 58px',
            borderRadius: 44,
            transform: `scale(${pulso})`,
            boxShadow: `0 16px 45px rgba(139, 92, 246, 0.75), 0 0 20px rgba(255, 255, 255, 0.3)`,
            marginBottom: 34,
            border: '2px solid rgba(255,255,255,0.5)',
          }}
        >
          <span
            style={{
              fontFamily,
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              textShadow: '0 2px 8px rgba(0,0,0,0.4)',
            }}
          >
            CHAME NO DIRECT
          </span>
        </div>

        {/* Arroba obrigatório em destaque com maior peso tipográfico */}
        <div
          style={{
            background: 'rgba(17, 24, 39, 0.85)',
            border: `2px solid ${CORES.marca}`,
            padding: '16px 40px',
            borderRadius: 32,
            fontFamily,
            fontSize: 44,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '1.5px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.55)',
          }}
        >
          @inovareclone
        </div>
      </div>
    </AbsoluteFill>
  );
};

const briefing = {
 "marca": "Inovare Clone",
 "produto": "Avatar IA",
 "publico": "",
 "fatos": [
  "Avatar com IA da pessoa, posturas automaticas",
  "Seu avatar com IA todo dia",
  "Tenha seu próprio avatar IA postando todo dia nas redes. Posturas automáticas, fala em português, cem por cento seu."
 ],
 "cliente_real": false,
 "cores": {
  "marca": "#8B5CF6",
  "apoio": "#1F2937",
  "fundo_escuro": "#1F2937",
  "destaque": "#8B5CF6",
  "texto_sobre_marca": "#FFFFFF"
 },
 "arroba": "@inovareclone",
 "convite": "Chame no direct",
 "convite_voz": "Chame a gente no direct.",
 "titulo": "Trava na câmera? Seu Avatar IA posta todo dia",
 "gancho_tela": "Trava na frente da câmera?",
 "duracao_s": 29.89,
 "cenas": [
  {
   "n": 0,
   "ini": 0.0,
   "fim": 4.67,
   "tipo": "pergunta",
   "fala": "Como aparecer nas redes se eu travo na frente da câmera?",
   "rotulo": null,
   "conversa": null,
   "foto": "img_0.jpg"
  },
  {
   "n": 1,
   "ini": 4.32,
   "fim": 10.4,
   "tipo": "dono",
   "fala": "Antes eu travava toda vez que ligava a câmera, e o perfil da loja ficava abandonado.",
   "rotulo": "O problema",
   "conversa": null,
   "video": "dono_1.mp4"
  },
  {
   "n": 2,
   "ini": 10.05,
   "fim": 18.77,
   "tipo": "conversa",
   "fala": "Você evita regravar erros na frente do celular: o sistema usa sua imagem com posturas automáticas para falar em português.",
   "rotulo": "Como funciona",
   "conversa": [
    {
     "de": "cliente",
     "texto": "Vi seu vídeo novo hoje, ficou muito natural!"
    },
    {
     "de": "empresa",
     "texto": "Obrigado! É o meu avatar com IA postando por mim."
    },
    {
     "de": "cliente",
     "texto": "Sério? A postura e a fala em português estão ótimas."
    },
    {
     "de": "empresa",
     "texto": "Pois é, assim consigo aparecer todo dia nas redes."
    }
   ],
   "foto": "img_2.jpg"
  },
  {
   "n": 3,
   "ini": 18.42,
   "fim": 26.3,
   "tipo": "imagem",
   "fala": "Hoje meu Avatar IA publica todo dia nas redes, cem por cento meu, sem eu precisar gravar.",
   "rotulo": "O resultado",
   "conversa": null,
   "foto": "img_3.jpg"
  },
  {
   "n": 4,
   "ini": 25.95,
   "fim": 29.89,
   "tipo": "cartao",
   "fala": "Chame a gente no direct.",
   "rotulo": null,
   "conversa": null,
   "foto": "img_4.jpg"
  }
 ],
 "palavras": [
  {
   "p": "Como",
   "ini": 0.318,
   "fim": 0.51,
   "cena": 0
  },
  {
   "p": "aparecer",
   "ini": 0.522,
   "fim": 1.015,
   "cena": 0
  },
  {
   "p": "nas",
   "ini": 1.027,
   "fim": 1.219,
   "cena": 0
  },
  {
   "p": "redes",
   "ini": 1.232,
   "fim": 1.568,
   "cena": 0
  },
  {
   "p": "se",
   "ini": 1.58,
   "fim": 1.664,
   "cena": 0
  },
  {
   "p": "eu",
   "ini": 1.676,
   "fim": 1.772,
   "cena": 0
  },
  {
   "p": "travo",
   "ini": 1.784,
   "fim": 2.121,
   "cena": 0
  },
  {
   "p": "na",
   "ini": 2.133,
   "fim": 2.265,
   "cena": 0
  },
  {
   "p": "frente",
   "ini": 2.277,
   "fim": 2.602,
   "cena": 0
  },
  {
   "p": "da",
   "ini": 2.614,
   "fim": 2.746,
   "cena": 0
  },
  {
   "p": "câmera",
   "ini": 2.758,
   "fim": 3.203,
   "cena": 0
  },
  {
   "p": "Antes",
   "ini": 4.316,
   "fim": 4.696,
   "cena": 1
  },
  {
   "p": "eu",
   "ini": 4.696,
   "fim": 4.916,
   "cena": 1
  },
  {
   "p": "travava",
   "ini": 4.916,
   "fim": 5.456,
   "cena": 1
  },
  {
   "p": "toda",
   "ini": 5.456,
   "fim": 5.736,
   "cena": 1
  },
  {
   "p": "vez",
   "ini": 5.736,
   "fim": 5.916,
   "cena": 1
  },
  {
   "p": "que",
   "ini": 5.916,
   "fim": 6.076,
   "cena": 1
  },
  {
   "p": "ligava",
   "ini": 6.076,
   "fim": 6.296,
   "cena": 1
  },
  {
   "p": "a",
   "ini": 6.296,
   "fim": 6.416,
   "cena": 1
  },
  {
   "p": "câmera,",
   "ini": 6.416,
   "fim": 6.776,
   "cena": 1
  },
  {
   "p": "e",
   "ini": 6.776,
   "fim": 7.296,
   "cena": 1
  },
  {
   "p": "o",
   "ini": 7.296,
   "fim": 7.436,
   "cena": 1
  },
  {
   "p": "perfil",
   "ini": 7.436,
   "fim": 7.716,
   "cena": 1
  },
  {
   "p": "da",
   "ini": 7.716,
   "fim": 7.876,
   "cena": 1
  },
  {
   "p": "loja",
   "ini": 7.876,
   "fim": 8.216,
   "cena": 1
  },
  {
   "p": "ficava",
   "ini": 8.216,
   "fim": 8.696,
   "cena": 1
  },
  {
   "p": "abandonado.",
   "ini": 8.696,
   "fim": 9.596,
   "cena": 1
  },
  {
   "p": "Você",
   "ini": 10.539,
   "fim": 10.791,
   "cena": 2
  },
  {
   "p": "evita",
   "ini": 10.803,
   "fim": 11.164,
   "cena": 2
  },
  {
   "p": "regravar",
   "ini": 11.176,
   "fim": 11.657,
   "cena": 2
  },
  {
   "p": "erros",
   "ini": 11.669,
   "fim": 11.945,
   "cena": 2
  },
  {
   "p": "na",
   "ini": 11.957,
   "fim": 12.09,
   "cena": 2
  },
  {
   "p": "frente",
   "ini": 12.102,
   "fim": 12.45,
   "cena": 2
  },
  {
   "p": "do",
   "ini": 12.462,
   "fim": 12.546,
   "cena": 2
  },
  {
   "p": "celular",
   "ini": 12.558,
   "fim": 13.075,
   "cena": 2
  },
  {
   "p": "o",
   "ini": 13.279,
   "fim": 13.328,
   "cena": 2
  },
  {
   "p": "sistema",
   "ini": 13.34,
   "fim": 13.844,
   "cena": 2
  },
  {
   "p": "usa",
   "ini": 13.856,
   "fim": 14.073,
   "cena": 2
  },
  {
   "p": "sua",
   "ini": 14.085,
   "fim": 14.301,
   "cena": 2
  },
  {
   "p": "imagem",
   "ini": 14.313,
   "fim": 14.746,
   "cena": 2
  },
  {
   "p": "com",
   "ini": 14.758,
   "fim": 14.914,
   "cena": 2
  },
  {
   "p": "posturas",
   "ini": 14.926,
   "fim": 15.335,
   "cena": 2
  },
  {
   "p": "automáticas",
   "ini": 15.347,
   "fim": 16.14,
   "cena": 2
  },
  {
   "p": "para",
   "ini": 16.152,
   "fim": 16.344,
   "cena": 2
  },
  {
   "p": "falar",
   "ini": 16.356,
   "fim": 16.681,
   "cena": 2
  },
  {
   "p": "em",
   "ini": 16.693,
   "fim": 16.777,
   "cena": 2
  },
  {
   "p": "português",
   "ini": 16.789,
   "fim": 17.462,
   "cena": 2
  },
  {
   "p": "Hoje",
   "ini": 18.911,
   "fim": 19.188,
   "cena": 3
  },
  {
   "p": "meu",
   "ini": 19.2,
   "fim": 19.332,
   "cena": 3
  },
  {
   "p": "Avatar",
   "ini": 19.344,
   "fim": 19.704,
   "cena": 3
  },
  {
   "p": "IA",
   "ini": 19.716,
   "fim": 20.918,
   "cena": 3
  },
  {
   "p": "publica",
   "ini": 20.93,
   "fim": 21.339,
   "cena": 3
  },
  {
   "p": "todo",
   "ini": 21.375,
   "fim": 21.675,
   "cena": 3
  },
  {
   "p": "dia",
   "ini": 21.687,
   "fim": 21.916,
   "cena": 3
  },
  {
   "p": "nas",
   "ini": 21.928,
   "fim": 22.108,
   "cena": 3
  },
  {
   "p": "redes",
   "ini": 22.12,
   "fim": 22.541,
   "cena": 3
  },
  {
   "p": "cem",
   "ini": 22.769,
   "fim": 22.986,
   "cena": 3
  },
  {
   "p": "por",
   "ini": 22.998,
   "fim": 23.13,
   "cena": 3
  },
  {
   "p": "cento",
   "ini": 23.142,
   "fim": 23.454,
   "cena": 3
  },
  {
   "p": "meu",
   "ini": 23.466,
   "fim": 23.695,
   "cena": 3
  },
  {
   "p": "sem",
   "ini": 23.755,
   "fim": 23.983,
   "cena": 3
  },
  {
   "p": "eu",
   "ini": 23.995,
   "fim": 24.091,
   "cena": 3
  },
  {
   "p": "precisar",
   "ini": 24.103,
   "fim": 24.572,
   "cena": 3
  },
  {
   "p": "gravar",
   "ini": 24.584,
   "fim": 25.017,
   "cena": 3
  },
  {
   "p": "Chame",
   "ini": 26.443,
   "fim": 26.792,
   "cena": 4
  },
  {
   "p": "a",
   "ini": 26.804,
   "fim": 26.864,
   "cena": 4
  },
  {
   "p": "gente",
   "ini": 26.876,
   "fim": 27.2,
   "cena": 4
  },
  {
   "p": "no",
   "ini": 27.212,
   "fim": 27.308,
   "cena": 4
  },
  {
   "p": "direct",
   "ini": 27.321,
   "fim": 27.934,
   "cena": 4
  }
 ]
};

// Componente Principal
const MainVideo: React.FC = () => {

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundo}}>
      {/* Trilha Sonora e Narração */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />

      <BarraProgresso duracao={29.89} />

      {/* Cenas baseadas no tempo do briefing */}
      <Sequence from={0} durationInFrames={Math.ceil(4.67 * 30)}>
        <CenaPergunta palavras={briefing.palavras} />
      </Sequence>

      <Sequence from={Math.floor(4.32 * 30)} durationInFrames={Math.ceil((10.40 - 4.32) * 30)}>
        <CenaDono />
      </Sequence>

      <Sequence from={Math.floor(10.05 * 30)} durationInFrames={Math.ceil((18.77 - 10.05) * 30)}>
        <CenaConversa />
      </Sequence>

      <Sequence from={Math.floor(18.42 * 30)} durationInFrames={Math.ceil((26.30 - 18.42) * 30)}>
        <CenaImagem />
      </Sequence>

      <Sequence from={Math.floor(25.95 * 30)} durationInFrames={Math.ceil((29.89 - 25.95) * 30)}>
        <CenaCartao />
      </Sequence>

      {/* Legenda Karaokê Pronta (exceto cartão final) */}
      <Karaoke
        palavras={briefing.palavras.filter((p) => p.cena !== 4)}
        fontFamily={fontFamily}
        destaque={CORES.destaque}
        tamanho={44}
        base={360}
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
      durationInFrames={Math.ceil(29.89 * 30)}
    />
  );
};
