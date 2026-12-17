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
import briefing from './briefing.json';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont();

// Componente principal de animação e composição do vídeo
const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const duracaoFrames = Math.ceil(briefing.duracao_s * fps);

  // Animação de pulsação para o botão do cartão final
  const pulse = Math.sin((frame / fps) * 4) * 0.05 + 1;

  return (
    <AbsoluteFill style={{backgroundColor: '#111827', fontFamily, overflow: 'hidden'}}>
      {/* Trilha sonora e Narração global */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Barra de progresso fina no topo */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: 'rgba(255,255,255,0.2)',
          zIndex: 100,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(frame / duracaoFrames) * 100}%`,
            backgroundColor: briefing.cores.destaque,
          }}
        />
      </div>

      {/* CENA 0: Pergunta (0.00s - 4.31s) */}
      <Sequence from={0} durationInFrames={Math.ceil((briefing.cenas[0].fim - briefing.cenas[0].ini) * fps) + 15}>
        <Cena0 />
      </Sequence>

      {/* CENA 1: Dono (3.96s - 11.08s) */}
      <Sequence
        from={Math.floor(briefing.cenas[1].ini * fps)}
        durationInFrames={Math.ceil((briefing.cenas[1].fim - briefing.cenas[1].ini) * fps) + 10}
      >
        <Cena1 />
      </Sequence>

      {/* CENA 2: Conversa WhatsApp (10.73s - 19.71s) */}
      <Sequence
        from={Math.floor(briefing.cenas[2].ini * fps)}
        durationInFrames={Math.ceil((briefing.cenas[2].fim - briefing.cenas[2].ini) * fps) + 10}
      >
        <Cena2 />
      </Sequence>

      {/* CENA 3: Imagem / Resultado (19.36s - 28.28s) */}
      <Sequence
        from={Math.floor(briefing.cenas[3].ini * fps)}
        durationInFrames={Math.ceil((briefing.cenas[3].fim - briefing.cenas[3].ini) * fps) + 10}
      >
        <Cena3 />
      </Sequence>

      {/* CENA 4: Cartão Final (27.93s - 31.87s) */}
      <Sequence from={Math.floor(briefing.cenas[4].ini * fps)} durationInFrames={duracaoFrames - Math.floor(briefing.cenas[4].ini * fps)}>
        <Cena4 pulse={pulse} />
      </Sequence>

      {/* Legenda Karaokê Pronta (exceto no cartão final) */}
      {frame < Math.floor(briefing.cenas[4].ini * fps) && (
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          textoDestaque="#111116"
          tamanho={42}
          maxLetras={24}
          base={380}
        />
      )}
    </AbsoluteFill>
  );
};

// CENA 0: Pergunta
const Cena0: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = interpolate(frame, [0, 130], [1.0, 1.24], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 130], [0, -48], {extrapolateRight: 'clamp'});
  const opacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  const bannerPop = spring({frame, fps, config: {damping: 12, stiffness: 140}});
  const bannerY = interpolate(bannerPop, [0, 1], [-40, 0]);
  const bannerPulse = 1 + Math.sin((frame / fps) * 5) * 0.015;

  const alertas = [
    {titulo: 'WhatsApp • Agora', msg: 'Oi, tem horário hoje à tarde?', delay: 22},
    {titulo: 'WhatsApp • Sem resposta', msg: 'Alguém pode me atender?', delay: 56},
    {titulo: 'WhatsApp • Sem resposta', msg: 'Vou ver em outro lugar...', delay: 90},
  ];

  return (
    <AbsoluteFill style={{opacity}}>
      {/* Fundo com foto, zoom forte e pan */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile(briefing.cenas[0].foto)}
          style={{
            width: '112%',
            height: '112%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateX(${panX}px)`,
            filter: 'brightness(0.45) contrast(1.12)',
          }}
        />
      </div>

      {/* Vinheta suave */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 45%, rgba(0,0,0,0.75) 100%)',
        }}
      />

      {/* Banner vermelho limpo com o gancho (sem duplicar a legenda) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 60,
          right: 60,
          backgroundColor: '#DC2626',
          borderRadius: 24,
          padding: '26px 36px',
          boxShadow: '0 20px 45px rgba(0,0,0,0.65)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          border: '2px solid rgba(255,255,255,0.25)',
          transform: `translateY(${bannerY}px) scale(${bannerPulse})`,
        }}
      >
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 48,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 1.5,
            textAlign: 'center',
            lineHeight: 1.12,
            textWrap: 'balance',
          }}
        >
          ALMOÇO SEM RESPOSTA?
        </div>
      </div>

      {/* Notificações entrando escalonadas ao longo de toda a cena */}
      <div
        style={{
          position: 'absolute',
          top: 390,
          left: 70,
          right: 70,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
        }}
      >
        {alertas.map((a, idx) => {
          const p = spring({frame: frame - a.delay, fps, config: {damping: 13, stiffness: 120}});
          const op = interpolate(p, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const tx = interpolate(p, [0, 1], [idx % 2 === 0 ? -90 : 90, 0]);
          const sc = interpolate(p, [0, 1], [0.9, 1]);
          return (
            <div
              key={idx}
              style={{
                opacity: op,
                transform: `translateX(${tx}px) scale(${sc})`,
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                backdropFilter: 'blur(14px)',
                borderLeft: '8px solid #EF4444',
                borderRadius: 22,
                padding: '22px 30px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.6)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{color: '#FCA5A5', fontSize: 32, fontWeight: 800}}>{a.titulo}</div>
              <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 700, lineHeight: 1.2}}>{a.msg}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// CENA 1: Dono
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  // Ken Burns contínuo suave no vídeo do apresentador (sem cobrir o rosto)
  const scale = interpolate(frame, [0, 215], [1.0, 1.12], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, 215], [0, -14], {extrapolateRight: 'clamp'});
  const tagPop = spring({frame, fps, config: {damping: 14}});
  const alertaPop = spring({frame: frame - 90, fps, config: {damping: 12}});

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Vídeo do Dono em tela cheia */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <OffthreadVideo
          src={staticFile(briefing.cenas[1].video!)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateY(${panY}px)`,
          }}
        />
      </div>

      {/* Gradiente escuro no topo para contraste do rótulo */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 420,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo superior + alerta na faixa segura do topo */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: briefing.cores.destaque,
            color: briefing.cores.texto_sobre_marca,
            padding: '12px 26px',
            borderRadius: 30,
            fontSize: 32,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
            transform: `scale(${interpolate(tagPop, [0, 1], [0.85, 1])})`,
          }}
        >
          {briefing.cenas[1].rotulo}
        </div>

        <div
          style={{
            opacity: interpolate(alertaPop, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            transform: `translateX(${interpolate(alertaPop, [0, 1], [40, 0])}px)`,
            backgroundColor: 'rgba(220, 38, 38, 0.92)',
            color: '#FFFFFF',
            padding: '12px 24px',
            borderRadius: 30,
            fontSize: 32,
            fontWeight: 800,
            boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          }}
        >
          WhatsApp parado
        </div>
      </div>
    </AbsoluteFill>
  );
};

// CENA 2: Conversa WhatsApp em 3D
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = interpolate(frame, [0, 270], [1.0, 1.22], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 270], [0, -45], {extrapolateRight: 'clamp'});

  // Movimento 3D contínuo no celular ao longo de toda a cena
  const rotY = interpolate(frame, [0, 270], [13, -6], {extrapolateRight: 'clamp'});
  const rotX = interpolate(frame, [0, 270], [5, 1], {extrapolateRight: 'clamp'});
  const phoneScale = interpolate(frame, [0, 270], [0.95, 1.03], {extrapolateRight: 'clamp'});
  const phoneFloat = Math.sin((frame / fps) * 2.5) * 8;

  // Tempos de entrada escalonados ao longo de toda a cena
  const m1 = 15;
  const dig1 = 42;
  const m2 = 75;
  const m3 = 135;
  const dig2 = 165;
  const m4 = 195;
  const badgeConfirm = 215;

  const badgePop = spring({frame: frame - badgeConfirm, fps, config: {damping: 12}});

  return (
    <AbsoluteFill>
      {/* Fundo com foto, zoom e pan */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile(briefing.cenas[2].foto)}
          style={{
            width: '112%',
            height: '112%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateX(${panX}px)`,
            filter: 'brightness(0.4) blur(5px)',
          }}
        />
      </div>

      {/* Rótulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: briefing.cores.destaque,
            color: briefing.cores.texto_sobre_marca,
            padding: '10px 24px',
            borderRadius: 30,
            fontSize: 32,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          }}
        >
          {briefing.cenas[2].rotulo}
        </div>
        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(10px)',
            color: '#FFFFFF',
            padding: '10px 20px',
            borderRadius: 22,
            fontSize: 32,
            fontWeight: 700,
            border: '1px solid rgba(255,255,255,0.25)',
          }}
        >
          Simulação
        </div>
      </div>

      {/* Mockup Celular WhatsApp 3D em movimento contínuo */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 65,
          right: 65,
          bottom: 455,
          backgroundColor: '#0B141A',
          borderRadius: 42,
          border: '6px solid #2A3942',
          boxShadow: '0 30px 80px rgba(0,0,0,0.85), inset 0 0 20px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          transform: `perspective(1100px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${phoneScale}) translateY(${phoneFloat}px)`,
        }}
      >
        {/* Cabeçalho do WhatsApp */}
        <div
          style={{
            backgroundColor: '#202C33',
            padding: '22px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            borderBottom: '1px solid #2A3942',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              backgroundColor: briefing.cores.destaque,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#111',
              fontWeight: 900,
              fontSize: 28,
            }}
          >
            IA
          </div>
          <div>
            <div style={{color: '#E9EDEF', fontSize: 32, fontWeight: 700}}>Agenda IA</div>
            <div style={{color: '#00A884', fontSize: 26, fontWeight: 600}}>
              {(frame >= dig1 && frame < m2) || (frame >= dig2 && frame < m4) ? 'digitando...' : 'online 24h'}
            </div>
          </div>
        </div>

        {/* Corpo do Chat */}
        <div
          style={{
            flex: 1,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            justifyContent: 'flex-start',
            backgroundColor: '#0b141a',
          }}
        >
          {frame >= m1 && <MsgBubble de="cliente" texto="Tem horário para corte hoje à tarde?" delay={m1} />}
          {frame >= m2 && <MsgBubble de="empresa" texto="Olá! Temos às 15h. Posso confirmar?" delay={m2} />}
          {frame >= m3 && <MsgBubble de="cliente" texto="Por favor, pode sim." delay={m3} />}
          {frame >= m4 && <MsgBubble de="empresa" texto="Horário confirmado com sucesso! ✓" delay={m4} />}

          {frame >= badgeConfirm && (
            <div
              style={{
                marginTop: 8,
                alignSelf: 'center',
                backgroundColor: briefing.cores.destaque,
                color: briefing.cores.texto_sobre_marca,
                padding: '14px 28px',
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 900,
                transform: `scale(${interpolate(badgePop, [0, 1], [0.7, 1])})`,
                opacity: interpolate(badgePop, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                boxShadow: '0 10px 28px rgba(245, 158, 11, 0.45)',
              }}
            >
              ✓ Agendado às 15h
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MsgBubble: React.FC<{de: 'cliente' | 'empresa'; texto: string; delay: number}> = ({de, texto, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const isCliente = de === 'cliente';
  const p = spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 150}});
  const op = interpolate(p, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ty = interpolate(p, [0, 1], [28, 0]);
  return (
    <div
      style={{
        opacity: op,
        transform: `translateY(${ty}px)`,
        alignSelf: isCliente ? 'flex-start' : 'flex-end',
        backgroundColor: isCliente ? '#202C33' : '#005C4B',
        color: '#E9EDEF',
        padding: '18px 26px',
        borderRadius: 24,
        borderTopLeftRadius: isCliente ? 4 : 24,
        borderTopRightRadius: isCliente ? 24 : 4,
        maxWidth: '88%',
        fontSize: 32,
        fontWeight: 600,
        boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
        lineHeight: 1.25,
      }}
    >
      {texto}
    </div>
  );
};

// CENA 3: Resultado com mockup animado de Agenda (sem conflitos) + checklist sincronizado
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = interpolate(frame, [0, 270], [1.0, 1.22], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 270], [-30, 35], {extrapolateRight: 'clamp'});
  const orbX = interpolate(frame, [0, 270], [-120, 420], {extrapolateRight: 'clamp'});
  const orbY = interpolate(frame, [0, 270], [200, 780], {extrapolateRight: 'clamp'});

  const slots = [
    {hora: '14:00', status: 'Confirmado pela IA', delay: 20},
    {hora: '15:00', status: 'Confirmado pela IA', delay: 85},
    {hora: '16:00', status: 'Reagendado sem conflito', delay: 145},
    {hora: '17:00', status: 'Horário protegido', delay: 195},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
      {/* Fundo escuro dinâmico com foto + brilho animado da marca */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile(briefing.cenas[3].foto)}
          style={{
            width: '112%',
            height: '112%',
            objectFit: 'cover',
            transform: `scale(${scale}) translateX(${panX}px)`,
            filter: 'brightness(0.22) blur(8px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: orbX,
            top: orbY,
            width: 680,
            height: 680,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(245,158,11,0.32) 0%, rgba(245,158,11,0) 70%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Rótulo superior */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            backgroundColor: briefing.cores.destaque,
            color: briefing.cores.texto_sobre_marca,
            padding: '10px 26px',
            borderRadius: 30,
            fontSize: 32,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
          }}
        >
          {briefing.cenas[3].rotulo}
        </div>
        <div
          style={{
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            border: '2px solid rgba(16, 185, 129, 0.7)',
            color: '#6EE7B7',
            padding: '8px 22px',
            borderRadius: 24,
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          Zero conflitos
        </div>
      </div>

      {/* Mockup animado de Agenda do Dia */}
      <div
        style={{
          position: 'absolute',
          top: 265,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          border: '2px solid rgba(245, 158, 11, 0.45)',
          borderRadius: 28,
          padding: '24px 28px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.7)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: 14,
          }}
        >
          <div style={{color: '#FFFFFF', fontSize: 32, fontWeight: 900}}>Agenda IA • Hoje</div>
          <div style={{color: briefing.cores.destaque, fontSize: 32, fontWeight: 800}}>Automática</div>
        </div>

        {slots.map((s, idx) => {
          const p = spring({frame: frame - s.delay, fps, config: {damping: 13, stiffness: 130}});
          const op = interpolate(p, [0, 1], [0.22, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const tx = interpolate(p, [0, 1], [36, 0]);
          const confirmado = frame >= s.delay + 8;
          return (
            <div
              key={idx}
              style={{
                opacity: op,
                transform: `translateX(${tx}px)`,
                backgroundColor: confirmado ? 'rgba(16, 185, 129, 0.16)' : 'rgba(255,255,255,0.05)',
                border: confirmado ? '2px solid rgba(16, 185, 129, 0.65)' : '2px solid rgba(255,255,255,0.1)',
                borderRadius: 18,
                padding: '16px 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{color: briefing.cores.destaque, fontSize: 32, fontWeight: 900}}>{s.hora}</div>
              <div style={{color: '#FFFFFF', fontSize: 32, fontWeight: 700, flex: 1}}>{s.status}</div>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: confirmado ? '#10B981' : 'rgba(255,255,255,0.15)',
                  color: '#06281E',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                ✓
              </div>
            </div>
          );
        })}
      </div>

      {/* Cards de Checklist sincronizados com a locução */}
      <div
        style={{
          position: 'absolute',
          top: 900,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <CheckCard texto="Nenhum cliente esperando" delay={15} />
        <CheckCard texto="Agenda e confirma sozinha" delay={112} />
        <CheckCard texto="Sem conflito e sem duplo agendamento" delay={172} />
      </div>
    </AbsoluteFill>
  );
};

const CheckCard: React.FC<{texto: string; delay: number}> = ({texto, delay}) => {
  const frame = useCurrentFrame();
  const progress = spring({
    frame: frame - delay,
    fps: 30,
    config: {damping: 12},
  });

  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [50, 0]);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        backgroundColor: 'rgba(31, 41, 55, 0.85)',
        backdropFilter: 'blur(16px)',
        border: '2px solid rgba(245, 158, 11, 0.4)',
        borderRadius: 24,
        padding: '28px 36px',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: '50%',
          backgroundColor: briefing.cores.destaque,
          color: briefing.cores.texto_sobre_marca,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 32,
          fontWeight: 900,
          flexShrink: 0,
        }}
      >
        ✓
      </div>
      <div
        style={{
          color: '#FFFFFF',
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.2,
        }}
      >
        {texto}
      </div>
    </div>
  );
};

// CENA 4: Cartão Final
const Cena4: React.FC<{pulse: number}> = ({pulse}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = interpolate(frame, [0, 120], [1.0, 1.15], {extrapolateRight: 'clamp'});
  const entrada = spring({frame, fps, config: {damping: 14, stiffness: 120}});
  const precoPop = spring({frame: frame - 12, fps, config: {damping: 12, stiffness: 140}});
  const fade = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: fade}}>
      {/* Fundo com foto e desfoque */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <Img
          src={staticFile(briefing.cenas[4].foto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter: 'brightness(0.25) blur(10px)',
          }}
        />
      </div>

      {/* Conteúdo central do Cartão Final */}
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
          transform: `translateY(${interpolate(entrada, [0, 1], [35, 0])}px)`,
        }}
      >
        {/* Logo / Nome do Produto */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: briefing.cores.destaque,
            textTransform: 'uppercase',
            letterSpacing: 4,
            marginBottom: 20,
            textShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          {briefing.marca}
        </div>

        {/* Frase descritiva */}
        <div
          style={{
            fontSize: 40,
            fontWeight: 800,
            color: '#FFFFFF',
            marginBottom: 34,
            lineHeight: 1.3,
            maxWidth: 900,
            textShadow: '0 5px 15px rgba(0,0,0,0.8)',
          }}
        >
          Agendamentos automáticos 24h direto no seu WhatsApp
        </div>

        {/* Sub-texto de apoio com valor inicial (fato permitido) */}
        <div
          style={{
            opacity: interpolate(precoPop, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            transform: `scale(${interpolate(precoPop, [0, 1], [0.85, 1])})`,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            border: '2px solid rgba(245, 158, 11, 0.7)',
            color: '#FEF3C7',
            padding: '14px 36px',
            borderRadius: 24,
            fontSize: 36,
            fontWeight: 800,
            marginBottom: 44,
          }}
        >
          A partir de R$ 199/mês
        </div>

        {/* Botão de CTA Pulsando */}
        <div
          style={{
            backgroundColor: briefing.cores.destaque,
            color: briefing.cores.texto_sobre_marca,
            padding: '28px 64px',
            borderRadius: 40,
            fontSize: 42,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: `0 20px 50px rgba(245, 158, 11, 0.45)`,
            transform: `scale(${pulse})`,
            marginBottom: 40,
          }}
        >
          {briefing.convite}
        </div>

        {/* Arroba */}
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.88)',
            letterSpacing: 1,
          }}
        >
          {briefing.arroba}
        </div>
      </div>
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
