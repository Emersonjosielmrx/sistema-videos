import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {COR} from './consts';

type Props = {
  fontFamily: string;
};

export const Cena3DonoResultado: React.FC<Props> = ({fontFamily}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tAbs = 22.68 + frame / fps;

  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
  const exitOpacity = interpolate(frame, [236, 245], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // Enquadramento em plano mais fechado e seguro (1.18x -> 1.25x) deslocado 110px para baixo
  // Quebra a monotonia da cena 1 e garante respiro total entre os elementos gráficos e o apresentador
  const videoScale = interpolate(frame, [0, 246], [1.18, 1.24], {extrapolateRight: 'clamp'});
  const videoY = 110;

  const headerIn = spring({frame, fps, config: {damping: 15, stiffness: 150}});

  // Entrada do card dinâmico de ticket/resolução em 'gerencio cada ticket' (25.18s)
  const isTicket = tAbs >= 25.18;
  const fTicket = Math.max(0, Math.round((tAbs - 25.18) * fps));
  const ticketPop = spring({frame: fTicket, fps, config: {damping: 12, stiffness: 180}});

  // Confirmação de operação organizada (27.94s)
  const isOrganizada = tAbs >= 27.94;
  const fOrganizada = Math.max(0, Math.round((tAbs - 27.94) * fps));
  const orgPop = spring({frame: fOrganizada, fps, config: {damping: 12, stiffness: 180}});

  return (
    <AbsoluteFill style={{backgroundColor: COR.fundoEscuro, opacity: enterOpacity * exitOpacity}}>
      <OffthreadVideo
        src={staticFile('dono_3.mp4')}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${videoScale}) translateY(${videoY}px)`,
        }}
      />

      {/* Gradiente para leitura no topo e base, rosto 100% livre */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0) 24%, rgba(15,23,42,0) 70%, rgba(15,23,42,0.70) 100%)',
        }}
      />

      {/* Cabeçalho dinâmico moderno (y=168): layout exclusivo que quebra o molde da cena 1 */}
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
          transform: `translateY(${interpolate(headerIn, [0, 1], [-20, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 24px',
            borderRadius: 999,
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            border: '1.5px solid #10B981',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.35)',
          }}
        >
          <span style={{fontFamily, fontSize: 32, fontWeight: 800, color: '#34D399', letterSpacing: 1.2}}>
            ✓ 03 · O RESULTADO
          </span>
        </div>

        <div
          style={{
            fontFamily,
            fontSize: 48,
            fontWeight: 900,
            color: COR.branco,
            lineHeight: 1.18,
            textAlign: 'center',
            textWrap: 'balance',
            textShadow: '0 4px 18px rgba(0,0,0,0.8)',
          }}
        >
          Clientes e tickets no mesmo lugar
        </div>
      </div>

      {/* Card dinâmico de ticket/resolução em 'gerencio cada ticket' (y=318 a ~398, respiro seguro de >100px até o cabelo) */}
      {isTicket && (
        <div
          style={{
            position: 'absolute',
            top: 318,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
              padding: '12px 28px',
              borderRadius: 22,
              backgroundColor: '#0B0D13',
              border: `2px solid ${isOrganizada ? '#10B981' : COR.marcaClaro}`,
              boxShadow: '0 12px 35px rgba(0,0,0,0.9)',
              transform: `scale(${interpolate(isOrganizada ? orgPop : ticketPop, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                backgroundColor: COR.sucesso,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(16, 185, 129, 0.6)',
              }}
            >
              <span style={{fontFamily, fontSize: 28, fontWeight: 900, color: COR.branco}}>✓</span>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
              <span style={{fontFamily, fontSize: 32, fontWeight: 900, color: COR.branco}}>
                {isOrganizada ? 'Operação organizada' : 'Ticket gerenciado'}
              </span>
              <span style={{fontFamily, fontSize: 32, fontWeight: 600, color: '#A7F3D0'}}>
                Atendimento centralizado
              </span>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
