# -*- coding: utf-8 -*-
"""Só leitura: o que aconteceu com os pedidos de IA (banco e execuções do n8n)."""
import subprocess
import sys
from pathlib import Path

A = Path(__file__).parent
sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import n8n_servidor as s  # noqa: E402

q = ("SELECT now(); SELECT left(id,6) id, conta_id, criado_em, left(resposta::text, 300) resposta FROM v3d_tarefa ORDER BY criado_em DESC LIMIT 12; "
     "SELECT chave, n, janela FROM v3d_limite ORDER BY janela DESC LIMIT 12;")
r = subprocess.run([sys.executable, str(A.parent / "_ferr" / "sql.py"), "consulta", q], capture_output=True, timeout=60)
print(r.stdout.decode("utf-8", "replace"))
for st in ("running", "error", "waiting"):
    c, d = s.api("GET", f"/executions?workflowId=5PKW9FGxjEGrme4P&limit=10&status={st}")
    print(st, c, [(e["id"], e.get("startedAt"), e.get("stoppedAt")) for e in d.get("data", [])] or d.get("message", "nenhuma"))
