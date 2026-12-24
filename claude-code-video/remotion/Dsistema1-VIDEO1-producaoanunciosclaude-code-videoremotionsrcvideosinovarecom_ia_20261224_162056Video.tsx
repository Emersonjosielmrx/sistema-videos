import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {
  FotoViva,
  Parallax,
  Entrar,
  Flutuar,
  Pulsar,
  Tremor,
  Mergulho,
  Flash,
  Particulas,
  TextoQueCabe,
  BorraoMovimento,
} from '../../lib/efeitos';
import {
  RecorteVivo,
  Camadas25D,
  Profundidade,
  Impacto,
  Onda,
  Ambiente,
} from '../../lib/vivo';
import {Karaoke} from '../../lib/karaoke';
import {rasgo, RaioImpacto} from '../../lib/transicoes';
import {TransitionSeries, linearTiming} from '@remotion/transitions';

const {fontFamily} = loadFont();

// Cores e briefing do Hermes Call (inovarecom_ia)
const COR_MARCA = '#25D366';
const COR_APOIO = '#075E54';
const COR_FUNDO = '#082E16';
const COR_TEXTO = '#121216';

export const Raiz: React.FC = () => {
  const duracaoS = 36.53;
  const fps = 30;
  const totalFrames = Math.ceil(duracaoS * fps);

  // Vetor completo de palavras do briefing
  const palavras = [
    {p: 'Ninguém', ini: 0.497, fim: 0.839, cena: 1, falante: 'Galvão'},
    {p: 'tem', ini: 0.851, fim: 0.981, cena: 1, falante: 'Galvão'},
    {p: 'paciência', ini: 0.992, fim: 1.547, cena: 1, falante: 'Galvão'},
    {p: 'para', ini: 1.559, fim: 1.7, cena: 1, falante: 'Galvão'},
    {p: 'atender', ini: 1.712, fim: 2.089, cena: 1, falante: 'Galvão'},
    {p: 'tanta', ini: 2.184, fim: 2.443, cena: 1, falante: 'Galvão'},
    {p: 'mensagem', ini: 2.455, fim: 2.997, cena: 1, falante: 'Galvão'},
    {p: 'no', ini: 3.009, fim: 3.091, cena: 1, falante: 'Galvão'},
    {p: 'WhatsApp', ini: 3.103, fim: 3.658, cena: 1, falante: 'Galvão'},
    {p: 'o', ini: 3.669, fim: 3.716, cena: 1, falante: 'Galvão'},
    {p: 'dia', ini: 3.728, fim: 3.941, cena: 1, falante: 'Galvão'},
    {p: 'todo!', ini: 3.964, fim: 4.33, cena: 1, falante: 'Galvão'},
    {p: 'Ainda', ini: 7.939, fim: 8.258, cena: 2, falante: 'Galvão'},
    {p: 'bem', ini: 8.269, fim: 8.529, cena: 2, falante: 'Galvão'},
    {p: 'que', ini: 8.541, fim: 8.647, cena: 2, falante: 'Galvão'},
    {p: 'o', ini: 8.659, fim: 8.741, cena: 2, falante: 'Galvão'},
    {p: 'Hermes', ini: 8.753, fim: 9.083, cena: 2, falante: 'Galvão'},
    {p: 'Call', ini: 9.095, fim: 9.283, cena: 2, falante: 'Galvão'},
    {p: 'faz', ini: 9.295, fim: 9.484, cena: 2, falante: 'Galvão'},
    {p: 'ligações', ini: 9.496, fim: 9.944, cena: 2, falante: 'Galvão'},
    {p: 'automáticas', ini: 9.956, fim: 10.71, cena: 2, falante: 'Galvão'},
    {p: 'com', ini: 10.722, fim: 10.934, cena: 2, falante: 'Galvão'},
    {p: 'voz', ini: 10.946, fim: 11.17, cena: 2, falante: 'Galvão'},
    {p: 'real', ini: 11.182, fim: 11.512, cena: 2, falante: 'Galvão'},
    {p: 'e', ini: 11.524, fim: 11.583, cena: 2, falante: 'Galvão'},
    {p: 'clonada', ini: 11.595, fim: 12.078, cena: 2, falante: 'Galvão'},
    {p: 'para', ini: 12.09, fim: 12.232, cena: 2, falante: 'Galvão'},
    {p: 'a', ini: 12.243, fim: 12.279, cena: 2, falante: 'Galvão'},
    {p: 'gente.', ini: 12.291, fim: 12.75, cena: 2, falante: 'Galvão'},
    {p: 'Enquanto', ini: 18.875, fim: 19.264, cena: 3, falante: 'Galvão'},
    {p: 'a', ini: 19.276, fim: 19.311, cena: 3, falante: 'Galvão'},
    {p: 'concorrência', ini: 19.323, fim: 19.96, cena: 3, falante: 'Galvão'},
    {p: 'sofre,', ini: 19.972, fim: 20.455, cena: 3, falante: 'Galvão'},
    {p: 'o', ini: 20.526, fim: 20.585, cena: 3, falante: 'Galvão'},
    {p: 'atendimento', ini: 20.597, fim: 21.21, cena: 3, falante: 'Galvão'},
    {p: 'IA', ini: 21.222, fim: 22.472, cena: 3, falante: 'Galvão'},
    {p: 'atende', ini: 22.507, fim: 22.932, cena: 3, falante: 'Galvão'},
    {p: 'e', ini: 22.944, fim: 23.003, cena: 3, falante: 'Galvão'},
    {p: 'vende', ini: 23.014, fim: 23.345, cena: 3, falante: 'Galvão'},
    {p: 'sem', ini: 23.356, fim: 23.557, cena: 3, falante: 'Galvão'},
    {p: 'parar', ini: 23.569, fim: 23.911, cena: 3, falante: 'Galvão'},
    {p: '24', ini: 23.922, fim: 24.209, cena: 3, falante: 'Galvão'},
    {p: 'horas', ini: 24.209, fim: 24.925, cena: 3, falante: 'Galvão'},
    {p: 'por', ini: 24.937, fim: 25.113, cena: 3, falante: 'Galvão'},
    {p: 'dia!', ini: 25.125, fim: 25.479, cena: 3, falante: 'Galvão'},
    {p: 'Escale', ini: 26.761, fim: 27.186, cena: 4, falante: 'Galvão'},
    {p: 'quantas', ini: 27.197, fim: 27.528, cena: 4, falante: 'Galvão'},
    {p: 'ligações', ini: 27.539, fim: 28.082, cena: 4, falante: 'Galvão'},
    {p: 'precisar', ini: 28.094, fim: 28.624, cena: 4, falante: 'Galvão'},
    {p: 'e', ini: 28.636, fim: 28.683, cena: 4, falante: 'Galvão'},
    {p: 'multiplique', 'ini': 28.695, 'fim': 29.297, cena: 4, falante: 'Galvão'},
    {p: 'suas', 'ini': 29.308, 'fim': 29.603, cena: 4, falante: 'Galvão'},
    {p: 'vendas', 'ini': 29.615, 'fim': 29.957, cena: 4, falante: 'Galvão'},
    {p: 'no', 'ini': 29.969, 'fim': 30.051, cena: 4, falante: 'Galvão'},
    {p: 'WhatsApp', 'ini': 30.063, 'fim': 30.664, cena: 4, falante: 'Galvão'},
    {p: 'agora', 'ini': 30.676, 'fim': 30.959, cena: 4, falante: 'Galvão'},
    {p: 'mesmo.', 'ini': 30.971, 'fim': 31.431, cena: 4, falante: 'Galvão'},
    {p: 'Chame', 'ini': 32.703, 'fim': 33.045, cena: 5},
    {p: 'a', 'ini': 33.057, 'fim': 33.116, 'cena': 5},
    {p: 'gente', 'ini': 33.128, 'fim': 33.446, 'cena': 5},
    {p: 'no', 'ini': 33.58, 'fim': 33.552, 'cena': 5},
    {p: 'direct.', 'ini': 33.564, 'fim': 34.165, 'cena': 5},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: COR_FUNDO, fontFamily}}>
      {/* Trilha Sonora com volume dinâmico */}
      <Audio src={staticFile('trilha.mp3')} volume={0.16} />
      {/* Narração principal */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />

      <TransitionSeries>
        {/* CENA 1: 0s a 7.84s (235 frames) */}
        <TransitionSeries.Sequence durationInFrames={235}>
          <Cena1 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rasgo({estilo: 'raio', cor: COR_MARCA, direcao: 'desce'})}
          timing={linearTiming({durationInFrames: 16})}
        />

        {/* CENA 2: 7.84s a 18.78s (328 frames) */}
        <TransitionSeries.Sequence durationInFrames={328}>
          <Cena2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rasgo({estilo: 'fogo', cor: COR_MARCA, direcao: 'sobe'})}
          timing={linearTiming({durationInFrames: 16})}
        />

        {/* CENA 3: 18.78s a 26.66s (236 frames) */}
        <TransitionSeries.Sequence durationInFrames={236}>
          <Cena3 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rasgo({estilo: 'glitch', cor: COR_MARCA, direcao: 'desce'})}
          timing={linearTiming({durationInFrames: 16})}
        />

        {/* CENA 4: 26.66s a 32.61s (178 frames) */}
        <TransitionSeries.Sequence durationInFrames={178}>
          <Cena4 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={rasgo({estilo: 'raio', cor: COR_MARCA, direcao: 'sobe'})}
          timing={linearTiming({durationInFrames: 16})}
        />

        {/* CENA 5 (Cartão Final): 32.61s a 36.53s (118 frames) */}
        <TransitionSeries.Sequence durationInFrames={118}>
          <CenaFinal />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Legenda Karaokê fixa na base (y 1280-1580) */}
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <Karaoke
          palavras={palavras}
          fontFamily={fontFamily}
          destaque={COR_MARCA}
          cores={{Galvão: COR_MARCA}}
          base={360}
          modo="trilha"
          entrada="mola"
          revelar="ao_falar"
          resposta="pop"
          caixa={true}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ==========================================
// CENA 1: Gancho forte (0 - 7.84s)
// ==========================================
const Cena1: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  // Push-in robusto de câmera: scale 1.0 -> 1.25
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Bordão de humor (Chaves) entre 5.3s e 7.49s (frame ~159 a 225)
  const showBordao = frame >= 159 && frame <= 225;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Fundo com FotoViva e zoom contínuo */}
      <div style={{transform: `scale(${scale})`, width: '100%', height: '100%', position: 'absolute'}}>
        <FotoViva src={staticFile('img_1.jpg')} ate={1.25} panX={30} panY={-20} />
      </div>

      {/* Véu escuro para legibilidade */}
      <AbsoluteFill style={{backgroundColor: 'rgba(4, 20, 8, 0.65)'}} />

      {/* Gancho visual 0-2s: Texto gigante da dor sem moldura */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 80, paddingRight: 80, top: -200}}>
        <Entrar em={3} de="cima">
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <span style={{color: '#ffffff', fontSize: 64, fontWeight: 900, textTransform: 'uppercase', textShadow: '0 4px 16px rgba(0,0,0,0.8)'}}>
              Chega de sofrer com o
            </span>
            <span style={{color: COR_MARCA, fontSize: 88, fontWeight: 900, textTransform: 'uppercase', textShadow: `0 0 30px ${COR_MARCA}88`}}>
              WhatsApp sem parar!
            </span>
          </div>
        </Entrar>
      </AbsoluteFill>

      {/* Apresentador / Dono (RecorteVivo) ancorado na lateral direita livre */}
      <div style={{position: 'absolute', right: 20, bottom: 280, width: 500, height: 750}}>
        <Flutuar amplitude={12} velocidade={3}>
          <RecorteVivo
            fundo={staticFile('img_1_limpo.jpg')}
            recorte={staticFile('dono_1_recorte.png')}
            caixa={[0, 453, 1080, 1920]}
            dur={durationInFrames}
            como="aproximar"
            em={5}
            contorno={COR_MARCA}
          />
        </Flutuar>
      </div>

      {/* Momento Bordão de Humor (Chaves) */}
      {showBordao && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 50}}>
          <Entrar em={1} de="zoom">
            <div style={{padding: 40, backgroundColor: '#ffffff', borderRadius: 24, border: `6px solid ${COR_MARCA}`, textAlign: 'center', maxWidth: 900}}>
              <span style={{color: '#ffc83d', fontSize: 28, fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: 16}}>
                🗣️ Chaves diz:
              </span>
              <span style={{color: COR_TEXTO, fontSize: 62, fontWeight: 900, lineHeight: 1.15}}>
                "Ninguém tem paciência comigo."
              </span>
            </div>
          </Entrar>
        </AbsoluteFill>
      )}

      {/* Efeito de Raio / Impacto no início */}
      <RaioImpacto em={10} estilo="raio" cor={COR_MARCA} />
    </AbsoluteFill>
  );
};

// ==========================================
// CENA 2: Solução / Celular 3D (7.84s - 18.78s)
// ==========================================
const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showBordao = frame >= 412 && frame <= 553; // ~13.73s a 18.43s

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{transform: `scale(${scale})`, width: '100%', height: '100%', position: 'absolute'}}>
        <Parallax fundo={staticFile('img_2_limpo.jpg')} frente={staticFile('img_2_recorte.png')} dur={durationInFrames} lado="direita" />
      </div>

      <AbsoluteFill style={{backgroundColor: 'rgba(5, 30, 12, 0.7)'}} />

      {/* Título forte lateral */}
      <div style={{position: 'absolute', left: 80, top: 220, width: 920, zIndex: 10}}>
        <Entrar em={5} de="esquerda">
          <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
            <span style={{color: COR_MARCA, fontSize: 44, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 2}}>
              🤖 Automação Inteligente
            </span>
            <span style={{color: '#ffffff', fontSize: 72, fontWeight: 900, lineHeight: 1.1, textShadow: '0 4px 12px rgba(0,0,0,0.9)'}}>
              Ligações automáticas com voz real e clonada
            </span>
          </div>
        </Entrar>
      </div>

      {/* Mockup de Interface / Card de Vendas flutuante */}
      <div style={{position: 'absolute', left: 120, top: 580, width: 840, backgroundColor: 'rgba(10, 45, 20, 0.9)', borderRadius: 28, border: `3px solid ${COR_MARCA}`, padding: 36, boxShadow: `0 20px 50px rgba(0,0,0,0.8)`}}>
        <Flutuar amplitude={8} velocidade={4}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{color: COR_MARCA, fontSize: 32, fontWeight: 800}}>⚡ Hermes Call AI</span>
              <span style={{backgroundColor: `${COR_MARCA}33`, color: COR_MARCA, padding: '6px 16px', borderRadius: 20, fontSize: 24, fontWeight: 700}}>Ativo 24h</span>
            </div>
            <p style={{color: '#e2e8f0', fontSize: 30, margin: 0, lineHeight: 1.4}}>
              Disparando campanhas de voz clonada com atendimento instantâneo no WhatsApp.
            </p>
          </div>
        </Flutuar>
      </div>

      {/* Momento Bordão de Humor (Seu Madruga) */}
      {showBordao && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.88)', zIndex: 60}}>
          <Entrar em={1} de="zoom">
            <div style={{padding: 40, backgroundColor: '#ffffff', borderRadius: 24, border: `6px solid ${COR_MARCA}`, textAlign: 'center', maxWidth: 920}}>
              <span style={{color: '#ffc83d', fontSize: 28, fontWeight: 800, textTransform: 'uppercase', display: 'block', marginBottom: 16}}>
                🎩 Seu Madruga diz:
              </span>
              <span style={{color: COR_TEXTO, fontSize: 52, fontWeight: 900, lineHeight: 1.2}}>
                "Não tem trabalho ruim, senhora, o ruim é ter que trabalhar."
              </span>
            </div>
          </Entrar>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ==========================================
// CENA 3: Comparação / Concorrência x 24h (18.78s - 26.66s)
// ==========================================
const Cena3: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{transform: `scale(${scale})`, width: '100%', height: '100%', position: 'absolute'}}>
        <FotoViva src={staticFile('img_3.jpg')} ate={1.24} panX={-25} panY={25} />
      </div>

      <AbsoluteFill style={{backgroundColor: 'rgba(4, 22, 10, 0.72)'}} />

      {/* Container superior */}
      <div style={{position: 'absolute', left: 80, top: 200, width: 920, zIndex: 10}}>
        <Entrar em={5} de="cima">
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <span style={{color: '#ff6b6b', fontSize: 42, fontWeight: 800, textTransform: 'uppercase'}}>
              ❌ Concorrência sofre
            </span>
            <span style={{color: '#ffffff', fontSize: 76, fontWeight: 900, lineHeight: 1.1, textShadow: '0 4px 14px rgba(0,0,0,0.9)'}}>
              Atendimento IA atende e vende sem parar!
            </span>
          </div>
        </Entrar>
      </div>

      {/* Destaque 24 Horas */}
      <div style={{position: 'absolute', left: 120, top: 620, width: 840, backgroundColor: 'rgba(7, 94, 84, 0.85)', borderRadius: 32, border: `4px solid ${COR_MARCA}`, padding: 40, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.8)'}}>
        <Flutuar amplitude={10} velocidade={4}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <span style={{color: COR_MARCA, fontSize: 36, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 2}}>
              ⏰ 24 Horas por Dia
            </span>
            <span style={{color: '#ffffff', fontSize: 58, fontWeight: 900}}>
              Faturamento no piloto automático
            </span>
          </div>
        </Flutuar>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// CENA 4: Escala e Vendas (26.66s - 32.61s)
// ==========================================
const Cena4: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{transform: `scale(${scale})`, width: '100%', height: '100%', position: 'absolute'}}>
        <FotoViva src={staticFile('img_4.jpg')} ate={1.22} panX={20} panY={20} />
      </div>

      <AbsoluteFill style={{backgroundColor: 'rgba(5, 25, 10, 0.7)'}} />

      {/* Conteúdo central / Checklist de crescimento */}
      <div style={{position: 'absolute', left: 80, top: 220, width: 920, zIndex: 10}}>
        <Entrar em={5} de="baixo">
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <span style={{color: COR_MARCA, fontSize: 44, fontWeight: 800, textTransform: 'uppercase'}}>
              🚀 Multiplique Seus Resultados
            </span>
            <span style={{color: '#ffffff', fontSize: 72, fontWeight: 900, lineHeight: 1.15, textShadow: '0 4px 16px rgba(0,0,0,0.9)'}}>
              Escale quantas ligações precisar no WhatsApp agora mesmo!
            </span>
          </div>
        </Entrar>
      </div>

      {/* Badge interativa */}
      <div style={{position: 'absolute', left: 140, top: 640, width: 800, backgroundColor: 'rgba(37, 211, 102, 0.15)', borderRadius: 24, border: `3px solid ${COR_MARCA}`, padding: 36, textAlign: 'center'}}>
        <Flutuar amplitude={8} velocidade={5}>
          <span style={{color: '#ffffff', fontSize: 38, fontWeight: 900}}>
            📈 Conversão em escala máxima com IA
          </span>
        </Flutuar>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// CENA 5: Cartão Final (32.61s - 36.53s)
// ==========================================
const CenaFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Botão pulsando continuamente (<Pulsar>)
  const pulse = Math.sin(frame * 0.25) * 0.05 + 1.0;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Fundo com desfoque e véu na cor da marca */}
      <div style={{transform: `scale(${scale})`, width: '100%', height: '100%', position: 'absolute', filter: 'blur(6px)'}}>
        <FotoViva src={staticFile('img_4.jpg')} ate={1.16} panX={0} panY={0} />
      </div>
      <AbsoluteFill style={{backgroundColor: 'rgba(7, 46, 22, 0.78)'}} />
      <Particulas cor={COR_MARCA} quantidade={25} />

      {/* Cartão Central / Encerramento profissional */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 80}}>
        <Entrar em={4} de="zoom">
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32, width: '100%', maxWidth: 920, backgroundColor: 'rgba(8, 35, 18, 0.92)', borderRadius: 36, border: `4px solid ${COR_MARCA}`, padding: '60px 40px', boxShadow: '0 30px 60px rgba(0,0,0,0.85)'}}>
            
            {/* Marca e Produto */}
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center'}}>
              <span style={{color: COR_MARCA, fontSize: 42, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 3}}>
                Hermes Call
              </span>
              <span style={{color: '#ffffff', fontSize: 56, fontWeight: 900, lineHeight: 1.15}}>
                Atendimento e vendas no WhatsApp 24h
              </span>
            </div>

            {/* Botão de CTA EXATO com a fala: "Chame a gente no direct" / "CHAME NO DIRECT" */}
            <div style={{transform: `scale(${pulse})`, width: '100%'}}>
              <div style={{backgroundColor: COR_MARCA, borderRadius: 28, padding: '28px 48px', textAlign: 'center', boxShadow: `0 10px 30px ${COR_MARCA}66`}}>
                <span style={{color: COR_TEXTO, fontSize: 44, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1}}>
                  CHAME NO DIRECT
                </span>
              </div>
            </div>

            {/* @ da conta */}
            <span style={{color: '#a7f3d0', fontSize: 34, fontWeight: 700}}>
              @inovarecom.ia
            </span>

          </div>
        </Entrar>
      </AbsoluteFill>

      {/* Apresentador / Dono RecorteVivo no encerramento */}
      <div style={{position: 'absolute', left: 40, bottom: 40, width: 340, height: 500, zIndex: 20}}>
        <Flutuar amplitude={10} velocidade={4}>
          <RecorteVivo
            fundo={staticFile('img_4_limpo.jpg')}
            recorte={staticFile('dono_2_recorte.png')}
            caixa={[0, 137, 1080, 1920]}
            dur={durationInFrames}
            como="saltar"
            em={5}
            contorno={COR_MARCA}
          />
        </Flutuar>
      </div>
    </AbsoluteFill>
  );
};
