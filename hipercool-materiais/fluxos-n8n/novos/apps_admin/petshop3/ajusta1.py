# -*- coding: utf-8 -*-
"""Ajuste único da cena 3D: cores, enquadramento, bolha desenhada e malhas juntas (menos chamadas de desenho)."""
from pathlib import Path

A = Path(__file__).parent


def edita(arq, pares):
    t = (A / arq).read_text(encoding="utf-8").replace("\r\n", "\n")
    for a, b in pares:
        assert t.count(a) == 1, (arq, t.count(a), a[:90])
        t = t.replace(a, b)
    (A / arq).write_text(t, encoding="utf-8", newline="\n")


edita("cena3d.js", [
    # cores certas (hex é sRGB) — sem isso tudo fica lavado
    ("function Pecas3() {\n", "function Pecas3() {\n  THREE.ColorManagement.legacyMode = false; // hex em sRGB: cores fiéis\n"),
    ("cone: new THREE.ConeGeometry(1, 1, 14),", "cone: new THREE.ConeGeometry(1, 1, 14), telhado: new THREE.ConeGeometry(1, 1, 4).rotateY(Math.PI / 4),"),
    ("x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 64, 70);",
     "x.textAlign = 'center'; x.textBaseline = 'middle';\n    if (t === '🫧') { x.lineWidth = 7; for (const [a, b, r] of [[52, 72, 36], [98, 34, 18]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = 'rgba(186,230,253,.55)'; x.fill(); x.strokeStyle = '#38BDF8'; x.stroke(); x.beginPath(); x.arc(a - r * .35, b - r * .35, r * .2, 0, 7); x.fillStyle = '#fff'; x.fill(); } } // Windows 10 não tem este emoji\n    else x.fillText(t, 64, 70);"),
    ("  return { mat, peca, grupo, emoji, solta };", """  // junta as peças paradas numa malha só com cor por vértice (centenas de desenhos viram poucos)
  const matJ = new THREE.MeshLambertMaterial({ vertexColors: true });
  function funde(malhas, inv, pai) {
    const lotes = {}; malhas.forEach(m => { const k = +m.castShadow + '|' + +m.receiveShadow; (lotes[k] = lotes[k] || []).push(m); });
    for (const k in lotes) { const ms = lotes[k]; let nv = 0, ni = 0; ms.forEach(m => { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; });
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), I = new Uint32Array(ni), v = new THREE.Vector3(), mt = new THREE.Matrix4(), nm = new THREE.Matrix3(); let o = 0, q = 0;
      ms.forEach(m => { if (inv) mt.multiplyMatrices(inv, m.matrixWorld); else { m.updateMatrix(); mt.copy(m.matrix); } nm.getNormalMatrix(mt); const g = m.geometry, p = g.attributes.position, n = g.attributes.normal, c = m.material.color;
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(mt).toArray(P, (o + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(N, (o + i) * 3); c.toArray(C, (o + i) * 3); }
        for (let i = 0; i < g.index.count; i++) I[q++] = g.index.getX(i) + o; o += p.count; m.parent.remove(m); });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(new THREE.BufferAttribute(I, 1));
      const j = new THREE.Mesh(g, matJ); j.castShadow = k[0] === '1'; j.receiveShadow = k[2] === '1'; j.userData.junta = true; pai.add(j); }
  }
  const serve = (m, fora) => m.isMesh && !m.userData.junta && !fora.has(m) && !m.material.transparent && !m.material.wireframe && !(m.material.emissiveIntensity > 0 && m.material.emissive.getHex());
  function juntaTudo(raiz, fora = new Set()) { raiz.updateWorldMatrix(true, true); const l = []; raiz.traverse(m => { if (serve(m, fora)) l.push(m); }); if (l.length) funde(l, raiz.matrixWorld.clone().invert(), raiz); } // cenário: tudo parado
  function juntaPorGrupo(raiz, fora = new Set()) { const gs = []; raiz.traverse(g => { if (!g.isMesh && !g.isSprite) gs.push(g); }); gs.forEach(g => { const l = g.children.filter(m => serve(m, fora)); if (l.length > 1) funde(l, null, g); }); } // boneco: cada parte que mexe continua separada
  const descarta = raiz => raiz.traverse(m => { if (m.userData.junta) m.geometry.dispose(); });
  return { mat, peca, grupo, emoji, solta, juntaTudo, juntaPorGrupo, descarta };"""),
    ("  return { g, corpo, pernas, rabo, cab, olhos,", "  K.juntaPorGrupo(g, new Set([lingua, halo]));\n  return { g, corpo, pernas, rabo, cab, olhos,"),
    ("  const mao = grupo(bracos[1], 0, -.52, .06);\n", "  const mao = grupo(bracos[1], 0, -.52, .06); K.juntaPorGrupo(g);\n"),
    ("  return { g, corpo, bracos, cab: c, olhos, antena,", "  K.juntaPorGrupo(g, new Set([antena]));\n  return { g, corpo, bracos, cab: c, olhos, antena,"),
    ("rodas.push(r); }\n", "rodas.push(r); }\n  K.juntaPorGrupo(g);\n"),
    # medidas e enquadramento
    ("LZ = 6.6, CZ = 1.5", "LZ = 7.8, CZ = 1.6"),
    ("casa = { x: cx, z: 5 };", "casa = { x: cx, z: RUA - 3.1 };"),
    ("const h = grupo(predio, cx, 0, 4.4);", "const h = grupo(predio, cx, 0, RUA - 3.7);"),
    ("peca(h, 'cone', '#C2410C', [0, 2.95, 0], [3.3, 1.5, 2.9], { rot: [0, Math.PI / 4, 0] });", "peca(h, 'telhado', '#C2410C', [0, 2.9, 0], [3.3, 1.5, 2.75]); peca(h, 'cubo', '#92400E', [1.2, 3.1, -.5], [.4, 1.1, .4]);"),
    ("[cx + .6, -.06, 7.1], [1, .1, 2.2]", "[cx + .6, -.06, RUA - 1], [1, .1, 2.2]"),
    ("rc.p.set(cx, 4.1, 4.4);", "rc.p.set(cx, 3.9, RUA - 3.7);"),
    ("[0, 3.55, -(CZ + LZ) - .02], [Math.min(larg * .5, 14), 1.05, .2]);", "[0, 4.75, -(CZ + LZ) - .02], [Math.min(larg * .5, 14), 1.2, .2]); for (const s of [-1, 1]) peca(predio, 'cubo', '#94A3B8', [s * Math.min(larg * .22, 6), 3.5, -(CZ + LZ) - .02], [.14, 1.6, .14]);"),
    ("l.p.set(0, 3.35, -(CZ + LZ) + .15);", "l.p.set(0, 4.42, -(CZ + LZ) + .15);"),
    ("top: 17, bottom: -17,", "top: 20, bottom: -20,"),
    ("    predio.traverse(o => { if (!moveis.some(m => m.o === o)) { o.updateMatrix(); } });\n", "    K.juntaTudo(predio, new Set(moveis.map(m => m.o)));\n"),
    ("if (predio) { cena.remove(predio); }", "if (predio) { K.descarta(predio); cena.remove(predio); }"),
    ("if (c.movG) c.g.remove(c.movG); for", "if (c.movG) { K.descarta(c.movG); c.g.remove(c.movG); } for"),
    ("[-w / 2 + .2, a + .12, -.28], [.26, .16, .2]); } }\n    }\n", "[-w / 2 + .2, a + .12, -.28], [.26, .16, .2]); } }\n    }\n    K.juntaTudo(c.movG, new Set(moveis.map(m => m.o)));\n"),
    ("function tira(o, mapa) { cena.remove(o.g);", "function tira(o, mapa) { K.descarta(o.g); cena.remove(o.g);"),
    ("""  function geral() { const asp = cam.aspect, h = Math.tan(cam.fov * Math.PI / 360), L = larg + 11.5, d = Math.max(L / 2 / (h * asp) + 5, 13 / h * .92); alvo.set(-2.7, 0, 1.8); posc.set(-2.7, d * .69, 1.8 + d * .73); }
""", """  // enquadra o prédio inteiro, a casa e a rua em qualquer formato de tela
  const camG = cam.clone(); let gK = '', gA = new THREE.Vector3(), gP = new THREE.Vector3();
  function geral() {
    const k = cam.aspect.toFixed(2) + larg; if (k !== gK) { gK = k; camG.aspect = cam.aspect; camG.updateProjectionMatrix(); let d = 60; const a = new THREE.Vector3(0, 0, 2), dir = new THREE.Vector3(0, .75, .66), h = Math.tan(cam.fov * Math.PI / 360), e = -larg / 2 - 8, r = larg / 2 + 2.6, f = -(CZ + LZ);
      const ps = [[e, 0, VIA + 1.6], [r, 0, VIA + 1.6], [e, 3.8, RUA - 5], [r, 2.9, f], [-larg / 2, 3.6, f], [0, 5.5, f]].map(p => new THREE.Vector3(...p));
      for (let i = 0; i < 14; i++) { camG.position.copy(a).addScaledVector(dir, d); camG.lookAt(a); camG.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; ps.forEach(p => { v3.copy(p).project(camG); x0 = Math.min(x0, v3.x); x1 = Math.max(x1, v3.x); y0 = Math.min(y0, v3.y); y1 = Math.max(y1, v3.y); });
        a.x += (x0 + x1) / 2 * d * h * cam.aspect; a.z -= (y0 + y1) / 2 * d * h / .75; d *= Math.max((x1 - x0) / 1.95, (y1 - y0) / 1.86); }
      gA.copy(a); gP.copy(a).addScaledVector(dir, d); }
    alvo.copy(gA); posc.copy(gP);
  }
"""),
    ("Math.max(.62, Math.min(1.15, 34 / dist))", "Math.max(.8, Math.min(1.15, 34 / dist))"),
    # ritmo real em aparelho lento e sombra em quadros alternados
    ("const dt = Math.min(.05, cru); T += dt;", "const dt = Math.min(.12, cru); T += dt;"),
    ("tickCam(dt); ren.render(cena, cam);", "tickCam(dt); ren.shadowMap.needsUpdate = (par = !par); ren.render(cena, cam);"),
    ("let ant = 0, lentos = 0, quadros = 0;", "let ant = 0, lentos = 0, quadros = 0, par = false; ren.shadowMap.autoUpdate = false;"),
    # a van só volta depois de deixar o pet em casa
    ("lug = v.status === 'parada' || espera || saindo && o.em === 'loja' ? 'loja' : 'casa'", "leva = [...pets.values()].some(p => p.naVan && p.fase === 'casa_fim'), lug = !leva && (v.status === 'parada' || espera || saindo && o.em === 'loja') ? 'loja' : 'casa'"),
    ("if (inicio) gente.forEach(o => { if (o.robo && o.q.fala) fala(o, o.q.fala, 6, 'ia'); });", "if (inicio) { const o = [...gente.values()].find(o => o.robo && o.q.fala); if (o) fala(o, o.q.fala, 6, 'ia'); }"),
    ("_d: { pets, gente, vans, cam, ren,", "_d: { pets, gente, vans, cam, ren, orb,"),
])
edita("faz_paginas.py", [(".lado{min-height:0;overflow:hidden}\\n", ".lado{min-height:0;overflow:hidden}.lado .feed{min-height:150px}.lado .eqa{max-height:210px}\\n")])
t = (A / "teste_cena3.py").read_text(encoding="utf-8")
i, f = t.index("    for n, nome in enumerate("), t.index("    tv.close()\n")
t = t[:i] + '''    print("desenhos:", tv.evaluate("CENA._d.ren.info.render.calls"), "quadros/s geral:", tv.evaluate("new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<2500?requestAnimationFrame(f):r(Math.round(n/2.5))};f()})"))
    for nome in ("Thor", "Mia", "Fred"):
        tv.evaluate("n=>{const d=CENA._d,o=[...d.pets.values()].find(x=>x.d.nome===n),g=o.g.position;d.modo='livre';d.orb.minDistance=2;d.orb.target.set(g.x,g.y+.7,g.z);d.cam.position.set(g.x+1,g.y+2.4,g.z+5)}", nome)
        tv.wait_for_timeout(500); foto("13_" + nome)
''' + t[f:]
(A / "teste_cena3.py").write_text(t, encoding="utf-8", newline="\n")
print("ajustado")
