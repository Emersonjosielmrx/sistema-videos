# -*- coding: utf-8 -*-
"""Roda no pc1. `banco.py testa` = tudo com ROLLBACK; `banco.py aplica` = grava o schema, o motor e os modelos."""
import subprocess
import sys
from pathlib import Path

A = Path(__file__).parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
q = lambda t: "$arq7$" + t + "$arq7$"  # noqa: E731
sql = "BEGIN;\nSET LOCAL ROLE aulas;\nSET LOCAL client_min_messages = warning;\n" + (A / "schema.sql").read_text(encoding="utf-8")
for nome, tipo in (("motor.js", "text/javascript; charset=UTF-8"), ("modelos.json", "application/json; charset=UTF-8")):
    t = (A / "junta" / nome).read_text(encoding="utf-8")
    assert "$arq7$" not in t
    sql += f"\nINSERT INTO v3d_arquivo (nome, tipo, corpo) VALUES ('{nome}', '{tipo}', {q(t)}) ON CONFLICT (nome) DO UPDATE SET tipo = excluded.tipo, corpo = excluded.corpo, atualizado_em = now();\n"
if sys.argv[1] == "aplica":
    sql += "\nCOMMIT;\n"
else:
    sql += r"""
DO $t$
DECLARE a jsonb; b jsonb; ta text; tb text; r jsonb; cod text; n int := 0;
BEGIN
  r := v3d_api('{"acao":"cadastro","nome":"Zé Teste","senha":"123","ip":"t"}'); ASSERT r->>'ok' = 'false', 'senha curta'; n := n + 1;
  a := v3d_api('{"acao":"cadastro","nome":"Zé Teste","senha":"<SEGREDO_REMOVIDO>","ip":"t"}'); ASSERT a->>'ok' = 'true' AND a->>'conta' LIKE 'ze-teste-%', a::text; ta := a->>'token'; n := n + 1;
  b := v3d_api('{"acao":"cadastro","nome":"Outra","senha":"<SEGREDO_REMOVIDO>","ip":"t"}'); tb := b->>'token';
  r := v3d_api(jsonb_build_object('acao', 'login', 'conta', a->>'conta', 'senha', 'errada', 'ip', 't')); ASSERT r->>'ok' = 'false', 'senha errada'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'login', 'conta', a->>'conta', 'senha', 'segredo1', 'ip', 't')); ASSERT r->>'ok' = 'true', r::text; n := n + 1;
  r := v3d_api('{"acao":"transcrever"}'); ASSERT r->>'sair' = 'true' AND r->>'fazer' IS NULL, 'IA sem conta'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'transcrever', 'token', ta)); ASSERT r->>'fazer' = 'ia', r::text; n := n + 1; cod := r->>'tarefa';
  r := v3d_api(jsonb_build_object('acao', 'tarefa', 'token', ta, 'id', cod)); ASSERT r->>'esperando' = 'true', r::text; n := n + 1;
  PERFORM v3d_guarda(cod, '{"ok":true,"palavras":[]}');
  r := v3d_api(jsonb_build_object('acao', 'tarefa', 'token', tb, 'id', cod)); ASSERT r->>'ok' = 'false', 'vazou tarefa'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'tarefa', 'token', ta, 'id', cod)); ASSERT r ? 'palavras' AND NOT r ? 'esperando', r::text; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'roteiro', 'token', ta, 'frases', '[]'::jsonb)); ASSERT r->>'ok' = 'false', 'sem frase'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'narrar', 'token', ta, 'voz', 'homem', 'textos', '["um","dois"]'::jsonb));
  ASSERT r->'pedido'->>'voz' = 'en-US-AndrewMultilingualNeural' AND r->'pedido'->'segmentos'->1->>'texto' = 'dois' AND r->'pedido'->>'job' ~ '^v3d[0-9a-f]{24}$', r::text; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'projeto_salvar', 'token', ta, 'titulo', 'Meu', 'dados', '{"partes":[1,2]}'::jsonb)); ASSERT r->>'ok' = 'true', r::text; cod := r->>'codigo'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'projetos', 'token', ta)); ASSERT r->'projetos'->0->>'partes' = '2', r::text; n := n + 1;
  -- outra conta não vê, não muda e não apaga
  r := v3d_api(jsonb_build_object('acao', 'projeto_ver', 'token', tb, 'codigo', cod)); ASSERT r->>'ok' = 'false', 'vazou ver'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'projeto_salvar', 'token', tb, 'codigo', cod, 'dados', '{}'::jsonb)); ASSERT r->>'ok' = 'false', 'vazou salvar'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'projeto_excluir', 'token', tb, 'codigo', cod)); ASSERT r->>'ok' = 'false', 'vazou excluir'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'projeto_excluir', 'token', ta, 'codigo', cod)); ASSERT r->>'ok' = 'true', r::text; n := n + 1;
  FOR i IN 1..31 LOOP r := v3d_api(jsonb_build_object('acao', 'roteiro', 'token', tb, 'frases', '[1]'::jsonb)); END LOOP; ASSERT r->>'ok' = 'false', 'limite'; n := n + 1;
  r := v3d_api(jsonb_build_object('acao', 'sair', 'token', ta)); r := v3d_api(jsonb_build_object('acao', 'eu', 'token', ta)); ASSERT r->>'sair' = 'true', 'saiu'; n := n + 1;
  ASSERT (SELECT length(corpo) > 900000 FROM v3d_arq('modelos.json')) AND (SELECT tipo LIKE 'text/javascript%' FROM v3d_arq('motor.js')) AND (SELECT count(*) = 1 FROM v3d_arq('nada')), 'arquivos'; n := n + 1;
  ASSERT v3d_faxina()->>'ok' = 'true', 'faxina'; n := n + 1;
  RAISE WARNING 'TESTES OK: %', n;
END $t$;
ROLLBACK;
"""
(A / "_banco.sql").write_text(sql, encoding="utf-8", newline="\n")
r = subprocess.run([sys.executable, str(A.parent / "_ferr" / "sql.py"), "aplica", str(A / "_banco.sql")], capture_output=True, timeout=150)
print("banco", sys.argv[1], r.returncode, (r.stdout + r.stderr).decode("utf-8", "replace")[-1500:])
sys.exit(r.returncode)
