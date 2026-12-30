# -*- coding: utf-8 -*-
"""Só leitura: rotas de áudio, narração e guarda de vídeo da oficina; fluxos no ar que já transcrevem áudio."""
import json
import re
import subprocess
import sys

sys.path.insert(0, r"D:\hipercool-materiais\fluxos-n8n\ferramentas")
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import n8n_servidor as s  # noqa: E402

SSH = r"C:\Program Files\Git\usr\bin\ssh.exe"
CMD = r"""C=$(docker ps -q -f name=video-oficina | head -1)
docker exec -i $C sh <<'E'
sed -n 1,70p /app/app.py
echo "=== ROTAS"
grep -n -A40 -E 'api/(narrar|guardar_video|preparar|status/\{job\})"' /app/app.py
echo "=== VOZ"
grep -n -iE 'whisper|transcri|edge_tts|piper|kokoro' /app/app.py | head -40
E
"""
x = subprocess.run([SSH, "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", "hermes-bloqueio", "bash -s"], input=CMD.encode(), capture_output=True, timeout=60)
print("rc", x.returncode, (x.stdout + x.stderr).decode("utf-8", "replace")[:24000])
print("=== FLUXOS QUE TRANSCREVEM")
n = 0
for f in s.todos(ativos=True):
    for no in f["nodes"]:
        t = json.dumps(no["parameters"], ensure_ascii=False)
        if re.search(r"audio/transcriptions|\btranscribe\b", t) and n < 5:
            n += 1
            print(f["id"], f["name"][:60], "|", no["name"], no["type"], no.get("typeVersion"), list(no.get("credentials", {})), t[:900])
