# -*- coding: utf-8 -*-
"""Só leitura na VPS 157: por que a voz e a transcrição demoram. Não mostra chaves."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
CMD = r"""C=$(docker ps -q -f name=video-oficina | head -1)
docker exec $C python -c "
import urllib.request,json,time
for rod in range(3):
  for v in 'pt-BR-ThalitaMultilingualNeural pt-BR-FranciscaNeural en-US-AndrewMultilingualNeural en-US-BrianMultilingualNeural'.split():
    t=time.time()
    d=json.dumps(dict(job='diag3dvoz',voz=v,taxa='+8%',segmentos=list((dict(n=0,texto='Eu comprei uma cama nova para ele.'),)))).encode()
    try:
      r=json.loads(urllib.request.urlopen(urllib.request.Request('http://localhost:8000/videos/api/narrar',data=d,headers=dict([('Content-Type','application/json')])),timeout=55).read())['trechos'][0]
      print(rod,v,round(time.time()-t,1),'s',r.get('erro') or 'ok',flush=True)
    except Exception as e: print(rod,v,e)
"
echo "== roteador, ultimas linhas"; timeout 20 docker logs --since 40m --tail 60 omniroute 2>&1 | cut -c1-240"""
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", CMD], capture_output=True, timeout=240)
t = (r.stdout + r.stderr).decode("utf-8", "replace")
t = re.sub(r"(AIza|sk-|Bearer )[\w\-.]+", r"\1***", t)
t = re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", t)
print(t[-14000:])
