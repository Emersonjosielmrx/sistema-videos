import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';

const {fontFamily} = loadFont('normal', {
  weights: ['600', '700', '800', '900'],
  subsets: ['latin'],
});

const CORES = {
  marca: '#FFA94D',
  apoio: '#1F2937',
  fundoEscuro: '#1F2937',
  destaque: '#FFA94D',
  textoSobreMarca: '#1F2937',
};

const PALAVRAS_K = [
  {p: "Sua", ini: 0.319, fim: 0.601, cena: 0},
  {p: "recepcionista", ini: 0.613, fim: 1.373, cena: 0},
  {p: "não", ini: 1.385, fim: 1.545, cena: 0},
  {p: "dá", ini: 1.557, fim: 1.679, cena: 0},
  {p: "conta", ini: 1.704, fim: 1.986, cena: 0},
  {p: "do", ini: 1.998, fim: 2.096, cena: 0},
  {p: "balcão", ini: 2.108, fim: 2.598, cena: 0},
  {p: "e", ini: 2.623, fim: 2.672, cena: 0},
  {p: "do", ini: 2.684, fim: 2.782, cena: 0},
  {p: "WhatsApp", ini: 2.795, fim: 3.53, cena: 0, quebraApos: true},
  {p: "Na", ini: 5.17, fim: 5.317, cena: 1},
  {p: "minha", ini: 5.329, fim: 5.538, cena: 1},
  {p: "clínica", ini: 5.55, fim: 6.065, cena: 1},
  {p: "quando", ini: 6.101, fim: 6.334, cena: 1},
  {p: "o", ini: 6.347, fim: 6.371, cena: 1},
  {p: "balcão", ini: 6.383, fim: 6.739, cena: 1},
  {p: "lotava", ini: 6.751, fim: 7.302, cena: 1},
  {p: "as", ini: 7.523, fim: 7.645, cena: 1},
  {p: "mensagens", ini: 7.658, fim: 8.283, cena: 1},
  {p: "no", ini: 8.295, fim: 8.381, cena: 1},
  {p: "WhatsApp", ini: 8.393, fim: 8.994, cena: 1},
  {p: "ficavam", ini: 9.006, fim: 9.484, cena: 1},
  {p: "acumulando", ini: 9.496, fim: 10.109, cena: 1},
  {p: "sem", ini: 10.121, fim: 10.329, cena: 1},
  {p: "resposta", ini: 10.342, fim: 10.991, cena: 1, quebraApos: true},
  {p: "Hoje", ini: 12.438, fim: 12.793, cena: 2},
  {p: "enquanto", ini: 12.83, fim: 13.222, cena: 2},
  {p: "minha", ini: 13.235, fim: 13.406, cena: 2},
  {p: "recepcionista", ini: 13.418, fim: 14.19, cena: 2},
  {p: "acolhe", ini: 14.203, fim: 14.583, cena: 2},
  {p: "quem", ini: 14.595, fim: 14.766, cena: 2},
  {p: "chega", ini: 14.779, fim: 15.257, cena: 2},
  {p: "a", ini: 15.465, fim: 15.514, cena: 2},
  {p: "IA", ini: 15.526, fim: 16.813, cena: 2},
  {p: "assume", ini: 16.838, fim: 17.144, cena: 2},
  {p: "o", ini: 17.156, fim: 17.193, cena: 2},
  {p: "chat", ini: 17.205, fim: 17.683, cena: 2},
  {p: "marca", ini: 17.72, fim: 18.149, cena: 2},
  {p: "e", ini: 18.161, fim: 18.21, cena: 2},
  {p: "remarca", ini: 18.222, fim: 18.713, cena: 2},
  {p: "sem", ini: 18.725, fim: 18.933, cena: 2},
  {p: "conflito", ini: 18.945, fim: 19.534, cena: 2, quebraApos: true},
  {p: "Minha", ini: 20.978, fim: 21.186, cena: 3},
  {p: "equipe", ini: 21.199, fim: 21.566, cena: 3},
  {p: "foca", ini: 21.579, fim: 21.958, cena: 3},
  {p: "no", ini: 21.971, fim: 22.069, cena: 3},
  {p: "atendimento", ini: 22.081, fim: 22.681, cena: 3},
  {p: "presencial", ini: 22.694, fim: 23.429, cena: 3},
  {p: "e", ini: 23.466, fim: 23.552, cena: 3},
  {p: "a", ini: 23.564, fim: 23.588, cena: 3},
  {p: "Agenda", ini: 23.601, fim: 23.98, cena: 3},
  {p: "IA", ini: 23.993, fim: 25.316, cena: 3},
  {p: "opera", ini: 25.365, fim: 25.77, cena: 3},
  {p: "vinte", ini: 25.782, fim: 26.039, cena: 3},
  {p: "e", ini: 26.052, fim: 26.076, cena: 3},
  {p: "quatro", ini: 26.088, fim: 26.444, cena: 3},
  {p: "horas", ini: 26.456, fim: 26.775, cena: 3},
  {p: "com", ini: 26.787, fim: 26.946, cena: 3},
  {p: "economia", ini: 26.958, fim: 27.559, cena: 3, quebraApos: true},
  {p: "Chame", ini: 29.014, fim: 29.369, cena: 4},
  {p: "a", ini: 29.382, fim: 29.443, cena: 4},
  {p: "gente", ini: 29.455, fim: 29.786, cena: 4},
  {p: "no", ini: 29.798, fim: 29.896, cena: 4},
  {p: "direct", ini: 29.909, fim: 30.534, cena: 4}
];

// ==================== CENA 0: PERGUNTAS (0.0s - 5.03s) ====================
const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 150], [1.0, 1.12], {extrapolateRight: 'clamp'});
  const popGancho = spring({frame, fps, config: {damping: 12, stiffness: 180}});
  const slideTexto = interpolate(frame, [0, 15], [50, 0], {extrapolateRight: 'clamp'});
  const opacityTexto = interpolate(frame, [0, 12], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, fontFamily}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile('img_0.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            filter: 'brightness(0.35) contrast(1.1)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(31,41,55,0.75) 0%, rgba(31,41,55,0.85) 100%)'}} />

      {/* Selo gancho no topo */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          transform: `scale(${popGancho})`,
        }}
      >
        <div
          style={{
            background: CORES.marca,
            color: CORES.textoSobreMarca,
            padding: '10px 28px',
            borderRadius: 30,
            fontSize: 32,
            fontWeight: 800,
            textAlign: 'center',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          }}
        >
          Recepção cheia e WhatsApp parado?
        </div>
      </div>

      {/* Título gigante central (a fala da cena) */}
      <div
        style={{
          position: 'absolute',
          top: 450,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          opacity: opacityTexto,
          transform: `translateY(${slideTexto}px)`,
        }}
      >
        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.15,
            textWrap: 'balance',
            textShadow: '0 4px 20px rgba(0,0,0,0.6)',
          }}
        >
          Sua recepcionista não dá conta do <span style={{color: CORES.marca, backgroundColor: 'rgba(255,169,77,0.15)', padding: '0 10px', borderRadius: 8}}>balcão</span> e do <span style={{color: CORES.marca}}>WhatsApp</span>?
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 1: PROBLEMA / ANTES (4.68s - 12.29s) ====================
const Cena1Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 230], [1.1, 1.0], {extrapolateRight: 'clamp'});
  const cardSpring = spring({frame, fps, config: {damping: 14, stiffness: 150}});
  const barProgress = interpolate(frame, [15, 120], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, fontFamily}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile('img_1.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            filter: 'brightness(0.28) contrast(1.15)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(31, 41, 55, 0.8)'}} />

      {/* Rótulo lateral / Badge */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          transform: `scale(${cardSpring})`,
        }}
      >
        <div style={{width: 12, height: 42, backgroundColor: CORES.marca, borderRadius: 6}} />
        <span style={{fontSize: 34, fontWeight: 800, color: CORES.marca, textTransform: 'uppercase', letterSpacing: 2}}>
          O Problema
        </span>
      </div>

      {/* Mockup de notificações acumuladas estilo WhatsApp */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [40, 0])}px)`,
          opacity: cardSpring,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 20,
            padding: 24,
            backdropFilter: 'blur(10px)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{width: 14, height: 14, borderRadius: '50%', backgroundColor: '#EF4444'}} />
              <span style={{fontSize: 26, fontWeight: 700, color: '#FFFFFF'}}>Mensagens não lidas</span>
            </div>
            <span style={{fontSize: 26, fontWeight: 800, color: CORES.marca}}>42 pendentes</span>
          </div>
          <div style={{width: '100%', height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden'}}>
            <div style={{width: `${barProgress}%`, height: '100%', backgroundColor: '#EF4444', borderRadius: 4}} />
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(31, 41, 55, 0.9)',
            border: `2px solid ${CORES.marca}40`,
            borderRadius: 20,
            padding: 24,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{fontSize: 32, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.4}}>
            Na minha clínica, quando o balcão lotava, as <span style={{color: CORES.marca}}>mensagens no WhatsApp</span> ficavam acumulando sem resposta.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 2: COMO FUNCIONA (11.94s - 20.83s) ====================
const Cena2ComoFunciona: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 260], [1.0, 1.1], {extrapolateRight: 'clamp'});
  const entrance = spring({frame, fps, config: {damping: 14, stiffness: 160}});

  const msg1 = spring({frame: Math.max(0, frame - 15), fps, config: {damping: 12, stiffness: 180}});
  const msg2 = spring({frame: Math.max(0, frame - 45), fps, config: {damping: 12, stiffness: 180}});
  const msg3 = spring({frame: Math.max(0, frame - 80), fps, config: {damping: 12, stiffness: 180}});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, fontFamily}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile('img_2.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            filter: 'brightness(0.3) contrast(1.1)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(15, 23, 42, 0.85)'}} />

      {/* Rótulo */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          transform: `scale(${entrance})`,
        }}
      >
        <div style={{width: 12, height: 42, backgroundColor: CORES.marca, borderRadius: 6}} />
        <span style={{fontSize: 34, fontWeight: 800, color: CORES.marca, textTransform: 'uppercase', letterSpacing: 2}}>
          Como Funciona
        </span>
      </div>

      {/* Mockup de Chat WhatsApp */}
      <div
        style={{
          position: 'absolute',
          top: 250,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{alignSelf: 'center', background: 'rgba(255,255,255,0.1)', padding: '6px 16px', borderRadius: 20, fontSize: 20, color: '#9CA3AF', fontWeight: 600}}>
          Simulação de Atendimento WhatsApp
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            maxWidth: '85%',
            backgroundColor: '#374151',
            borderRadius: '20px 20px 20px 4px',
            padding: 20,
            transform: `translateY(${interpolate(msg1, [0, 1], [30, 0])}px)`,
            opacity: msg1,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{fontSize: 26, color: '#E5E7EB'}}>Olá, tem horário para limpeza de pele amanhã às 14h?</div>
        </div>

        <div
          style={{
            alignSelf: 'flex-end',
            maxWidth: '85%',
            backgroundColor: CORES.marca,
            borderRadius: '20px 20px 4px 20px',
            padding: 20,
            transform: `translateY(${interpolate(msg2, [0, 1], [30, 0])}px)`,
            opacity: msg2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{fontSize: 26, color: CORES.textoSobreMarca, fontWeight: 700}}>
            Olá! Horário confirmado para amanhã às 14h. Te aguardo! ✓
          </div>
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            maxWidth: '85%',
            backgroundColor: '#374151',
            borderRadius: '20px 20px 20px 4px',
            padding: 20,
            transform: `translateY(${interpolate(msg3, [0, 1], [30, 0])}px)`,
            opacity: msg3,
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}
        >
          <div style={{fontSize: 26, color: '#E5E7EB'}}>Perfeito, muito obrigado!</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 3: RESULTADO / ECONOMIA (20.48s - 28.87s) ====================
const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const bgScale = interpolate(frame, [0, 250], [1.0, 1.12], {extrapolateRight: 'clamp'});
  const card1 = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 13, stiffness: 170}});
  const card2 = spring({frame: Math.max(0, frame - 50), fps, config: {damping: 13, stiffness: 170}});

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, fontFamily}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile('img_3.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            filter: 'brightness(0.28) contrast(1.1)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(17, 24, 39, 0.88)'}} />

      {/* Rótulo */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          transform: `scale(${card1})`,
        }}
      >
        <div style={{width: 12, height: 42, backgroundColor: CORES.marca, borderRadius: 6}} />
        <span style={{fontSize: 34, fontWeight: 800, color: CORES.marca, textTransform: 'uppercase', letterSpacing: 2}}>
          O Resultado & Economia
        </span>
      </div>

      {/* Cards comparativos */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            border: '2px solid rgba(239, 68, 68, 0.4)',
            borderRadius: 20,
            padding: 24,
            transform: `translateY(${interpolate(card1, [0, 1], [30, 0])}px)`,
            opacity: card1,
            boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
            <span style={{fontSize: 28, fontWeight: 700, color: '#F87171'}}>Recepção Humana</span>
            <span style={{fontSize: 32, fontWeight: 900, color: '#F87171'}}>R$ 2.500 /mês</span>
          </div>
          <div style={{fontSize: 24, color: '#D1D5DB'}}>Alto custo fixo e limitações de horário comercial.</div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 169, 77, 0.15)',
            border: `2px solid ${CORES.marca}`,
            borderRadius: 20,
            padding: 24,
            transform: `translateY(${interpolate(card2, [0, 1], [30, 0])}px)`,
            opacity: card2,
            boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10}}>
            <span style={{fontSize: 28, fontWeight: 700, color: CORES.marca}}>Agenda IA (24h)</span>
            <span style={{fontSize: 32, fontWeight: 900, color: CORES.marca}}>A partir de R$ 199</span>
          </div>
          <div style={{fontSize: 24, color: '#E5E7EB'}}>Trabalha 24 horas, sem conflito e sem duplo agendamento.</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== CENA 4: CARTÃO FINAL (28.52s - 32.51s) ====================
const Cena4CartaoFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const zoomBg = interpolate(frame, [0, 120], [1.0, 1.1], {extrapolateRight: 'clamp'});
  const springCartao = spring({frame, fps, config: {damping: 12, stiffness: 180}});
  const pulsoBotao = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro, fontFamily}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img
          src={staticFile('img_4.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoomBg})`,
            filter: 'brightness(0.22) contrast(1.2) blur(4px)',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'rgba(15, 23, 42, 0.85)'}} />

      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          transform: `scale(${springCartao})`,
          gap: 30,
        }}
      >
        <div
          style={{
            backgroundColor: CORES.marca,
            color: CORES.textoSobreMarca,
            padding: '16px 40px',
            borderRadius: 30,
            fontSize: 42,
            fontWeight: 900,
            boxShadow: '0 12px 40px rgba(255,169,77,0.4)',
          }}
        >
          Agenda IA
        </div>

        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.3,
            maxWidth: 900,
            textWrap: 'balance',
            textShadow: '0 4px 20px rgba(0,0,0,0.6)',
          }}
        >
          Agendamentos automáticos inteligentes direto no seu WhatsApp, 24 horas por dia.
        </div>

        <div
          style={{
            marginTop: 40,
            backgroundColor: CORES.marca,
            color: CORES.textoSobreMarca,
            padding: '24px 50px',
            borderRadius: 40,
            fontSize: 40,
            fontWeight: 900,
            transform: `scale(${pulsoBotao})`,
            boxShadow: '0 16px 50px rgba(255,169,77,0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          CHAME NO DIRECT
        </div>

        <div
          style={{
            marginTop: 20,
            fontSize: 32,
            fontWeight: 700,
            color: CORES.marca,
            letterSpacing: 1.5,
          }}
        >
          @sintetizerisada
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==================== COMPONENTE PRINCIPAL DO VÍDEO ====================
export const VideoMain: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: CORES.fundoEscuro}}>
      <Audio src={staticFile('trilha.mp3')} volume={0.12} />
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      <Sequence from={Math.round(0.0 * 30)} durationInFrames={Math.round((5.03 - 0.0) * 30)}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={Math.round(4.68 * 30)} durationInFrames={Math.round((12.29 - 4.68) * 30)}>
        <Cena1Problema />
      </Sequence>

      <Sequence from={Math.round(11.94 * 30)} durationInFrames={Math.round((20.83 - 11.94) * 30)}>
        <Cena2ComoFunciona />
      </Sequence>

      <Sequence from={Math.round(20.48 * 30)} durationInFrames={Math.round((28.87 - 20.48) * 30)}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={Math.round(28.52 * 30)} durationInFrames={Math.round((32.51 - 28.52) * 30)}>
        <Cena4CartaoFinal />
      </Sequence>

      <Karaoke
        palavras={PALAVRAS_K}
        fontFamily={fontFamily}
        destaque={CORES.destaque}
        textoDestaque="#1F2937"
        tamanho={48}
        base={320}
      />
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
      durationInFrames={Math.ceil(32.51 * 30)}
    />
  );
};
