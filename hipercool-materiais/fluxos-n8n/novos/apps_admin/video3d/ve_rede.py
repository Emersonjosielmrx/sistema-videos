# -*- coding: utf-8 -*-
"""Só leitura na VPS 157: a saída de internet falha? Mede DNS e conexão (IPv4 e IPv6) para Google e Microsoft, no host e no contêiner do roteador, por ~4 min."""
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
CMD = r"""echo "== DNS"; cat /etc/resolv.conf | grep -v '^#'; docker exec omniroute cat /etc/resolv.conf | grep -v '^#'
echo "== host: hora destino ip dns conexao tls total codigo"
fim=$((SECONDS+230))
while [ $SECONDS -lt $fim ]; do
  for u in https://generativelanguage.googleapis.com/ https://speech.platform.bing.com/; do for v in 4 6; do
    r=$(curl -$v -s -o /dev/null -m 12 -w '%{time_namelookup} %{time_connect} %{time_appconnect} %{time_total} %{http_code}' $u); echo "$(date +%T) $(echo $u | cut -c9-22) v$v $r"
  done; done
  timeout 40 docker exec omniroute node -e "
const t=Date.now();fetch('https://generativelanguage.googleapis.com/',{signal:AbortSignal.timeout(30000)}).then(r=>console.log('roteador',r.status,Date.now()-t,'ms')).catch(e=>console.log('roteador FALHOU',String(e.cause||e).slice(0,120),Date.now()-t,'ms'))"
  sleep 6
done
echo "== pacotes"; ip -s link show eth0 | sed -n 3,6p; nstat -az 2>/dev/null | grep -E 'TcpRetransSegs|TCPTimeouts|TcpOutSegs'; cat /proc/sys/net/netfilter/nf_conntrack_count /proc/sys/net/netfilter/nf_conntrack_max
echo "== roteador: onde guarda os registros"; docker exec omniroute sh -c 'ls -la /app/data 2>/dev/null | head -30; ls -la /root/.omniroute 2>/dev/null | head -20'"""
r = subprocess.run(["ssh", "-o", "ConnectTimeout=15", "-o", "BatchMode=yes", "hermes-bloqueio", CMD], capture_output=True, timeout=330)
t = (r.stdout + r.stderr).decode("utf-8", "replace")
print(re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<email>", t)[-14000:])
