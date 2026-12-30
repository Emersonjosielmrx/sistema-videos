# -*- coding: utf-8 -*-
"""Só leitura: registros do roteador para os modelos gemini/* nas últimas horas (tempo, código, erro). Não mostra chaves nem e-mails."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
JS = r"""
let DB; try { DB = require('better-sqlite3'); } catch (e) { DB = null; }
const f = '/app/data/storage.sqlite'; let all;
if (DB) { const d = new DB(f, { readonly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
else { const { DatabaseSync } = require('node:sqlite'); const d = new DatabaseSync(f, { readOnly: true }); all = (q, ...a) => d.prepare(q).all(...a); }
const tabs = all("select name from sqlite_master where type='table'").map(x => x.name);
console.log('tabelas de registro:', tabs.filter(t => /log|call|usage|request|cool|limit|lock/i.test(t)).join(', '));
const cols = all('pragma table_info(call_logs)').map(x => x.name); console.log('call_logs:', cols.join(', '));
const tem = c => cols.includes(c);
const quero = ['timestamp', 'status', 'duration', 'model', 'requested_model', 'provider', 'connection_id', 'error_summary', 'error', 'tokens_in', 'tokens_out'].filter(tem);
const lim = new Date(Date.now() - 3 * 3600e3).toISOString();
const rs = all(`select ${quero.join(',')} from call_logs where timestamp > ? and (provider like 'gemini%' or model like '%gemini%') order by timestamp desc limit 70`, lim);
for (const r of rs) console.log(quero.map(c => String(r[c] ?? '').slice(0, c.startsWith('error') ? 150 : c === 'connection_id' ? 6 : 26)).join(' | '));
"""
CMD = "docker exec -i -w /app omniroute node - <<'FIMJS'\n" + JS + "\nFIMJS\n"
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", "bash -s"], input=CMD.encode(), capture_output=True, timeout=90)
t = (r.stdout + r.stderr).decode("utf-8", "replace")
t = re.sub(r"(AIza|sk-|Bearer )[\w\-.]+", r"\1***", t)
print(re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", t)[-14000:])
