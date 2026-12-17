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
import {Karaoke, PalavraK} from '../../lib/karaoke';
import briefing from '../../../trabalhos/inovareagenda_20261213_144834/public/briefing.json';

const {fontFamily} = loadFont('normal', {
  weights: ['500', '700', '800', '900'],
  subsets: ['latin'],
});

const FPS = 30;
const DURACAO_FRAMES = Math.ceil(briefing.duracao_s * FPS);

const COR = {
  marca: briefing.cores.marca,
  fundo: briefing.cores.fundo_escuro,
  textoMarca: briefing.cores.texto_sobre_marca,
  branco: '#FFFFFF',
  cinza: '#E5E7EB',
  alerta: '#EF4444',
  verde: '#22C55E',
};

const PALAVRAS_KARAOKE: PalavraK[] = briefing.palavras
  .filter((w) => w.cena < 4)
  .map((w, idx, arr) => ({
    p: w.p,
    ini: w.ini,
    fim: w.fim,
    quebraAntes: idx > 0 && w.cena !== arr[idx - 1].cena,
  }));

const BarraProgresso: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [0, DURACAO_FRAMES], [0, 100], {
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
        backgroundColor: 'rgba(255,255,255,0.2)',
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          backgroundColor: COR.marca,
          borderRadius: 99,
        }}
      />
    </div>
  );
};

const Cena0Pergunta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const bgScale = interpolate(frame, [0, 149], [1.0, 1.15], {extrapolateRight: 'clamp'});
  const bgX = interpolate(frame, [0, 149], [0, -28], {extrapolateRight: 'clamp'});

  const s1 = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  const s2 = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 13, stiffness: 170}});
  const s3 = spring({frame: Math.max(0, frame - 38), fps, config: {damping: 14, stiffness: 150}});
  const sCard = spring({frame: Math.max(0, frame - 54), fps, config: {damping: 14, stiffness: 140}});
  const sBadge = spring({frame: Math.max(0, frame - 76), fps, config: {damping: 13, stiffness: 150}});

  const pulse = 1 + Math.sin(frame * 0.22) * 0.035;
  const exitX = interpolate(frame, [136, 149], [0, -1080], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{transform: `translateX(${exitX}px)`, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_0.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.84) 0%, rgba(31,41,55,0.72) 50%, rgba(17,24,39,0.92) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          fontFamily,
        }}
      >
        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.08,
            textWrap: 'balance',
            opacity: s1,
            transform: `translateY(${(1 - s1) * 32}px)`,
          }}
        >
          E se{' '}
          <span
            style={{
              display: 'inline-block',
              backgroundColor: COR.marca,
              color: COR.textoMarca,
              padding: '4px 18px',
              borderRadius: 16,
              transform: `scale(${0.85 + s2 * 0.15})`,
            }}
          >
            DOIS CLIENTES
          </span>
        </div>

        <div
          style={{
            fontSize: 62,
            fontWeight: 800,
            color: COR.branco,
            lineHeight: 1.12,
            textWrap: 'balance',
            opacity: s3,
            transform: `translateY(${(1 - s3) * 28}px)`,
          }}
        >
          pedirem o mesmo horário ao mesmo tempo?
        </div>

        <div
          style={{
            marginTop: 28,
            backgroundColor: 'rgba(17, 24, 39, 0.92)',
            border: `3px solid ${COR.marca}`,
            borderRadius: 28,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            opacity: sCard,
            transform: `scale(${0.92 + sCard * 0.08})`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontSize: 34, fontWeight: 800, color: COR.marca}}>HORÁRIO 15:00</span>
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: COR.branco,
                backgroundColor: COR.alerta,
                padding: '6px 18px',
                borderRadius: 99,
                transform: `scale(${pulse})`,
              }}
            >
              2 PEDIDOS
            </span>
          </div>

          <div style={{display: 'flex', gap: 16}}>
            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(255,255,255,0.08)',
                borderRadius: 18,
                padding: '16px 20px',
                fontSize: 32,
                fontWeight: 700,
                color: COR.branco,
              }}
            >
              Cliente 1 • 15:00
            </div>
            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(239,68,68,0.22)',
                border: `2px solid ${COR.alerta}`,
                borderRadius: 18,
                padding: '16px 20px',
                fontSize: 32,
                fontWeight: 700,
                color: COR.branco,
              }}
            >
              Cliente 2 • 15:00
            </div>
          </div>
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            marginTop: 8,
            backgroundColor: COR.marca,
            color: COR.textoMarca,
            padding: '12px 26px',
            borderRadius: 99,
            fontSize: 34,
            fontWeight: 900,
            opacity: t >= 2.5 ? sBadge : 0,
            transform: `translateY(${(1 - sBadge) * 20}px)`,
          }}
        >
          {briefing.gancho_tela}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena1Problema: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 4.6 + frame / fps;

  const enterX = interpolate(frame, [0, 11], [1080, 0], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 221], [1.0, 1.16], {extrapolateRight: 'clamp'});
  const bgX = interpolate(frame, [0, 221], [-20, 24], {extrapolateRight: 'clamp'});

  const sTop = spring({frame, fps, config: {damping: 15, stiffness: 150}});
  const sP1 = spring({frame: Math.max(0, Math.round((tAbs - 5.95) * fps)), fps, config: {damping: 14, stiffness: 160}});
  const sP2 = spring({frame: Math.max(0, Math.round((tAbs - 6.8) * fps)), fps, config: {damping: 14, stiffness: 160}});
  const sConf = spring({frame: Math.max(0, Math.round((tAbs - 9.0) * fps)), fps, config: {damping: 12, stiffness: 180}});

  const shake = tAbs >= 9.0 ? Math.sin(frame * 0.9) * 5 * Math.max(0, 1 - (tAbs - 9.0) * 0.6) : 0;
  const sweepX = interpolate(frame % 75, [0, 74], [-200, 1100]);

  return (
    <AbsoluteFill style={{transform: `translateX(${enterX}px)`, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_1.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateX(${bgX}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.88) 0%, rgba(31,41,55,0.78) 55%, rgba(17,24,39,0.94) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 205,
          left: 60,
          right: 60,
          fontFamily,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          opacity: sTop,
          transform: `translateY(${(1 - sTop) * 24}px)`,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: COR.marca,
            color: COR.textoMarca,
            fontSize: 32,
            fontWeight: 900,
            padding: '8px 22px',
            borderRadius: 99,
            textTransform: 'uppercase',
          }}
        >
          O problema
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.1,
            textWrap: 'balance',
          }}
        >
          Dois pacientes no mesmo horário
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 60,
          right: 60,
          backgroundColor: 'rgba(17,24,39,0.92)',
          borderRadius: 32,
          border: `2px solid ${tAbs >= 9.0 ? COR.alerta : 'rgba(255,255,255,0.18)'}`,
          padding: 32,
          fontFamily,
          overflow: 'hidden',
          transform: `translateX(${shake}px)`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: sweepX,
            width: 140,
            background: 'linear-gradient(90deg, transparent, rgba(245,158,11,0.16), transparent)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
            paddingBottom: 18,
            borderBottom: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <span style={{fontSize: 36, fontWeight: 800, color: COR.branco}}>Agenda da Clínica</span>
          <span style={{fontSize: 34, fontWeight: 900, color: COR.marca}}>15:00</span>
        </div>

        <div style={{display: 'flex', gap: 20}}>
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(255,255,255,0.09)',
              borderRadius: 22,
              padding: 24,
              opacity: tAbs >= 5.95 ? sP1 : 0.15,
              transform: `translateY(${(1 - sP1) * 30}px)`,
            }}
          >
            <div style={{fontSize: 32, fontWeight: 800, color: COR.marca}}>Paciente A</div>
            <div style={{fontSize: 34, fontWeight: 700, color: COR.branco, marginTop: 10}}>
              Pediu às 15:00
            </div>
          </div>

          <div
            style={{
              width: 4,
              backgroundColor: tAbs >= 9.0 ? COR.alerta : COR.marca,
              borderRadius: 4,
            }}
          />

          <div
            style={{
              flex: 1,
              backgroundColor: tAbs >= 9.0 ? 'rgba(239,68,68,0.22)' : 'rgba(255,255,255,0.09)',
              borderRadius: 22,
              padding: 24,
              opacity: tAbs >= 6.8 ? sP2 : 0.15,
              transform: `translateY(${(1 - sP2) * 30}px)`,
            }}
          >
            <div style={{fontSize: 32, fontWeight: 800, color: tAbs >= 9.0 ? '#FCA5A5' : COR.marca}}>
              Paciente B
            </div>
            <div style={{fontSize: 34, fontWeight: 700, color: COR.branco, marginTop: 10}}>
              Pediu às 15:00
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 26,
            backgroundColor: COR.alerta,
            color: COR.branco,
            borderRadius: 20,
            padding: '18px 24px',
            fontSize: 36,
            fontWeight: 900,
            textAlign: 'center',
            opacity: tAbs >= 9.0 ? sConf : 0,
            transform: `scale(${0.9 + sConf * 0.1})`,
          }}
        >
          Conflito: duplo agendamento na recepção
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MENSAGENS_TEMPO = [12.15, 13.6, 14.95, 16.4, 17.55, 18.6];

const Cena2Conversa: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 11.61 + frame / fps;

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 257], [1.02, 1.16], {extrapolateRight: 'clamp'});
  const rotY = interpolate(frame, [0, 257], [-14, 5], {extrapolateRight: 'clamp'});

  const msgs = briefing.cenas[2].conversa || [];
  const visiveis = msgs.filter((_, idx) => tAbs >= MENSAGENS_TEMPO[idx]);
  const digitando =
    (tAbs >= 12.95 && tAbs < 13.6) ||
    (tAbs >= 15.7 && tAbs < 16.4) ||
    (tAbs >= 18.1 && tAbs < 18.6);

  const scrollY = interpolate(tAbs, [16.2, 18.7], [0, -230], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const confirmado = tAbs >= 16.45;
  const sConf = spring({
    frame: Math.max(0, Math.round((tAbs - 16.45) * fps)),
    fps,
    config: {damping: 12, stiffness: 160},
  });

  return (
    <AbsoluteFill style={{opacity: enterOpacity, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_2.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(8px)',
          transform: `scale(${bgScale})`,
        }}
      />
      <AbsoluteFill style={{backgroundColor: 'rgba(17, 24, 39, 0.84)'}} />

      <div
        style={{
          position: 'absolute',
          top: 195,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily,
        }}
      >
        <div
          style={{
            backgroundColor: COR.marca,
            color: COR.textoMarca,
            fontSize: 32,
            fontWeight: 900,
            padding: '8px 22px',
            borderRadius: 99,
            textTransform: 'uppercase',
          }}
        >
          Como funciona
        </div>
        {confirmado && (
          <div
            style={{
              backgroundColor: COR.verde,
              color: '#052E16',
              fontSize: 32,
              fontWeight: 900,
              padding: '8px 22px',
              borderRadius: 99,
              transform: `scale(${0.85 + sConf * 0.15})`,
            }}
          >
            ✓ 15h confirmado
          </div>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          top: 290,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          perspective: 1200,
          fontFamily,
        }}
      >
        <div
          style={{
            width: 880,
            height: 980,
            backgroundColor: '#0F172A',
            borderRadius: 46,
            border: `4px solid ${COR.marca}`,
            boxShadow: '0 30px 70px rgba(0,0,0,0.75)',
            transform: `rotateY(${rotY}deg)`,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              backgroundColor: COR.fundo,
              padding: '22px 28px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid rgba(255,255,255,0.12)',
            }}
          >
            <div>
              <div style={{fontSize: 36, fontWeight: 900, color: COR.branco}}>Agenda IA</div>
              <div style={{fontSize: 32, fontWeight: 600, color: COR.marca}}>WhatsApp • Online</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.14)',
                color: COR.cinza,
                fontSize: 32,
                fontWeight: 700,
                padding: '6px 18px',
                borderRadius: 14,
              }}
            >
              Simulação
            </div>
          </div>

          <div style={{flex: 1, padding: 26, overflow: 'hidden', position: 'relative'}}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                transform: `translateY(${scrollY}px)`,
              }}
            >
              {visiveis.map((m, idx) => {
                const isEmp = m.de === 'empresa';
                const fMsg = Math.max(0, Math.round((tAbs - MENSAGENS_TEMPO[idx]) * fps));
                const sp = spring({frame: fMsg, fps, config: {damping: 14, stiffness: 180}});
                return (
                  <div
                    key={idx}
                    style={{
                      alignSelf: isEmp ? 'flex-end' : 'flex-start',
                      maxWidth: '84%',
                      backgroundColor: isEmp ? COR.marca : '#1E293B',
                      color: isEmp ? COR.textoMarca : COR.branco,
                      padding: '18px 24px',
                      borderRadius: 24,
                      borderBottomRightRadius: isEmp ? 6 : 24,
                      borderBottomLeftRadius: isEmp ? 24 : 6,
                      fontSize: 33,
                      fontWeight: isEmp ? 800 : 700,
                      lineHeight: 1.25,
                      opacity: sp,
                      transform: `translateY(${(1 - sp) * 20}px)`,
                    }}
                  >
                    {m.texto}
                  </div>
                );
              })}

              {digitando && (
                <div
                  style={{
                    alignSelf: 'flex-end',
                    backgroundColor: 'rgba(245,158,11,0.22)',
                    border: `2px solid ${COR.marca}`,
                    color: COR.marca,
                    padding: '12px 24px',
                    borderRadius: 20,
                    fontSize: 32,
                    fontWeight: 800,
                  }}
                >
                  digitando...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Cena3Resultado: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 19.81 + frame / fps;

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const bgScale = interpolate(frame, [0, 252], [1.04, 1.18], {extrapolateRight: 'clamp'});
  const bgY = interpolate(frame, [0, 252], [0, -32], {extrapolateRight: 'clamp'});

  const itens = [
    {titulo: 'Agenda organizada', ini: 21.23},
    {titulo: 'Sem duplo agendamento', ini: 22.35},
    {titulo: 'Atendimento 24 horas', ini: 25.76},
  ];

  return (
    <AbsoluteFill style={{opacity: enterOpacity, overflow: 'hidden'}}>
      <Img
        src={staticFile('img_3.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${bgScale}) translateY(${bgY}px)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(17,24,39,0.88) 0%, rgba(31,41,55,0.82) 55%, rgba(17,24,39,0.95) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 205,
          left: 60,
          right: 60,
          fontFamily,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: COR.marca,
            color: COR.textoMarca,
            fontSize: 32,
            fontWeight: 900,
            padding: '8px 22px',
            borderRadius: 99,
            textTransform: 'uppercase',
          }}
        >
          O resultado
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.1,
            textWrap: 'balance',
          }}
        >
          Agenda organizada com IA
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 470,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          fontFamily,
        }}
      >
        {itens.map((item, idx) => {
          const ativo = tAbs >= item.ini;
          const sp = spring({
            frame: Math.max(0, Math.round((tAbs - item.ini) * fps)),
            fps,
            config: {damping: 13, stiffness: 160},
          });
          const pulse = ativo ? 1 + Math.sin((frame + idx * 14) * 0.14) * 0.02 : 1;

          return (
            <div
              key={idx}
              style={{
                backgroundColor: ativo ? 'rgba(17,24,39,0.94)' : 'rgba(17,24,39,0.6)',
                border: `3px solid ${ativo ? COR.marca : 'rgba(255,255,255,0.16)'}`,
                borderRadius: 28,
                padding: '32px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                transform: `scale(${ativo ? (0.94 + sp * 0.06) * pulse : 0.96})`,
                opacity: ativo ? 1 : 0.45,
                boxShadow: ativo ? '0 18px 44px rgba(0,0,0,0.55)' : 'none',
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 99,
                  backgroundColor: ativo ? COR.marca : 'rgba(255,255,255,0.12)',
                  color: ativo ? COR.textoMarca : COR.cinza,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 40,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {ativo ? '✓' : idx + 1}
              </div>
              <div
                style={{
                  fontSize: 42,
                  fontWeight: 800,
                  color: COR.branco,
                  lineHeight: 1.15,
                }}
              >
                {item.titulo}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Cena4Cartao: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 14, stiffness: 140}});
  const bgScale = interpolate(frame, [0, 119], [1.0, 1.16], {extrapolateRight: 'clamp'});
  const floatY = Math.sin(frame * 0.14) * 10;
  const btnPulse = 1 + Math.sin(frame * 0.24) * 0.045;
  const shineX = interpolate(frame % 48, [0, 47], [-260, 820]);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img
        src={staticFile('img_4.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(12px)',
          transform: `scale(${bgScale})`,
        }}
      />
      <AbsoluteFill style={{backgroundColor: 'rgba(17, 24, 39, 0.88)'}} />

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 780,
          height: 780,
          borderRadius: '50%',
          border: '3px solid rgba(245, 158, 11, 0.22)',
          transform: `translate(-50%, -50%) scale(${0.92 + Math.sin(frame * 0.08) * 0.08})`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 380,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 36,
          fontFamily,
          opacity: enter,
          transform: `scale(${0.92 + enter * 0.08})`,
        }}
      >
        <div
          style={{
            width: 130,
            height: 130,
            borderRadius: 34,
            backgroundColor: COR.marca,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateY(${floatY}px)`,
            boxShadow: '0 20px 50px rgba(245,158,11,0.35)',
          }}
        >
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="17" rx="3" stroke="#121216" strokeWidth="2.4" />
            <path d="M8 2v4M16 2v4M3 10h18" stroke="#121216" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M8.5 15l2.5 2.5 4.5-4.5" stroke="#121216" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{fontSize: 72, fontWeight: 900, color: COR.branco, lineHeight: 1.05}}>
          {briefing.marca}
        </div>

        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: COR.cinza,
            lineHeight: 1.25,
            maxWidth: 840,
            textWrap: 'balance',
          }}
        >
          Agendamentos automáticos 24h no WhatsApp
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: COR.marca,
            color: COR.textoMarca,
            fontSize: 44,
            fontWeight: 900,
            padding: '28px 64px',
            borderRadius: 99,
            textTransform: 'uppercase',
            transform: `scale(${btnPulse})`,
            boxShadow: '0 20px 50px rgba(245,158,11,0.45)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: shineX,
              width: 140,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
              transform: 'skewX(-20deg)',
            }}
          />
          {briefing.convite}
        </div>

        <div style={{fontSize: 40, fontWeight: 800, color: COR.marca}}>
          {briefing.arroba}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoPrincipal: React.FC = () => {
  const frame = useCurrentFrame();
  const trilhaVol = interpolate(
    frame,
    [0, 15, DURACAO_FRAMES - 25, DURACAO_FRAMES],
    [0, 0.11, 0.11, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
  );

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundo}}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} volume={trilhaVol} />

      <Sequence from={0} durationInFrames={149}>
        <Cena0Pergunta />
      </Sequence>

      <Sequence from={138} durationInFrames={221}>
        <Cena1Problema />
      </Sequence>

      <Sequence from={348} durationInFrames={257}>
        <Cena2Conversa />
      </Sequence>

      <Sequence from={594} durationInFrames={252}>
        <Cena3Resultado />
      </Sequence>

      <Sequence from={835} durationInFrames={DURACAO_FRAMES - 835}>
        <Cena4Cartao />
      </Sequence>

      <BarraProgresso />

      <Karaoke
        palavras={PALAVRAS_KARAOKE}
        fontFamily={fontFamily}
        destaque={COR.marca}
        textoDestaque={COR.textoMarca}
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
      component={VideoPrincipal}
      fps={FPS}
      width={1080}
      height={1920}
      durationInFrames={DURACAO_FRAMES}
    />
  );
};
