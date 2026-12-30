# -*- coding: utf-8 -*-
"""Uma vez só: transcrição no Whisper da 209 e roteiro no Claude; Gemini vira reserva. Guarda .bak2."""
from pathlib import Path

A = Path(__file__).parent


def edita(nome, *pares):
    p = A / nome
    t = p.read_text(encoding="utf-8")
    novo = t
    for a, b in pares:
        assert novo.count(a) == 1, (nome, novo.count(a), a[:80])
        novo = novo.replace(a, b)
    (A / (nome + ".bak2")).write_text(t, encoding="utf-8", newline="\n")
    p.write_text(novo, encoding="utf-8", newline="\n")
    print("ok", nome)


edita("prepara.js",
      ("pedido: pede('gemini/gemini-3.1-flash-lite', content, temp, max), reserva: pede('gemini/gemini-3.5-flash', content, temp, max)",
       "b64: tipo === 'transcrever' ? p.b64 : undefined,\n  pedido: tipo === 'transcrever' ? null : pede('kiro/claude-sonnet-4.5', content, temp, max), reserva: pede('gemini/gemini-3.1-flash-lite', content, temp, max)"))

edita("confere.js",
      ("let j = null;\n", "let j = null, exato = false;\n"),
      ("const falhou = m =>", "// resposta do transcritor próprio (Whisper): já vem com o tempo certo de cada palavra\nif (tipo === 'transcrever' && Array.isArray(r.words)) { exato = true; j = { palavras: r.words.map(x => ({ w: x.word, i: x.start, f: x.end })) }; }\nconst falhou = m =>"),
      ("{ ok: true, palavras: ps }", "{ ok: true, exato, palavras: ps }"))

edita("painel.html",
      ("function acerta(ps, s) {\n  if (!ps.length) return [];", "function acerta(ps, s, exato) {\n  if (!ps.length) return [];"),
      ("  if ((Math.abs(f0 - b) > .8", "  if (!exato && (Math.abs(f0 - b) > .8"),
      ("acerta(j.palavras, x.s)", "acerta(j.palavras, x.s, j.exato)"))

edita("gera.py",
      ("Responde na hora com o número da tarefa; a 🤖 trabalha em segundo plano (se falhar, vai a reserva).",
       "Responde na hora com o número da tarefa e trabalha em segundo plano: 👂 transcreve no servidor próprio, 🤖 escreve o roteiro. Se falhar, vai a reserva."),
      ('pr = f.codigo("🧩 Prepara o pedido", prepara, [1540, -320])\n', '''pr = f.codigo("🧩 Prepara o pedido", prepara, [1500, -320])
au = f.se("🔀 É áudio?", "={{ $json.tipo === 'transcrever' }}", [1660, -320])
wa1 = para_arquivo(f, "🧩 Vira arquivo", "b64", "audio/wav", [1800, -400])
wh = f.no("👂 Transcritor (Whisper)", "n8n-nodes-base.httpRequest", 4.2, {
    "method": "POST", "url": "http://209.145.60.53:8000/v1/audio/transcriptions", "sendBody": True, "contentType": "multipart-form-data",
    "bodyParameters": {"parameters": [{"parameterType": "formBinaryData", "name": "file", "inputDataFieldName": "data"},
                                      {"name": "model", "value": "Systran/faster-whisper-small"}, {"name": "language", "value": "pt"},
                                      {"name": "response_format", "value": "verbose_json"}, {"name": "timestamp_granularities[]", "value": "word"}]},
    "options": {"timeout": 100000, "response": {"response": {"neverError": True}}}}, [1960, -400], onError="continueRegularOutput")
'''),
      ('"🤖 IA ouve ou escreve", "={{ JSON.stringify($json.pedido) }}", [1740, -320]', '"🤖 IA escreve o roteiro", "={{ JSON.stringify($json.pedido) }}", [1880, -240]'),
      ("[1940, -320])\nok", "[2120, -320])\nok"),
      ("[2140, -320])", "[2260, -320])"),
      ("[2140, -120], tempo", "[2260, -120], tempo"),
      ("[2340, -120])", "[2400, -120])"),
      ("f.cadeia(ja, pr, ia, c1, ok)", "f.cadeia(ja, pr, au)\nf.liga(au, wa1, 0)\nf.liga(au, ia, 1)\nf.cadeia(wa1, wh, c1, ok)\nf.liga(ia, c1)"),
      ("grava, OFICINA, IP", "grava, para_arquivo, OFICINA, IP"))
