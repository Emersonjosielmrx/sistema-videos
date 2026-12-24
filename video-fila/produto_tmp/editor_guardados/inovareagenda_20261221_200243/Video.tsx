import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Composition,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

export const Raiz: React.FC = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#121216', fontFamily}}>
      {/* Trilha Sonora e Narração Geral */}
      <Audio src={staticFile('narracao.mp3')} volume={1.0} />
      <Audio src={staticFile('trilha.mp3')} volume={0.15} />

      {/* Barra de Progresso no Topo */}
      <ProgressBar />

      {/* Cenas */}
      {briefing.cenas.map((cena) => {
        const from = Math.round(cena.ini * fps);
        const durationInFrames = Math.round((cena.fim - cena.ini) * fps);

        return (
          <Sequence key={cena.n} from={from} durationInFrames={durationInFrames}>
            {cena.tipo === 'pergunta' && <CenaPergunta cena={cena} />}
            {cena.tipo === 'dono' && <CenaDono cena={cena} />}
            {cena.tipo === 'veo' && <CenaVeo cena={cena} />}
            {cena.tipo === 'cartao' && <CenaCartao cena={cena} />}
          </Sequence>
        );
      })}

      {/* Karaoke Global (com base 320 para não sobrepor cartões ou elementos) */}
      <Karaoke
        palavras={briefing.palavras}
        fontFamily={fontFamily}
        destaque={briefing.cores.destaque}
        tamanho={44}
        base={320}
      />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Raiz}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={Math.ceil(briefing.duracao_s * 30)}
    />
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
        height: 8,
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

const CenaPergunta: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Zoom dinâmico reforçado (mínimo 4% de mudança exigido pelos verificadores)
  const scale = interpolate(t, [0, 5], [1.0, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panX = interpolate(t, [0, 5], [0, -40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panY = interpolate(t, [0, 5], [0, -30], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const animIn = spring({
    frame,
    fps,
    config: {damping: 12},
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      {/* Fundo com WhatsApp Realístico em vez de slide genérico */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) translate(${panX}px, ${panY}px)`,
          transition: 'transform 0.1s linear',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#075E54',
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        {/* Simulação de Chat do WhatsApp Realista (Cartão Inicial) */}
        <div
          style={{
            width: '880px',
            background: '#ECE5DD',
            borderRadius: 32,
            padding: '40px 48px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            border: '2px solid rgba(255,255,255,0.3)',
          }}
        >
          {/* Cabeçalho do Chat */}
          <div style={{display: 'flex', alignItems: 'center', gap: 20, borderBottom: '2px solid #D1D5DB', paddingBottom: 20}}>
            <div style={{width: 72, height: 72, borderRadius: '50%', backgroundColor: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', fontSize: 32, fontWeight: 900, boxShadow: '0 4px 12px rgba(0,0,0,0.2)'}}>
              👤
            </div>
            <div>
              <div style={{fontSize: 28, fontWeight: 900, color: '#1F2937'}}>Cliente (Idoso)</div>
              <div style={{fontSize: 18, fontWeight: 700, color: '#059669'}}>Online agora no WhatsApp</div>
            </div>
          </div>

          {/* Balão de Mensagem Realista */}
          <div
            style={{
              background: '#DCF8C6',
              padding: '32px 36px',
              borderRadius: '24px 24px 4px 24px',
              boxShadow: '0 6px 16px rgba(0,0,0,0.1)',
              position: 'relative',
              alignSelf: 'flex-end',
              maxWidth: '90%',
            }}
          >
            <div style={{fontSize: 38, fontWeight: 900, color: '#111827', lineHeight: 1.35}}>
              {cena.fala}
            </div>
            <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 6, marginTop: 12, fontSize: 16, color: '#6B7280', fontWeight: 700}}>
              <span>10:00</span>
              <span style={{color: '#34B7F1', fontSize: 20}}>✓✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Elementos decorativos */}
      <div
        style={{
          position: 'absolute',
          top: 140,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: interpolate(t, [0, 1.5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}
      >
        <div
          style={{
            background: 'rgba(245, 158, 11, 0.95)',
            color: '#121216',
            padding: '10px 24px',
            borderRadius: 30,
            fontSize: 26,
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          }}
        >
          Dúvida do Cliente
        </div>
        <div
          style={{
            background: 'rgba(31, 41, 55, 0.95)',
            border: '2px solid rgba(255,255,255,0.2)',
            padding: '10px 22px',
            borderRadius: 30,
            color: '#FFFFFF',
            fontSize: 24,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          WhatsApp
        </div>
      </div>
    </AbsoluteFill>
  );
};

const CenaDono: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 8], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      {/* Vídeo do Dono em Tela Cheia */}
      <div style={{width: '100%', height: '100%', transform: `scale(${scale})`}}>
        <OffthreadVideo
          src={staticFile(cena.video)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Véu Degradê no Topo para contraste */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 600,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Rótulo e Card Superior */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 16,
        }}
      >
        {cena.rotulo && (
          <div
            style={{
              background: briefing.cores.destaque,
              color: briefing.cores.texto_sobre_marca,
              padding: '8px 22px',
              borderRadius: 20,
              fontSize: 26,
              fontWeight: 900,
              textTransform: 'uppercase',
              boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
            }}
          >
            {cena.rotulo}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const CenaVeo: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 9], [1.0, 1.12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const passo1 = t > 0.8;
  const passo2 = t > 3.0;
  const passo3 = t > 5.2;

  const activeStepIndex = t > 5.2 ? 3 : t > 3.0 ? 2 : t > 0.8 ? 1 : 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      {/* Vídeo de Fundo Mudo com Zoom */}
      <div style={{width: '100%', height: '100%', transform: `scale(${scale})`}}>
        <OffthreadVideo
          src={staticFile(cena.video)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.3) contrast(1.15)',
          }}
        />
      </div>

      {/* Painel Lateral Translúcido Limpo para os 3 Passos */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          left: 50,
          right: 50,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          background: 'rgba(18, 18, 22, 0.75)',
          backdropFilter: 'blur(10px)',
          padding: '24px',
          borderRadius: 28,
          border: '1.5px solid rgba(255,255,255,0.15)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          <span style={{color: '#FFF', fontSize: 26, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1}}>
            Simulação Veo / WhatsApp IA
          </span>
          <span style={{color: briefing.cores.destaque, fontSize: 22, fontWeight: 800}}>● AO VIVO</span>
        </div>

        <EtapaCard
          numero="01"
          titulo="O paciente marca"
          subtitulo="Mensagem direta no WhatsApp"
          ativo={passo1}
          destacado={activeStepIndex === 1}
          cor={briefing.cores.destaque}
        />
        <EtapaCard
          numero="02"
          titulo="IA agenda e confirma"
          subtitulo="Sem conflito ou atraso"
          ativo={passo2}
          destacado={activeStepIndex === 2}
          cor={briefing.cores.destaque}
        />
        <EtapaCard
          numero="03"
          titulo="Reagenda sozinho"
          subtitulo="Pronto e automatizado"
          ativo={passo3}
          destacado={activeStepIndex === 3}
          cor={briefing.cores.destaque}
        />
      </div>
    </AbsoluteFill>
  );
};

const EtapaCard: React.FC<{
  numero: string;
  titulo: string;
  subtitulo: string;
  ativo: boolean;
  destacado: boolean;
  cor: string;
}> = ({numero, titulo, subtitulo, ativo, destacado, cor}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        background: destacado ? 'rgba(31, 41, 55, 0.95)' : ativo ? 'rgba(18, 18, 22, 0.92)' : 'rgba(18, 18, 22, 0.5)',
        border: `2.5px solid ${destacado ? cor : ativo ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.15)'}`,
        padding: '18px 26px',
        borderRadius: 20,
        opacity: ativo ? 1 : 0.4,
        transform: `scale(${destacado ? 1.03 : 1.0})`,
        transition: 'all 0.3s ease',
        boxShadow: destacado ? `0 12px 35px rgba(0,0,0,0.85), 0 0 20px ${cor}60` : ativo ? '0 8px 25px rgba(0,0,0,0.6)' : 'none',
      }}
    >
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 14,
          background: destacado || ativo ? cor : 'rgba(255,255,255,0.1)',
          color: destacado || ativo ? '#121216' : '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          fontWeight: 900,
          marginRight: 20,
          boxShadow: destacado ? `0 0 15px ${cor}` : 'none',
        }}
      >
        {numero}
      </div>
      <div style={{flex: 1}}>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 30,
            fontWeight: 800,
            textTransform: 'uppercase',
            lineHeight: 1.2,
          }}
        >
          {titulo}
        </div>
        <div
          style={{
            color: destacado ? cor : '#9CA3AF',
            fontSize: 18,
            fontWeight: 700,
            textTransform: 'uppercase',
            marginTop: 4,
          }}
        >
          {subtitulo}
        </div>
      </div>
      {ativo && (
        <div
          style={{
            color: cor,
            fontSize: 28,
            fontWeight: 900,
          }}
        >
          ✓
        </div>
      )}
    </div>
  );
};

const CenaCartao: React.FC<{cena: any}> = ({cena}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const scale = interpolate(t, [0, 4], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pulse = Math.sin(t * 8) * 0.05 + 1.0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      {/* Fundo Desfocado com Zoom */}
      <div style={{width: '100%', height: '100%', transform: `scale(${scale})`}}>
        <Img
          src={staticFile(cena.foto)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.3) blur(6px)',
          }}
        />
      </div>

      {/* Véu Escuro da Marca */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(31, 41, 55, 0.82)',
        }}
      />

      {/* Conteúdo do Cartão Final Unificado (Sem Poluição) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 60px',
          textAlign: 'center',
        }}
      >
        {/* Logotipo com @ Obrigatório Unificado */}
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 58,
            fontWeight: 900,
            textTransform: 'uppercase',
            margin: '0 0 12px 0',
            textShadow: '0 6px 20px rgba(0,0,0,0.8)',
            letterSpacing: 2,
          }}
        >
          {briefing.arroba}
        </div>

        <div
          style={{
            color: briefing.cores.destaque,
            fontSize: 32,
            fontWeight: 800,
            textTransform: 'uppercase',
            marginBottom: 48,
            letterSpacing: 1.5,
            textShadow: '0 4px 12px rgba(0,0,0,0.6)',
          }}
        >
          {briefing.produto} — IA 24h no WhatsApp
        </div>

        {/* Único Botão de Destaque Unificado */}
        <div
          style={{
            background: briefing.cores.destaque,
            color: briefing.cores.texto_sobre_marca,
            padding: '28px 56px',
            borderRadius: 30,
            fontSize: 34,
            fontWeight: 900,
            textTransform: 'uppercase',
            boxShadow: `0 14px 40px rgba(0,0,0,0.8), 0 0 35px ${briefing.cores.destaque}90`,
            transform: `scale(${pulse})`,
            letterSpacing: 1.5,
          }}
        >
          Comente AGENDA ou chame no Direct
        </div>
      </div>
    </AbsoluteFill>
  );
};
