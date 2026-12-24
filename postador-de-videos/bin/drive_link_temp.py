"""drive_link_temp.py - 24/12 (CHEFE): link publico TEMPORARIO no Drive para a API do Instagram baixar o video, usado so
quando litterbox/catbox/uguu falham. Libera UM arquivo (nunca a pasta) e retira a permissao no fim do processo.
O `rclone link --unlink` NAO retira nada no Drive (testado 24/12), por isso a retirada e pela API, com conferencia.
Processo morto no meio: o link fica em PEND e sai no proximo uso (ou: python drive_link_temp.py --limpar)."""
import atexit
import json
import os
import re
import subprocess
import time
import urllib.error
import urllib.request
from pathlib import Path

RC = r"D:\tools\rclone.exe"
PASTA = "manhwa-drive:videos-backup/_instagram_link_temp"
PEND = Path(r"D:\postador-de-videos\logs\drive_link_temp.json")
_meus = []


def _rc(*a, t=600):
    r = subprocess.run([RC, *a], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=t)
    if r.returncode:
        raise RuntimeError(f"rclone {a[0]}: {r.stderr.strip()[-160:]}")
    return r.stdout


def _token():
    _rc("about", "manhwa-drive:", t=90)  # renova o acesso se venceu
    return json.loads(json.loads(_rc("config", "dump", t=30))["manhwa-drive"]["token"])["access_token"]


def _api(fid, resto, metodo, tok):
    q = urllib.request.Request(f"https://www.googleapis.com/drive/v3/files/{fid}/permissions{resto}", method=metodo,
                               headers={"Authorization": "Bearer " + tok})
    with urllib.request.urlopen(q, timeout=40) as r:
        return r.read().decode()


def _ler():
    try:
        return json.loads(PEND.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def _gravar(d):
    tmp = PEND.with_suffix(".tmp%d" % os.getpid())
    tmp.write_text(json.dumps(d), encoding="utf-8")
    os.replace(tmp, PEND)


def fechar(ids):
    """Retira o acesso publico e so tira da lista depois de conferir que saiu."""
    if not ids:
        return True
    tok, tudo = _token(), True
    for fid in list(ids):
        try:
            try:
                _api(fid, "/anyoneWithLink", "DELETE", tok)
            except urllib.error.HTTPError as e:
                if e.code != 404:
                    raise
            if "anyone" in _api(fid, "?fields=permissions(id,type)", "GET", tok):
                raise RuntimeError("continua publico")
            d = _ler()
            d.pop(fid, None)
            _gravar(d)
        except Exception as e:  # noqa: BLE001 - fica na lista para a proxima vez
            tudo = False
            print(f"  drive: nao fechei o link {fid[:6]}... ({type(e).__name__}: {str(e)[:80]})")
    return tudo


def _no_fim():
    try:
        fechar(_meus)
    except Exception as e:  # noqa: BLE001
        print(f"  drive: links ficaram para fechar depois ({type(e).__name__})")


def subir(video):
    velhos = [i for i, t in _ler().items() if time.time() - t > 7200]
    if velhos:
        fechar(velhos)
    dst = f"{PASTA}/{int(time.time())}_{os.getpid()}.mp4"
    _rc("copyto", str(video), dst, t=900)
    fid = json.loads(_rc("lsjson", dst, "--stat", t=90))["ID"]
    d = _ler()
    d[fid] = time.time()
    _gravar(d)  # anota ANTES de abrir
    if not _meus:
        atexit.register(_no_fim)
    _meus.append(fid)
    m = re.search(r"(?:id=|/d/)([\w-]{20,})", _rc("link", dst, t=90))
    if not m or m.group(1) != fid:
        raise RuntimeError("link do Drive diferente do arquivo")
    return f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t"


if __name__ == "__main__":
    print("fechados" if fechar(list(_ler())) else "sobrou link aberto")
