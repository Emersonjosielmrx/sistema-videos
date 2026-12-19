import {
	AbsoluteFill,
	Audio,
	Composition,
	OffthreadVideo,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';

const { fontFamily } = loadFont('normal', {
	weights: ['400', '600', '700', '800'],
	subsets: ['latin'],
});

const COR_MARCA = '#8B5CF6';
const COR_APOIO = '#1F2937';

const BRIEFING = {
	"marca": "Inovare Clone",
	"produto": "Avatar IA",
	"arroba": "@inovareclone",
	"gancho_tela": "Avatar IA parece robô parado?",
	"duracao_s": 29.36,
	"cenas": [
		{
			"n": 0,
			"ini": 0.0,
			"fim": 4.67,
			"tipo": "pergunta",
			"fala": "Meu vídeo vai ficar parecendo um robô parado na tela?",
			"foto": "img_0.jpg"
		},
		{
			"n": 1,
			"ini": 4.32,
			"fim": 12.12,
			"tipo": "dono",
			"fala": "Eu tinha receio de que meu clone parecesse uma foto parada, sem vida, falando para o nada.",
			"video": "dono_1.mp4"
		},
		{
			"n": 2,
			"ini": 11.77,
			"fim": 19.65,
			"tipo": "conversa",
			"fala": "Na hora de gravar, o avatar muda de postura sozinho a cada vídeo, e a fala em português acompanha o movimento.",
			"foto": "img_2.jpg"
		},
		{
			"n": 3,
			"ini": 19.3,
			"fim": 25.76,
			"tipo": "imagem",
			"fala": "Hoje meus vídeos têm movimento de verdade, e quem assiste vê um rosto vivo, que é o meu.",
			"foto": "img_3.jpg"
		},
		{
			"n": 4,
			"ini": 25.41,
			"fim": 29.36,
			"tipo": "cartao",
			"fala": "Chame a gente no direct.",
			"foto": "img_4.jpg"
		}
	],
	"palavras": [
		{"p": "Meu", "ini": 0.318, "fim": 0.534, "cena": 0},
		{"p": "vídeo", "ini": 0.546, "fim": 0.871, "cena": 0},
		{"p": "vai", "ini": 0.883, "fim": 1.015, "cena": 0},
		{"p": "ficar", "ini": 1.027, "fim": 1.352, "cena": 0},
		{"p": "parecendo", "ini": 1.364, "fim": 1.869, "cena": 0},
		{"p": "um", "ini": 1.881, "fim": 1.917, "cena": 0},
		{"p": "robô", "ini": 1.929, "fim": 2.241, "cena": 0},
		{"p": "parado", "ini": 2.253, "fim": 2.65, "cena": 0},
		{"p": "na", "ini": 2.662, "fim": 2.794, "cena": 0},
		{"p": "tela", "ini": 2.806, "fim": 3.203, "cena": 0},
		{"p": "Eu", "ini": 4.316, "fim": 4.616, "cena": 1},
		{"p": "tinha", "ini": 4.616, "fim": 4.876, "cena": 1},
		{"p": "receio", "ini": 4.876, "fim": 5.496, "cena": 1},
		{"p": "de", "ini": 5.496, "fim": 5.676, "cena": 1},
		{"p": "que", "ini": 5.676, "fim": 5.816, "cena": 1},
		{"p": "meu", "ini": 5.816, "fim": 6.056, "cena": 1},
		{"p": "clone", "ini": 6.056, "fim": 6.416, "cena": 1},
		{"p": "parecesse", "ini": 6.416, "fim": 7.096, "cena": 1},
		{"p": "uma", "ini": 7.096, "fim": 7.376, "cena": 1},
		{"p": "foto", "ini": 7.376, "fim": 7.876, "cena": 1},
		{"p": "parada,", "ini": 7.876, "fim": 8.876, "cena": 1},
		{"p": "sem", "ini": 9.136, "fim": 9.416, "cena": 1},
		{"p": "vida,", "ini": 9.416, "fim": 9.916, "cena": 1},
		{"p": "falando", "ini": 10.436, "fim": 10.676, "cena": 1},
		{"p": "para", "ini": 10.676, "fim": 10.806, "cena": 1},
		{"p": "o", "ini": 10.806, "fim": 10.936, "cena": 1},
		{"p": "nada.", "ini": 10.936, "fim": 11.316, "cena": 1},
		{"p": "O", "ini": 12.259, "fim": 12.439, "cena": 2},
		{"p": "avatar", "ini": 12.451, "fim": 12.668, "cena": 2},
		{"p": "muda", "ini": 12.68, "fim": 12.764, "cena": 2},
		{"p": "de", "ini": 12.776, "fim": 13.269, "cena": 2},
		{"p": "postura", "ini": 13.401, "fim": 13.449, "cena": 2},
		{"p": "sozinho", "ini": 13.461, "fim": 13.81, "cena": 2},
		{"p": "e", "ini": 13.822, "fim": 14.146, "cena": 2},
		{"p": "fala", "ini": 14.158, "fim": 14.242, "cena": 2},
		{"p": "em", "ini": 14.254, "fim": 14.663, "cena": 2},
		{"p": "português", "ini": 14.675, "fim": 15.132, "cena": 2},
		{"p": "com", "ini": 15.144, "fim": 15.204, "cena": 2},
		{"p": "posturas", "ini": 15.216, "fim": 15.504, "cena": 2},
		{"p": "automáticas", "ini": 15.516, "fim": 15.889, "cena": 2},
		{"p": "e", "ini": 16.105, "fim": 16.177, "cena": 2},
		{"p": "voz", "ini": 16.189, "fim": 16.273, "cena": 2},
		{"p": "natural", "ini": 16.286, "fim": 16.538, "cena": 2},
		{"p": "cem", "ini": 16.55, "fim": 16.622, "cena": 2},
		{"p": "por", "ini": 16.634, "fim": 17.091, "cena": 2},
		{"p": "cento", "ini": 17.103, "fim": 17.692, "cena": 2},
		{"p": "sua", "ini": 17.704, "fim": 17.728, "cena": 2},
		{"p": "postura", "ini": 17.74, "fim": 18.353, "cena": 2},
		{"p": "Hoje", "ini": 19.791, "fim": 20.068, "cena": 3},
		{"p": "meus", "ini": 20.08, "fim": 20.344, "cena": 3},
		{"p": "vídeos", "ini": 20.356, "fim": 20.705, "cena": 3},
		{"p": "têm", "ini": 20.717, "fim": 20.837, "cena": 3},
		{"p": "movimento", "ini": 20.849, "fim": 21.366, "cena": 3},
		{"p": "de", "ini": 21.378, "fim": 21.462, "cena": 3},
		{"p": "verdade", "ini": 21.474, "fim": 22.051, "cena": 3},
		{"p": "e", "ini": 22.219, "fim": 22.279, "cena": 3},
		{"p": "quem", "ini": 22.291, "fim": 22.459, "cena": 3},
		{"p": "assiste", "ini": 22.471, "fim": 22.88, "cena": 3},
		{"p": "vê", "ini": 22.892, "fim": 23.012, "cena": 3},
		{"p": "um", "ini": 23.024, "fim": 23.12, "cena": 3},
		{"p": "rosto", "ini": 23.132, "fim": 23.457, "cena": 3},
		{"p": "vivo", "ini": 23.469, "fim": 23.854, "cena": 3},
		{"p": "que", "ini": 23.95, "fim": 24.034, "cena": 3},
		{"p": "é", "ini": 24.046, "fim": 24.118, "cena": 3},
		{"p": "o", "ini": 24.13, "fim": 24.166, "cena": 3},
		{"p": "meu", "ini": 24.178, "fim": 24.467, "cena": 3},
		{"p": "Chame", "ini": 25.907, "fim": 26.256, "cena": 4},
		{"p": "a", "ini": 26.268, "fim": 26.328, "cena": 4},
		{"p": "gente", "ini": 26.34, "fim": 26.664, "cena": 4},
		{"p": "no", "ini": 26.676, "fim": 26.772, "cena": 4},
		{"p": "direct", "ini": 26.785, "fim": 27.398, "cena": 4}
	]
};

function Karaoke({ palavras, base = 360 }: { palavras: typeof BRIEFING.palavras; base?: number }) {
	const frame = useCurrentFrame();
	const time = frame / 30;

	const palavraAtual = BRIEFING.palavras.find((p) => time >= p.ini && time <= p.fim) ||
		BRIEFING.palavras.filter((p) => time > p.fim).pop() ||
		BRIEFING.palavras[0];

	if (!palavraAtual) return null;

	const cenaId = palavraAtual.cena;
	const palavrasCena = BRIEFING.palavras.filter((p) => p.cena === cenaId);
	const idxAtual = palavrasCena.findIndex((p) => p === palavraAtual);

	const inicioJanela = Math.max(0, idxAtual - 1);
	const fimJanela = Math.min(palavrasCena.length - 1, inicioJanela + 3);
	const blocoPalavras = palavrasCena.slice(inicioJanela, fimJanela + 1);

	return (
		<div
			style={{
				position: 'absolute',
				bottom: base,
				left: 60,
				right: 60,
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				flexWrap: 'wrap',
				gap: '12px',
				zIndex: 100,
				pointerEvents: 'none',
			}}
		>
			<div
				style={{
					background: 'rgba(15, 23, 42, 0.88)',
					backdropFilter: 'blur(8px)',
					borderRadius: 20,
					padding: '22px 36px',
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					gap: '14px',
					maxWidth: '960px',
					border: '2px solid rgba(139, 92, 246, 0.4)',
					boxShadow: '0 16px 32px rgba(0,0,0,0.5)',
				}}
			>
				{blocoPalavras.map((p, i) => {
					const ativa = time >= p.ini && time <= p.fim;
					const passada = time > p.fim;
					return (
						<span
							key={i}
							style={{
								fontFamily,
								fontSize: 42,
								fontWeight: 800,
								color: ativa ? '#FFFFFF' : passada ? '#94A3B8' : '#64748B',
								background: ativa ? COR_MARCA : 'transparent',
								padding: ativa ? '4px 14px' : '4px 0',
								borderRadius: ativa ? 12 : 0,
								transform: ativa ? 'scale(1.08)' : 'scale(1)',
								transition: 'all 0.15s ease-out',
								textShadow: ativa ? '0 4px 12px rgba(139, 92, 246, 0.6)' : '0 2px 4px rgba(0,0,0,0.8)',
							}}
						>
							{p.p}
						</span>
					);
				})}
			</div>
		</div>
	);
}

function Cena0() {
	const frame = useCurrentFrame();
	const zoom = interpolate(frame, [0, 140], [1.0, 1.3], { extrapolateRight: 'clamp' });
	const panX = interpolate(frame, [0, 140], [0, -50], { extrapolateRight: 'clamp' });
	const panY = interpolate(frame, [0, 140], [0, 30], { extrapolateRight: 'clamp' });
	const elementScale = interpolate(frame, [0, 15], [0.8, 1], { extrapolateRight: 'clamp' });
	const elementOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{ background: COR_APOIO, overflow: 'hidden' }}>
			<div
				style={{
					position: 'absolute',
					inset: -60,
					backgroundImage: `url(${staticFile('img_0.jpg')})`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					transform: `scale(${zoom}) translateX(${panX}px) translateY(${panY}px)`,
					filter: 'brightness(0.3) contrast(1.15)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 200,
					left: 60,
					right: 60,
					zIndex: 10,
					textAlign: 'center',
					transform: `scale(${elementScale})`,
					opacity: elementOpacity,
				}}
			>
				<div
					style={{
						display: 'inline-block',
						background: 'rgba(139, 92, 246, 0.35)',
						border: '2px solid #8B5CF6',
						padding: '12px 28px',
						borderRadius: 30,
						color: '#FFFFFF',
						fontFamily,
						fontSize: 30,
						fontWeight: 800,
						marginBottom: 28,
						textTransform: 'uppercase',
						letterSpacing: 2,
						boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
					}}
				>
					{BRIEFING.gancho_tela}
				</div>
				<h1
					style={{
						fontFamily,
						fontSize: 62,
						fontWeight: 800,
						color: '#FFFFFF',
						lineHeight: 1.2,
						textShadow: '0 6px 20px rgba(0,0,0,0.8)',
					}}
				>
					Meu vídeo vai ficar parecendo um <span style={{ color: '#F43F5E', background: 'rgba(244, 63, 94, 0.25)', padding: '2px 12px', borderRadius: 8 }}>robô parado</span> na tela?
				</h1>
			</div>
		</AbsoluteFill>
	);
}

function Cena1() {
	const frame = useCurrentFrame();
	const zoom = interpolate(frame, [0, 234], [1.0, 1.15], { extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{ background: '#000000', overflow: 'hidden' }}>
			<div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})` }}>
				<OffthreadVideo
					src={staticFile('dono_1.mp4')}
					muted
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
			</div>
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					right: 0,
					height: 350,
					background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 180,
					left: 60,
					right: 60,
					zIndex: 10,
					display: 'flex',
					justifyContent: 'center',
				}}
			>
				<div
					style={{
						background: 'rgba(139, 92, 246, 0.9)',
						padding: '12px 32px',
						borderRadius: 24,
						color: '#FFFFFF',
						fontFamily,
						fontSize: 32,
						fontWeight: 700,
						boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
						border: '2px solid rgba(255,255,255,0.3)',
					}}
				>
					O Problema
				</div>
			</div>
		</AbsoluteFill>
	);
}

function Cena2() {
	const frame = useCurrentFrame();
	const zoom = interpolate(frame, [0, 236], [1.0, 1.25], { extrapolateRight: 'clamp' });
	const panX = interpolate(frame, [0, 236], [0, 60], { extrapolateRight: 'clamp' });
	const panY = interpolate(frame, [0, 236], [0, -40], { extrapolateRight: 'clamp' });

	const item1Y = interpolate(frame, [15, 30], [30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item1Op = interpolate(frame, [15, 25], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

	const item2Y = interpolate(frame, [80, 95], [30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item2Op = interpolate(frame, [80, 90], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

	const item3Y = interpolate(frame, [150, 165], [30, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item3Op = interpolate(frame, [150, 160], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

	return (
		<AbsoluteFill style={{ background: COR_APOIO, overflow: 'hidden' }}>
			<div
				style={{
					position: 'absolute',
					inset: -60,
					backgroundImage: `url(${staticFile('img_2.jpg')})`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					transform: `scale(${zoom}) translateX(${panX}px) translateY(${panY}px)`,
					filter: 'brightness(0.3) blur(2px)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 140,
					left: 60,
					right: 60,
					textAlign: 'center',
					zIndex: 10,
				}}
			>
				<div
					style={{
						display: 'inline-block',
						background: 'rgba(139, 92, 246, 0.3)',
						border: '2px solid #8B5CF6',
						padding: '8px 24px',
						borderRadius: 20,
						color: '#FFFFFF',
						fontFamily,
						fontSize: 26,
						fontWeight: 700,
						marginBottom: 16,
					}}
				>
					Como Funciona • Simulação WhatsApp
				</div>
				<h2
					style={{
						fontFamily,
						fontSize: 44,
						fontWeight: 800,
						color: '#FFFFFF',
						textShadow: '0 4px 16px rgba(0,0,0,0.8)',
					}}
				>
					Posturas automáticas e fala em português
				</h2>
			</div>

			<div
				style={{
					position: 'absolute',
					top: 360,
					left: 60,
					right: 60,
					bottom: 400,
					background: 'rgba(15, 23, 42, 0.92)',
					borderRadius: 32,
					border: '2px solid rgba(139, 92, 246, 0.5)',
					padding: '28px',
					display: 'flex',
					flexDirection: 'column',
					gap: '16px',
					boxShadow: '0 24px 48px rgba(0,0,0,0.7)',
				}}
			>
				<div
					style={{
						background: '#334155',
						padding: '14px 20px',
						borderRadius: 18,
						alignSelf: 'flex-start',
						maxWidth: '90%',
						borderLeft: '4px solid #EF4444',
						transform: `translateY(${item1Y}px)`,
						opacity: item1Op,
					}}
				>
					<div style={{ fontFamily, fontSize: 14, color: '#94A3B8', marginBottom: 2 }}>Cliente</div>
					<div style={{ fontFamily, fontSize: 22, color: '#FFFFFF', fontWeight: 600 }}>
						O vídeo fica parecendo um robô estático?
					</div>
				</div>

				<div
					style={{
						background: '#4C1D95',
						padding: '14px 20px',
						borderRadius: 18,
						alignSelf: 'flex-end',
						maxWidth: '90%',
						borderRight: '4px solid #8B5CF6',
						transform: `translateY(${item2Y}px)`,
						opacity: item2Op,
					}}
				>
					<div style={{ fontFamily, fontSize: 14, color: '#C4B5FD', marginBottom: 2 }}>Inovare Clone • Simulação</div>
					<div style={{ fontFamily, fontSize: 22, color: '#FFFFFF', fontWeight: 600 }}>
						Não. Posturas automáticas e fala em português natural.
					</div>
				</div>

				<div
					style={{
						background: '#334155',
						padding: '14px 20px',
						borderRadius: 18,
						alignSelf: 'flex-start',
						maxWidth: '90%',
						borderLeft: '4px solid #10B981',
						transform: `translateY(${item3Y}px)`,
						opacity: item3Op,
					}}
				>
					<div style={{ fontFamily, fontSize: 14, color: '#94A3B8', marginBottom: 2 }}>Cliente</div>
					<div style={{ fontFamily, fontSize: 22, color: '#FFFFFF', fontWeight: 600 }}>
						É cem por cento seu?
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
}

function Cena3() {
	const frame = useCurrentFrame();
	const zoom = interpolate(frame, [0, 193], [1.0, 1.2], { extrapolateRight: 'clamp' });
	const panX = interpolate(frame, [0, 193], [0, 40], { extrapolateRight: 'clamp' });
	const item1Y = interpolate(frame, [10, 25], [40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item1Op = interpolate(frame, [10, 20], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item2Y = interpolate(frame, [45, 60], [40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item2Op = interpolate(frame, [45, 55], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item3Y = interpolate(frame, [80, 95], [40, 0], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
	const item3Op = interpolate(frame, [80, 90], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });

	return (
		<AbsoluteFill style={{ background: COR_APOIO, overflow: 'hidden' }}>
			<div
				style={{
					position: 'absolute',
					inset: -60,
					backgroundImage: `url(${staticFile('img_3.jpg')})`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					transform: `scale(${zoom}) translateX(${panX}px)`,
					filter: 'brightness(0.35) contrast(1.1)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 180,
					left: 60,
					right: 60,
					zIndex: 10,
					textAlign: 'center',
				}}
			>
				<div
					style={{
						display: 'inline-block',
						background: 'rgba(139, 92, 246, 0.9)',
						padding: '10px 28px',
						borderRadius: 24,
						color: '#FFFFFF',
						fontFamily,
						fontSize: 28,
						fontWeight: 700,
						marginBottom: 20,
					}}
				>
					O Resultado
				</div>
				<h2
					style={{
						fontFamily,
						fontSize: 56,
						fontWeight: 800,
						color: '#FFFFFF',
						lineHeight: 1.2,
						textShadow: '0 4px 16px rgba(0,0,0,0.8)',
					}}
				>
					Movimento de <span style={{ color: '#A78BFA' }}>verdade</span> e rosto vivo
				</h2>
			</div>

			<div
				style={{
					position: 'absolute',
					top: 480,
					left: 80,
					right: 80,
					display: 'flex',
					flexDirection: 'column',
					gap: '24px',
					zIndex: 10,
				}}
			>
				{[
					{ text: 'Movimento natural e postural', y: item1Y, op: item1Op },
					{ text: 'Fala em português perfeita', y: item2Y, op: item2Op },
					{ text: 'Seu avatar com IA todo dia', y: item3Y, op: item3Op },
				].map((item, i) => (
					<div
						key={i}
						style={{
							background: 'rgba(15, 23, 42, 0.85)',
							backdropFilter: 'blur(8px)',
							border: '2px solid rgba(139, 92, 246, 0.5)',
							borderRadius: 20,
							padding: '22px 28px',
							display: 'flex',
							alignItems: 'center',
							gap: '20px',
							boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
							transform: `translateY(${item.y}px)`,
							opacity: item.op,
						}}
					>
						<div
							style={{
								width: 44,
								height: 44,
								background: '#8B5CF6',
								borderRadius: '50%',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								color: '#FFFFFF',
								fontFamily,
								fontSize: 26,
								fontWeight: 800,
							}}
						>
							✓
						</div>
						<div style={{ fontFamily, fontSize: 32, color: '#FFFFFF', fontWeight: 700 }}>
							{item.text}
						</div>
					</div>
				))}
			</div>
		</AbsoluteFill>
	);
}

function Cena4() {
	const frame = useCurrentFrame();
	const zoom = interpolate(frame, [0, 119], [1, 1.08], { extrapolateRight: 'clamp' });
	const pulse = Math.sin(frame / 6) * 0.05 + 1;

	return (
		<AbsoluteFill style={{ background: COR_APOIO, overflow: 'hidden' }}>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					backgroundImage: `url(${staticFile('img_4.jpg')})`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					transform: `scale(${zoom})`,
					filter: 'brightness(0.2) blur(6px)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background: 'linear-gradient(135deg, rgba(75, 0, 130, 0.8) 0%, rgba(15, 23, 42, 0.95) 100%)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					top: 260,
					left: 60,
					right: 60,
					textAlign: 'center',
					zIndex: 10,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '28px',
				}}
			>
				<div
					style={{
						fontFamily,
						fontSize: 44,
						fontWeight: 800,
						color: '#C4B5FD',
						textTransform: 'uppercase',
						letterSpacing: 4,
						borderBottom: '3px solid #8B5CF6',
						paddingBottom: 12,
					}}
				>
					{BRIEFING.marca}
				</div>
				<h1
					style={{
						fontFamily,
						fontSize: 60,
						fontWeight: 800,
						color: '#FFFFFF',
						lineHeight: 1.25,
						textShadow: '0 8px 24px rgba(0,0,0,0.8)',
					}}
				>
					Avatar IA com movimento de verdade
				</h1>
				<div
					style={{
						fontFamily,
						fontSize: 34,
						color: '#E2E8F0',
						maxWidth: '900px',
						lineHeight: 1.5,
						fontWeight: 600,
					}}
				>
					Tenha seu próprio avatar IA postando todo dia nas redes.
				</div>

				<div
					style={{
						marginTop: 50,
						background: '#8B5CF6',
						padding: '30px 70px',
						borderRadius: 40,
						color: '#FFFFFF',
						fontFamily,
						fontSize: 42,
						fontWeight: 800,
						boxShadow: '0 20px 50px rgba(139, 92, 246, 0.8)',
						transform: `scale(${pulse})`,
						border: '4px solid rgba(255,255,255,0.5)',
					}}
				>
					CHAME NO DIRECT
				</div>

				<div
					style={{
						marginTop: 35,
						fontFamily,
						fontSize: 36,
						color: '#FFFFFF',
						fontWeight: 800,
						background: 'rgba(139, 92, 246, 0.3)',
						padding: '10px 30px',
						borderRadius: 20,
						border: '2px solid rgba(139, 92, 246, 0.6)',
					}}
				>
					{BRIEFING.arroba}
				</div>
			</div>
		</AbsoluteFill>
	);
}

export const MainVideo = () => {
	const { duracao_s, cenas, palavras } = BRIEFING;

	return (
		<AbsoluteFill style={{ background: '#000000' }}>
			<Audio src={staticFile('narracao.mp3')} volume={1.0} />
			<Audio src={staticFile('trilha.mp3')} volume={0.12} />

			{cenas.map((cena) => {
				const from = Math.round(cena.ini * 30);
				const duration = Math.round((cena.fim - cena.ini) * 30);

				return (
					<Sequence key={cena.n} from={from} durationInFrames={duration}>
						{cena.n === 0 && <Cena0 />}
						{cena.n === 1 && <Cena1 />}
						{cena.n === 2 && <Cena2 />}
						{cena.n === 3 && <Cena3 />}
						{cena.n === 4 && <Cena4 />}
					</Sequence>
				);
			})}

			<Karaoke palavras={palavras} base={360} />
		</AbsoluteFill>
	);
};

export const Raiz = () => {
	const { duracao_s } = BRIEFING;
	const durationInFrames = Math.ceil(duracao_s * 30);

	return (
		<Composition
			id="Main"
			component={MainVideo}
			fps={30}
			width={1080}
			height={1920}
			durationInFrames={durationInFrames}
		/>
	);
};
