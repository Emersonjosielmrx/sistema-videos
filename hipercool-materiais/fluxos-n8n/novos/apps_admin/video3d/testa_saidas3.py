# -*- coding: utf-8 -*-
"""1) mostra e encerra só os 'python -' que os meus testes deixaram na oficina; 2) testa o transcritor da 209 com voz de IA."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def ssh(host, cmd, tempo):
    try:
        r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", host, "bash -s"], input=cmd.encode(), capture_output=True, timeout=tempo)
        t = r.stdout + r.stderr
    except subprocess.TimeoutExpired as e:
        t = (e.stdout or b"") + (e.stderr or b"") + b"\n!! passou do tempo"
    print(re.sub(r"(AIza|sk-|Bearer |hf_)[\w\-.]+", r"\1***", t.decode("utf-8", "replace"))[-6000:], flush=True)


ssh("hermes-bloqueio", r"""C=$(docker ps -q -f name=video-oficina | head -1)
echo "== processos na oficina"; docker top $C -eo pid,etimes,pcpu,args | cut -c1-140
# meus: exatamente 'python -' (script pela entrada), com menos de 1 hora
docker top $C -eo pid,etimes,args | awk '$2<3600 && $3=="python" && $4=="-" && NF==4 {print $1}' | while read p; do echo "encerra $p"; kill $p; done
sleep 2; echo "== depois"; docker top $C -eo pid,etimes,pcpu,args | cut -c1-140
docker exec $C grep -nE '^DADOS|DADOS *=' /app/app.py""", 60)

PY = r"""
import glob, json, os, re, time, urllib.request, uuid
m = re.search(r'^DADOS\s*=.*?["\'](/[^"\']+)["\']', open('/app/app.py', encoding='utf-8').read(), re.M)
pasta = m.group(1); fs = sorted(glob.glob(pasta + '/trabalho/*3d*/narra_00.mp3'), key=os.path.getmtime)
fs = [f for f in fs if os.path.getsize(f) > 30000][-1:]
print('voz de IA:', fs, flush=True)
U = 'http://209.145.60.53:8000/v1/'
def tr(modelo):
    b = uuid.uuid4().hex; corpo = b''
    for k, v in (('model', modelo), ('language', 'pt'), ('response_format', 'verbose_json'), ('timestamp_granularities[]', 'word')):
        corpo += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    corpo += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + open(fs[0], 'rb').read() + f'\r\n--{b}--\r\n'.encode()
    t = time.time()
    try:
        r = json.loads(urllib.request.urlopen(urllib.request.Request(U + 'audio/transcriptions', data=corpo, headers=dict([('Content-Type', 'multipart/form-data; boundary=' + b)])), timeout=60).read())
        ws = r.get('words') or []
        print(modelo, round(time.time() - t, 1), 's | audio', r.get('duration'), 's |', len(ws), 'palavras |', r.get('text'), '|', ws[:3], flush=True)
    except Exception as e: print(modelo, 'FALHOU', round(time.time() - t, 1), 's', e, getattr(e, 'read', lambda: b'')()[:300], flush=True)
if fs:
    for _ in range(3): tr('Systran/faster-whisper-small')
"""
ssh("hermes-bloqueio", "C=$(docker ps -q -f name=video-oficina | head -1); timeout 200 docker exec -i $C timeout 195 python - <<'FIMPY'\n" + PY + "\nFIMPY\n", 215)
ssh("hermes-staging", "uptime; free -m | sed -n 2p; docker stats --no-stream whisper-remote; docker logs --tail 12 whisper-remote 2>&1 | cut -c1-200", 60)
