import {AbsoluteFill, Video, Img, Audio, interpolate, useCurrentFrame, useVideoConfig, Sequence, spring, Easing} from 'remotion';

// Import assets from the public folder of the specific job
import dono1 from '../../../trabalhos/inovarecrm_20261226_154517/public/dono_1.mp4';
import dono2 from '../../../trabalhos/inovarecrm_20261226_154517/public/dono_2.mp4';
import dono3 from '../../../trabalhos/inovarecrm_20261226_154517/public/dono_3.mp4';
import img0 from '../../../trabalhos/inovarecrm_20261226_154517/public/img_0.jpg';
import img4 from '../../../trabalhos/inovarecrm_20261226_154517/public/img_4.jpg';
import narracao from '../../../trabalhos/inovarecrm_20261226_154517/public/narracao.mp3';
import trilha from '../../../trabalhos/inovarecrm_20261226_154517/public/trilha.mp3';

export const Raiz = () => {
    const {fps} = useVideoConfig();

    return (
        <AbsoluteFill style={{backgroundColor: '#0F172A'}}>
            <Audio src={trilha} volume={0.15} />
            <Audio src={narracao} />

            <Sequence from={0} durationInFrames={32.09 * fps}>
                <VideoContent />
            </Sequence>
        </AbsoluteFill>
    );
};

const VideoContent = () => {
    const frame = useCurrentFrame();
    const {fps} = useVideoConfig();

    // Scene definitions
    const scenes = [
        { ini: 0.0, fim: 5.22, src: img0, type: 'img', rotulo: null, fala: "Como centralizar os dados do cliente que hoje ficam espalhados?" },
        { ini: 4.87, fim: 12.98, src: dono1, type: 'video', rotulo: "O problema", fala: "Eu perdia muito tempo procurando dados de clientes em blocos de notas e planilhas esquecidas." },
        { ini: 12.63, fim: 20.74, src: dono2, type: 'video', rotulo: "Como funciona", fala: "No CRM Chatwoot IA, centralizo todo o histórico e os chamados vinculados ao perfil do cliente." },
        { ini: 20.39, fim: 28.5, src: dono3, type: 'video', rotulo: "O resultado", fala: "Hoje minha gestão é unificada, com cada atendimento e ticket no lugar certo, sem perder informação." },
        { ini: 28.15, fim: 32.09, src: img4, type: 'img', rotulo: null, fala: "Chame a gente no direct." },
    ];

    return (
        <AbsoluteFill>
            {scenes.map((scene, i) => (
                <Sequence key={i} from={scene.ini * fps} durationInFrames={(scene.fim - scene.ini) * fps}>
                    <SceneTransition frame={frame - scene.ini * fps} duration={fps * 0.5}>
                        {scene.type === 'video' ? (
                            <Video src={scene.src} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                        ) : (
                            <Img src={scene.src} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                        )}
                        {scene.rotulo && <LowerThird text={scene.rotulo} />}
                        <CaptionText text={scene.fala} />
                    </SceneTransition>
                </Sequence>
            ))}
        </AbsoluteFill>
    );
};

const LowerThird = ({text}: {text: string}) => (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'flex-start', padding: '40px'}}>
        <div style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#FFFFFF',
            backgroundColor: '#0284C7',
            padding: '10px 30px',
            borderRadius: '50px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
        }}>
            {text}
        </div>
    </AbsoluteFill>
);

const CaptionText = ({text}: {text: string}) => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', padding: '40px'}}>
            <div style={{
                fontSize: '40px',
                fontWeight: '800',
                color: '#FFFFFF',
                textAlign: 'center',
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                padding: '20px',
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderRadius: '15px'
            }}>
                {text}
            </div>
        </AbsoluteFill>
    );
};

const SceneTransition = ({children, frame, duration}: {children: React.ReactNode, frame: number, duration: number}) => {
    const opacity = interpolate(frame, [0, duration], [0, 1], {extrapolateRight: 'clamp'});
    const scale = interpolate(frame, [0, duration], [1.1, 1], {extrapolateRight: 'clamp'});

    return (
        <div style={{opacity, transform: `scale(${scale})`, width: '100%', height: '100%'}}>
            {children}
        </div>
    );
};
