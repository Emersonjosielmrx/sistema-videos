import {
	AbsoluteFill,
	Audio,
	Composition,
	OffthreadVideo,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Montserrat';
import {Karaoke} from '../../lib/karaoke';
import briefing from './briefing.json';

const {fontFamily} = loadFont();

const FPS = 30;
const DURACAO_FRAMES = Math.ceil(briefing.duracao_s * FPS);

const Cores = briefing.cores;

// Barra de progresso no topo
const BarraProgresso: React.FC = () => {
	const frame = useCurrentFrame();
	const progress = frame / DURACAO_FRAMES;
	return (
		<div
			style={{
				position: 'absolute',
				top: 0,
				left: 0,
				right: 0,
				height: 6,
				background: 'rgba(255,255,255,0.15)',
				zIndex: 999,
			}}
		>
			<div
				style={{
					width: `${progress * 100}%`,
					height: '100%',
					background: Cores.marca,
				}}
			/>
		</div>
	);
};

// Cena 0: Pergunta (0.0s - 4.55s)
const Cena0: React.FC = () => {
	const frame = useCurrentFrame();
	// Zoom mais dinâmico e elementos entrando ao longo da cena
	const zoom = interpolate(frame, [0, 136], [1, 1.2], {
		extrapolateRight: 'clamp',
	});
	const textScale = interpolate(frame, [0, 20, 136], [0.8, 1.05, 1], {
		extrapolateRight: 'clamp',
	});
	const opacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: 'clamp',
	});
	const panX = interpolate(frame, [0, 136], [-20, 20], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: Cores.fundo_escuro, overflow: 'hidden', opacity}}>
			{/* Fundo com foto, zoom e pan maior */}
			<div
				style={{
					position: 'absolute',
					inset: -60,
					transform: `scale(${zoom}) translateX(${panX}px)`,
				}}
			>
				<img
					src={staticFile('img_0.jpg')}
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						filter: 'brightness(0.35) contrast(1.15)',
					}}
					alt="Fundo"
				/>
			</div>

			{/* Vinheta escura */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background:
						'radial-gradient(circle, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.85) 90%)',
				}}
			/>

			{/* Selo / Rótulo no alto com entrada dinâmica */}
			<div
				style={{
					position: 'absolute',
					top: 180,
					left: 60,
					right: 60,
					display: 'flex',
					justifyContent: 'center',
					transform: `scale(${textScale})`,
				}}
			>
				<div
					style={{
						padding: '8px 24px',
						background: 'rgba(236, 72, 153, 0.25)',
						border: `1.5px solid ${Cores.marca}`,
						borderRadius: 30,
						fontFamily,
						fontSize: 28,
						fontWeight: 800,
						color: '#FFFFFF',
						textTransform: 'uppercase',
						letterSpacing: 2,
						boxShadow: '0 8px 25px rgba(236, 72, 153, 0.4)',
					}}
				>
					{briefing.marca}
				</div>
			</div>

			{/* Título gigante central / Pergunta com zoom in dinâmico */}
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
					transform: `scale(${textScale})`,
				}}
			>
				<h1
					style={{
						fontFamily,
						fontSize: 62,
						fontWeight: 900,
						color: '#FFFFFF',
						lineHeight: 1.15,
						textTransform: 'uppercase',
						textShadow: '0 12px 35px rgba(0,0,0,0.95)',
						margin: 0,
					}}
				>
					SÓ O INSTAGRAM <br />
					<span style={{color: Cores.marca}}>BASTA PARA VENDER</span> <br />
					O SEU PRODUTO?
				</h1>
			</div>
		</AbsoluteFill>
	);
};

// Cena 1: O Problema (4.2s - 11.07s)
const Cena1: React.FC = () => {
	const frame = useCurrentFrame();
	// Zoom e Pan muito mais fortes para garantir >4% de mudança
	const pan = interpolate(frame, [0, 206], [-50, 50], {
		extrapolateRight: 'clamp',
	});
	const zoom = interpolate(frame, [0, 206], [1.05, 1.25], {
		extrapolateRight: 'clamp',
	});
	const cardTranslateY = interpolate(frame, [0, 20], [40, 0], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: Cores.fundo_escuro, overflow: 'hidden'}}>
			{/* Fundo imagem com movimento intenso */}
			<div
				style={{
					position: 'absolute',
					inset: -60,
					transform: `translateX(${pan}px) scale(${zoom})`,
				}}
			>
				<img
					src={staticFile('img_1.jpg')}
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						filter: 'brightness(0.35)',
					}}
					alt="Problema"
				/>
			</div>

			{/* Rótulo */}
			<div
				style={{
					position: 'absolute',
					top: 180,
					left: 60,
					display: 'flex',
				}}
			>
				<div
					style={{
						padding: '8px 22px',
						background: 'rgba(255, 255, 255, 0.15)',
						border: '1px solid rgba(255, 255, 255, 0.4)',
						borderRadius: 20,
						fontFamily,
						fontSize: 26,
						fontWeight: 800,
						color: '#FFFFFF',
						textTransform: 'uppercase',
					}}
				>
					O Problema
				</div>
			</div>

			{/* Card / Mockup central simulando feed com animação */}
			<div
				style={{
					position: 'absolute',
					top: 320,
					left: 70,
					right: 70,
					background: 'rgba(24, 24, 27, 0.92)',
					border: '2px solid rgba(236, 72, 153, 0.5)',
					borderRadius: 32,
					padding: 40,
					boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
					display: 'flex',
					flexDirection: 'column',
					gap: 24,
					transform: `translateY(${cardTranslateY}px)`,
				}}
			>
				<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
					<div
						style={{
							width: 64,
							height: 64,
							borderRadius: '50%',
							background: Cores.marca,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily,
							fontSize: 28,
							fontWeight: 900,
							color: '#FFF',
						}}
					>
						IS
					</div>
					<div>
						<div
							style={{
								fontFamily,
								fontSize: 32,
								fontWeight: 800,
								color: '#FFF',
							}}
						>
							{briefing.arroba}
						</div>
						<div
							style={{
								fontFamily,
								fontSize: 24,
								fontWeight: 600,
								color: '#A1A1AA',
							}}
						>
							Feed de Produtos
						</div>
					</div>
				</div>

				<div
					style={{
						fontFamily,
						fontSize: 36,
						fontWeight: 800,
						color: '#FFFFFF',
						lineHeight: 1.3,
					}}
				>
					Público olha o feed, <br />
					<span style={{color: '#F87171'}}>sai sem decidir</span> pela compra.
				</div>

				<div
					style={{
						display: 'flex',
						gap: 12,
						background: 'rgba(248, 113, 113, 0.15)',
						border: '1px solid rgba(248, 113, 113, 0.3)',
						padding: '16px 20px',
						borderRadius: 16,
						alignItems: 'center',
					}}
				>
					<span style={{fontSize: 32}}>⚠️</span>
					<span
						style={{
							fontFamily,
							fontSize: 26,
							fontWeight: 700,
							color: '#FCA5A5',
						}}
					>
						Visitantes curiosos, vendas travadas.
					</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// Cena 2: Como Funciona / Veo (10.72s - 17.76s)
const Cena2: React.FC = () => {
	const frame = useCurrentFrame();
	// Zoom e movimento de câmera e elementos robustos (>4% mudança)
	const scale = interpolate(frame, [0, 211], [1, 1.25], {
		extrapolateRight: 'clamp',
	});
	const cardTranslateX = interpolate(frame, [0, 211], [-20, 20], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: Cores.fundo_escuro, overflow: 'hidden'}}>
			{/* Vídeo Veo de fundo com forte zoom */}
			<div
				style={{
					position: 'absolute',
					inset: -50,
					transform: `scale(${scale})`,
				}}
			>
				<OffthreadVideo
					src={staticFile('video_2.mp4')}
					muted
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						filter: 'brightness(0.35)',
					}}
				/>
			</div>

			{/* Rótulo */}
			<div
				style={{
					position: 'absolute',
					top: 180,
					left: 60,
					display: 'flex',
				}}
			>
				<div
					style={{
						padding: '8px 22px',
						background: 'rgba(236, 72, 153, 0.25)',
						border: `1px solid ${Cores.marca}`,
						borderRadius: 20,
						fontFamily,
						fontSize: 26,
						fontWeight: 800,
						color: '#FFFFFF',
						textTransform: 'uppercase',
					}}
				>
					Como Funciona
				</div>
			</div>

			{/* Mockup Landing Page Pronta + Vídeo Demo com destaque visual */}
			<div
				style={{
					position: 'absolute',
					top: 300,
					left: 70,
					right: 70,
					display: 'flex',
					flexDirection: 'column',
					gap: 24,
					transform: `translateX(${cardTranslateX}px)`,
				}}
			>
				<div
					style={{
						background: 'rgba(24, 24, 27, 0.95)',
						border: '2px solid #EC4899',
						borderRadius: 32,
						padding: 40,
						boxShadow: '0 25px 60px rgba(0,0,0,0.85)',
						display: 'flex',
						flexDirection: 'column',
						gap: 20,
					}}
				>
					<div
						style={{
							display: 'flex',
							justifyContent: 'space-between',
							alignItems: 'center',
						}}
					>
						<span
							style={{
								fontFamily,
								fontSize: 28,
								fontWeight: 900,
								color: '#FFFFFF',
								background: Cores.marca,
								padding: '6px 16px',
								borderRadius: 14,
								textTransform: 'uppercase',
							}}
						>
							Vídeo Demo
						</span>
						<span
							style={{
								fontFamily,
								fontSize: 22,
								background: 'rgba(255,255,255,0.1)',
								padding: '4px 12px',
								borderRadius: 12,
								color: '#A1A1AA',
							}}
						>
							Landing Page Pronta
						</span>
					</div>

					<div
						style={{
							fontFamily,
							fontSize: 42,
							fontWeight: 900,
							color: '#FFFFFF',
							lineHeight: 1.2,
						}}
					>
						Apresenta seu produto <br />
						<span style={{color: '#34D399'}}>e fecha a venda.</span>
					</div>

					<div
						style={{
							display: 'flex',
							gap: 16,
							marginTop: 10,
						}}
					>
						<div
							style={{
								flex: 1,
								background: 'rgba(52, 211, 153, 0.15)',
								border: '1px solid rgba(52, 211, 153, 0.3)',
								padding: '16px',
								borderRadius: 16,
								textAlign: 'center',
								fontFamily,
								fontSize: 26,
								fontWeight: 800,
								color: '#34D399',
							}}
						>
							✓ Alta Conversão
						</div>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// Cena 3: O Resultado / Dono (17.41s - 25.6s)
const Cena3: React.FC = () => {
	const frame = useCurrentFrame();
	const scaleVideo = interpolate(frame, [0, 245], [1, 1.06], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: Cores.fundo_escuro, overflow: 'hidden'}}>
			{/* Vídeo do Dono em tela cheia (rostos livres) */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					transform: `scale(${scaleVideo})`,
				}}
			>
				<OffthreadVideo
					src={staticFile('dono_3.mp4')}
					muted
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
					}}
				/>
			</div>

			{/* Véu leve para contraste na faixa superior */}
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					height: 450,
					background:
						'linear-gradient(to bottom, rgba(24,24,27,0.9), transparent)',
				}}
			/>

			{/* Rótulo e Título no alto (y 150-420, sem cobrir o rosto embaixo) */}
			<div
				style={{
					position: 'absolute',
					top: 170,
					left: 60,
					right: 60,
					display: 'flex',
					flexDirection: 'column',
					gap: 16,
					alignItems: 'flex-start',
				}}
			>
				<div
					style={{
						padding: '8px 22px',
						background: 'rgba(236, 72, 153, 0.3)',
						border: `1.5px solid ${Cores.marca}`,
						borderRadius: 20,
						fontFamily,
						fontSize: 26,
						fontWeight: 800,
						color: '#FFFFFF',
						textTransform: 'uppercase',
					}}
				>
					O Resultado
				</div>

				<div
					style={{
						fontFamily,
						fontSize: 38,
						fontWeight: 900,
						color: '#FFFFFF',
						textShadow: '0 4px 12px rgba(0,0,0,0.9)',
						lineHeight: 1.25,
					}}
				>
					Instagram traz • Página <span style={{color: Cores.marca}}>fecha a venda</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// Cena 4: Cartão Final (25.25s - 29.19s)
const Cena4: React.FC = () => {
	const frame = useCurrentFrame();
	const pulse = Math.sin(frame * 0.15) * 0.04 + 1;
	const zoomFundo = interpolate(frame, [0, 118], [1, 1.05], {
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill style={{background: Cores.fundo_escuro, overflow: 'hidden'}}>
			{/* Fundo foto com zoom e desfoque */}
			<div
				style={{
					position: 'absolute',
					inset: -30,
					transform: `scale(${zoomFundo})`,
				}}
			>
				<img
					src={staticFile('img_4.jpg')}
					style={{
						width: '100%',
						height: '100%',
						objectFit: 'cover',
						filter: 'blur(8px) brightness(0.3)',
					}}
					alt="Fundo Final"
				/>
			</div>

			{/* Véu escuro da marca */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: 'rgba(24, 24, 27, 0.85)',
				}}
			/>

			{/* Conteúdo do Cartão Final */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					padding: 60,
					textAlign: 'center',
					gap: 32,
				}}
			>
				{/* Logo / Ícone */}
				<div
					style={{
						width: 110,
						height: 110,
						borderRadius: '50%',
						background: Cores.marca,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily,
						fontSize: 44,
						fontWeight: 900,
						color: '#FFFFFF',
						boxShadow: '0 15px 40px rgba(236, 72, 153, 0.5)',
					}}
				>
					IS
				</div>

				<div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
					<h1
						style={{
							fontFamily,
							fontSize: 56,
							fontWeight: 900,
							color: '#FFFFFF',
							margin: 0,
							textTransform: 'uppercase',
							letterSpacing: 1,
						}}
					>
						{briefing.marca}
					</h1>
					<p
						style={{
							fontFamily,
							fontSize: 28,
							fontWeight: 600,
							color: '#D4D4D8',
							margin: 0,
							maxWidth: 800,
						}}
					>
						{briefing.produto}
					</p>
				</div>

				{/* @ conta */}
				<div
					style={{
						fontFamily,
						fontSize: 32,
						fontWeight: 800,
						color: Cores.marca,
					}}
				>
					{briefing.arroba}
				</div>

				{/* Botão Pulsando */}
				<div
					style={{
						marginTop: 20,
						transform: `scale(${pulse})`,
					}}
				>
					<div
						style={{
							padding: '24px 56px',
							background: Cores.marca,
							borderRadius: 36,
							fontFamily,
							fontSize: 36,
							fontWeight: 900,
							color: '#FFFFFF',
							textTransform: 'uppercase',
							boxShadow: '0 15px 40px rgba(236, 72, 153, 0.6)',
							letterSpacing: 1,
						}}
					>
						CHAME NO DIRECT
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const MainVideo: React.FC = () => {
	const cenas = briefing.cenas;

	const s0 = cenas.find((c) => c.n === 0)!;
	const s1 = cenas.find((c) => c.n === 1)!;
	const s2 = cenas.find((c) => c.n === 2)!;
	const s3 = cenas.find((c) => c.n === 3)!;
	const s4 = cenas.find((c) => c.n === 4)!;

	const f0Start = Math.round(s0.ini * FPS);
	const f0Duration = Math.round((s0.fim - s0.ini) * FPS);

	const f1Start = Math.round(s1.ini * FPS);
	const f1Duration = Math.round((s1.fim - s1.ini) * FPS);

	const f2Start = Math.round(s2.ini * FPS);
	const f2Duration = Math.round((s2.fim - s2.ini) * FPS);

	const f3Start = Math.round(s3.ini * FPS);
	const f3Duration = Math.round((s3.fim - s3.ini) * FPS);

	const f4Start = Math.round(s4.ini * FPS);
	const f4Duration = Math.round((s4.fim - s4.ini) * FPS);

	return (
		<AbsoluteFill style={{background: Cores.fundo_escuro}}>
			<Audio src={staticFile('narracao.mp3')} />
			<Audio src={staticFile('trilha.mp3')} volume={0.12} />

			<BarraProgresso />

			<Sequence from={f0Start} durationInFrames={f0Duration}>
				<Cena0 />
			</Sequence>

			<Sequence from={f1Start} durationInFrames={f1Duration}>
				<Cena1 />
			</Sequence>

			<Sequence from={f2Start} durationInFrames={f2Duration}>
				<Cena2 />
			</Sequence>

			<Sequence from={f3Start} durationInFrames={f3Duration}>
				<Cena3 />
			</Sequence>

			<Sequence from={f4Start} durationInFrames={f4Duration}>
				<Cena4 />
			</Sequence>

			<Karaoke
				palavras={briefing.palavras}
				fontFamily={fontFamily}
				destaque={Cores.marca}
				textoDestaque="#FFFFFF"
				tamanho={46}
				base={320}
			/>
		</AbsoluteFill>
	);
};

export const Raiz: React.FC = () => {
	return (
		<Composition
			id="Main"
			component={MainVideo}
			fps={FPS}
			width={1080}
			height={1920}
			durationInFrames={DURACAO_FRAMES}
		/>
	);
};
