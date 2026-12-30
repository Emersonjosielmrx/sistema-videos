# -*- coding: utf-8 -*-
"""Só leitura: máquinas disponíveis, rotas da oficina de vídeo, modelo de voz, tamanho do kit 3D e estado da IA."""
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
SSH = r"C:\Program Files\Git\usr\bin\ssh.exe"


def r(h, c, t=60):
    try:
        x = subprocess.run([SSH, "-o", "BatchMode=yes", "-o", "ConnectTimeout=10", h, "bash -s"], input=c.encode(), capture_output=True, timeout=t)
        return f"## {h} rc={x.returncode}\n" + (x.stdout + x.stderr).decode("utf-8", "replace")[-7000:]
    except subprocess.TimeoutExpired:
        return f"## {h} sem resposta em {t} s"


OFI = r"""uptime; free -m | sed -n 2p; df -h / | tail -1
C=$(docker ps --format '{{.Names}}' | grep -i oficina | head -1); echo "oficina: $C"
docker inspect $C --format '{{.Config.Image}} {{json .HostConfig.NanoCpus}} {{json .HostConfig.Memory}} {{json .Mounts}}'
docker exec $C sh -c 'which node ffmpeg chromium google-chrome; ls -la; ls /app 2>/dev/null; find / -name "*.py" -not -path "*/site-packages/*" -not -path "/usr/*" -not -path "/proc/*" 2>/dev/null | head -40; grep -rhoE "@[a-z_]+\.(get|post)\([^)]*" --include=*.py / --exclude-dir=site-packages --exclude-dir=proc --exclude-dir=sys 2>/dev/null | sort -u | head -80'
"""
P209 = r"""uptime; nproc; docker ps --format '{{.Names}} {{.Image}} {{.Status}}' | head -30; ls ~; ls ~/audios_zap | head -30; ls ~/audios_zap/ferramenta_df; du -sh ~/audios_zap; wc -l ~/audios_zap/transcricoes.jsonl; which node ffmpeg google-chrome chromium"""
with ThreadPoolExecutor() as ex:
    for t in ex.map(lambda a: r(*a), [("hermes-bloqueio", OFI, 80), ("hermes-staging", P209), ("asusx", "uptime; ls ~/kit3d", 25)]):
        print(t, "\n")
print(subprocess.run(["powershell", "-NoProfile", "-Command", "Get-ChildItem D:\\kit3d-zap -Directory | % { '{0} {1:N1} MB' -f $_.Name, ((Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum/1MB) }; Get-Content D:\\kit3d-zap\\package.json"],
                     capture_output=True, timeout=80).stdout.decode("utf-8", "replace"))
