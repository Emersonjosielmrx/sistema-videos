# -*- coding: utf-8 -*-
"""Uma vez só: IA em segundo plano (tarefa + consulta) e novas tentativas na voz. Guarda .bak de cada arquivo."""
from pathlib import Path

A = Path(__file__).parent


def edita(nome, *pares):
    p = A / nome
    t = p.read_text(encoding="utf-8")
    (A / (nome + ".bak")).write_text(t, encoding="utf-8", newline="\n")
    for a, b in pares:
        assert t.count(a) == 1, (nome, t.count(a), a[:80])
        t = t.replace(a, b)
    p.write_text(t, encoding="utf-8", newline="\n")
    print("ok", nome)


edita("schema.sql",
      ("CREATE OR REPLACE FUNCTION v3d_t(", """-- pedido à IA em segundo plano: a página pergunta até ficar pronto. A resposta (só texto) some em 1 hora.
CREATE TABLE IF NOT EXISTS v3d_tarefa (id text PRIMARY KEY, conta_id int NOT NULL REFERENCES v3d_conta(id) ON DELETE CASCADE, resposta jsonb, criado_em timestamptz NOT NULL DEFAULT now());

CREATE OR REPLACE FUNCTION v3d_t("""),
      ("-- motor 3D e modelos (ficam", """CREATE OR REPLACE FUNCTION v3d_nova_tarefa(cid int) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE i text := v3d_cod(32);
BEGIN
  DELETE FROM v3d_tarefa WHERE criado_em < now() - interval '1 hour';
  INSERT INTO v3d_tarefa (id, conta_id) VALUES (i, cid);
  RETURN jsonb_build_object('ok', true, 'fazer', 'ia', 'tarefa', i);
END $$;
CREATE OR REPLACE FUNCTION v3d_guarda(pid text, r jsonb) RETURNS jsonb LANGUAGE sql AS $$
  WITH x AS (UPDATE v3d_tarefa SET resposta = r WHERE id = pid RETURNING 1) SELECT jsonb_build_object('ok', EXISTS (SELECT 1 FROM x)) $$;

-- motor 3D e modelos (ficam"""),
      ("  DELETE FROM v3d_limite WHERE janela < now() - interval '2 days';", "  DELETE FROM v3d_tarefa WHERE criado_em < now() - interval '1 hour';\n  DELETE FROM v3d_limite WHERE janela < now() - interval '2 days';"),
      ("""60, interval '1 hour');
    RETURN jsonb_build_object('ok', true, 'fazer', 'ia');""", """60, interval '1 hour');
    RETURN v3d_nova_tarefa(c.id);
  ELSIF acao = 'tarefa' THEN
    SELECT resposta INTO r FROM v3d_tarefa WHERE id = v3d_t(p, 'id', 40) AND conta_id = c.id;
    IF NOT FOUND THEN PERFORM v3d_erro('Esse pedido passou do tempo. Tente de novo.'); END IF;
    RETURN coalesce(r, jsonb_build_object('ok', true, 'esperando', true));"""),
      ("""30, interval '1 hour');
    RETURN jsonb_build_object('ok', true, 'fazer', 'ia');""", """30, interval '1 hour');
    RETURN v3d_nova_tarefa(c.id);"""),
      ("pr v3d_projeto; tok text;", "pr v3d_projeto; tok text; r jsonb;"))

edita("banco.py",
      ("ASSERT r->>'fazer' = 'ia', r::text; n := n + 1;", """ASSERT r->>'fazer' = 'ia', r::text; n := n + 1; cod := r->>'tarefa';
  r := v3d_api(jsonb_build_object('acao', 'tarefa', 'token', ta, 'id', cod)); ASSERT r->>'esperando' = 'true', r::text; n := n + 1;
  PERFORM v3d_guarda(cod, '{"ok":true,"palavras":[]}');
  r := v3d_api(jsonb_build_object('acao', 'tarefa', 'token', tb, 'id', cod)); ASSERT r->>'ok' = 'false', 'vazou tarefa'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'tarefa', 'token', ta, 'id', cod)); ASSERT r ? 'palavras' AND NOT r ? 'esperando', r::text; n := n + 1;"""))

edita("confere.js",
      ("  const ps = j.palavras.map(x => ({ w: String((x && x.w) || '').trim().slice(0, 60), i: Number(x && x.i), f: Number(x && x.f) }))",
       "  // sem o fim da palavra: usa o começo da próxima\n  const ps = j.palavras.map((x, k, l) => ({ w: String((x && x.w) || '').trim().slice(0, 60), i: Number(x && x.i), f: Number(x && x.f != null ? x.f : l[k + 1] ? l[k + 1].i : Number(x && x.i) + 0.4) }))"))

edita("gera.py",
      ("Se a 🤖 falhar, a reserva responde.\"", "Responde na hora com o número da tarefa; a 🤖 trabalha em segundo plano (se falhar, vai a reserva).\""),
      ("pr = f.codigo(\"🧩 Prepara o pedido\", prepara, [1320, -320])", "ja = f.responde_json(\"📤 Já começou\", \"{ ok: true, tarefa: $json.r.tarefa }\", [1320, -320])\npr = f.codigo(\"🧩 Prepara o pedido\", prepara, [1540, -320])"),
      ("json.reserva) }}\", [1980, -140], tempo=100000)", "json.reserva) }}\", [1980, -140], tempo=100000)\nfor x in f.nos:  # sem repetir no mesmo modelo: a reserva entra mais rápido\n    if x[\"name\"].startswith(\"🤖\"):\n        x[\"retryOnFail\"] = False"),
      ("$json.pedido) }}\", [1540, -320]", "$json.pedido) }}\", [1740, -320]"),
      ("encoding=\"utf-8\"), [1760, -320])", "encoding=\"utf-8\"), [1940, -320])"),
      ("[1960, -320])", "[2140, -320])"),
      ("[1980, -140], tempo", "[2140, -120], tempo"),
      ("[2180, -140])", "[2340, -120])"),
      ("ri = f.responde_json(\"📤 Responde (IA)\", \"$json\", [2380, -320])", "ri = postgres(f, \"🐘 Guarda a resposta\", \"SELECT v3d_guarda($1, $2::jsonb) AS r\", \"={{ [$('🐘 v3d_api').first().json.r.tarefa, JSON.stringify($json)] }}\", [2380, -320])"),
      ("f.liga(sw, pr, 0)\nf.cadeia(pr, ia, c1, ok)", "f.liga(sw, ja, 0)\nf.cadeia(ja, pr, ia, c1, ok)"))

edita("painel.html",
      ("// palavras da IA → tempos", """// transcrição e roteiro rodam em segundo plano: pergunta de 2 em 2 s até ficar pronto
async function pedeIA(acao, dados) {
  let erro = '';
  for (let v = 0; v < 2; v++) {
    const j = await api(acao, dados, 1); if (!j.ok) { erro = j.erro; if (j.sair) break; continue; }
    const fim = Date.now() + 230000;
    while (Date.now() < fim) {
      await new Promise(r => setTimeout(r, 2000));
      const r = await api('tarefa', { id: j.tarefa }); if (r.esperando) continue;
      if (r.ok) return r; erro = r.erro; break;
    }
  }
  throw new Error(erro || 'A IA demorou demais. Tente de novo em alguns minutos.');
}
// o serviço de voz às vezes falha por instantes: tenta 3 vezes
async function narra(voz, textos) {
  let j; for (let i = 0; i < 3; i++) { j = await api('narrar', { voz, textos }, 1); if (j.ok || j.sair) break; await new Promise(r => setTimeout(r, 4000)); }
  if (!j.ok) throw new Error(j.erro); return j;
}
// palavras da IA → tempos"""),
      ("const j = await api('transcrever', { b64: await M.wav16(x.s) }); if (!j.ok) throw new Error(j.erro);", "const j = await pedeIA('transcrever', { b64: await M.wav16(x.s) });"),
      ("const r = await api('roteiro', { ...op, frases: frases.map(f => ({ a: f.a, d: f.f - f.i, t: f.t })) }); if (!r.ok) throw new Error(r.erro);", "const r = await pedeIA('roteiro', { ...op, frases: frases.map(f => ({ a: f.a, d: f.f - f.i, t: f.t })) });"),
      ("j = await api('narrar', { voz, textos: falta }); if (!j.ok) throw new Error(j.erro);", "j = await narra(voz, falta);"),
      ("  const j = await chama('narrar', { voz: 'homem', textos: [FALA_EXEMPLO] }); if (!j) return;\n  try { const s", "  try { const j = await narra('homem', [FALA_EXEMPLO]), s"),
      ("O exemplo não carregou. Tente de novo.', true)", "O exemplo não carregou: ' + e.message, true)"),
      ("<p class=\"mu pq\" style=\"margin-top:12px\">Deixe esta página aberta.</p>", "<p class=\"mu pq\" style=\"margin-top:12px\">Pode levar alguns minutos. Deixe esta página aberta.</p>"))

edita("teste_real.py",
      ("    pg.on(\"pageerror\"", "    pg.on(\"response\", lambda r: erros.append(f\"{r.status} {r.url[:150]}\") if r.status >= 400 else None)\n    pg.on(\"pageerror\""),
      ("timeout=90000)\n        diz(\"exemplo", "timeout=150000)\n        diz(\"exemplo"),
      ("timeout=280000)", "timeout=520000)"),
      ("timeout=400000)", "timeout=200000)"))
