import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import briefing from './briefing.json';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont('normal', {
  weights: ['400', '600', '700', '800', '900'],
});

export const Raiz: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={MainVideo}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{backgroundColor: '#0F172A', fontFamily, overflow: 'hidden'}}>
      {/* Áudio principal (Locução completa + som do dono) */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      {/* Trilha sonora de fundo */}
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* ------------------------------------------------------------------------ */}
      {/* CENA 0: Pergunta (0.0s - 5.34s) */}
      {/* ------------------------------------------------------------------------ */}
      <Sequence from={0} durationInFrames={Math.round(5.34 * fps)}>
        <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
          {/* Fundo com imagem e zoom Ken Burns dinâmico e marcante */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <img
              src={staticFile('img_0.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(t, [0, 5.34], [1.0, 1.25], {extrapolateRight: 'clamp'})}) translateY(${interpolate(t, [0, 5.34], [0, -30], {extrapolateRight: 'clamp'})}px)`,
                filter: 'brightness(0.35)',
              }}
              alt=""
            />
          </div>

          {/* Gradiente Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, rgba(15,23,42,0.85) 100%)',
            }}
          />

          {/* Elementos geométricos decorativos em movimento suave */}
          <div
            style={{
              position: 'absolute',
              top: 100,
              left: -50,
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(2,132,199,0.3) 0%, transparent 70%)',
              transform: `scale(${1 + Math.sin(t * 3) * 0.1})`,
            }}
          />

          {/* Badge Superior com fade e zoom in */}
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              opacity: interpolate(t, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'}),
              transform: `scale(${interpolate(t, [0, 0.4], [0.8, 1], {extrapolateRight: 'clamp'})})`,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(2, 132, 199, 0.25)',
                border: '1.5px solid #0284C7',
                padding: '10px 28px',
                borderRadius: 30,
                color: '#38BDF8',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              CHAMADOS DE SUPORTE NA MESMA TELA?
            </div>
          </div>

          {/* Texto Central / Pergunta (Simplificada e Impactante) */}
          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              opacity: interpolate(t, [0.1, 0.5], [0, 1], {extrapolateRight: 'clamp'}),
              transform: `translateY(${interpolate(t, [0.1, 0.5], [30, 0], {extrapolateRight: 'clamp'})}px) scale(${interpolate(t, [0, 5.34], [1.0, 1.12], {extrapolateRight: 'clamp'})})`,
            }}
          >
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 60,
                fontWeight: 900,
                lineHeight: 1.15,
                textTransform: 'uppercase',
                textShadow: '0 6px 25px rgba(0,0,0,0.85)',
              }}
            >
              CHAMADOS DE SUPORTE <span style={{color: '#38BDF8', backgroundColor: 'rgba(2,132,199,0.25)', padding: '0 12px', borderRadius: 10}}>NA MESMA TELA</span> DE VENDAS?
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ------------------------------------------------------------------------ */}
      {/* CENA 1: Dono (4.99s - 12.67s) */}
      {/* ------------------------------------------------------------------------ */}
      <Sequence from={Math.round(4.99 * fps)} durationInFrames={Math.round((12.67 - 4.99) * fps)}>
        <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
          {/* Vídeo do Dono em tela cheia */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <OffthreadVideo
              src={staticFile('dono_1.mp4')}
              muted
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(t, [4.99, 12.67], [1.0, 1.05], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
              }}
            />
          </div>

          {/* Overlay escuro leve na parte inferior para contraste */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(15,23,42,0.6) 0%, rgba(15,23,42,0.2) 50%, rgba(15,23,42,0.8) 100%)',
            }}
          />

          {/* Rótulo Superior */}
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.25)',
                border: '1.5px solid #EF4444',
                padding: '10px 28px',
                borderRadius: 30,
                color: '#F87171',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              ⚠️ O Problema
            </div>
          </div>

          {/* Card de destaque da dor com animação fluida e destacada */}
          <div
            style={{
              position: 'absolute',
              top: 320,
              left: 60,
              right: 60,
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              border: '2px solid rgba(239, 68, 68, 0.7)',
              borderRadius: 20,
              padding: '28px 36px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              opacity: interpolate(t, [4.99, 5.35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              transform: `translateY(${interpolate(t, [4.99, 5.35], [40, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px) scale(${interpolate(t, [4.99, 5.35], [0.95, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
            }}
          >
            <div style={{fontSize: 46}}>📉</div>
            <div>
              <div style={{color: '#F87171', fontSize: 26, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1}}>
                Vendedor sem histórico
              </div>
              <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 900, marginTop: 4, lineHeight: 1.2}}>
                Cliente com suporte aberto = Venda perdida
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ------------------------------------------------------------------------ */}
      {/* CENA 2: Conversa (12.32s - 19.74s) */}
      {/* ------------------------------------------------------------------------ */}
      <Sequence from={Math.round(12.32 * fps)} durationInFrames={Math.round((19.74 - 12.32) * fps)}>
        <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
          {/* Fundo */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <img
              src={staticFile('img_2.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.3) blur(4px)',
                transform: `scale(1.05)`,
              }}
              alt=""
            />
          </div>

          {/* Badge Superior */}
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              opacity: 0.9,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(2, 132, 199, 0.15)',
                border: '1px solid rgba(2, 132, 199, 0.5)',
                padding: '8px 24px',
                borderRadius: 30,
                color: '#38BDF8',
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              Como Funciona • Chatwoot IA
            </div>
          </div>

          {/* Mockup de Chat / CRM (Centralizado, com fade-in progressivo e zoom suave) */}
          <div
            style={{
              position: 'absolute',
              top: 280,
              left: 60,
              right: 60,
              height: 980,
              backgroundColor: '#1E293B',
              borderRadius: 32,
              border: '2px solid rgba(56, 189, 248, 0.5)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              opacity: interpolate(t, [12.32, 12.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
              transform: `scale(${interpolate(t, [12.32, 19.74], [0.96, 1.02], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
              transformOrigin: 'center center',
            }}
          >
            {/* Header do Chat */}
            <div
              style={{
                backgroundColor: '#0F172A',
                padding: '24px 32px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 27,
                    backgroundColor: '#0284C7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontSize: 26,
                    fontWeight: 900,
                    boxShadow: '0 4px 15px rgba(2,132,199,0.5)',
                  }}
                >
                  C
                </div>
                <div>
                  <div style={{color: '#FFFFFF', fontSize: 28, fontWeight: 800}}>Carlos Silva</div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 4}}>
                    <span style={{color: '#38BDF8', fontSize: 20, fontWeight: 600}}>Ticket Ativo</span>
                    <span style={{backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#4ADE80', border: '1px solid #22C55E', padding: '2px 10px', borderRadius: 8, fontSize: 16, fontWeight: 700}}>🤖 IA ATIVA</span>
                  </div>
                </div>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <div
                  style={{
                    backgroundColor: 'rgba(34, 197, 94, 0.25)',
                    color: '#4ADE80',
                    border: '1.5px solid #22C55E',
                    padding: '6px 14px',
                    borderRadius: 12,
                    fontSize: 16,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  ● EM ATENDIMENTO
                </div>
                <div
                  style={{
                    backgroundColor: 'rgba(2, 132, 199, 0.2)',
                    color: '#38BDF8',
                    padding: '6px 16px',
                    borderRadius: 12,
                    fontSize: 18,
                    fontWeight: 700,
                  }}
                >
                  CHATWOOT
                </div>
              </div>
            </div>

            {/* Mensagens do Chat */}
            <div
              style={{
                flex: 1,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                justifyContent: 'center',
              }}
            >
              {/* Mensagem 1 (Cliente) */}
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '85%',
                  backgroundColor: '#334155',
                  padding: '20px 24px',
                  borderRadius: '24px 24px 24px 4px',
                  color: '#FFFFFF',
                  fontSize: 32,
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  opacity: t >= 13.0 ? 1 : 0,
                  transform: t >= 13.0 ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.4s ease',
                }}
              >
                Meu produto ainda não chegou, posso comprar mais um?
              </div>

              {/* Mensagem 2 (Empresa) */}
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '85%',
                  backgroundColor: '#0284C7',
                  padding: '20px 24px',
                  borderRadius: '24px 24px 4px 24px',
                  color: '#FFFFFF',
                  fontSize: 32,
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  opacity: t >= 15.0 ? 1 : 0,
                  transform: t >= 15.0 ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.4s ease',
                }}
              >
                Oi Carlos! Vejo aqui no ticket que o envio foi atualizado hoje.
              </div>

              {/* Mensagem 3 (Empresa) */}
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '85%',
                  backgroundColor: '#0284C7',
                  padding: '20px 24px',
                  borderRadius: '24px 24px 4px 24px',
                  color: '#FFFFFF',
                  fontSize: 32,
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  opacity: t >= 17.2 ? 1 : 0,
                  transform: t >= 17.2 ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.4s ease',
                }}
              >
                Já passei os detalhes para o seu atendimento continuar.
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ------------------------------------------------------------------------ */}
      {/* CENA 3: Imagem / Resultado (19.39s - 26.20s) */}
      {/* ------------------------------------------------------------------------ */}
      <Sequence from={Math.round(19.39 * fps)} durationInFrames={Math.round((26.20 - 19.39) * fps)}>
        <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
          {/* Fundo com imagem */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <img
              src={staticFile('img_3.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${interpolate(t, [19.39, 26.20], [1.0, 1.08], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
                filter: 'brightness(0.2) blur(8px)',
              }}
              alt=""
            />
          </div>

          {/* Badge Superior */}
          <div
            style={{
              position: 'absolute',
              top: 160,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(2, 132, 199, 0.25)',
                border: '1.5px solid #0284C7',
                padding: '10px 28px',
                borderRadius: 30,
                color: '#38BDF8',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              O Resultado • Operação Organizada
            </div>
          </div>

          {/* Cards de Checklist / Benefícios */}
          <div
            style={{
              position: 'absolute',
              top: 320,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* Card 1 */}
            <div
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid #0284C7',
                borderRadius: 24,
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                opacity: t >= 20.0 ? 1 : 0,
                transform: t >= 20.0 ? 'translateX(0)' : 'translateX(-30px)',
                transition: 'all 0.4s ease',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: '#0284C7',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ✓
              </div>
              <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800}}>
                Total clareza nas negociações
              </div>
            </div>

            {/* Card 2 */}
            <div
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid #0284C7',
                borderRadius: 24,
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                opacity: t >= 21.5 ? 1 : 0,
                transform: t >= 21.5 ? 'translateX(0)' : 'translateX(-30px)',
                transition: 'all 0.4s ease',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: '#0284C7',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ✓
              </div>
              <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800}}>
                Histórico de tickets na mesma tela
              </div>
            </div>

            {/* Card 3 */}
            <div
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid #0284C7',
                borderRadius: 24,
                padding: '28px 36px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                opacity: t >= 23.0 ? 1 : 0,
                transform: t >= 23.0 ? 'translateX(0)' : 'translateX(-30px)',
                transition: 'all 0.4s ease',
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: '#0284C7',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                ✓
              </div>
              <div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800}}>
                Equipe alinhada e sem falhas
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ------------------------------------------------------------------------ */}
      {/* CENA 4: Cartão Final (25.85s - 29.79s) */}
      {/* ------------------------------------------------------------------------ */}
      <Sequence from={Math.round(25.85 * fps)} durationInFrames={Math.round((29.79 - 25.85) * fps)}>
        <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
          {/* Fundo com imagem desfocada */}
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <img
              src={staticFile('img_4.jpg')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'brightness(0.25) blur(6px)',
                transform: `scale(${interpolate(t, [25.85, 29.79], [1.0, 1.05], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`,
              }}
              alt=""
            />
          </div>

          {/* Véu escuro */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
            }}
          />

          {/* Conteúdo Central do Cartão */}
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
            }}
          >
            {/* Nome da Marca / Produto */}
            <div
              style={{
                color: '#38BDF8',
                fontSize: 64,
                fontWeight: 900,
                letterSpacing: 3,
                textTransform: 'uppercase',
                marginBottom: 16,
                textShadow: '0 4px 20px rgba(2,132,199,0.5)',
              }}
            >
              Inovare CRM
            </div>

            <div
              style={{
                color: '#FFFFFF',
                fontSize: 36,
                fontWeight: 600,
                maxWidth: 800,
                lineHeight: 1.4,
                marginBottom: 40,
              }}
            >
              CRM personalizado a partir do Chatwoot com atendimento, tickets e histórico em um só lugar.
            </div>

            {/* Gatilho de urgência / Chamada para ação */}
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                border: '1.5px solid #EF4444',
                color: '#F87171',
                padding: '12px 28px',
                borderRadius: 20,
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
                marginBottom: 24,
                boxShadow: '0 4px 20px rgba(239,68,68,0.3)',
              }}
            >
              ⚡ Vagas limitadas — Responda EU QUERO no direct
            </div>

            {/* Botão de CTA Pulsando */}
            <div
              style={{
                backgroundColor: '#0284C7',
                color: '#FFFFFF',
                padding: '24px 60px',
                borderRadius: 40,
                fontSize: 40,
                fontWeight: 900,
                letterSpacing: 2,
                boxShadow: '0 10px 30px rgba(2, 132, 199, 0.6)',
                transform: `scale(${1 + Math.sin(t * 10) * 0.04})`,
                marginBottom: 30,
              }}
            >
              CHAME NO DIRECT
            </div>

            {/* @ da conta */}
            <div
              style={{
                color: '#38BDF8',
                fontSize: 36,
                fontWeight: 800,
                letterSpacing: 2,
                textShadow: '0 2px 10px rgba(2,132,199,0.4)',
              }}
            >
              @inovarecrm
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Karaoke / Legenda (Exibida em todas as cenas exceto cartão final) */}
      {t < 25.85 && (
        <Karaoke
          palavras={briefing.palavras}
          fontFamily={fontFamily}
          destaque="#0284C7"
          textoDestaque="#FFFFFF"
          tamanho={46}
          base={320}
        />
      )}
    </AbsoluteFill>
  );
};
