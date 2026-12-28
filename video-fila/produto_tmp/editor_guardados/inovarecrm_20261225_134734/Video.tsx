import { Composition, staticFile, AbsoluteFill, Audio, Sequence, Video as RemotionVideo, Img } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Montserrat';
import { Karaoke } from '../../lib/karaoke';

loadFont();

const briefing = {
  "marca": "#0284C7",
  "apoio": "#0F172A",
  "fundo_escuro": "#0F172A",
  "destaque": "#0284C7",
  "texto_sobre_marca": "#FFFFFF",
  "duracao_s": 33.52,
  "palavras": [
    {"p": "Dá", "ini": 0.318, "fim": 0.474, "cena": 0},
    {"p": "para", "ini": 0.486, "fim": 0.679, "cena": 0},
    {"p": "separar", "ini": 0.691, "fim": 1.147, "cena": 0},
    {"p": "os", "ini": 1.159, "fim": 1.268, "cena": 0},
    {"p": "pedidos", "ini": 1.28, "fim": 1.736, "cena": 0},
    {"p": "de", "ini": 1.748, "fim": 1.808, "cena": 0},
    {"p": "ajustes", "ini": 1.821, "fim": 2.337, "cena": 0},
    {"p": "das", "ini": 2.349, "fim": 2.542, "cena": 0},
    {"p": "novas", "ini": 2.554, "fim": 2.914, "cena": 0},
    {"p": "vendas", "ini": 2.926, "fim": 3.227, "cena": 0},
    {"p": "dos", "ini": 3.239, "fim": 3.383, "cena": 0},
    {"p": "clientes", "ini": 3.395, "fim": 4.044, "cena": 0},
    {"p": "Eu", "ini": 5.206, "fim": 5.766, "cena": 1},
    {"p": "perdia", "ini": 5.766, "fim": 6.286, "cena": 1},
    {"p": "o", "ini": 6.286, "fim": 6.706, "cena": 1},
    {"p": "controle", "ini": 6.706, "fim": 7.066, "cena": 1},
    {"p": "quando", "ini": 7.066, "fim": 7.646, "cena": 1},
    {"p": "pedidos", "ini": 7.646, "fim": 8.346, "cena": 1},
    {"p": "de", "ini": 8.346, "fim": 8.626, "cena": 1},
    {"p": "alteração", "ini": 8.626, "fim": 9.266, "cena": 1},
    {"p": "se", "ini": 9.266, "fim": 9.626, "cena": 1},
    {"p": "misturavam", "ini": 9.626, "fim": 10.466, "cena": 1},
    {"p": "com", "ini": 10.466, "fim": 10.746, "cena": 1},
    {"p": "o", "ini": 10.746, "fim": 11.026, "cena": 1},
    {"p": "histórico", "ini": 11.026, "fim": 11.406, "cena": 1},
    {"p": "de", "ini": 11.406, "fim": 11.666, "cena": 1},
    {"p": "vendas.", "ini": 11.666, "fim": 12.166, "cena": 1},
    {"p": "O", "ini": 13.399, "fim": 13.495, "cena": 2},
    {"p": "CRM", "ini": 13.507, "fim": 14.144, "cena": 2},
    {"p": "Chatwoot", "ini": 14.156, "fim": 14.757, "cena": 2},
    {"p": "IA", "ini": 14.769, "fim": 15.959, "cena": 2},
    {"p": "organiza", "ini": 15.971, "fim": 16.5, "cena": 2},
    {"p": "chamados", "ini": 16.512, "fim": 16.993, "cena": 2},
    {"p": "e", "ini": 17.005, "fim": 17.137, "cena": 2},
    {"p": "vendas", "ini": 17.149, "fim": 17.462, "cena": 2},
    {"p": "em", "ini": 17.474, "fim": 17.63, "cena": 2},
    {"p": "fluxos", "ini": 17.642, "fim": 18.075, "cena": 2},
    {"p": "distintos", "ini": 18.087, "fim": 18.748, "cena": 2},
    {"p": "mantendo", "ini": 19.0, "fim": 19.433, "cena": 2},
    {"p": "cada", "ini": 19.445, "fim": 19.697, "cena": 2},
    {"p": "histórico", "ini": 19.709, "fim": 20.202, "cena": 2},
    {"p": "separado", "ini": 20.214, "fim": 20.875, "cena": 2},
    {"p": "Hoje", "ini": 21.83, "fim": 22.19, "cena": 3},
    {"p": "minha", "ini": 22.39, "fim": 22.43, "cena": 3},
    {"p": "equipe", "ini": 22.43, "fim": 23.15, "cena": 3},
    {"p": "atende", "ini": 23.15, "fim": 23.61, "cena": 3},
    {"p": "demandas", "ini": 23.61, "fim": 24.19, "cena": 3},
    {"p": "de", "ini": 24.19, "fim": 24.41, "cena": 3},
    {"p": "suporte", "ini": 24.41, "fim": 24.93, "cena": 3},
    {"p": "sem", "ini": 24.93, "fim": 25.59, "cena": 3},
    {"p": "perder", "ini": 25.59, "fim": 25.97, "cena": 3},
    {"p": "o", "ini": 25.97, "fim": 26.23, "cena": 3},
    {"p": "foco", "ini": 26.23, "fim": 26.69, "cena": 3},
    {"p": "nas", "ini": 26.69, "fim": 26.99, "cena": 3},
    {"p": "novas", "ini": 26.99, "fim": 27.55, "cena": 3},
    {"p": "oportunidades", "ini": 27.55, "fim": 28.31, "cena": 3},
    {"p": "comerciais.", "ini": 28.31, "fim": 29.07, "cena": 3},
    {"p": "Chame", "ini": 30.073, "fim": 30.422, "cena": 4},
    {"p": "a", "ini": 30.434, "fim": 30.494, "cena": 4},
    {"p": "gente", "ini": 30.506, "fim": 30.83, "cena": 4},
    {"p": "no", "ini": 30.842, "fim": 30.938, "cena": 4},
    {"p": "direct", "ini": 30.951, "fim": 31.564, "cena": 4}
  ]
};

export const Video = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: briefing.apoio }}>
      <Audio src={staticFile('narracao.mp3')} />
      <Audio src={staticFile('trilha.mp3')} />

      {/* Cena 0 */}
      <Sequence from={0} durationInFrames={Math.ceil(5.51 * 30)}>
        <Img src={staticFile('img_0.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <AbsoluteFill style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 60 }}>
          <h1 style={{ color: 'white', fontSize: 60, textAlign: 'center', fontFamily: 'Montserrat', fontWeight: 'bold' }}>Dá para separar os pedidos de ajustes das novas vendas?</h1>
        </AbsoluteFill>
      </Sequence>

      {/* Cena 1 */}
      <Sequence from={Math.ceil(5.16 * 30)} durationInFrames={Math.ceil((13.26 - 5.16) * 30)}>
        <RemotionVideo src={staticFile('dono_1.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted />
        <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'center', paddingTop: 150 }}>
          <div style={{ backgroundColor: briefing.marca, color: briefing.texto_sobre_marca, padding: '10px 20px', fontSize: 40, fontWeight: 'bold', fontFamily: 'Montserrat' }}>O problema</div>
        </AbsoluteFill>
      </Sequence>

      {/* Cena 2 */}
      <Sequence from={Math.ceil(12.91 * 30)} durationInFrames={Math.ceil((22.18 - 12.91) * 30)}>
        <RemotionVideo src={staticFile('video_2.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted />
      </Sequence>

      {/* Cena 3 */}
      <Sequence from={Math.ceil(21.83 * 30)} durationInFrames={Math.ceil((29.93 - 21.83) * 30)}>
        <RemotionVideo src={staticFile('dono_3.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted />
        <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'center', paddingTop: 150 }}>
          <div style={{ backgroundColor: briefing.marca, color: briefing.texto_sobre_marca, padding: '10px 20px', fontSize: 40, fontWeight: 'bold', fontFamily: 'Montserrat' }}>O resultado</div>
        </AbsoluteFill>
      </Sequence>

      {/* Cena 4 */}
      <Sequence from={Math.ceil(29.58 * 30)} durationInFrames={Math.ceil((33.52 - 29.58) * 30)}>
        <Img src={staticFile('img_4.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(10px)' }} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <h2 style={{ color: 'white', fontSize: 60, fontFamily: 'Montserrat' }}>Chame a gente no direct</h2>
          <div style={{ marginTop: 40, backgroundColor: briefing.marca, color: 'white', padding: '20px 40px', fontSize: 50, fontWeight: 'bold', borderRadius: 20 }}>CHAME NO DIRECT</div>
        </AbsoluteFill>
      </Sequence>

      <Karaoke palavras={briefing.palavras} fontFamily="Montserrat" destaque={briefing.destaque} />
    </AbsoluteFill>
  );
};

export const Raiz = () => {
    return (
        <Composition
            id="Main"
            component={Video}
            fps={30}
            width={1080}
            height={1920}
            durationInFrames={Math.ceil(33.52 * 30)}
        />
    );
};
