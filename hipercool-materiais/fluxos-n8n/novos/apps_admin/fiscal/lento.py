# -*- coding: utf-8 -*-
"""Só leitura: onde está a demora (banco, n8n ou máquina)?"""
import subprocess
import sys
import time
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://n8n6.inovareinteligenciaartificial.com"
for nome, url, corpo in (("healthz", "/healthz", None), ("página (sem banco)", "/webhook/af-envio", None), ("api", "/webhook/af-api", b'{"acao":"envio_info","link":"x"}')):
    v = []
    for _ in range(6):
        t = time.time()
        rq = urllib.request.Request(B + url, data=corpo, headers={"Content-Type": "application/json", "User-Agent": "teste"})
        urllib.request.urlopen(rq, timeout=40).read()
        v.append(round(time.time() - t, 2))
    print(nome, v)
cmd = ("uptime; nproc; free -m | head -3; vmstat 1 4; docker stats --no-stream --format '{{.CPUPerc}} {{.MemUsage}} {{.Name}}' | sort -rn | head -12; "
       "C=$(docker ps -q -f name=postgres2_postgres2); printf '\\\\timing on\\nSELECT af_api(jsonb_build_object($$acao$$,$$envio_info$$,$$link$$,$$x$$));\\nSELECT af_api(jsonb_build_object($$acao$$,$$envio_info$$,$$link$$,$$x$$));\\nSELECT state, count(*) FROM pg_stat_activity GROUP BY 1;\\n' | docker exec -i $C psql -U postgres -d apps_aulas -X")
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", cmd], capture_output=True, timeout=70)
print(r.stdout.decode("utf-8", "replace"), r.stderr.decode("utf-8", "replace")[-500:])
