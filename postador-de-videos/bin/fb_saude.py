"""Saúde do Facebook antes de cada rodada — conserta sozinho o que hoje só se resolvia com alguém olhando (23/11/2026,
dona: "todos acompanhados pelo vigia pra manter tudo funcionando e não precisando do chat; quero fechar e saber que
tudo vai receber postagem").

1) Ponte de proxy da conta (127.0.0.1:185NN -> Webshare rnprmtfo-NN): se não responde, mata o dono da porta e sobe
   de novo (23/11 as 2 pontes penduraram e nada postou das 12h às 15h). Nunca troca a saída e nunca cai para a casa.
2) Trava logs/fb_postando_<conta>.lock cujo processo já morreu: apaga (23/11 travas mortas seguraram contas livres).
3) livre(conta): False se a conta já tem rodada viva (nunca 2 rodadas na mesma conta).

    python fb_saude.py            # confere e conserta todas as contas com Páginas ativas
"""
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

BIN = Path(__file__).resolve().parent
LOGS = BIN.parent / "logs"
CFG = BIN.parent / "config" / "facebook_paginas.json"
PONTE = r"D:\recapd-ambientes\producao\colab\ponte_proxy_fixo.py"
PYW = r"D:\veo\venv\Scripts\pythonw.exe"
SEM_JANELA = 0x08000000


def _pid_vivo(pid):
    try:
        out = subprocess.run(["tasklist", "/FI", f"PID eq {int(pid)}", "/NH"], capture_output=True,
                             timeout=30, creationflags=SEM_JANELA).stdout
        out = (out or b"").decode("latin-1", errors="ignore")
        return str(int(pid)) in out
    except Exception:  # noqa: BLE001
        return True  # na dúvida, não apaga trava de ninguém


def trava(conta):
    """(pid, quando) da trava viva da conta, ou None. Trava de processo morto é apagada aqui."""
    f = LOGS / f"fb_postando_{conta}.lock"
    if not f.exists():
        return None
    try:
        pid, quando = f.read_text(encoding="utf-8").strip().split("|", 1)
    except (OSError, ValueError):
        return None
    if _pid_vivo(pid):
        return pid, quando
    try:
        f.unlink()
        print(f"[saude] {conta}: trava de processo morto ({pid}) apagada", flush=True)
    except OSError:
        pass
    return None


def livre(conta):
    """Livre para a RODADA DE POSTAGEM: sem trava, ou com trava da CRIAÇÃO de Página (a postagem vai só pela API)."""
    t = trava(conta)
    if t is None:
        return True
    try:
        out = subprocess.run(["powershell", "-NoProfile", "-Command",
                              f"(Get-CimInstance Win32_Process -Filter 'ProcessId={int(t[0])}').CommandLine"],
                             capture_output=True, timeout=60, creationflags=SEM_JANELA).stdout
        return "fb_criar_fila" in (out or b"").decode("latin-1", errors="ignore")
    except Exception:  # noqa: BLE001
        return False


def _ponte_ok(porta):
    op = urllib.request.build_opener(urllib.request.ProxyHandler({"http": f"http://127.0.0.1:{porta}"}))
    for _ in range(2):
        try:
            return op.open("http://api.ipify.org", timeout=20).status == 200
        except Exception:  # noqa: BLE001
            time.sleep(3)
    return False


# 02/12 (dona: "vigia acompanhe tudo pra garantir que continue de pé"): em 01/12 o cadeado_pagos jogou as pontes 58/69
# em proxies públicos (failback) e ninguém viu: token da emersonjosiel02 invalidado (190/460) e mundosolar1995 parada
# 10 h. A ponte respondia (o _ponte_ok só vê "respondeu"); faltava ver POR ONDE ela sai. Agora: saída que não é a
# Webshare paga (proxy público da lista do GitHub ou IP de casa) = ponte errada -> religa; se continuar, conta fora.
# A Webshare troca o IP do mesmo N de vez em quando (27/11), então IP pago diferente do último só AVISA.
IP_ESTADO = LOGS / "fb_saida_ip.json"
FB_SAIDA_CONFERIR = os.environ.get("FB_SAIDA_CONFERIR", "1") != "0"


def _ip_saida(porta):
    op = urllib.request.build_opener(urllib.request.ProxyHandler({"http": f"http://127.0.0.1:{porta}"}))
    try:
        return op.open("http://api.ipify.org", timeout=20).read().decode().strip()
    except Exception:  # noqa: BLE001
        return None


def _ip_publico(ip):
    """True se o IP é de proxy público (listas do GitHub) ou da casa = NÃO pode ser saída de conta."""
    try:
        sys.path.insert(0, r"D:\sistema\comum")
        import proxies_gratis as pg
        lista = set(pg._lista(pg.LISTA)) | set(pg._lista(pg.LISTA_YT)) | set(pg._ler_estado().get("ruins", {}))
        if any(x.split(":")[0] == ip for x in lista):
            return True
    except Exception:  # noqa: BLE001
        pass
    try:  # IP de casa = o que sai sem proxy
        casa = urllib.request.urlopen("http://api.ipify.org", timeout=15).read().decode().strip()
        return ip == casa
    except Exception:  # noqa: BLE001
        return False


def _saida_certa(conta, porta):
    """None = não deu pra medir; True = saída da Webshare; False = proxy público/casa (errado)."""
    ip = _ip_saida(porta)
    if not ip:
        return None
    if _ip_publico(ip):
        print(f"[saude] {conta}: !! ponte {porta} saindo por {ip} (proxy público/casa)", flush=True)
        return False
    try:
        d = json.loads(IP_ESTADO.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        d = {}
    ant = (d.get(conta) or {}).get("ip")
    if ant and ant != ip:
        _avisar(f"Facebook: a saída da conta {conta} mudou de {ant} para {ip} (Webshare trocou o IP?). "
                f"Conferir se a conta não pediu verificação.", importante=False)
    d[conta] = {"ip": ip, "porta": porta, "quando": time.strftime("%Y-%m-%dT%H:%M:%S")}
    try:
        tmp = IP_ESTADO.with_suffix(".tmp")
        tmp.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
        os.replace(tmp, IP_ESTADO)
    except OSError:
        pass
    return True


def _donos_da_porta(porta):
    # 24/11: netstat sai em cp850/cp1252; com PYTHONUTF8=1 o text=True quebrava (stdout=None) e a ponte não religava
    # 02/12: devolve TODOS os PIDs ouvindo na porta (SO_REUSEADDR deixava 2 pontes presas na mesma porta)
    out = subprocess.run(["netstat", "-ano"], capture_output=True, timeout=30, creationflags=SEM_JANELA).stdout
    out = (out or b"").decode("latin-1", errors="ignore")
    pids = []
    for linha in out.splitlines():
        p = linha.split()
        if len(p) >= 5 and p[1] == f"127.0.0.1:{porta}" and p[3] == "LISTENING" and p[4] not in pids:
            pids.append(p[4])
    return pids


def _dono_da_porta(porta):
    pids = _donos_da_porta(porta)
    return pids[0] if pids else None


def ponte(conta, saida):
    """Garante a ponte da saída fixa da conta (rnprmtfo-NN -> porta 18500+NN). True = respondendo."""
    if not str(saida).startswith("rnprmtfo-"):
        return True  # casa (msenergypara) não usa ponte
    n = int(str(saida).split("-")[1])
    porta = 18500 + n
    pids = _donos_da_porta(porta)
    saida_errada = False
    if len(pids) <= 1 and _ponte_ok(porta):
        if not FB_SAIDA_CONFERIR or _saida_certa(conta, porta) is not False:
            return True
        saida_errada = True  # respondeu, mas por proxy público/casa: derruba e sobe de novo pela Webshare
        if not livre(conta):
            print(f"[saude] {conta}: saída errada com rodada no ar - religo quando ficar livre", flush=True)
            _avisar(f"Facebook: a ponte {saida} da conta {conta} está saindo por proxy público/casa. "
                    f"Religo quando a rodada terminar (cadeado_pagos liberado para o N?).", importante=True)
            return False
    if len(pids) > 1 and not livre(conta) and _ponte_ok(porta):
        print(f"[saude] {conta}: {len(pids)} pontes na porta {porta} com rodada no ar — limpo quando ficar livre", flush=True)
        return True
    for pid in pids:
        subprocess.run(["taskkill", "/PID", pid, "/T", "/F"], capture_output=True, creationflags=SEM_JANELA)
    if pids:
        time.sleep(2)
    subprocess.Popen([PYW, PONTE, str(n), str(porta)], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=SEM_JANELA | 0x00000008, close_fds=True)
    for _ in range(10):
        time.sleep(2)
        if _ponte_ok(porta):
            if FB_SAIDA_CONFERIR and _saida_certa(conta, porta) is False:
                print(f"[saude] {conta}: ponte {saida} religada mas AINDA sai por proxy público - conta fora", flush=True)
                _avisar(f"Facebook: a ponte {saida} da conta {conta} só sobe por proxy público (cadeado_pagos "
                        f"recusou o IP pago?). Conta fora da rodada para não queimar o login. Ver "
                        f"D:\\sistema\\estado\\cadeado_pagos.log", importante=True)
                return False
            if saida_errada:
                print(f"[saude] {conta}: ponte {saida} saía por proxy público — religada na Webshare", flush=True)
                return True
            print(f"[saude] {conta}: ponte {saida} (porta {porta}) estava caída — religada", flush=True)
            _avisar(f"Facebook: a ponte {saida} da conta {conta} tinha caído e foi religada sozinha.", importante=False)
            return True
    print(f"[saude] {conta}: ponte {saida} NÃO voltou — conta fica fora desta rodada", flush=True)
    _avisar(f"Facebook: a ponte {saida} da conta {conta} caiu e não voltou. A conta fica sem postar até voltar.",
            importante=True)
    return False


def _avisar(msg, importante):
    try:
        sys.path.insert(0, r"D:\video-fila")
        import avisos
        avisos.enviar(msg, "facebook-saude", importante=importante)
    except Exception:  # noqa: BLE001
        pass


def contas_ativas():
    cfg = json.loads(CFG.read_text(encoding="utf-8"))
    ativas = {p["conta"] for p in cfg["paginas"].values() if not p.get("pausada")} - {"msenergypara"}
    return {c: cfg["contas"][c] for c in sorted(ativas)}


def conferir():
    """{conta: pronta?} — ponte ok e sem rodada viva."""
    out = {}
    for conta, c in contas_ativas().items():
        ok = ponte(conta, c.get("saida"))
        out[conta] = ok and livre(conta)
        print(f"[saude] {conta}: ponte {'ok' if ok else 'CAÍDA'} | {'livre' if livre(conta) else 'rodada no ar'}", flush=True)
    return out


if __name__ == "__main__":
    if sys.stdout:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    conferir()
