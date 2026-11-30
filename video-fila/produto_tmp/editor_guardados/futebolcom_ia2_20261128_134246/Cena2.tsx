import React from 'react';
import {
  Img,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CORES, fontFamily} from './shared';

export const Cena2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Transição de entrada suave
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Enquadramento dinâmico do apresentador à esquerda:
  // Scale 1.46 com origin em '96% 40%' mantém o fundo 100% preenchido sem nenhuma faixa escura na borda direita,
  // enquanto desloca o apresentador amplamente para a esquerda, garantindo mais de 120px de respiro livre da cabeça/orelha.
  const videoScale = interpolate(frame, [0, 210], [1.44, 1.48], {
    extrapolateRight: 'clamp',
  });

  // Entrada do Badge da Etapa 2
  const stepSpring = spring({
    frame: frame - 4,
    fps,
    config: {damping: 14, stiffness: 140},
  });

  // Entrada suave com slide do Mockup do Smartphone (frame 38: "abre o cardápio com fotos no celular")
  const phoneSpring = spring({
    frame: frame - 38,
    fps,
    config: {damping: 14, stiffness: 110},
  });

  // Rolagem vertical contínua na tela do cardápio exibindo fotos apetitosas (frame 45 a 115)
  const menuScrollY = interpolate(frame, [48, 115], [0, -170], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transição da tela do celular para a simulação WhatsApp (a partir do frame 115: "e pede direto pelo WhatsApp")
  const isWhatsAppPhase = frame >= 115;
  const whatsappSpring = spring({
    frame: frame - 115,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  // Entrada da resposta da confirmação no WhatsApp (frame 145)
  const replySpring = spring({
    frame: frame - 145,
    fps,
    config: {damping: 13, stiffness: 130},
  });

  const pulse = Math.sin(frame * 0.18) * 0.03 + 1;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        fontFamily,
        opacity: enterOpacity,
      }}
    >
      {/* Vídeo do Dono com enquadramento ampliado cobrindo 100% da largura sem faixas escuras nas bordas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${videoScale})`,
          transformOrigin: '96% 40%',
        }}
      >
        <OffthreadVideo
          src={staticFile('dono_2.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Vinheta escura no topo (y 0 a 380) para garantir leitura cristalina dos badges */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 380,
          background:
            'linear-gradient(to bottom, rgba(15, 2, 5, 0.92) 0%, rgba(20, 3, 7, 0.65) 65%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Gradiente na base para apoiar o karaokê */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 480,
          background:
            'linear-gradient(to top, rgba(15, 2, 5, 0.92) 0%, rgba(20, 3, 7, 0.60) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Topo Seguro (y = 160): Badge da Etapa 2 */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            transform: `scale(${Math.min(stepSpring, 1)})`,
            opacity: stepSpring,
            padding: '10px 28px',
            borderRadius: 999,
            background: CORES.apoio,
            boxShadow: `0 8px 24px ${CORES.apoio}66`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: CORES.fundoEscuro,
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            2. Como Funciona
          </span>
        </div>
      </div>

      {/* Mockup 3D Lateral do Smartphone posicionado à direita (x = 645 a 1055), garantindo respiro total em relação à cabeça e ombro do apresentador */}
      {frame >= 38 && (
        <div
          style={{
            position: 'absolute',
            top: 275,
            right: 25,
            width: 410,
            height: 770,
            perspective: 1200,
            zIndex: 15,
            transform: `translateX(${(1 - Math.min(phoneSpring, 1)) * 120}px) rotateY(-8deg) scale(${Math.min(
              phoneSpring,
              1
            )})`,
            opacity: phoneSpring,
          }}
        >
          {/* Corpo do Smartphone com moldura realista */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#0B0F19',
              borderRadius: 42,
              border: '6px solid #334155',
              boxShadow: '0 25px 60px rgba(0,0,0,0.92), 0 0 30px rgba(225, 29, 72, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Notch superior */}
            <div
              style={{
                height: 32,
                background: '#020617',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 10,
                  borderRadius: 999,
                  background: '#1E293B',
                }}
              />
            </div>

            {/* CONTEÚDO DA TELA DO SMARTPHONE */}
            {!isWhatsAppPhase ? (
              /* FASE A: Cardápio com Fotos Reais e Scroll Contínuo (frames 38 a 114) */
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  overflow: 'hidden',
                  background: '#0F172A',
                }}
              >
                {/* Cabeçalho do App Cardápio */}
                <div
                  style={{
                    padding: '14px 18px',
                    background: 'linear-gradient(135deg, #1A0408 0%, #31060F 100%)',
                    borderBottom: '2px solid rgba(225, 29, 72, 0.4)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      textTransform: 'uppercase',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span>📱</span> Cardápio Digital
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 800,
                      color: CORES.apoio,
                    }}
                  >
                    Fotos no Celular
                  </div>
                </div>

                {/* Área de Scroll Contínuo */}
                <div
                  style={{
                    flex: 1,
                    overflow: 'hidden',
                    position: 'relative',
                    padding: '14px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 16,
                      transform: `translateY(${menuScrollY}px)`,
                    }}
                  >
                    {/* Item 1: Prato Feito Executivo com Foto Gastronômica Real */}
                    <div
                      style={{
                        background: 'rgba(30, 41, 59, 0.95)',
                        border: `2px solid ${CORES.marca}`,
                        borderRadius: 22,
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                        boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                      }}
                    >
                      {/* Foto Gastronômica Apetitosa Real */}
                      <div
                        style={{
                          height: 195,
                          borderRadius: 16,
                          overflow: 'hidden',
                          boxShadow: '0 6px 16px rgba(0,0,0,0.5)',
                        }}
                      >
                        <Img
                          src={staticFile('prato_executivo.jpg')}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      </div>

                      {/* Informações com tipografia grande e legível */}
                      <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                        <div
                          style={{
                            fontSize: 34,
                            fontWeight: 900,
                            color: '#FFFFFF',
                            textTransform: 'uppercase',
                            lineHeight: 1.15,
                          }}
                        >
                          Prato Feito Executivo
                        </div>
                        <div
                          style={{
                            fontSize: 32,
                            fontWeight: 800,
                            color: CORES.apoio,
                          }}
                        >
                          Almoço Completo
                        </div>
                        <div
                          style={{
                            fontSize: 32,
                            fontWeight: 600,
                            color: '#CBD5E1',
                          }}
                        >
                          Cardápio com fotos reais
                        </div>
                      </div>

                      {/* Botão de Pedido */}
                      <div
                        style={{
                          background: CORES.whatsapp,
                          borderRadius: 14,
                          padding: '10px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          boxShadow: '0 6px 18px rgba(34, 197, 94, 0.4)',
                          transform: `scale(${pulse})`,
                        }}
                      >
                        <span style={{fontSize: 26}}>💬</span>
                        <span
                          style={{
                            fontSize: 32,
                            fontWeight: 900,
                            color: '#FFFFFF',
                            textTransform: 'uppercase',
                          }}
                        >
                          Pedir no WhatsApp
                        </span>
                      </div>
                    </div>

                    {/* Item 2: Outra opção revelada pelo scroll */}
                    <div
                      style={{
                        background: 'rgba(30, 41, 59, 0.95)',
                        border: '1.5px solid rgba(255,255,255,0.15)',
                        borderRadius: 22,
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          height: 180,
                          borderRadius: 16,
                          overflow: 'hidden',
                        }}
                      >
                        <Img
                          src={staticFile('broll_comida.jpg')}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                      </div>
                      <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
                        <div
                          style={{
                            fontSize: 34,
                            fontWeight: 900,
                            color: '#FFFFFF',
                            textTransform: 'uppercase',
                          }}
                        >
                          Opções do Buffet
                        </div>
                        <div
                          style={{
                            fontSize: 32,
                            fontWeight: 700,
                            color: '#CBD5E1',
                          }}
                        >
                          Pratos do Dia Frescos
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* FASE B: Simulação WhatsApp Clara, Organizada e com Letras Grandes (frames 115 a 210) */
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  background: '#0B141B',
                  transform: `scale(${Math.min(whatsappSpring, 1)})`,
                  opacity: whatsappSpring,
                }}
              >
                {/* Barra do WhatsApp */}
                <div
                  style={{
                    padding: '14px 18px',
                    background: '#075E54',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <span style={{fontSize: 34}}>💬</span>
                  <div style={{display: 'flex', flexDirection: 'column'}}>
                    <span
                      style={{
                        fontSize: 32,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      Restaurante Oficial
                    </span>
                    <span
                      style={{
                        fontSize: 32,
                        fontWeight: 700,
                        color: '#86EFAC',
                      }}
                    >
                      Online • Pedido via WhatsApp
                    </span>
                  </div>
                </div>

                {/* Corpo do Chat */}
                <div
                  style={{
                    flex: 1,
                    padding: '20px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                    justifyContent: 'center',
                  }}
                >
                  {/* Selo Obrigatório de Simulação com destaque alto */}
                  <div
                    style={{
                      alignSelf: 'center',
                      padding: '6px 20px',
                      borderRadius: 999,
                      background: 'rgba(0,0,0,0.9)',
                      border: `2px solid ${CORES.apoio}`,
                      boxShadow: '0 4px 14px rgba(0,0,0,0.6)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 32,
                        fontWeight: 900,
                        color: CORES.apoio,
                        letterSpacing: 1.5,
                      }}
                    >
                      SIMULAÇÃO
                    </span>
                  </div>

                  {/* Mensagem 1: Cliente faz o pedido direto */}
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      maxWidth: '92%',
                      background: '#005C4B',
                      color: '#FFFFFF',
                      padding: '14px 18px',
                      borderRadius: '20px 20px 4px 20px',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 34,
                        fontWeight: 900,
                        color: '#FFFFFF',
                      }}
                    >
                      1 Prato Feito Executivo 🍛
                    </span>
                    <span
                      style={{
                        fontSize: 32,
                        fontWeight: 700,
                        color: '#D1FAE5',
                      }}
                    >
                      Pedido direto do cardápio!
                    </span>
                  </div>

                  {/* Mensagem 2: Confirmação Automática Instantânea */}
                  {frame >= 145 && (
                    <div
                      style={{
                        alignSelf: 'flex-start',
                        maxWidth: '92%',
                        background: '#202C33',
                        color: '#FFFFFF',
                        padding: '14px 18px',
                        borderRadius: '20px 20px 20px 4px',
                        borderLeft: `5px solid ${CORES.whatsapp}`,
                        boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
                        transform: `scale(${Math.min(replySpring, 1)})`,
                        opacity: replySpring,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 34,
                          fontWeight: 900,
                          color: '#FFFFFF',
                        }}
                      >
                        Pedido confirmado! ✅
                      </span>
                      <span
                        style={{
                          fontSize: 32,
                          fontWeight: 700,
                          color: '#86EFAC',
                        }}
                      >
                        Já enviado para a cozinha!
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
