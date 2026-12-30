# -*- coding: utf-8 -*-
"""Só leitura na VPS 157: por que a voz e a transcrição demoram. Não mostra chaves."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
CMD = r"""echo "== carga"; uptime; free -m | sed -n 2p; df -h / | tail -1
C=$(docker ps -q -f name=video-oficina | head -1)
echo "== oficina: 3 narracoes diretas"
for i in 1 2 3; do timeout 60 docker exec $C python -c "
import urllib.request,json,time
t=time.time()
d=json.dumps({'job':'diag3d$i','voz':'en-US-AndrewMultilingualNeural','taxa':'+8%','segmentos':[{'n':0,'texto':'Eu comprei uma cama nova para ele.'}]}).encode()
r=urllib.request.urlopen(urllib.request.Request('http://localhost:8000/videos/api/narrar',data=d,headers={'Content-Type':'application/json'}),timeout=55).read().decode()
print(round(time.time()-t,1),'s',r[:330])"; done
echo "== oficina: log"; timeout 15 docker logs --tail 15 $C 2>&1 | cut -c1-220
echo "== roteador"; docker ps --format '{{.Names}} | {{.Ports}} | {{.Status}}' | grep -iE '20128|omni|rout'
R=$(docker ps --format '{{.Names}} {{.Ports}}' | grep 20128 | head -1 | cut -d' ' -f1); echo "R=$R"
[ -n "$R" ] && timeout 20 docker logs --since 25m --tail 3000 $R 2>&1 | grep -iE 'gemini|429|timeout|cooldown|quota|queue|limit' | tail -45 | cut -c1-260
ss -ltnp | grep 20128 | cut -c1-200"""
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", CMD], capture_output=True, timeout=240)
t = (r.stdout + r.stderr).decode("utf-8", "replace")
t = re.sub(r"(AIza|sk-|Bearer )[\w\-.]+", r"\1***", t)
t = re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", t)
print(t[-14000:])
