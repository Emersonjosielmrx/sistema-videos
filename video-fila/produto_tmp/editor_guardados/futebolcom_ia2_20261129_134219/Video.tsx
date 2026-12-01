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
import briefing from '../../../trabalhos/futebolcom_ia2_20261129_134219/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const DURACAO_FRAMES = Math.ceil(briefing.duracao_s * FPS);

const COR = {
  marca: briefing.cores.marca,
  apoio: briefing.cores.apoio,
  fundoEscuro: briefing.cores.fundo_escuro,
  destaque: briefing.cores.destaque,
  textoSobreMarca: briefing.cores.texto_sobre_marca,
  boxEscuro: 'rgba(20, 4, 9, 0.92)',
  verdeZap: '#16A34A',
};

const PALAVRAS_KARAOKE: PalavraK[] = briefing.palavras.map((w, idx, arr) => {
  let fim = w.fim;
  let quebraAntes = idx > 0 && arr[idx - 1].cena !== w.cena;

  // Sustentar a última palavra da pergunta na cena 0 até a transição direta para a cena 1 (4.12s)
  if (w.p.toLowerCase().includes('hora') && w.cena === 0) {
    fim = 4.12;
  }
  // Sustentar a última palavra da cena 3 até a transição direta para o cartão final (24.85s)
  if (w.p.toLowerCase().includes('whatsapp') && w.cena === 3) {
    fim = 24.85;
  }
  // Sustentar a última palavra do CTA na cena 4 até o fim do vídeo
  if (w.p.toLowerCase().includes('direct') && w.cena === 4) {
    fim = briefing.duracao_s;
  }

  // Sintagmas coesos na Cena 3 para evitar palavras órfãs (agrupando 'e o pedido fechado' e 'cai direto no meu WhatsApp')
  if (w.cena === 3) {
    const limpo = w.p.toLowerCase().replace(/[^a-z]/g, '');
    if (limpo === 'para' || limpo === 'e' || limpo === 'cai') {
      quebraAntes = true;
    }
  }

  return {
    p: w.p,
    ini: w.ini,
    fim,
    quebraAntes,
  };
});

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [0, DURACAO_FRAMES], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 152,
        left: 60,
        right: 60,
        height: 8,
        borderRadius: 99,
        background: 'rgba(255,255,255,0.22)',
        overflow: 'hidden',
        zIndex: 95,
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          borderRadius: 99,
          background: `linear-gradient(90deg, ${COR.marca}, ${COR.apoio})`,
        }}
      />
    </div>
  );
};

const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Movimento contínuo de câmera (Ken Burns com zoom e pan) desde o frame 0
  const zoom = interpolate(frame, [0, 134], [1.03, 1.25], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, 134], [-35, 35], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, 134], [15, -15], {extrapolateRight: 'clamp'});

  const seloY = interpolate(frame, [0, 8], [-35, 0], {extrapolateRight: 'clamp'});
  const seloOpacity = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});

  // Título cinético direto sobre a cena
  const tituloPop = spring({frame: Math.max(0, frame - 3), fps, config: {damping: 14, stiffness: 180}});
  const destaquePop = spring({frame: Math.max(0, frame - 24), fps, config: {damping: 12, stiffness: 180}});

  // Mockup WhatsApp e primeiro balão entram JUNTOS logo no início (frames 0..8) para o gancho nunca ficar vazio
  const cardPop = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const msg1Pop = spring({frame: Math.max(0, frame - 2), fps, config: {damping: 13, stiffness: 180}});

  // Balão de fotos caóticas entra no frame 18 com opacidade total imediata (sem estados desbotados)
  const msg2Pop = spring({frame: Math.max(0, frame - 18), fps, config: {damping: 13, stiffness: 180}});

  // Entrada escalonada (stagger) das 3 tags de erro com 6 frames de intervalo (frames 24, 30, 36) e 100% de opacidade
  const foto1Pop = spring({frame: Math.max(0, frame - 24), fps, config: {damping: 12, stiffness: 190}});
  const foto2Pop = spring({frame: Math.max(0, frame - 30), fps, config: {damping: 12, stiffness: 190}});
  const foto3Pop = spring({frame: Math.max(0, frame - 36), fps, config: {damping: 12, stiffness: 190}});

  const cardTilt = interpolate(frame, [0, 134], [-4, 3], {extrapolateRight: 'clamp'});
  const cardDriftY = interpolate(frame, [0, 134], [15, -12], {extrapolateRight: 'clamp'});
  const shakeX = frame >= 36 ? Math.sin(frame * 0.6) * 5 : 0;
  const saida = interpolate(frame, [122, 134], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: saida, overflow: 'hidden', background: COR.fundoEscuro}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(49,6,15,0.84) 0%, rgba(24,4,9,0.56) 45%, rgba(24,4,9,0.92) 100%)',
        }}
      />

      {/* Selo superior fixo desde o frame 0 */}
      <div
        style={{
          position: 'absolute',
          top: 176,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          opacity: seloOpacity,
          transform: `translateY(${seloY}px)`,
          zIndex: 94,
        }}
      >
        <div
          style={{
            background: COR.apoio,
            color: '#1A040A',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            padding: '10px 28px',
            borderRadius: 99,
            textTransform: 'uppercase',
            letterSpacing: 1,
            boxShadow: '0 10px 28px rgba(0,0,0,0.5)',
          }}
        >
          {briefing.gancho_tela}
        </div>
      </div>

      {/* Título cinético direto sobre a cena */}
      <div
        style={{
          position: 'absolute',
          top: 266,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          transform: `scale(${interpolate(tituloPop, [0, 1], [0.9, 1])})`,
          opacity: tituloPop,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: '#FFFFFF',
            textAlign: 'center',
            lineHeight: 1.1,
            textWrap: 'balance',
            textShadow: '0 8px 28px rgba(0,0,0,0.85)',
          }}
        >
          Cansado de mandar
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 56,
            fontWeight: 900,
            color: '#FFFFFF',
            background: COR.marca,
            padding: '8px 26px',
            borderRadius: 18,
            textAlign: 'center',
            lineHeight: 1.1,
            boxShadow: '0 12px 32px rgba(225,29,72,0.55)',
            transform: `scale(${interpolate(destaquePop, [0, 1], [0.85, 1])})`,
          }}
        >
          o cardápio por foto?
        </div>
      </div>

      {/* Mockup dinâmico de WhatsApp com a pergunta já preenchida no segundo 0 */}
      <div
        style={{
          position: 'absolute',
          top: 520,
          left: 60,
          right: 60,
          perspective: 1100,
        }}
      >
        <div
          style={{
            background: 'rgba(18, 24, 32, 0.96)',
            borderRadius: 32,
            border: '3px solid rgba(255,255,255,0.22)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.75)',
            padding: '20px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            opacity: cardPop,
            transform: `translateY(${interpolate(cardPop, [0, 1], [70, 0]) + cardDriftY}px) rotateY(${cardTilt}deg)`,
          }}
        >
          <div
            style={{
              background: '#075E54',
              borderRadius: 16,
              padding: '12px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
              WhatsApp • Cliente
            </div>
            <div style={{fontFamily, fontSize: 32, color: 'rgba(255,255,255,0.85)'}}>
              Simulação
            </div>
          </div>

          {/* Balão 1: Cliente pergunta logo na abertura (sem caixa vazia) */}
          <div
            style={{
              alignSelf: 'flex-start',
              background: '#FFFFFF',
              borderRadius: '18px 18px 18px 4px',
              padding: '14px 18px',
              maxWidth: '92%',
              boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
              opacity: msg1Pop,
              transform: `translateY(${interpolate(msg1Pop, [0, 1], [20, 0])}px) scale(${interpolate(msg1Pop, [0, 1], [0.94, 1])})`,
            }}
          >
            <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#1E293B', lineHeight: 1.2}}>
              Pode mandar o cardápio e os sabores?
            </div>
          </div>

          {/* Balão 2: Resposta caótica com fotos soltas e tags de erro em alto contraste e 100% de opacidade sólida */}
          {frame >= 18 && (
            <div
              style={{
                alignSelf: 'flex-end',
                background: '#DCF8C6',
                borderRadius: '18px 18px 4px 18px',
                padding: '14px 16px',
                width: '94%',
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                opacity: 1,
                transform: `translateY(${interpolate(msg2Pop, [0, 1], [20, 0])}px) scale(${interpolate(msg2Pop, [0, 1], [0.94, 1])})`,
              }}
            >
              <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#0F5132', marginBottom: 10}}>
                Enviando fotos soltas...
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: 10,
                  transform: `translateX(${shakeX}px)`,
                }}
              >
                {frame >= 24 && (
                  <div
                    style={{
                      flex: 1,
                      height: 94,
                      borderRadius: 14,
                      background: '#FEE2E2',
                      border: '2.5px solid #EF4444',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 10px rgba(239,68,68,0.25)',
                      opacity: 1,
                      transform: `scale(${interpolate(foto1Pop, [0, 1], [0.8, 1])})`,
                    }}
                  >
                    <div style={{fontFamily, fontSize: 32, fontWeight: 900, color: '#DC2626'}}>⚠️</div>
                    <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#991B1B'}}>Não abriu</div>
                  </div>
                )}
                {frame >= 30 && (
                  <div
                    style={{
                      flex: 1,
                      height: 94,
                      borderRadius: 14,
                      background: '#FEF3C7',
                      border: '2.5px dashed #D97706',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 10px rgba(217,119,6,0.25)',
                      opacity: 1,
                      transform: `scale(${interpolate(foto2Pop, [0, 1], [0.8, 1])})`,
                    }}
                  >
                    <div style={{fontFamily, fontSize: 32, fontWeight: 900, color: '#B45309'}}>⏳</div>
                    <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#92400E'}}>Carregando</div>
                  </div>
                )}
                {frame >= 36 && (
                  <div
                    style={{
                      flex: 1,
                      height: 94,
                      borderRadius: 14,
                      background: '#FEE2E2',
                      border: '2.5px solid #EF4444',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 10px rgba(239,68,68,0.25)',
                      opacity: 1,
                      transform: `scale(${interpolate(foto3Pop, [0, 1], [0.8, 1])})`,
                    }}
                  >
                    <div style={{fontFamily, fontSize: 32, fontWeight: 900, color: '#DC2626'}}>✕</div>
                    <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#991B1B'}}>Cortada</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena1DonoProblema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.round((12.14 - 4.12) * fps);
  const tAbs = 4.12 + frame / fps;

  const zoom = interpolate(frame, [0, dur], [1.0, 1.07], {extrapolateRight: 'clamp'});
  const entrada = spring({frame, fps, config: {damping: 15, stiffness: 170}});
  const trocaFase = tAbs >= 9.8;
  const fase2Pop = spring({
    frame: Math.max(0, Math.round((tAbs - 9.8) * fps)),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const pulso = 1 + Math.sin(frame * 0.2) * 0.025;
  const saida = interpolate(frame, [dur - 10, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: saida, overflow: 'hidden', background: '#000'}}>
      {/* Enquadramento descendo o apresentador e aplicando escala suficiente para liberar 100% da cabeça e testa */}
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom * 1.22}) translateY(280px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(20,4,9,0.88) 0%, rgba(20,4,9,0.0) 24%, rgba(20,4,9,0.0) 64%, rgba(20,4,9,0.88) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 10,
          transform: `translateY(${interpolate(entrada, [0, 1], [-20, 0])}px)`,
        }}
      >
        <div
          style={{
            background: COR.marca,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            padding: '8px 24px',
            borderRadius: 99,
            textTransform: 'uppercase',
            letterSpacing: 1,
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
          }}
        >
          1 • O problema
        </div>

        <div
          style={{
            width: '100%',
            background: COR.boxEscuro,
            borderLeft: `8px solid ${COR.marca}`,
            borderRadius: 18,
            padding: '10px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            boxShadow: '0 14px 36px rgba(0,0,0,0.65)',
            transform: trocaFase ? `scale(${interpolate(fase2Pop, [0, 1], [0.94, 1])})` : 'none',
          }}
        >
          <div
            style={{
              fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.15,
              textWrap: 'balance',
            }}
          >
            {trocaFase ? 'Sempre que perguntavam os sabores' : 'Várias fotos soltas no WhatsApp'}
          </div>
          <div
            style={{
              minWidth: 52,
              height: 52,
              borderRadius: 14,
              background: COR.marca,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily,
              fontSize: 32,
              fontWeight: 900,
              color: '#FFFFFF',
              transform: `scale(${pulso})`,
            }}
          >
            {trocaFase ? '?' : '✕'}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena2DonoComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.round((19.15 - 11.79) * fps);
  const tAbs = 11.79 + frame / fps;

  // Punch-in dinâmico em close-up e enquadramento deslocado para a esquerda (regra dos terços)
  const zoom = interpolate(frame, [0, dur], [1.16, 1.24], {extrapolateRight: 'clamp'});
  const entrada = spring({frame, fps, config: {damping: 15, stiffness: 170}});

  // Entrada dos elementos do WhatsApp ao longo da fala
  const cardAtivo = tAbs >= 12.6;
  const perguntaAtiva = tAbs >= 14.8;
  const destaque2 = tAbs >= 16.5;

  const cardPop = spring({frame: Math.max(0, Math.round((tAbs - 12.6) * fps)), fps, config: {damping: 13, stiffness: 160}});
  const pergPop = spring({frame: Math.max(0, Math.round((tAbs - 14.8) * fps)), fps, config: {damping: 13, stiffness: 170}});
  const iaPop = spring({frame: Math.max(0, Math.round((tAbs - 16.5) * fps)), fps, config: {damping: 12, stiffness: 170}});

  const floatMockup = Math.sin(frame * 0.16) * 5;
  const saida = interpolate(frame, [dur - 10, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{opacity: saida, overflow: 'hidden', background: '#000'}}>
      {/* Apresentador com punch-in em close-up e deslocado à esquerda (regra dos terços) com peito e dólmã desobstruídos */}
      <OffthreadVideo
        src={staticFile('dono_1.mp4')}
        startFrom={55}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom * 1.28}) translate(-220px, 90px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(20,4,9,0.75) 0%, rgba(20,4,9,0.0) 18%, rgba(20,4,9,0.0) 54%, rgba(20,4,9,0.88) 100%)',
        }}
      />

      {/* Pílula de bloco no topo à esquerda com respiro */}
      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'flex-start',
          transform: `translateY(${interpolate(entrada, [0, 1], [-20, 0])}px)`,
          zIndex: 92,
        }}
      >
        <div
          style={{
            background: COR.apoio,
            color: '#1A040A',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            padding: '10px 28px',
            borderRadius: 99,
            textTransform: 'uppercase',
            letterSpacing: 1,
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
          }}
        >
          2 • Como funciona
        </div>
      </div>

      {/* Janela flutuante da simulação do WhatsApp na lateral DIREITA, sem sobrepor rosto, dólmã, colar ou gesticulação */}
      {cardAtivo && (
        <div
          style={{
            position: 'absolute',
            top: 430,
            right: 50,
            width: 530,
            background: 'rgba(16, 4, 8, 0.95)',
            borderRadius: 28,
            border: `3px solid ${COR.apoio}`,
            padding: '16px 18px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            transform: `translateY(${interpolate(cardPop, [0, 1], [40, 0]) + floatMockup}px)`,
            zIndex: 85,
          }}
        >
          <div
            style={{
              background: '#075E54',
              borderRadius: 14,
              padding: '10px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF'}}>
              WhatsApp • IA
            </div>
            <div style={{fontFamily, fontSize: 32, color: '#A7F3D0', fontWeight: 800}}>
              Simulação
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              background: 'rgba(255,255,255,0.12)',
              borderRadius: 16,
              padding: '10px 14px',
            }}
          >
            <Img
              src={staticFile('foto_pizza.jpg')}
              style={{width: 76, height: 76, borderRadius: 14, objectFit: 'cover', flexShrink: 0}}
            />
            <div>
              <div style={{fontFamily, fontSize: 34, fontWeight: 800, color: '#FFFFFF'}}>
                Pizza Calabresa
              </div>
              <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#FFFFFF', marginTop: 4, lineHeight: 1.15}}>
                Link com fotos e ingredientes
              </div>
            </div>
          </div>

          {perguntaAtiva && (
            <div
              style={{
                alignSelf: 'flex-start',
                background: '#FFFFFF',
                borderRadius: '16px 16px 16px 4px',
                padding: '12px 16px',
                maxWidth: '96%',
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                transform: `scale(${interpolate(pergPop, [0, 1], [0.88, 1])})`,
              }}
            >
              <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#1E293B', lineHeight: 1.2}}>
                A pizza vem com borda recheada?
              </div>
            </div>
          )}

          {destaque2 && (
            <div
              style={{
                alignSelf: 'flex-end',
                background: '#075E54',
                borderRadius: '16px 16px 4px 16px',
                padding: '12px 18px',
                maxWidth: '98%',
                border: '2.5px solid #34D399',
                boxShadow: '0 8px 24px rgba(7,94,84,0.5)',
                transform: `scale(${interpolate(iaPop, [0, 1], [0.85, 1])})`,
              }}
            >
              <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25}}>
                🤖 IA: Sim! Borda de Catupiry ou cheddar. Posso incluir?
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.round((25.2 - 18.8) * fps);
  const tAbs = 18.8 + frame / fps;

  // Ken Burns contínuo no fundo (slow drift e zoom-in)
  const zoom = interpolate(frame, [0, dur], [1.02, 1.15], {extrapolateRight: 'clamp'});
  const panX = interpolate(frame, [0, dur], [-25, 25], {extrapolateRight: 'clamp'});
  const panY = interpolate(frame, [0, dur], [12, -12], {extrapolateRight: 'clamp'});

  const phoneIn = spring({frame, fps, config: {damping: 14, stiffness: 140}});
  const phoneRotateY = interpolate(frame, [0, dur], [-10, 4], {extrapolateRight: 'clamp'});
  const phoneRotateX = interpolate(frame, [0, dur], [3, -2], {extrapolateRight: 'clamp'});
  const phoneFloatY = Math.sin(frame * 0.18) * 6;
  const itemAtivoIdx = frame < 45 ? 0 : frame < 85 ? 1 : 2;

  // Entrada elástica (spring pop) do selo no exato momento da fala "fechado" (21.96s)
  const notifAtiva = tAbs >= 21.96;
  const notifPop = spring({
    frame: Math.max(0, Math.round((tAbs - 21.96) * fps)),
    fps,
    config: {damping: 10, stiffness: 200},
  });
  const pulso = 1 + Math.sin(frame * 0.28) * 0.04;
  const brilhoNotifX = interpolate((frame * 24) % 600, [0, 600], [-150, 500]);
  const saida = interpolate(frame, [dur - 10, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Cardápio gastronômico temático e coerente com a pizzaria do chef
  const itens = [
    {nome: 'Pizza Calabresa Especial', desc: 'Molho artesanal e calabresa', foto: 'foto_pizza.jpg'},
    {nome: 'Pizza Quatro Queijos', desc: 'Mussarela, provolone e parmesão', foto: 'foto_pizza.jpg'},
    {nome: 'Borda Recheada & Bebida', desc: 'Catupiry original e refrigerante', foto: 'foto_pizza.jpg'},
  ];

  return (
    <AbsoluteFill style={{opacity: saida, overflow: 'hidden', background: COR.fundoEscuro}}>
      {/* Fundo fotográfico de forno de pizza em slow zoom/drift contínuo (Ken Burns) */}
      <Img
        src={staticFile('fundo_cena3.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(49,6,15,0.88) 0%, rgba(20,4,9,0.72) 48%, rgba(20,4,9,0.94) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 168,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            background: COR.verdeZap,
            color: '#FFFFFF',
            fontFamily,
            fontSize: 32,
            fontWeight: 900,
            padding: '8px 26px',
            borderRadius: 99,
            textTransform: 'uppercase',
            letterSpacing: 1,
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
          }}
        >
          3 • O resultado
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            color: '#FFFFFF',
            textAlign: 'center',
            lineHeight: 1.1,
            textWrap: 'balance',
            textShadow: '0 6px 20px rgba(0,0,0,0.7)',
          }}
        >
          Escolha clara, pedido direto no WhatsApp
        </div>
      </div>

      {/* Mockup realista de smartphone mobile com interface nativa e rolagem fluida */}
      <div
        style={{
          position: 'absolute',
          top: 340,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          perspective: 1200,
        }}
      >
        <div
          style={{
            width: 740,
            background: '#120409',
            borderRadius: 48,
            border: '10px solid #22262E',
            padding: '16px 20px 24px 20px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.85), inset 0 0 0 2px rgba(255,255,255,0.1)',
            transform: `translateY(${interpolate(phoneIn, [0, 1], [60, 0]) + phoneFloatY}px) rotateY(${phoneRotateY}deg) rotateX(${phoneRotateX}deg)`,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Dynamic Island / Notch realista */}
          <div
            style={{
              width: 140,
              height: 24,
              borderRadius: 12,
              background: '#000000',
              margin: '0 auto 10px auto',
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          />

          {/* Status bar nativa */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0 12px 12px 12px',
              borderBottom: '1.5px solid rgba(255,255,255,0.12)',
            }}
          >
            <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#FFFFFF'}}>
              19:42
            </div>
            <div style={{fontFamily, fontSize: 32, fontWeight: 800, color: COR.apoio}}>
              Pizzaria do Chef
            </div>
            <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#4ADE80'}}>
              ● Aberto
            </div>
          </div>

          {/* Cabeçalho do Cardápio Digital */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 6px 12px 6px',
            }}
          >
            <div style={{fontFamily, fontSize: 34, fontWeight: 900, color: '#FFFFFF'}}>
              Cardápio Digital
            </div>
            <div
              style={{
                background: COR.marca,
                color: '#FFFFFF',
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                padding: '4px 16px',
                borderRadius: 99,
              }}
            >
              Com fotos
            </div>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            {itens.map((item, idx) => {
              const itemPop = spring({
                frame: Math.max(0, frame - idx * 8),
                fps,
                config: {damping: 14, stiffness: 160},
              });
              const ativo = idx === itemAtivoIdx;
              return (
                <div
                  key={idx}
                  style={{
                    background: ativo ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.08)',
                    border: ativo ? `2.5px solid ${COR.apoio}` : '2px solid rgba(255,255,255,0.12)',
                    borderRadius: 20,
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    boxShadow: ativo ? '0 10px 26px rgba(250,204,21,0.28)' : 'none',
                    transform: `translateX(${interpolate(itemPop, [0, 1], [-20, 0])}px) scale(${ativo ? 1.02 : 0.99})`,
                  }}
                >
                  <Img
                    src={staticFile(item.foto)}
                    style={{
                      width: 98,
                      height: 98,
                      borderRadius: 16,
                      objectFit: 'cover',
                      flexShrink: 0,
                      border: ativo ? `3px solid ${COR.apoio}` : '2px solid rgba(255,255,255,0.2)',
                    }}
                  />
                  <div>
                    <div style={{fontFamily, fontSize: 34, fontWeight: 800, color: '#FFFFFF'}}>
                      {item.nome}
                    </div>
                    <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: '#F1F5F9', marginTop: 4}}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Botão verde com entrada elástica no exato momento de "fechado" e reflexo luminoso */}
          {notifAtiva && (
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                marginTop: 14,
                marginBottom: 4,
                background: COR.verdeZap,
                borderRadius: 22,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 16px 36px rgba(22,163,74,0.65)',
                border: '2.5px solid #4ADE80',
                transform: `scale(${interpolate(notifPop, [0, 1], [0.85, 1]) * pulso})`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: 120,
                  left: brilhoNotifX,
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
                  transform: 'skewX(-20deg)',
                }}
              />
              <div style={{fontFamily, fontSize: 34, fontWeight: 900, color: '#FFFFFF'}}>
                ✓ Pedido fechado no WhatsApp
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena4CartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.round((28.69 - 24.85) * fps);

  // Slow push-in contínuo na cena final (1.0 -> 1.06) para manter a tela viva
  const scenePushIn = interpolate(frame, [0, dur], [1.0, 1.06], {extrapolateRight: 'clamp'});
  const bgZoom = interpolate(frame, [0, dur], [1.04, 1.25], {extrapolateRight: 'clamp'});
  const rotAnel = interpolate(frame, [0, dur], [0, 90]);

  const p1 = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const p2 = spring({frame: Math.max(0, frame - 5), fps, config: {damping: 14, stiffness: 160}});
  const p3 = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 13, stiffness: 170}});
  const p4 = spring({frame: Math.max(0, frame - 15), fps, config: {damping: 14, stiffness: 160}});

  // Pulso contínuo e shimmer sweep a cada 1.2 segundos (36 frames)
  const btnPulse = 1 + Math.sin(frame * 0.24) * 0.045;
  const shimmerCycle = (frame % 36) / 36;
  const shimmerX = interpolate(shimmerCycle, [0, 1], [-220, 620]);
  const arrobaPulse = 1 + Math.sin(frame * 0.18) * 0.02;

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: COR.fundoEscuro}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(12px)',
          transform: `scale(${bgZoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, rgba(225,29,72,0.32) 0%, rgba(49,6,15,0.92) 70%)',
        }}
      />

      {/* Anéis gráficos girando e pulsando em profundidade */}
      <div
        style={{
          position: 'absolute',
          top: 380,
          left: '50%',
          width: 780,
          height: 780,
          marginLeft: -390,
          borderRadius: '50%',
          border: '3px dashed rgba(250, 204, 21, 0.25)',
          transform: `rotate(${rotAnel}deg) scale(${1 + Math.sin(frame * 0.15) * 0.03})`,
        }}
      />

      {/* Conteúdo distribuído verticalmente entre y=250 e y=1480 com slow push-in contínuo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${scenePushIn})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '240px 60px 420px 60px',
        }}
      >
        {/* Bloco 1: Identidade da Marca (y ~ 240 a 460) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            transform: `scale(${p1})`,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 26,
              background: COR.marca,
              border: `4px solid ${COR.apoio}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily,
              fontSize: 48,
              fontWeight: 900,
              color: '#FFFFFF',
              boxShadow: '0 16px 36px rgba(225,29,72,0.55)',
            }}
          >
            IA
          </div>
          <div
            style={{
              fontFamily,
              fontSize: 72,
              fontWeight: 900,
              color: '#FFFFFF',
              textAlign: 'center',
              lineHeight: 1.05,
              textShadow: '0 8px 28px rgba(0,0,0,0.65)',
            }}
          >
            {briefing.marca}
          </div>
          <div style={{width: 140, height: 6, borderRadius: 99, background: COR.apoio}} />
        </div>

        {/* Bloco 2: Resumo dos Benefícios e Pílulas de Destaque (y ~ 540 a 820) */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            transform: `scale(${p2})`,
          }}
        >
          <div
            style={{
              width: '100%',
              background: COR.boxEscuro,
              borderRadius: 24,
              padding: '20px 30px',
              border: '2px solid rgba(250,204,21,0.3)',
              boxShadow: '0 14px 36px rgba(0,0,0,0.65)',
            }}
          >
            <div
              style={{
                fontFamily,
                fontSize: 38,
                fontWeight: 700,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.3,
                textWrap: 'balance',
              }}
            >
              Cardápio com fotos e pedido direto no WhatsApp com IA
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 10,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 99,
                padding: '8px 18px',
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              📸 Com fotos
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 99,
                padding: '8px 18px',
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              ⚡ No WhatsApp
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1.5px solid rgba(255,255,255,0.2)',
                borderRadius: 99,
                padding: '8px 18px',
                fontFamily,
                fontSize: 32,
                fontWeight: 800,
                color: '#FFFFFF',
              }}
            >
              🤖 Atendimento IA
            </div>
          </div>
        </div>

        {/* Bloco 3: Botão de CTA com pulso contínuo e shimmer sweep a cada 1.2s (y ~ 940 a 1080) */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: `linear-gradient(135deg, ${COR.marca} 0%, #BE123C 100%)`,
            border: `4px solid ${COR.apoio}`,
            borderRadius: 99,
            padding: '24px 64px',
            boxShadow: '0 20px 50px rgba(225,29,72,0.65)',
            transform: `scale(${p3 * btnPulse})`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: 140,
              left: shimmerX,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          <div
            style={{
              fontFamily,
              fontSize: 48,
              fontWeight: 900,
              color: '#FFFFFF',
              textTransform: 'uppercase',
              letterSpacing: 2,
            }}
          >
            CHAME NO DIRECT
          </div>
        </div>

        {/* Bloco 4: Arroba da conta (y ~ 1140 a 1240) */}
        <div
          style={{
            background: COR.boxEscuro,
            border: `2.5px solid ${COR.apoio}`,
            borderRadius: 99,
            padding: '14px 40px',
            transform: `scale(${p4 * arrobaPulse})`,
            boxShadow: '0 10px 28px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{fontFamily, fontSize: 40, fontWeight: 900, color: COR.apoio, letterSpacing: 0.5}}>
            {briefing.arroba}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const volTrilha = interpolate(frame, [0, 15, DURACAO_FRAMES - 20, DURACAO_FRAMES], [0.02, 0.1, 0.1, 0.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Não mostrar legenda karaokê no cartão final (cena 4)
  const mostrarKaraoke = frame < Math.round(24.85 * FPS);

  return (
    <AbsoluteFill style={{background: COR.fundoEscuro}}>
      <Audio src={staticFile('narracao.mp3')} volume={1} />
      <Audio src={staticFile('trilha.mp3')} volume={volTrilha} />

      <Sequence from={0} durationInFrames={Math.round(4.47 * FPS)}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={Math.round(4.12 * FPS)} durationInFrames={Math.round((12.14 - 4.12) * FPS)}>
        <Cena1DonoProblema />
      </Sequence>

      <Sequence from={Math.round(11.79 * FPS)} durationInFrames={Math.round((19.15 - 11.79) * FPS)}>
        <Cena2DonoComoFunciona />
      </Sequence>

      <Sequence from={Math.round(18.8 * FPS)} durationInFrames={Math.round((25.2 - 18.8) * FPS)}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={Math.round(24.85 * FPS)} durationInFrames={DURACAO_FRAMES - Math.round(24.85 * FPS)}>
        <Cena4CartaoFinal />
      </Sequence>

      <BarraProgresso />

      {mostrarKaraoke && (
        <Karaoke
          palavras={PALAVRAS_KARAOKE}
          fontFamily={fontFamily}
          destaque={COR.apoio}
          textoDestaque="#1A040A"
          tamanho={44}
          base={410}
          maxLetras={28}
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
      durationInFrames={DURACAO_FRAMES}
    />
  );
};
