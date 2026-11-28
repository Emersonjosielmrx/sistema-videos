#!/bin/bash
# clonar_sti.sh <destino_ssh> : copia do STI o necessario para montar Shorts inteiros (sti_short.sh) para outro notebook
# Linux. Roda NO STI (ssh sti 'bash -s' < clonar_sti.sh itau). 28/11 (dona: "manter todos trabalhando").
# Copia: recapd-sti (bin, config, secrets, sti_short.sh), hipercool-materiais/{models,assets,tools,bin,videos_voz_clonada}
# e recria o venv_vozes (python 3.12) pelo requirements congelado do STI. ffmpeg ja esta em ~/bin no destino.
set -e
D="$1"
[ -n "$D" ] || { echo "uso: clonar_sti.sh <destino>"; exit 2; }
cd ~
echo "== congelando pacotes do venv_vozes"
~/hipercool-materiais/python/venv_vozes/bin/pip freeze > /tmp/venv_vozes_req.txt
echo "== copiando recapd-sti (sem workspace/logs/backups)"
ssh -o BatchMode=yes "$D" 'mkdir -p ~/recapd-sti/workspace/anime ~/recapd-sti/logs ~/hipercool-materiais/python'
tar -C ~ -cf - recapd-sti/bin recapd-sti/config recapd-sti/secrets recapd-sti/sti_short.sh recapd-sti/saude_min.sh \
  | ssh -o BatchMode=yes "$D" 'tar -C ~ -xf -'
echo "== copiando hipercool-materiais (models, assets, tools, bin, videos_voz_clonada) ~14 GB"
tar -C ~ -cf - hipercool-materiais/models hipercool-materiais/assets hipercool-materiais/tools hipercool-materiais/bin \
    hipercool-materiais/videos_voz_clonada "hipercool-materiais/animes recap" \
  | ssh -o BatchMode=yes "$D" 'tar -C ~ -xf -'
echo "== recriando o venv_vozes no destino"
scp -q -o BatchMode=yes /tmp/venv_vozes_req.txt "$D":/tmp/venv_vozes_req.txt
ssh -o BatchMode=yes "$D" 'cd ~/hipercool-materiais/python && (python3 -m venv venv_vozes 2>/dev/null || python3 -m virtualenv venv_vozes) \
  && venv_vozes/bin/pip install -q --upgrade pip && venv_vozes/bin/pip install -q -r /tmp/venv_vozes_req.txt 2>&1 | tail -5; \
  venv_vozes/bin/python -c "import torch, numpy; print(\"venv ok\", torch.__version__)"'
echo "== FIM $D"
