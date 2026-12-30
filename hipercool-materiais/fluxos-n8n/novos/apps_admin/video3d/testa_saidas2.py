# -*- coding: utf-8 -*-
"""Testa, a partir da VPS 157 (onde o n8n roda), o transcritor da 209 com voz de IA. Não muda nada nas VPS.
Também mostra (sem chaves) com que nome o roteador recebe os pedidos do claude-sonnet-4.5."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
JS = r"""
let all; const f = '/app/data/storage.sqlite';
try { const D = require('better-sqlite3'); const d = new D(f, { readonly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
catch (e) { const { DatabaseSync } = require('node:sqlite'); const d = new DatabaseSync(f, { readOnly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
for (const r of all("select requested_model m, count(*) n, sum(status=200) ok from call_logs where timestamp > ? and provider='kiro' group by 1 order by 2 desc limit 8", new Date(Date.now() - 6 * 3600e3).toISOString())) console.log(r.m, r.ok + '/' + r.n);
"""
C157 = "echo '== nomes kiro'; docker exec -i -w /app omniroute node - <<'FIMJS'\n" + JS + "\nFIMJS\n" + r"""
C=$(docker ps -q -f name=video-oficina | head -1)
docker exec -i $C python - <<'FIMPY'
import glob, json, os, time, urllib.request, uuid
fs = sorted(glob.glob('/**/trabalho/*3d*/narra_00.mp3', recursive=True), key=os.path.getmtime)
fs = [f for f in fs if os.path.getsize(f) > 30000][-1:]
print('arquivo de voz de IA:', fs)
U = 'http://209.145.60.53:8000/v1/'
try: print('modelos:', urllib.request.urlopen(U + 'models', timeout=20).read().decode()[:700])
except Exception as e: print('modelos falhou:', e)
def tr(modelo):
    b = uuid.uuid4().hex; corpo = b''
    for k, v in (('model', modelo), ('language', 'pt'), ('response_format', 'verbose_json'), ('timestamp_granularities[]', 'word')):
        corpo += f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    corpo += f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + open(fs[0], 'rb').read() + f'\r\n--{b}--\r\n'.encode()
    t = time.time()
    try:
        r = json.loads(urllib.request.urlopen(urllib.request.Request(U + 'audio/transcriptions', data=corpo, headers=dict([('Content-Type', 'multipart/form-data; boundary=' + b)])), timeout=45).read())
        ws = r.get('words') or []
        print(modelo, round(time.time() - t, 1), 's | audio', r.get('duration'), 's |', len(ws), 'palavras |', r.get('text'), '|', ws[:3], flush=True)
    except Exception as e: print(modelo, 'FALHOU', round(time.time() - t, 1), 's', e, getattr(e, 'read', lambda: b'')()[:300], flush=True)
if fs:
    for _ in range(3): tr('Systran/faster-whisper-small')
FIMPY"""
C209 = r"""uptime; free -m | sed -n 2p; docker stats --no-stream whisper-remote; docker logs --since 25m whisper-remote 2>&1 | grep -iE "load|transcri|error" | tail -15 | cut -c1-220
echo '== 209: modelo configurado'; docker inspect whisper-remote --format '{{range .Config.Env}}{{println .}}{{end}}' | grep -iE 'WHISPER|MODEL' | grep -viE 'key|token'
docker exec whisper-remote ls /root/.cache/huggingface/hub 2>/dev/null; echo '== quem usou (ultimas linhas)'; docker logs --tail 12 whisper-remote 2>&1 | cut -c1-200"""
for host, cmd in (("hermes-staging", C209), ("hermes-bloqueio", C157), ("hermes-staging", "uptime; free -m | sed -n 2p; docker stats --no-stream whisper-remote; docker logs --since 25m whisper-remote 2>&1 | grep -iE 'load|transcri|error' | tail -15 | cut -c1-220")):
    r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", host, "bash -s"], input=cmd.encode(), capture_output=True, timeout=200)
    t = (r.stdout + r.stderr).decode("utf-8", "replace")
    print(re.sub(r"(AIza|sk-|Bearer |hf_)[\w\-.]+", r"\1***", t)[-6000:], flush=True)
