r"""D:\recapd-ambientes\producao\colab\abrir_colab_teste.py (PC1) — 26/11 dona: "pode fazer nessas 17 (contas Google
sem canal), tem minha permissão" — Colab grátis (GPU T4) como RESERVA do Kaggle, rodando o MESMO trabalhador
(kaggle_trabalhador.py da central da casa) só na fila de TESTE (TRAB_PAPEL=teste: fila_teste primeiro; parada 15 min
= 1 longo da produção).

Regras (INCIDENTE_BANIMENTO_02NOV.md):
  - só contas cujo IP fixo (fish_proxy rnprmtfo-N no cofre) NÃO é de nenhuma conta VIVA do Kaggle (conferido 26/11;
    a lista LIVRES abaixo). As 17 são donas de contas do Kaggle banidas em 02/11.
  - o Chrome da conta sai SEMPRE pelo IP fixo dela (ponte_proxy_fixo.py N -> 127.0.0.1:183NN); nunca pela casa.
  - 1 conta por vez (uma sessão de Colab aberta por este script).

Uso:  python abrir_colab_teste.py <apelido>      (ex.: filmescomia1)
Fica rodando (oculto) mantendo a aba viva: a cada 4 min clica na página e nos avisos ("ainda está aí?", reconectar).
Para: criar D:\recapd-ambientes\producao\colab\colab_teste_PARAR. Prints em colab\prints_colab_teste\.
Log: colab\colab_teste.log
"""
import base64
import socket
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

sys.path.insert(0, r"D:\logins-google")
import cofre  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

AQUI = Path(__file__).resolve().parent
LOG = AQUI / "colab_teste.log"
PRINTS = AQUI / "prints_colab_teste"
PARAR = AQUI / "colab_teste_PARAR"
RCLONE = r"D:\tools\rclone.exe"
CODIGO = "manhwa-drive:colab_recap/colab_codigo/kaggle_trabalhador.py"
# apelido -> N do rnprmtfo (fish_proxy do cofre); conferido 26/11 que o IP não é de conta viva do Kaggle
LIVRES = {"filmescomia1": 27, "fabricadeautomacoes0": 25, "fabricadeautomacoesia": 26, "inovaremanhwaverseesp": 31,
          "jogoscomia": 34, "jornalcomia": 35, "solarmundo195": 71, "vendeafiliados3": 5, "entrevistacomia": 23}
# 26/11: sem "Continuar"/"OK" soltos — o aviso do Gemini também tem "Continuar" (e a caixa do Gemini roubava o foco)
CLIQUES = ("Ligar sem GPU", "Connect without GPU", "Executar mesmo assim", "Run anyway", "Reconectar", "Reconnect", "Estou aqui", "I'm here")


def log(m):
    with open(LOG, "a", encoding="utf-8") as f:
        f.write(f"{datetime.now():%d/%m %H:%M:%S} {m}\n")


def foto(page, nome):
    PRINTS.mkdir(exist_ok=True)
    try:
        page.screenshot(path=str(PRINTS / f"{datetime.now():%H%M%S}_{nome}.png"))
    except Exception:  # noqa: BLE001
        pass


def ponte(n):
    porta = 18300 + n
    def viva():
        try:
            socket.create_connection(("127.0.0.1", porta), timeout=2).close()
            return True
        except OSError:
            return False
    if not viva():
        subprocess.Popen([sys.executable, str(AQUI / "ponte_proxy_fixo.py"), str(n), str(porta)], creationflags=0x08000000)
        for _ in range(20):
            time.sleep(1)
            if viva():
                break
        else:
            raise RuntimeError(f"ponte do rnprmtfo-{n} não subiu — não abro pela internet de casa")
    return porta


def celula(apelido):
    conf = subprocess.run([RCLONE, "config", "show", "manhwa-drive"], capture_output=True, text=True,
                          check=True).stdout.strip()
    b64 = base64.b64encode((conf + "\n").encode()).decode()
    corpo = "\n".join([
        "# 26/11: trabalhador do recap (mesmo do Kaggle) — fila de TESTE. Não fechar esta aba.",
        "import os, base64, subprocess, urllib.request, zipfile, io, pathlib",
        f"os.environ['TRAB_NOME'] = 'colab_{apelido}'",
        "os.environ['TRAB_PAPEL'] = 'teste'",
        # 30/11 dona ("use o maximo que der Colab"): treino de voz XTTS 88-4 leva horas; sessao de ate 11 h,
        # margem de 2 h antes do fim para pegar voz nova (a voz cortada volta a fila sozinha depois de 4 h)
        "os.environ['TRAB_SESSAO_MAX_H'] = '11'",
        "os.environ['TRAB_LIMITE_H'] = '10'",
        "os.environ['TESTE_VOZ_MARGEM_H'] = '2'",
        "pathlib.Path('/tmp/rclone_in.conf').write_bytes(base64.b64decode('" + b64 + "'))",
        "os.environ['RCLONE_CONF'] = '/tmp/rclone_in.conf'",
        "rc = pathlib.Path('/tmp/rclone_bin')",
        "if not rc.exists():",
        # 30/11: sem User-Agent o downloads.rclone.org responde 403 (o trabalhador ja fazia assim)
        "    z = urllib.request.urlopen(urllib.request.Request('https://downloads.rclone.org/rclone-current-linux-amd64.zip', headers={'User-Agent': 'Mozilla/5.0'}), timeout=300).read()",
        "    with zipfile.ZipFile(io.BytesIO(z)) as zf:",
        "        rc.write_bytes(zf.read(next(n for n in zf.namelist() if n.endswith('/rclone'))))",
        "    rc.chmod(0o755)",
        f"subprocess.run([str(rc), '--config', '/tmp/rclone_in.conf', 'copyto', '{CODIGO}', '/content/trab.py'], check=True)",
        "subprocess.run('nvidia-smi -L', shell=True)",
        "subprocess.run('python -u /content/trab.py 2>&1 | tee -a /content/trab.log', shell=True)",
    ])
    # 30/11: o editor do Colab auto-indenta ao colar várias linhas (IndentationError). Vai tudo numa linha só.
    b64c = base64.b64encode(corpo.encode()).decode()
    return f"exec(__import__('base64').b64decode('{b64c}').decode())  # trabalhador do recap - {apelido}"


def clicar_avisos(pg):
    for txt in CLIQUES:
        try:
            b = pg.get_by_role("button", name=txt, exact=True)
            if b.count() and b.first.is_visible() and b.first.is_enabled():
                b.first.click(timeout=3000)
                log(f"clicou '{txt}'")
                pg.wait_for_timeout(1500)
        except Exception:  # noqa: BLE001
            pass


def gpu(pg):
    """Ambiente de execucao -> Alterar o tipo -> GPU T4 -> Salvar (pt ou en).
    30/11: o Colab escreve "execução" (com til) e o rótulo virou "GPUs: T4" - busca por regex, sem acento exato."""
    import re
    for menu, item in ((r"^Ambiente de execu", r"^Alterar o tipo de ambiente"), (r"^Runtime$", r"^Change runtime type")):
        try:
            m = pg.get_by_text(re.compile(menu))
            if not m.count():
                continue
            m.first.click(timeout=8000)
            pg.wait_for_timeout(1200)
            pg.get_by_text(re.compile(item)).first.click(timeout=8000)
            pg.wait_for_timeout(2500)
            r = pg.get_by_text(re.compile(r"(GPUs?:?\s*T4|T4 GPU)"))
            if not r.count():
                log("GPU T4 não aparece na janela (cota de GPU acabou?)")
                pg.keyboard.press("Escape")
                return False
            r.first.click(timeout=5000)
            pg.wait_for_timeout(800)
            for salvar in ("Salvar", "Save"):
                s = pg.get_by_role("button", name=salvar, exact=True)
                if s.count():
                    s.first.click(timeout=5000)
                    log("tipo de ambiente: GPU T4")
                    return True
        except Exception as e:  # noqa: BLE001
            log(f"GPU pelo menu '{menu}' falhou: {type(e).__name__}: {str(e)[:120]}")
            pg.keyboard.press("Escape")
    return False


def main(apelido):
    if apelido not in LIVRES:
        sys.exit(f"{apelido} não está na lista de contas liberadas (IP sem conta viva do Kaggle): {sorted(LIVRES)}")
    PARAR.unlink(missing_ok=True)
    n = LIVRES[apelido]
    email = f"{apelido}@gmail.com"
    _, e = cofre.conta(apelido)
    pp = ponte(n)
    if cofre._cdp_vivo(e["porta"]):
        # 30/11: Chrome ja aberto (a dona acabou de logar nele, pela ponte da conta) = USA o mesmo, numa aba nova.
        # Nunca fecha a forca (derrubou a filmescomia1 em 26/11).
        porta = e["porta"]
        log(f"{email}: usando o Chrome ja aberto na porta {porta} (rnprmtfo-{n})")
    else:
        flags = [f"--proxy-server=http://127.0.0.1:{pp}", "--proxy-bypass-list=<-loopback>",
                 "--force-webrtc-ip-handling-policy=disable_non_proxied_udp"]
        porta, _proc = cofre.abrir(apelido, url="about:blank", visivel=True, extra=flags)
        log(f"{email}: Chrome na porta {porta} pelo rnprmtfo-{n} (ponte {pp})")
    p = sync_playwright().start()
    br = p.chromium.connect_over_cdp(f"http://127.0.0.1:{porta}")
    ctx = br.contexts[0]
    pg = ctx.new_page()
    # 30/11: "/#create=true" ficava em branco; "/notebook#create=true" cria o caderno. Espera a célula (até 90 s)
    # 30/11: aba nova no Chrome já aberto fica em branco até recarregar e vir pra frente (testado)
    for c_ab in [x for x in ctx.pages if "colab.research" in x.url and x != pg]:
        try:
            c_ab.close(run_before_unload=False)
        except Exception:  # noqa: BLE001
            pass
    pg.bring_to_front()
    pg.goto("https://colab.research.google.com/notebook#create=true", timeout=120000)
    for _t in range(3):
        try:
            pg.locator(".cell.code").first.wait_for(timeout=60000)
            break
        except Exception:  # noqa: BLE001
            log(f"{email}: célula não apareceu - recarregando ({_t + 1}/3)")
            pg.bring_to_front()
            pg.reload(timeout=120000)
    pg.wait_for_timeout(5000)
    foto(pg, "aberto")
    if "accounts.google.com" in pg.url:
        log(f"{email}: pediu LOGIN do Google — parei (a dona loga e roda de novo)")
        return
    # 26/11: o aviso de privacidade do Gemini abre sozinho e a caixa do Gemini roubava o foco: aceita o aviso (é só
    # da IA, que não usamos), fecha o painel do Gemini e só então clica DENTRO da célula
    for txt in ("Continuar", "Continue"):
        try:
            d = pg.get_by_role("dialog").get_by_role("button", name=txt, exact=True)
            if d.count() and d.first.is_visible():
                d.first.click(timeout=3000)
                pg.wait_for_timeout(1500)
        except Exception:  # noqa: BLE001
            pass
    pg.keyboard.press("Escape")
    gpu(pg)
    pg.wait_for_timeout(3000)
    for sel in ('button[aria-label="Fechar"]', 'button[aria-label="Close"]'):
        try:
            x = pg.locator(f"colab-gemini-panel {sel}, .gemini-panel {sel}")
            if x.count():
                x.first.click(timeout=3000)
        except Exception:  # noqa: BLE001
            pass
    cel = pg.locator(".cell.code").first
    cel.locator(".monaco-editor, .view-lines, .inputarea").first.click(timeout=20000)
    pg.wait_for_timeout(800)
    pg.keyboard.insert_text(celula(apelido))
    pg.wait_for_timeout(1500)
    foto(pg, "codigo")
    texto = cel.inner_text(timeout=10000)
    if "trabalhador do recap" not in texto and "b64decode" not in texto:  # 30/11: célula em 1 linha (exec base64)
        log(f"{email}: o código NÃO entrou na célula (foco em outro lugar) — não rodo. Ver o print 'codigo'.")
        return
    cel.locator("colab-run-button, .cell-execution").first.click(timeout=10000)
    log(f"{email}: célula rodando (trabalhador colab_{apelido}, fila de teste)")
    t0 = time.time()
    while not PARAR.exists():
        clicar_avisos(pg)
        if time.time() - t0 < 600 or int(time.time() - t0) % 1800 < 240:
            foto(pg, "vivo")
        try:
            pg.mouse.move(400, 300)
            pg.mouse.wheel(0, 1)
        except Exception as e:  # noqa: BLE001
            log(f"aba caiu? {type(e).__name__}: {str(e)[:100]}")
            break
        time.sleep(240)
    log(f"{email}: fim do vigia (PARAR ou aba caiu)")


if __name__ == "__main__":
    # 30/11: com pythonw o erro sumia sem deixar rastro - agora vai pro log
    try:
        main(sys.argv[1] if len(sys.argv) > 1 else "filmescomia1")
    except Exception as _e:  # noqa: BLE001
        import traceback
        log("ERRO: " + traceback.format_exc()[-600:])
        raise
