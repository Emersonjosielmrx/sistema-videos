# -*- coding: utf-8 -*-
"""Só leitura: com que nome os outros fluxos pedem os modelos que estão respondendo bem no roteador (6 h). Sem chaves."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
JS = r"""
let all; const f = '/app/data/storage.sqlite';
try { const D = require('better-sqlite3'); const d = new D(f, { readonly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
catch (e) { const { DatabaseSync } = require('node:sqlite'); const d = new DatabaseSync(f, { readOnly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
const lim = new Date(Date.now() - 6 * 3600e3).toISOString();
for (const r of all("select provider p, requested_model m, count(*) n, sum(status=200) ok, round(avg(case when status=200 then duration end)) ms, max(tokens_out) saida from call_logs where timestamp > ? and provider in ('kiro','openrouter','groq','novita') and model <> 'connection-test' group by 1,2 order by ok desc limit 15", lim)) console.log(r.p, '|', r.m, '|', r.ok + '/' + r.n, '|', r.ms, 'ms | maior saida', r.saida);
"""
CMD = "timeout 60 docker exec -i -w /app omniroute timeout 50 node - <<'FIMJS'\n" + JS + "\nFIMJS\n"
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", "bash -s"], input=CMD.encode(), capture_output=True, timeout=80)
t = (r.stdout + r.stderr).decode("utf-8", "replace")
print(re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", re.sub(r"(AIza|sk-|Bearer )[\w\-.]+", r"\1***", t))[-4000:])
