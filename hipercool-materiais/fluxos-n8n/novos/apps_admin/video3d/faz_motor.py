# -*- coding: utf-8 -*-
"""Roda no pc1. Adapta o motor 3D (D:\\kit3d-zap, só leitura) para rodar dentro da página e junta tudo em motor.js + modelos.json."""
import base64
import json
import re
import shutil
import struct
import subprocess
import sys
from pathlib import Path

A = Path(__file__).parent
K = Path(r"D:\kit3d-zap")
J = A / "junta"
S = J / "src"
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
S.mkdir(parents=True, exist_ok=True)
for o in [*K.glob("engine/*.js"), *K.glob("assets/**/*.js")]:
    d = S / o.relative_to(K)
    d.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(o, d)
for n in ("camadas.js", "midia.js", "cenas.js"):
    shutil.copy(A / n, S / n)


def corta(t, ini, fim, novo):
    """Troca o trecho [ini, fim) por novo. Falha se o motor original mudou."""
    assert t.count(ini) == 1, (t.count(ini), ini)
    a = t.index(ini)
    b = t.index(fim, a)
    return t[:a] + novo + t[b:]


def troca(t, a, b):
    assert t.count(a) == 1, (t.count(a), a)
    return t.replace(a, b)


p = (S / "engine/player.js").read_text(encoding="utf-8")
p = p[p.index("import * as THREE"):]  # sem o cabeçalho de comentários
p = troca(p, "import { criarLegendas } from './legendas.js';", "import { criarLegenda, desenhaTexto, desenhaIcone } from '../camadas.js';")
p = corta(p, "const q = new URLSearchParams(location.search);", "// ---------- palco ----------", "export async function criarPlayer({ sb, palavras = [], modelo, largura, altura, qualidade = 'alta' }) {\nawait precarregarModelos(sb, modelo);\n\n")
p = corta(p, "const W = Number(q.get('w'))", "const FPS =", "const W = largura || 1080;\nconst H = altura || 1920;\n")
p = corta(p, "const palco = document.getElementById('palco');", "let renderer;", "const RECORTE = false;\nconst canvas = document.createElement('canvas');\nconst tela = document.createElement('canvas');\ntela.width = W; tela.height = H;\nconst g2 = tela.getContext('2d');\nconst imagens = [];\n")
p = corta(p, "function criarElemento(e) {", "// ---------- construção das cenas", """function criarElemento(e) {
  if (e.tipo !== 'icone' || !ICONES[e.icone]) throw new Error('Elemento não suportado: ' + e.tipo);
  const img = new Image();
  img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="-6 -6 112 112">${ICONES[e.icone](e.cor)}</svg>`);
  imagens.push(img.decode());
  return { img, e };
}

""")
p = corta(p, "const textosEl = document.getElementById('textos');", "function construirCena(def) {", "")
p = corta(p, "  for (const t of def.textos || []) {", "  cena.elementos = ", "  for (const t of def.textos || []) cena.textos.push({ ...t, de: t.de ?? def.inicio, ate: t.ate ?? def.fim, estilo: t.estilo || 'destaque' });\n")
p = corta(p, "const legendaEl = document.getElementById('legenda');", "// ---------- quadro", "const legenda = palavras.length ? criarLegenda(palavras, sb.legendas || {}) : null;\n\n")
p = troca(p, "window.renderAt = (t) => {", "const renderAt = (t) => {")
p = corta(p, "    for (const c of cenas) {\n      if (c === cena) continue;", "  const amb = cena.def.ambiente", "  }\n")
p = corta(p, "  // textos, legendas e transição", "  // efeitos de imagem", "")
p = corta(p, "  canvas.style.filter = cinza", "  // 23/11 (longo manhwa)", "")
p = p[:p.index("  else renderer.render(scene, camera);\n};")] + """  else renderer.render(scene, camera);

  g2.save();
  if (cinza > 0.001) g2.filter = `grayscale(${cinza}) contrast(${1 + 0.15 * cinza})`;
  g2.translate(W / 2 + tx, H / 2 + ty);
  g2.scale(zoom, zoom);
  g2.drawImage(canvas, -W / 2, -H / 2, W, H);
  g2.restore();
  const noTempo = (x) => t >= x.de && t < x.ate;
  const tt = cena.textos.filter(noTempo);
  for (const o of cena.elementos) if (noTempo(o)) desenhaIcone(g2, W, H, o, t);
  for (const x of tt) desenhaTexto(g2, W, H, x, t);
  if (legenda) legenda(g2, W, H, t, tt.some((x) => x.estilo === 'titulo' || x.estilo === 'destaque'));
};
await Promise.all(imagens);
await document.fonts.load('900 60px Montserrat', 'ação').catch(() => {});
renderAt(0);
return { W, H, FPS, DUR, tela, renderAt, fecha() { renderer.dispose(); renderer.forceContextLoss(); } };
}
"""
p = troca(p, "  const gtao = new GTAOPass(", "  if (qualidade === 'alta') {\n  const gtao = new GTAOPass(")
p = troca(p, "  composer.addPass(gtao);\n", "  composer.addPass(gtao);\n  }\n")
for ruim in ("getElementById", "location.", "window.", "q.get(", ".el.", "erro("):
    assert ruim not in p, (ruim, p[max(0, p.index(ruim) - 80):p.index(ruim) + 80])
(S / "engine/player.js").write_text(p, encoding="utf-8")

m = (S / "assets/scenery/modelos.js").read_text(encoding="utf-8")
m = corta(m, "async function catalogo() {", "function nomesUsados", "")
m = troca(m, "export async function precarregarModelos(sb) {", "export async function precarregarModelos(sb, modelo) {")
m = troca(m, "  const usados = nomesUsados(sb);", "  const usados = nomesUsados(sb).filter((id) => !CACHE[id]);")
m = troca(m, "  const cat = await catalogo();\n", "")
m = troca(m, "    const info = cat[rel] || {};\n", "    const info = {};\n")
m = corta(m, "    const gltf = await loader.loadAsync(", "    const box = ", "    const gltf = await loader.parseAsync(await modelo(rel), '');\n")
m = troca(m, "let CATALOGO = null;\n", "")
# branco puro estoura na luz do sol: baixa um pouco (só cor lisa, sem textura)
m = troca(m, "    const box = new THREE.Box3().setFromObject(gltf.scene);", "    gltf.scene.traverse((o) => { if (o.isMesh) for (const x of [o.material].flat()) { const k = Math.max(x.color.r, x.color.g, x.color.b); if (!x.map && k > 0.62) x.color.multiplyScalar(0.62 / k); } });\n    const box = new THREE.Box3().setFromObject(gltf.scene);")
(S / "assets/scenery/modelos.js").write_text(m, encoding="utf-8")
(S / "index.js").write_text("export { criarPlayer } from './engine/player.js';\nexport * from './midia.js';\nexport * from './cenas.js';\n", encoding="utf-8")

for pac in ("mp4-muxer@5.1.3",):
    if not (J / "node_modules" / pac.rsplit("@", 1)[0]).exists():
        r = subprocess.run("npm install --no-fund --no-audit --ignore-scripts " + pac, cwd=J, shell=True, capture_output=True, text=True, timeout=120)
        print("npm", pac, r.returncode, r.stderr[-300:])
r = subprocess.run("node_modules\\.bin\\esbuild src/index.js --bundle --minify --format=esm --charset=utf8 --external:three --external:three/* --external:https://* --outfile=motor.js", cwd=J, shell=True, capture_output=True, text=True, encoding="utf-8", errors="replace")
print("junta:", r.returncode, r.stderr[-1500:])
if r.returncode:
    sys.exit(1)

# modelos usados pelas cenas, com a textura embutida
usa = sorted(set(re.findall(r"'((?:furniture|food)/[\w-]+)'", (A / "cenas.js").read_text(encoding="utf-8"))))
pacote = {}
for nome in usa:
    b = (K / "assets/modelos" / f"{nome}.glb").read_bytes()
    t = struct.unpack("<I", b[12:16])[0]
    j = json.loads(b[20:20 + t])
    for i in j.get("images", []):
        if "uri" in i:
            i["uri"] = "data:image/png;base64," + base64.b64encode((K / "assets/modelos" / nome.split("/")[0] / i["uri"]).read_bytes()).decode()
    c = json.dumps(j, separators=(",", ":")).encode()
    c += b" " * (-len(c) % 4)
    n = struct.pack("<II", len(c), 0x4E4F534A) + c + b[20 + t:]
    pacote[nome] = base64.b64encode(struct.pack("<III", 0x46546C67, 2, 12 + len(n)) + n).decode()
(J / "modelos.json").write_text(json.dumps(pacote, separators=(",", ":")), encoding="utf-8")
print("motor.js", (J / "motor.js").stat().st_size // 1024, "KB | modelos.json", (J / "modelos.json").stat().st_size // 1024, "KB,", len(usa), "modelos")
