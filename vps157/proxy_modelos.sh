#!/bin/bash
# So leitura: modelos que o proxy 20133 expoe, os mais recentes, e os que juntam fallback + Sonnet web.
P=/opt/antigravity-cc-proxy
ls -l --time-style=+%F_%H:%M $P/*.mjs $P/*.json 2>/dev/null | tail -8
echo "== nomes de modelo citados com Sonnet web (cw/) e varios passos =="
grep -nE "cw/claude-sonnet|sonnet-fila|sonnetweb" $P/proxy.mjs | cut -c1-170 | head -25
echo "== listas de modelos do /v1/models do proxy =="
curl -s -m 15 http://localhost:20133/v1/models | python3 -c "import json,sys;d=json.load(sys.stdin);print([m.get('id') for m in d.get('data',[])])" 2>&1 | head -c 2500
echo
echo "== mudancas recentes no proxy (backups) =="
ls -lt --time-style=+%F_%H:%M $P/ | head -12
