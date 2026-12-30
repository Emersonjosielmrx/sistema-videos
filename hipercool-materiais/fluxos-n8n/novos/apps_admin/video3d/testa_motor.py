# -*- coding: utf-8 -*-
"""Motor adaptado no navegador: desenha cenas com todos os objetos, grava um MP4 curto e testa a limpeza de ruído. Nada vai para o servidor."""
import base64
import json
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

A = Path(__file__).parent
J = A / "junta"
S = A / "saida"
S.mkdir(exist_ok=True)
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/"
CSP = {"Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": "sandbox allow-downloads allow-forms allow-modals allow-popups allow-scripts"}
PAG = """<!DOCTYPE html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap" rel="stylesheet">
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"} }</script>
<script type="module">
window.ERROS = []; addEventListener('error', e => ERROS.push(e.message)); addEventListener('unhandledrejection', e => ERROS.push(String(e.reason && e.reason.stack || e.reason)));
import * as M from './v3d-local-motor.js';
window.M = M;
const mods = await (await fetch('./v3d-local-modelos.json')).json();
window.modelo = async n => { if (!mods[n]) throw new Error('sem modelo ' + n); return Uint8Array.from(atob(mods[n]), c => c.charCodeAt(0)).buffer; };
window.PRONTO = 1;
</script>"""
FOLHA = """async () => {
  const objs = Object.keys(M.OBJETOS), lug = Object.keys(M.LUGARES), emo = Object.keys(M.EMOCOES), ics = Object.keys(M.ICONES), pes = Object.keys(M.PESSOAS);
  const partes = objs.map((o, i) => ({ tipo: i % 3 ? 'real' : 'ia', ini: i * 2, dur: 1.85, cena: { objeto: o, lugar: lug[i % 7], emocao: emo[i % 9], icone: ics[i % 14], segundo: i % 4 === 3, placa: i === 0 ? 'Quando alguém ama pijama e ganha mais um' : i % 5 === 0 ? 'fica a dica' : '' } }));
  partes[partes.length - 1].cena.placa = 'Isso já aconteceu com você?';
  const palavras = partes.flatMap(p => ['Olha', 'só', 'essa', 'coisa', 'engraçada!'].map((w, k) => ({ palavra: w, inicio: p.ini + k * .36, fim: p.ini + k * .36 + .33 })));
  const sb = M.montaCenas({ partes, elenco: { principal: pes[1], segundo: pes[0] }, duracao: objs.length * 2 });
  const t0 = performance.now();
  const p = await M.criarPlayer({ sb, palavras, modelo, largura: 540, altura: 960 });
  const tCria = performance.now() - t0, n = objs.length, col = 9, c = document.createElement('canvas'); c.width = col * 216; c.height = Math.ceil(n / col) * 384;
  const g = c.getContext('2d'), t1 = performance.now();
  for (let i = 0; i < n; i++) { p.renderAt(i * 2 + 1.2); g.drawImage(p.tela, (i % col) * 216, Math.floor(i / col) * 384, 216, 384); }
  const ms = (performance.now() - t1) / n; p.fecha();
  return { n, tCria, ms, img: c.toDataURL('image/jpeg', .85), objs };
}"""
VIDEO = """async (qualidade) => {
  const partes = [
    { tipo: 'ia', ini: .1, dur: 2.4, cena: { objeto: 'cama', emocao: 'feliz', placa: 'Quando a pessoa AMA dormir', icone: 'coracao' } },
    { tipo: 'real', ini: 2.6, dur: 5.6, cena: { objeto: 'celular', emocao: 'rindo', placa: 'não atende ninguém', icone: 'proibido' } },
    { tipo: 'real', ini: 8.3, dur: 1.8, cena: { objeto: 'dinheiro', emocao: 'surpreso', lugar: 'cidade', segundo: true } },
    { tipo: 'ia', ini: 10.2, dur: 1.8, cena: { objeto: 'nada', emocao: 'pensando', placa: 'Quem da sua família é assim?' } }];
  const palavras = partes.flatMap(p => { const w = ['Rapaz,', 'é', 'um', 'negócio', 'muito', 'engraçado!']; return w.map((x, k) => ({ palavra: x, inicio: p.ini + k * p.dur / 6, fim: p.ini + (k + .9) * p.dur / 6 })); });
  const p = await M.criarPlayer({ sb: M.montaCenas({ partes, elenco: { principal: 'homem', segundo: 'mulher' }, duracao: 12.6 }), palavras, modelo, qualidade });
  const audio = new Float32Array(12.6 * M.SR).map((_, i) => Math.sin(i / 30) * .1);
  const t0 = performance.now(), b = await M.gravarMP4({ player: p, audio }), seg = (performance.now() - t0) / 1000;
  const u = new Uint8Array(await b.arrayBuffer()); let t = ''; for (let i = 0; i < u.length; i += 32768) t += String.fromCharCode(...u.subarray(i, i + 32768));
  const c = document.createElement("canvas"); c.width = 6 * 270; c.height = 960; const g = c.getContext("2d");
  for (let i = 0; i < 12; i++) { p.renderAt(i * 1.05 + .5); g.drawImage(p.tela, (i % 6) * 270, Math.floor(i / 6) * 480, 270, 480); }
  p.fecha();
  return { img: c.toDataURL("image/jpeg", .88), seg, bytes: u.length, b64: btoa(t) };
}"""
RUIDO = """async () => {
  const n = M.SR * 3, s = new Float32Array(n); for (let i = 0; i < n; i++) s[i] = (Math.random() - .5) * .06;
  const antes = M.nivel(s), t0 = performance.now(), o = await M.limpaRuido(s);
  return { antes, depois: M.nivel(o.slice(M.SR)), mesmoTamanho: o.length === n, ms: performance.now() - t0, tratado: M.nivel(await M.tratar(s, true)) };
}"""

with sync_playwright() as pw:
    nav = pw.chromium.launch(executable_path=r"C:\Program Files\Google\Chrome\Application\chrome.exe", headless=True, args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = nav.new_page()
    pg.on("console", lambda m: print("console:", m.text[:400]) if m.type == "error" else None)
    pg.route(B + "v3d-local", lambda r: r.fulfill(status=200, headers=CSP, body=PAG))
    pg.route("**/v3d-local-*", lambda r: r.fulfill(status=200, headers={"Access-Control-Allow-Origin": "*", "Content-Type": "text/javascript; charset=utf-8" if r.request.url.endswith(".js") else "application/json"},
                                                   body=(J / r.request.url.rsplit("-", 1)[1]).read_bytes()))
    try:
        pg.goto(B + "v3d-local")
        pg.wait_for_function("window.PRONTO || ERROS.length", timeout=60000)
        f = pg.evaluate(FOLHA)
        (S / "folha.jpg").write_bytes(base64.b64decode(f.pop("img").split(",")[1]))
        print("folha:", json.dumps(f, ensure_ascii=False))
        for q in ("alta", "media", "basica"):
            v = pg.evaluate(VIDEO, q)
            (S / f"motor_{q}.mp4").write_bytes(base64.b64decode(v.pop("b64")))
            (S / f"motor_{q}.jpg").write_bytes(base64.b64decode(v.pop("img").split(",")[1]))
            print("video", q, v, flush=True)
        print("ruído:", pg.evaluate(RUIDO))
    except Exception as e:  # noqa: BLE001
        print("PAROU:", str(e)[:1500])
    print("erros:", pg.evaluate("window.ERROS || 0"))
    nav.close()
