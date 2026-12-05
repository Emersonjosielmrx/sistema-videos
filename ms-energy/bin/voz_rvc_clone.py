# -*- coding: utf-8 -*-
"""03/12/2026 (dona: "vá usando na MS a melhor versão enquanto isso; o da Globo pode usar quando sair também"):
troca a voz do clipe do CLONE Veo pela voz real da pessoa (RVC treinado com vídeos escolhidos pela dona).
Conversão roda na asusx (Linux, sem GPU; ~2-6 min por clipe): ~/noite_rvc/converter_clipe.py + modelos em
~/noite_rvc/modelos/<voz>/ (cópia em D:\\hipercool-materiais\\models\\rvc\\vozes\\<voz>\\).
Desligar: variável MS_VOZ_RVC=0. Qualquer falha = devolve None e o vídeo segue com a voz do Veo (nunca trava o Reel).
Empresa -> voz: MS Energy = emerson_ms (dona), Globo Solar = dono_globo (dono, autorizou). Advance = sem troca."""
import subprocess
import time
from pathlib import Path

VOZES = {"ms energy": "emerson_ms", "globo": "dono_globo"}
MAQ = "asusx"
TEMPO_MAX_S = 20 * 60


def voz_da_empresa(empresa):
    e = (empresa or "").lower()
    if "advance" in e:
        return None
    for chave, voz in VOZES.items():
        if chave in e:
            return voz
    return None


def converter(clip, empresa, log=print):
    voz = voz_da_empresa(empresa)
    if not voz:
        return None
    clip = Path(clip)
    saida = clip.with_name(clip.stem + "_vozreal.mp4")
    nome = f"{clip.stem}_{int(time.time())}"
    remoto_ent, remoto_sai = f"noite_rvc/fila_conv/{nome}.mp4", f"noite_rvc/fila_conv/{nome}_out.mp4"
    t0 = time.time()
    try:
        # 05/12: 3 de 5 conversões falharam com o ssh sem conectar em 60 s (asusx viva antes e depois; rede).
        # Agora: até 3 tentativas de conectar, 20 s cada, 30 s de pausa. Ainda falhou = voz do Veo, como antes.
        for _tent in range(3):
            try:
                subprocess.run(["ssh", "-n", "-o", "ConnectTimeout=20", MAQ, "mkdir -p ~/noite_rvc/fila_conv"], check=True,
                               timeout=45, capture_output=True, stdin=subprocess.DEVNULL)
                break
            except (subprocess.TimeoutExpired, subprocess.CalledProcessError):
                if _tent == 2:
                    raise
                log(f"  [VOZ RVC] asusx não respondeu (tentativa {_tent + 1}/3) - espero 30 s")
                time.sleep(30)
        subprocess.run(["scp", "-q", str(clip), f"{MAQ}:{remoto_ent}"], check=True, timeout=300, capture_output=True, stdin=subprocess.DEVNULL)
        r = subprocess.run(["ssh", "-n", "-o", "ConnectTimeout=20", MAQ, f"~/hipercool-materiais/python/venv_vozes/bin/python ~/noite_rvc/converter_clipe.py"
                            f" {voz} ~/{remoto_ent} ~/{remoto_sai}; rm -f ~/{remoto_ent}"],
                           timeout=TEMPO_MAX_S, capture_output=True, stdin=subprocess.DEVNULL, text=True, encoding="utf-8", errors="replace")
        if "CONVERTIDO_OK" not in (r.stdout or ""):
            log(f"  [VOZ RVC] asusx não converteu ({(r.stderr or r.stdout or '')[-200:]}) - fica a voz do Veo")
            return None
        subprocess.run(["scp", "-q", f"{MAQ}:{remoto_sai}", str(saida)], check=True, timeout=300, capture_output=True, stdin=subprocess.DEVNULL)
        subprocess.run(["ssh", "-n", "-o", "ConnectTimeout=20", MAQ, f"rm -f ~/{remoto_sai}"], timeout=60, capture_output=True, stdin=subprocess.DEVNULL)
        if not saida.exists() or saida.stat().st_size < 50_000:
            log("  [VOZ RVC] arquivo convertido vazio - fica a voz do Veo")
            return None
        tom = (r.stdout.strip().splitlines() or [""])[-1]
        log(f"  [VOZ RVC] voz real '{voz}' aplicada em {time.time() - t0:.0f}s ({tom})")
        return saida
    except Exception as e:  # noqa: BLE001 - nunca derruba o Reel
        log(f"  [VOZ RVC] falhou ({type(e).__name__}: {str(e)[:150]}) - fica a voz do Veo")
        return None
