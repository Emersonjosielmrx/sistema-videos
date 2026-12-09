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


def _ssh(cmd, timeout):
    """06/12: no pc1 o ssh devolve a resposta mas NAO fecha a conexao sozinho (teste: 'OI' + marca chegaram em 20 s e o
    processo seguiu vivo). Lê a saída até a marca __FIM__ e encerra o ssh. Devolve (saida, codigo_de_saida)."""
    import threading
    p = subprocess.Popen(["ssh", "-o", "ConnectTimeout=20", MAQ, f"{cmd}; echo __FIM__ $?"], stdin=subprocess.DEVNULL,
                         stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    linhas, fim = [], {}

    def ler():
        for ln in iter(p.stdout.readline, b""):
            s = ln.decode("utf-8", "replace").rstrip()
            if s.startswith("__FIM__"):
                fim["rc"] = int((s.split() + ["1"])[1]) if s.split()[1:] and s.split()[1].isdigit() else 1
                return
            linhas.append(s)

    th = threading.Thread(target=ler, daemon=True)
    th.start()
    th.join(timeout)
    try:
        p.kill()
    except Exception:  # noqa: BLE001
        pass
    if "rc" not in fim:
        raise subprocess.TimeoutExpired(cmd, timeout)
    return "\n".join(linhas), fim["rc"]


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
        # 09/12: mkdir/rm sao so arrumacao - se o ssh nao responder (pc1 OpenSSH 7.7 as vezes segura a resposta),
        # segue: a pasta ja existe na asusx e o arquivo de saida pode ficar la. Antes isso jogava fora a conversao.
        try:
            _ssh("mkdir -p ~/noite_rvc/fila_conv", 60)
        except Exception as _e:  # noqa: BLE001
            log(f"  [VOZ RVC] mkdir sem resposta ({type(_e).__name__}) - sigo (a pasta ja existe)")
        subprocess.run(["scp", "-q", str(clip), f"{MAQ}:{remoto_ent}"], check=True, timeout=300, capture_output=True)
        saida_conv, _rc = _ssh(f"~/hipercool-materiais/python/venv_vozes/bin/python ~/noite_rvc/converter_clipe.py"
                               f" {voz} ~/{remoto_ent} ~/{remoto_sai}; rm -f ~/{remoto_ent}", TEMPO_MAX_S)
        if "CONVERTIDO_OK" not in saida_conv:
            log(f"  [VOZ RVC] asusx não converteu ({saida_conv[-200:]}) - fica a voz do Veo")
            return None
        subprocess.run(["scp", "-q", f"{MAQ}:{remoto_sai}", str(saida)], check=True, timeout=300, capture_output=True)
        try:
            _ssh(f"rm -f ~/{remoto_sai}", 60)
        except Exception as _e:  # noqa: BLE001
            log(f"  [VOZ RVC] limpeza na asusx sem resposta ({type(_e).__name__}) - o video convertido vale")
        if not saida.exists() or saida.stat().st_size < 50_000:
            log("  [VOZ RVC] arquivo convertido vazio - fica a voz do Veo")
            return None
        tom = next((x for x in reversed(saida_conv.splitlines()) if "CONVERTIDO_OK" in x), "")
        log(f"  [VOZ RVC] voz real '{voz}' aplicada em {time.time() - t0:.0f}s ({tom})")
        return saida
    except Exception as e:  # noqa: BLE001 - nunca derruba o Reel
        log(f"  [VOZ RVC] falhou ({type(e).__name__}: {str(e)[:150]}) - fica a voz do Veo")
        return None
