import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovarecrm_20261214_124754/public/briefing.json';

const {fontFamily} = loadFont();

export const VideoMain: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Background zoom effect for static images (Cena 0 & Cena 4)
  const zoom0 = interpolate(frame, [0, 155], [1.0, 1.15], {
    extrapolateRight: 'clamp',
  });

  const zoom4 = interpolate(frame, [918, 1037], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dynamic zoom/pan for Cena 2 (veo)
  const zoom2 = interpolate(frame, [380, 693], [1.0, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: briefing.cores.fundo_escuro, fontFamily}}>
      {/* Trilha Sonora e Narração Principal */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio
        src={staticFile('trilha.mp3')}
        volume={interpolate(t, [0, 2, 32, 34.55], [0.12, 0.12, 0.12, 0.0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })}
      />

      {/* ==========================================
          CENA 0: Pergunta (0.00s - 5.17s)
          ========================================== */}
      <Sequence from={0} durationInFrames={Math.round(5.17 * fps)}>
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${zoom0}) translate(${interpolate(frame, [0, 155], [0, -40])}px, ${interpolate(frame, [0, 155], [0, 30])}px)`,
            }}
          >
            <img
              src={staticFile(briefing.cenas[0].foto!)}
              style={{
                width: '120%',
                height: '120%',
                objectFit: 'cover',
                filter: 'brightness(0.35) contrast(1.1)',
              }}
              alt=""
            />
          </div>
          {/* Vinheta escurecedora */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.9) 100%)',
            }}
          />

          {/* Badge Gancho Superior com zoom/fade de entrada escalonada */}
          <div
            style={{
              position: 'absolute',
              top: 170,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'center',
              opacity: interpolate(frame, [0, 15], [0, 1], {extrapolateRight: 'clamp'}),
              transform: `scale(${interpolate(frame, [0, 15], [0.8, 1], {extrapolateRight: 'clamp'})})`,
            }}
          >
            <div
              style={{
                background: 'rgba(2, 132, 199, 0.25)',
                border: '1.5px solid rgba(2, 132, 199, 0.6)',
                padding: '12px 28px',
                borderRadius: 30,
                color: '#38BDF8',
                fontSize: 32,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                boxShadow: '0 8px 25px rgba(0,0,0,0.5)',
              }}
            >
              {briefing.gancho_tela}
            </div>
          </div>

          {/* Destaque visual central em texto grande com palavra-chave impactante */}
          <div
            style={{
              position: 'absolute',
              top: 480,
              left: 60,
              right: 60,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 52,
                fontWeight: 900,
                lineHeight: 1.25,
                textShadow: '0 4px 20px rgba(0,0,0,0.9)',
                textWrap: 'balance',
                marginBottom: 20,
                opacity: interpolate(frame, [5, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                transform: `translateY(${interpolate(frame, [5, 20], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
              }}
            >
              PEDIDO DE TROCA E CLIENTE NOVO
            </div>
            <div
              style={{
                display: 'inline-block',
                background: '#0284C7',
                color: '#FFFFFF',
                padding: '14px 32px',
                borderRadius: 20,
                fontSize: 56,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 10px 30px rgba(2,132,199,0.7)',
                transform: `scale(${interpolate(frame, [15, 30], [0.5, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * (1 + Math.sin(frame * 0.2) * 0.03)})`,
                opacity: interpolate(frame, [15, 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              }}
            >
              MISTURAM?
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ==========================================
          CENA 1: O Problema - Dono (4.82s - 13.00s)
          ========================================== */}
      <Sequence
        from={Math.round(4.82 * fps)}
        durationInFrames={Math.round((13.00 - 4.82) * fps)}
      >
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <OffthreadVideo
            src={staticFile(briefing.cenas[1].video!)}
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
              background:
                'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.1) 40%, rgba(15,23,42,0.85) 85%)',
            }}
          />

          {/* Rótulo de contexto superior (y >= 150) */}
          <div
            style={{
              position: 'absolute',
              top: 170,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                background: '#0284C7',
                color: '#FFFFFF',
                padding: '10px 24px',
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 6px 20px rgba(2,132,199,0.5)',
              }}
            >
              {briefing.cenas[1].rotulo}
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                padding: '10px 20px',
                borderRadius: 20,
                color: '#94A3B8',
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              Conversas separadas
            </div>
          </div>

          {/* Cards flutuantes laterais com slide-up spring / escalonados */}
          <div
            style={{
              position: 'absolute',
              top: 320,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.25)',
                border: '1.5px solid rgba(239, 68, 68, 0.7)',
                padding: '16px 24px',
                borderRadius: 16,
                color: '#FCA5A5',
                fontSize: 34,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
                transform: `translateY(${interpolate((frame - Math.round(4.82 * fps)), [0, 15], [40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
                opacity: interpolate((frame - Math.round(4.82 * fps)), [0, 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              }}
            >
              <span style={{fontSize: 38}}>❌</span> Histórico de entrega perdido
            </div>
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.25)',
                border: '1.5px solid rgba(239, 68, 68, 0.7)',
                padding: '16px 24px',
                borderRadius: 16,
                color: '#FCA5A5',
                fontSize: 34,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
                transform: `translateY(${interpolate((frame - Math.round(4.82 * fps)), [20, 35], [40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
                opacity: interpolate((frame - Math.round(4.82 * fps)), [20, 35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              }}
            >
              <span style={{fontSize: 38}}>❌</span> Trocas e novas compras em chats distantes
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ==========================================
          CENA 2: Como Funciona - Veo (12.65s - 23.13s)
          ========================================== */}
      <Sequence
        from={Math.round(12.65 * fps)}
        durationInFrames={Math.round((23.13 - 12.65) * fps)}
      >
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${zoom2})`,
            }}
          >
            <OffthreadVideo
              src={staticFile(briefing.cenas[2].video!)}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.4) 40%, rgba(15,23,42,0.9) 85%)',
            }}
          />

          {/* Rótulo superior */}
          <div
            style={{
              position: 'absolute',
              top: 170,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                background: '#0284C7',
                color: '#FFFFFF',
                padding: '10px 24px',
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 6px 20px rgba(2,132,199,0.5)',
              }}
            >
              {briefing.cenas[2].rotulo}
            </div>
            <div
              style={{
                background: 'rgba(2, 132, 199, 0.3)',
                border: '1px solid #38BDF8',
                padding: '10px 20px',
                borderRadius: 20,
                color: '#38BDF8',
                fontSize: 30,
                fontWeight: 800,
              }}
            >
              CRM Chatwoot IA
            </div>
          </div>

          {/* Painel Central com indicador visual IA Ativa piscando/digitando e slide-up nos itens */}
          <div
            style={{
              position: 'absolute',
              top: 300,
              left: 60,
              right: 60,
              background: 'rgba(15, 23, 42, 0.95)',
              border: '2px solid rgba(2, 132, 199, 0.7)',
              borderRadius: 24,
              padding: 30,
              boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
            }}
          >
            <div
              style={{
                color: '#38BDF8',
                fontSize: 38,
                fontWeight: 900,
                marginBottom: 20,
                textTransform: 'uppercase',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span>⚡</span> Chatwoot IA: Histórico
              </span>
              {/* Selo flutuante de IA Ativa com piscar */}
              <div
                style={{
                  background: '#10B981',
                  color: '#FFF',
                  padding: '6px 16px',
                  borderRadius: 14,
                  fontSize: 24,
                  fontWeight: 900,
                  boxShadow: '0 0 15px rgba(16,185,129,0.8)',
                  opacity: 0.8 + Math.sin(frame * 0.3) * 0.2,
                }}
              >
                ● IA ATIVA
              </div>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  padding: '16px 20px',
                  borderRadius: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transform: `translateY(${interpolate((frame - Math.round(12.65 * fps)), [0, 12], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
                  opacity: interpolate((frame - Math.round(12.65 * fps)), [0, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                }}
              >
                <span style={{color: '#FFFFFF', fontSize: 34, fontWeight: 700}}>
                  💬 Conversa Unificada WhatsApp
                </span>
                <span
                  style={{
                    background: '#0284C7',
                    color: '#FFF',
                    padding: '6px 14px',
                    borderRadius: 10,
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  Foco
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  padding: '16px 20px',
                  borderRadius: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transform: `translateY(${interpolate((frame - Math.round(12.65 * fps)), [15, 27], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
                  opacity: interpolate((frame - Math.round(12.65 * fps)), [15, 27], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                }}
              >
                <span style={{color: '#FFFFFF', fontSize: 34, fontWeight: 700}}>
                  📦 Entrega, Troca e Tickets
                </span>
                <span
                  style={{
                    background: '#0284C7',
                    color: '#FFF',
                    padding: '6px 14px',
                    borderRadius: 10,
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  Integrado
                </span>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  padding: '16px 20px',
                  borderRadius: 14,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transform: `translateY(${interpolate((frame - Math.round(12.65 * fps)), [30, 42], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`,
                  opacity: interpolate((frame - Math.round(12.65 * fps)), [30, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                }}
              >
                <span style={{color: '#FFFFFF', fontSize: 34, fontWeight: 700}}>
                  ✨ Unificando chats em tempo real...
                </span>
                <span
                  style={{
                    background: '#10B981',
                    color: '#FFF',
                    padding: '6px 14px',
                    borderRadius: 10,
                    fontSize: 28,
                    fontWeight: 800,
                  }}
                >
                  IA
                </span>
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ==========================================
          CENA 3: O Resultado - Dono (22.78s - 30.96s)
          ========================================== */}
      <Sequence
        from={Math.round(22.78 * fps)}
        durationInFrames={Math.round((30.96 - 22.78) * fps)}
      >
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <OffthreadVideo
            src={staticFile(briefing.cenas[3].video!)}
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
              background:
                'linear-gradient(180deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 40%, rgba(15,23,42,0.85) 85%)',
            }}
          />

          {/* Rótulo superior */}
          <div
            style={{
              position: 'absolute',
              top: 170,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                background: '#10B981',
                color: '#FFFFFF',
                padding: '10px 24px',
                borderRadius: 20,
                fontSize: 32,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 6px 20px rgba(16,185,129,0.5)',
              }}
            >
              {briefing.cenas[3].rotulo}
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                padding: '10px 20px',
                borderRadius: 20,
                color: '#FFFFFF',
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              Tudo Organizado
            </div>
          </div>

          {/* Checklist de resultados */}
          <div
            style={{
              position: 'absolute',
              top: 320,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div
              style={{
                background: 'rgba(16, 185, 129, 0.2)',
                border: '1.5px solid rgba(16, 185, 129, 0.6)',
                padding: '16px 24px',
                borderRadius: 16,
                color: '#A7F3D0',
                fontSize: 34,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 8px 25px rgba(0,0,0,0.6)',
              }}
            >
              <span style={{fontSize: 38}}>✅</span> Troca, entrega e nova compra no mesmo lugar
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ==========================================
          CENA 4: Cartão Final (30.61s - 34.55s)
          ========================================== */}
      <Sequence
        from={Math.round(30.61 * fps)}
        durationInFrames={Math.round((34.55 - 30.61) * fps)}
      >
        <AbsoluteFill style={{overflow: 'hidden'}}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${zoom4})`,
            }}
          >
            <img
              src={staticFile(briefing.cenas[4].foto!)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'blur(12px) brightness(0.25)',
              }}
              alt=""
            />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle, rgba(15,23,42,0.6) 0%, rgba(15,23,42,0.95) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: 60,
              textAlign: 'center',
            }}
          >
            {/* Nome da Marca */}
            <div
              style={{
                color: '#38BDF8',
                fontSize: 64,
                fontWeight: 900,
                letterSpacing: 2,
                marginBottom: 20,
                textShadow: '0 4px 20px rgba(2,132,199,0.8)',
              }}
            >
              INOVARE CRM
            </div>

            {/* Frase resumo com gatilho de urgência */}
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1.3,
                marginBottom: 40,
                maxWidth: 900,
                textWrap: 'balance',
              }}
            >
              Organize seu atendimento hoje. Um CRM feito para o seu negócio a partir do Chatwoot.
            </div>

            {/* Botão Pulsante CTA com @inovarecrm */}
            <div
              style={{
                background: '#0284C7',
                color: '#FFFFFF',
                padding: '22px 40px',
                borderRadius: 30,
                fontSize: 34,
                fontWeight: 900,
                textTransform: 'uppercase',
                boxShadow: '0 15px 40px rgba(2,132,199,0.7)',
                border: '2px solid rgba(255,255,255,0.3)',
                transform: `scale(${1 + Math.sin(frame * 0.15) * 0.04})`,
                marginBottom: 30,
              }}
            >
              FALE COM UM ESPECIALISTA — CHAME NO DIRECT
            </div>

            {/* Handle / Arroba adicional */}
            <div
              style={{
                background: 'rgba(2, 132, 199, 0.25)',
                border: '1.5px solid #38BDF8',
                padding: '12px 35px',
                borderRadius: 25,
                color: '#38BDF8',
                fontSize: 40,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: '0 8px 25px rgba(2,132,199,0.4)',
              }}
            >
              {briefing.arroba}
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Legenda Karaokê Pronta — subida para base = 390 (base da caixa em y = 1530, acima de y=1550) e excluída no cartão final */}
      {t < 30.61 && (
        <Karaoke
          palavras={briefing.palavras as any}
          fontFamily={fontFamily}
          destaque={briefing.cores.destaque}
          tamanho={52}
          base={390}
        />
      )}
    </AbsoluteFill>
  );
};

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={VideoMain}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
  );
};
