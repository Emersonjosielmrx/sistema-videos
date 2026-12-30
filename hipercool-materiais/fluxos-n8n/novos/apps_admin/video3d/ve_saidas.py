# -*- coding: utf-8 -*-
"""Só leitura: acerto e tempo por modelo no roteador (3 h) e se há transcritor (whisper) no ar na 209 ou na 157. Sem chaves nem e-mails."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
JS = r"""
let all; const f = '/app/data/storage.sqlite';
try { const D = require('better-sqlite3'); const d = new D(f, { readonly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
catch (e) { const { DatabaseSync } = require('node:sqlite'); const d = new DatabaseSync(f, { readOnly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
const lim = new Date(Date.now() - 3 * 3600e3).toISOString();
const rs = all("select provider, model, count(*) n, sum(status=200) ok, round(avg(case when status=200 then duration end)) ms, max(case when status=200 then duration end) pior, max(case when status=200 then timestamp end) ult from call_logs where timestamp > ? group by provider, model having ok > 0 order by ok desc limit 45", lim);
console.log('provedor | modelo | pedidos | certos | ms medio | ms pior | ultimo certo');
for (const r of rs) console.log([r.provider, r.model, r.n, r.ok, r.ms, r.pior, String(r.ult).slice(11, 19)].join(' | '));
console.log('== gemini por chave (certos/pedidos)');
for (const r of all("select substr(connection_id,1,6) c, count(*) n, sum(status=200) ok from call_logs where timestamp > ? and provider='gemini' group by 1 order by n desc", lim)) console.log(r.c, r.ok + '/' + r.n);
"""
W = r"""docker ps --format '{{.Names}} | {{.Image}} | {{.Ports}} | {{.Status}}' | grep -iE 'whisper|transcr|stt|asr' || echo 'nenhum contentor de transcricao no ar'
docker images --format '{{.Repository}}:{{.Tag}} {{.Size}}' | grep -iE 'whisper|transcr'; ps aux | grep -iE 'whisper' | grep -v grep | cut -c1-160; uptime; free -m | sed -n 2p"""
for host, cmd in (("hermes-bloqueio", "docker exec -i -w /app omniroute node - <<'FIMJS'\n" + JS + "\nFIMJS\necho '== 157 whisper'\n" + W), ("hermes-staging", "echo '== 209 whisper'\n" + W)):
    r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", host, "bash -s"], input=cmd.encode(), capture_output=True, timeout=90)
    t = (r.stdout + r.stderr).decode("utf-8", "replace")
    print(re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", re.sub(r"(AIza|sk-|Bearer )[\w\-.]+", r"\1***", t))[-8000:])
