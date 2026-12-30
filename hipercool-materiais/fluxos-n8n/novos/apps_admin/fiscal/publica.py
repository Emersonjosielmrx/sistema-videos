# -*- coding: utf-8 -*-
"""Roda no pc1: guarda cópia do que está no ar, aplica o schema e publica o fluxo pelo ID."""
import json
import subprocess
import sys
import time
from pathlib import Path

A = Path(__file__).parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
import n8n_servidor as s  # noqa: E402

FERR = str(A.parent / "_ferr" / "sql.py")
WID = "ZuqCqKmJSYbizPYe"
bk = A / "backup"
bk.mkdir(exist_ok=True)
q = time.strftime("%Y%m%d_%H%M%S")

st, w = s.api("GET", f"/workflows/{WID}", tempo=40)
assert st == 200, w
(bk / f"fluxo_{q}.json").write_text(json.dumps(w, ensure_ascii=False, indent=1), encoding="utf-8")
orig = json.loads((A / "fluxo_original_22dez.json").read_text(encoding="utf-8"))
meu = json.loads((A / "fiscal.json").read_text(encoding="utf-8"))
NOSSOS = {n["name"] for n in orig["nodes"] + meu["nodes"]} | {"Nota 5"}
if {n["name"] for n in w["nodes"]} - NOSSOS:
    sys.exit(f"PAREI: alguém mudou o fluxo em {w['updatedAt']}")

dump = ("C=$(docker ps -q -f name=postgres2_postgres2); docker exec $C pg_dump -U postgres -d apps_aulas -t 'af_*'; "
        "docker exec $C psql -U postgres -d apps_aulas -AtX -c \"SELECT pg_get_functiondef(oid)||';' FROM pg_proc WHERE proname LIKE 'af\\_%'\"")
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", dump], capture_output=True, timeout=90)
assert r.returncode == 0 and b"af_escritorios" in r.stdout and b"FUNCTION public.af_api" in r.stdout, r.stderr.decode()[-500:]
(bk / f"banco_{q}.sql").write_bytes(r.stdout)
print("cópias em", bk, q, len(r.stdout), "bytes")

(A / "aplica.sql").write_text("BEGIN;\nSET LOCAL ROLE aulas;\nSET LOCAL client_min_messages = warning;\n" + (A / "schema.sql").read_text(encoding="utf-8") + "\nCOMMIT;\n", encoding="utf-8", newline="\n")
r = subprocess.run([sys.executable, FERR, "aplica", str(A / "aplica.sql")], capture_output=True, timeout=120)
print("banco:", r.returncode, r.stdout.decode("utf-8", "replace")[-600:])
if r.returncode:
    sys.exit(1)
r = subprocess.run([sys.executable, "gera.py", "publica"], cwd=A, capture_output=True, timeout=150)
print(r.stdout.decode("utf-8", "replace"), r.stderr.decode("utf-8", "replace")[-800:])
