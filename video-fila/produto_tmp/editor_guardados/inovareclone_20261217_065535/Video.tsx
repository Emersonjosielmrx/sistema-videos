import React from 'react';
import {
  Composition,
  AbsoluteFill,
  Sequence,
  Audio,
  OffthreadVideo,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

export const Raiz: React.FC = () => {
  const fps = 30;
  const durationInFrames = Math.ceil(briefing.duracao_s * fps);

  return (
    <Composition
      id="Main"
      component={VideoMain}
      fps={fps}
      width={1080}
      height={1920}
      durationInFrames={durationInFrames}
    />
  );
};

const VideoMain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#0B0D13', fontFamily, overflow: 'hidden'}}>
      {/* Áudio principal narracao.mp3 tocando do início ao fim */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      {/* Trilha sonora de fundo */}
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Cenas baseadas no briefing.json */}
      {briefing.cenas.map((cena, index) => {
        const from = Math.floor(cena.ini * fps);
        const duration = Math.ceil((cena.fim - cena.ini) * fps) + 10; // leve sobreposição para transições suaves

        return (
          <Sequence key={index} from={from} durationInFrames={duration}>
            <CenaItem cena={cena} />
          </Sequence>
        );
      })}

      {/* Fundo escuro translúcido atrás da legenda karaokê para 100% de legibilidade */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 520,
          background:
            'linear-gradient(180deg, rgba(11,13,19,0) 0%, rgba(11,13,19,0.72) 32%, rgba(11,13,19,0.92) 100%)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />

      {/* Legenda Karaokê fixa na base (y=1500) sincronizada com todas as palavras */}
      <div style={{position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none'}}>
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          textoDestaque="#FFFFFF"
          tamanho={48}
          base={380}
          maxLetras={28}
          pausaQuebra={0.6}
        />
      </div>

      {/* Barra de progresso superior */}
      <ProgressBar />
    </AbsoluteFill>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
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
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.15)',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: '100%',
          backgroundColor: briefing.cores.destaque,
          boxShadow: `0 0 12px ${briefing.cores.destaque}`,
        }}
      />
    </div>
  );
};

const CenaItem: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Animação de zoom Ken Burns contínuo para imagens/vídeos de fundo
  const scale = interpolate(t, [0, 10], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (cena.tipo === 'pergunta') {
    const durCena0 = cena.fim - cena.ini;
    // Zoom/pan forte e contínuo no fundo ao longo de toda a cena
    const zoomCena0 = interpolate(t, [0, durCena0], [1.05, 1.32], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const panX = interpolate(t, [0, durCena0], [25, -85], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const panY = interpolate(t, [0, durCena0], [15, -45], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Feixe luminoso que atravessa o fundo continuamente (movimento constante entre 20% e 80%)
    const glowX = interpolate(t, [0, durCena0], [-20, 115], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Entradas escalonadas ao longo de TODA a cena sincronizadas com a fala
    const popBadge = spring({frame, fps, config: {damping: 12, stiffness: 180}});
    const popLinha1 = spring({frame, fps, config: {damping: 14, stiffness: 160}});
    const popDestaque = spring({
      frame: Math.max(0, frame - Math.floor(0.95 * fps)),
      fps,
      config: {damping: 11, stiffness: 170},
    });
    const popLinha2 = spring({
      frame: Math.max(0, frame - Math.floor(2.25 * fps)),
      fps,
      config: {damping: 13, stiffness: 150},
    });
    const popMarca = spring({
      frame: Math.max(0, frame - Math.floor(3.15 * fps)),
      fps,
      config: {damping: 14, stiffness: 140},
    });

    // Destaque pulsante contínuo em "PORTUGUÊS DE VERDADE"
    const pulseDestaque = 1 + Math.sin(frame * 0.22) * 0.035;
    const highlightFill = interpolate(t, [0.95, 1.9], [0, 100], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    // Deslocamento sutil do bloco central ao longo da cena
    const cardDriftY = interpolate(t, [0, durCena0], [20, -28], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {/* Fundo com foto bem visível e Ken Burns intenso (zoom e pan dinâmico) */}
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <Img
            src={staticFile(cena.foto)}
            style={{
              width: '125%',
              height: '125%',
              objectFit: 'cover',
              transform: `scale(${zoomCena0}) translate(${panX}px, ${panY}px)`,
            }}
          />
          {/* Overlay escuro equilibrado para manter foto viva e texto legível */}
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(180deg, rgba(11,13,19,0.52) 0%, rgba(11,13,19,0.68) 50%, rgba(11,13,19,0.86) 100%)',
            }}
          />
          {/* Glow roxo dinâmico cruzando a tela durante toda a cena */}
          <div
            style={{
              position: 'absolute',
              top: '18%',
              left: `${glowX}%`,
              width: 560,
              height: 560,
              borderRadius: '50%',
              background: `radial-gradient(circle, ${briefing.cores.destaque}66 0%, transparent 70%)`,
              filter: 'blur(40px)',
              transform: 'translate(-50%, 0)',
            }}
          />
        </AbsoluteFill>

        {/* Badge de gancho no topo já ativo no segundo 0 com urgência visual */}
        <div
          style={{
            position: 'absolute',
            top: 175,
            opacity: Math.max(0.9, popBadge),
            transform: `scale(${0.92 + popBadge * 0.08}) translateY(${(1 - popBadge) * -18}px)`,
            background: 'rgba(139, 92, 246, 0.38)',
            border: `2px solid #C4B5FD`,
            padding: '14px 38px',
            borderRadius: 999,
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
            boxShadow: '0 10px 35px rgba(139,92,246,0.55)',
          }}
        >
          {briefing.gancho_tela}
        </div>

        {/* Cartão cinético da pergunta com destaque contrastante em PORTUGUÊS DE VERDADE */}
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: 430,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `translateY(${cardDriftY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.18,
              textTransform: 'uppercase',
              textShadow: '0 6px 26px rgba(0,0,0,0.95)',
              transform: `scale(${0.9 + popLinha1 * 0.1})`,
            }}
          >
            O AVATAR FALA
          </div>

          {/* Destaque contrastante e animado para PORTUGUÊS DE VERDADE */}
          <div
            style={{
              position: 'relative',
              padding: '18px 38px',
              borderRadius: 24,
              background: 'linear-gradient(135deg, #FACC15 0%, #F59E0B 100%)',
              boxShadow: '0 14px 40px rgba(250, 204, 21, 0.45)',
              border: '3px solid #FEF08A',
              transform: `scale(${(0.88 + popDestaque * 0.12) * pulseDestaque}) rotate(${interpolate(t, [0, durCena0], [-1.5, 1.2])}deg)`,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                width: `${highlightFill}%`,
                background: 'rgba(255,255,255,0.22)',
              }}
            />
            <div
              style={{
                position: 'relative',
                fontSize: 58,
                fontWeight: 900,
                color: '#0F172A',
                lineHeight: 1.1,
                textTransform: 'uppercase',
                letterSpacing: 1,
              }}
            >
              PORTUGUÊS DE VERDADE
            </div>
          </div>

          {/* Segunda parte da pergunta entrando na metade da cena (2.25s) */}
          <div
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: '#E2E8F0',
              lineHeight: 1.22,
              textTransform: 'uppercase',
              textShadow: '0 4px 22px rgba(0,0,0,0.95)',
              maxWidth: 920,
              textWrap: 'balance',
              opacity: t >= 2.15 ? popLinha2 : 0,
              transform: `translateY(${(1 - popLinha2) * 34}px) scale(${0.92 + popLinha2 * 0.08})`,
            }}
          >
            OU PARECE GRINGO DUBLADO?
          </div>

          {/* Barras de voz animadas + selo da marca entrando no terço final (3.15s) */}
          <div
            style={{
              marginTop: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              opacity: t >= 3.05 ? popMarca : 0,
              transform: `translateY(${(1 - popMarca) * 28}px)`,
              background: 'rgba(17, 24, 39, 0.85)',
              padding: '14px 32px',
              borderRadius: 20,
              border: `2px solid ${briefing.cores.destaque}`,
              boxShadow: '0 10px 30px rgba(0,0,0,0.65)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 6, height: 34}}>
              {[0, 1, 2, 3, 4].map((bar) => {
                const h = 12 + Math.abs(Math.sin(frame * 0.35 + bar * 1.1)) * 22;
                return (
                  <div
                    key={bar}
                    style={{
                      width: 6,
                      height: h,
                      borderRadius: 4,
                      background: '#FACC15',
                    }}
                  />
                );
              })}
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: 1,
              }}
            >
              {briefing.marca}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'dono') {
    return (
      <AbsoluteFill style={{backgroundColor: '#0B0D13'}}>
        {/* Vídeo do dono em tela cheia (mudo) */}
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <OffthreadVideo
            src={staticFile(cena.video)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${scale})`,
            }}
          />
          {/* Overlay escuro em gradiente nas bordas para destacar textos */}
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,13,19,0.85) 0%, transparent 40%, transparent 70%, rgba(11,13,19,0.9) 100%)'}} />
        </AbsoluteFill>

        {/* Tarja / rótulo superior (Zona segura y >= 150) */}
        <div
          style={{
            position: 'absolute',
            top: 160,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              background: briefing.cores.destaque,
              color: '#FFFFFF',
              padding: '10px 28px',
              borderRadius: 20,
              fontSize: 28,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: `0 6px 20px ${briefing.cores.destaque}66`,
            }}
          >
            {cena.rotulo || 'Depoimento'}
          </div>
          <div
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#FFFFFF',
              padding: '8px 20px',
              borderRadius: 16,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {briefing.marca}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'conversa') {
    return (
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {/* Fundo com foto e Ken Burns */}
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <Img
            src={staticFile(cena.foto)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${scale})`,
            }}
          />
          <AbsoluteFill style={{background: 'rgba(11, 13, 19, 0.88)'}} />
        </AbsoluteFill>

        {/* Rótulo superior */}
        <div
          style={{
            position: 'absolute',
            top: 160,
            background: briefing.cores.destaque,
            color: '#FFFFFF',
            padding: '10px 32px',
            borderRadius: 20,
            fontSize: 28,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: `0 6px 20px ${briefing.cores.destaque}66`,
          }}
        >
          {cena.rotulo || 'Como funciona'}
        </div>

        {/* Mockup de Celular ampliado com Conversa de WhatsApp e animação spring nos balões */}
        <div
          style={{
            position: 'absolute',
            top: 235,
            left: 60,
            right: 60,
            width: 960,
            minHeight: 1080,
            maxHeight: 1120,
            background: '#1F2937',
            borderRadius: 38,
            border: '3px solid rgba(255,255,255,0.22)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.9)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header do WhatsApp */}
          <div
            style={{
              background: '#111827',
              padding: '22px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  background: briefing.cores.destaque,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                IC
              </div>
              <div>
                <div style={{fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
                  {briefing.marca}
                </div>
                <div style={{fontSize: 24, color: '#10B981', fontWeight: 700}}>
                  Online agora
                </div>
              </div>
            </div>
            <div
              style={{
                background: 'rgba(139, 92, 246, 0.28)',
                color: '#E9D5FF',
                padding: '8px 18px',
                borderRadius: 14,
                fontSize: 24,
                fontWeight: 700,
                border: '1px solid rgba(139, 92, 246, 0.5)',
              }}
            >
              Simulação
            </div>
          </div>

          {/* Balões de mensagens com animação spring (fade-in + slide sutil) */}
          <div
            style={{
              padding: '34px 32px',
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              overflowY: 'hidden',
            }}
          >
            {cena.conversa.map((msg: any, idx: number) => {
              const isEmpresa = msg.de === 'empresa';
              const delay = idx * 1.35;
              const startFrame = Math.floor(delay * fps);
              if (frame < startFrame) return null;

              const prog = spring({
                frame: frame - startFrame,
                fps,
                config: {damping: 14, stiffness: 150},
              });
              const slideX = (1 - prog) * (isEmpresa ? 28 : -28);
              const slideY = (1 - prog) * 24;

              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: isEmpresa ? 'flex-end' : 'flex-start',
                    opacity: prog,
                    transform: `translate(${slideX}px, ${slideY}px) scale(${0.92 + prog * 0.08})`,
                  }}
                >
                  <div
                    style={{
                      maxWidth: '86%',
                      background: isEmpresa ? briefing.cores.destaque : '#374151',
                      color: '#FFFFFF',
                      padding: '24px 32px',
                      borderRadius: 26,
                      borderBottomRightRadius: isEmpresa ? 6 : 26,
                      borderBottomLeftRadius: isEmpresa ? 26 : 6,
                      fontSize: 36,
                      fontWeight: 700,
                      lineHeight: 1.35,
                      boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
                    }}
                  >
                    {msg.texto}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (cena.tipo === 'cartao') {
    return (
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {/* Fundo com foto desfocada e véu da marca */}
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <Img
            src={staticFile(cena.foto)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${scale})`,
              filter: 'blur(12px)',
            }}
          />
          <AbsoluteFill style={{background: 'rgba(11, 13, 19, 0.88)'}} />
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at center, ${briefing.cores.destaque}33 0%, transparent 70%)`,
            }}
          />
        </AbsoluteFill>

        {/* Conteúdo do Cartão Final (CTA único padronizado: CHAME NO DIRECT) */}
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 36,
          }}
        >
          {/* Logo / Marca */}
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 2,
              textShadow: `0 0 30px ${briefing.cores.destaque}`,
            }}
          >
            {briefing.marca}
          </div>

          {/* Descrição do produto */}
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: '#E2E8F0',
              lineHeight: 1.4,
              maxWidth: 900,
            }}
          >
            {briefing.fatos[2]}
          </div>

          {/* Botão CTA Único e Direto ('CHAME NO DIRECT') */}
          <div
            style={{
              marginTop: 20,
              background: briefing.cores.destaque,
              color: '#FFFFFF',
              padding: '24px 64px',
              borderRadius: 32,
              fontSize: 40,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: `0 15px 40px ${briefing.cores.destaque}88`,
              border: '2px solid rgba(255,255,255,0.3)',
              transform: `scale(${1 + Math.sin(frame * 0.15) * 0.04})`,
            }}
          >
            CHAME NO DIRECT
          </div>

          {/* @ da conta em destaque evidente logo abaixo do botão principal */}
          <div
            style={{
              marginTop: 4,
              fontSize: 40,
              fontWeight: 900,
              color: '#FFFFFF',
              background: 'rgba(139, 92, 246, 0.28)',
              border: '2px solid #C4B5FD',
              padding: '12px 40px',
              borderRadius: 999,
              letterSpacing: 1.5,
              boxShadow: `0 10px 30px ${briefing.cores.destaque}55`,
            }}
          >
            {briefing.arroba}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  return null;
};
