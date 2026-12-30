# -*- coding: utf-8 -*-
"""Só leitura: como a oficina de vídeo narra (rota, vozes, nome dos arquivos)."""
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
cmd = r"""C=$(docker ps -q -f name=video-oficina | head -1); docker ps --format '{{.Names}} {{.Status}}' | grep -i oficina
F=$(docker exec $C sh -c "grep -rl --include=*.py 'narrar' / 2>/dev/null | grep -v site-packages | head -5"); echo "$F"
for f in $F; do echo "== $f"; docker exec $C grep -nE 'narra|voz|VOZ|Multilingual|MAX|limite|48' $f | head -70; done
f=$(echo "$F" | head -1); L=$(docker exec $C grep -n 'def .*narr' $f | head -1 | cut -d: -f1); docker exec $C sed -n "${L},$((L+75))p" $f"""
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", cmd], capture_output=True, timeout=80)
print(r.stdout.decode("utf-8", "replace")[-14000:], r.stderr.decode("utf-8", "replace")[-600:])
