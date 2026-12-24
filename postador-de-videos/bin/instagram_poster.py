#!/usr/bin/env python3
"""
instagram_poster.py — Posta vídeos no Instagram via Graph API (Reels).
Usa as credenciais extraídas do n8n (D:\\credenciais-canais\\instagram_contas.json).

Suporta 2 tipos de token:
  - Token FB (começa com EAA...) → usa graph.facebook.com + instagramBusinessAccountId
  - Token IG (começa com IGAA...) → usa graph.instagram.com + igUserId (campo 'me')

Fluxo da API Graph para Reels:
  1. POST /{ig-user-id}/media (media_type=REELS, video_url=URL_PUBLICA)
  2. Aguarda processamento (GET /{container-id}?fields=status_code)
  3. POST /{ig-user-id}/media_publish (creation_id=container_id)

Upload de vídeo via litterbox.catbox.moe (URL direta, 24h).
"""
import json
import os
import sys
import time
import urllib.request
import urllib.parse
import urllib.error
from pathlib import Path

CREDS_FILE = Path(os.environ.get(
    "INSTA_CREDS_FILE", r"D:\credenciais-canais\instagram_contas.json"))
GRAPH_FB_URL = "https://graph.facebook.com/v21.0"
GRAPH_IG_URL = "https://graph.instagram.com/v21.0"


def carregar_contas():
    with open(CREDS_FILE, "r", encoding="utf-8") as f:
        contas = json.load(f)
    return contas


def _tempo_upload(video_path):
    """26/11: espera proporcional ao tamanho: ~0,25 MB/s no pior caso + 60 s, entre 180 s e 1500 s."""
    import os as _os
    fixo = _os.environ.get("IG_UPLOAD_TIMEOUT_FIXO")
    if fixo:
        return int(fixo)
    try:
        mb = _os.path.getsize(str(video_path)) / 1e6
    except OSError:
        return 180
    return int(min(1500, max(180, mb / 0.25 + 60)))



def _upload_litterbox(video_path):
    import subprocess
    r = subprocess.run([
        "curl.exe", "-s",
        "-F", "reqtype=fileupload",
        "-F", "time=24h",
        "-F", f"fileToUpload=@{video_path}",
        "https://litterbox.catbox.moe/resources/internals/api.php"
    ], capture_output=True, text=True, timeout=_tempo_upload(video_path))
    if r.returncode == 0:
        url = r.stdout.strip()
        if url.startswith("https://"):
            return url
    return None


def _upload_uguu(video_path):
    import subprocess
    r = subprocess.run([
        "curl.exe", "-s",
        "-F", f"files[]=@{video_path}",
        "https://uguu.se/upload"
    ], capture_output=True, text=True, timeout=_tempo_upload(video_path))
    if r.returncode == 0:
        try:
            data = json.loads(r.stdout)
            if data.get("success") and data.get("files"):
                return data["files"][0]["url"]
        except Exception:
            pass
    return None


def _link_inteiro(url, tamanho):
    """08/12: o catbox devolve o MESMO link para o mesmo arquivo (deduplica) e alguns ficaram com 0 bytes no servidor
    (o Instagram baixa vazio e dá 'processamento deu erro'). Confere que o link entrega o arquivo inteiro."""
    import subprocess
    try:
        r = subprocess.run(["curl.exe", "-s", "-o", "NUL", "-w", "%{size_download}", "--max-time", "180", url],
                           capture_output=True, text=True, timeout=200)
        return int((r.stdout or "0").strip() or 0) >= tamanho * 0.98
    except Exception:  # noqa: BLE001
        return False


def _upload_catbox(video_path):
    """Sobe no catbox; se o link vier vazio (deduplicado e perdido no servidor), sobe uma cópia com 16 bytes a mais no
    fim (o vídeo não muda; o catbox vê arquivo novo e dá link novo)."""
    import os as _os
    url = _upload_catbox_1(video_path)
    if not url or _link_inteiro(url, _os.path.getsize(video_path)):
        return url
    print(f"  catbox devolveu link vazio ({url}) — subindo cópia variante")
    tmp = str(video_path) + ".var.mp4"
    try:
        with open(video_path, "rb") as a, open(tmp, "wb") as b:
            b.write(a.read())
            b.write(_os.urandom(16))
        url2 = _upload_catbox_1(tmp)
        if url2 and _link_inteiro(url2, _os.path.getsize(tmp)):
            return url2
        return None
    finally:
        try:
            _os.remove(tmp)
        except OSError:
            pass


def _upload_catbox_1(video_path):
    """03/12: uguu.se saiu do ar (DNS nao resolve) e o litterbox deu 500 no mp4 a manha toda -> 5 contas da API sem
    postar. catbox.moe (mesmo dono do litterbox, hospedagem sem prazo) entrega video/mp4 direto (testado 03/12 13:20)."""
    import subprocess
    r = subprocess.run([
        "curl.exe", "-s",
        "-F", "reqtype=fileupload",
        "-F", f"fileToUpload=@{video_path}",
        "https://catbox.moe/user/api.php"
    ], capture_output=True, text=True, timeout=_tempo_upload(video_path))
    if r.returncode == 0:
        url = r.stdout.strip()
        if url.startswith("https://"):
            return url
    return None


def _upload_tmpfiles(video_path):
    import subprocess
    r = subprocess.run([
        "curl.exe", "-s",
        "-F", f"file=@{video_path}",
        "https://tmpfiles.org/api/v1/upload"
    ], capture_output=True, text=True, timeout=_tempo_upload(video_path))
    if r.returncode == 0:
        try:
            data = json.loads(r.stdout)
            url = data.get("data", {}).get("url", "")
            if url:
                return url.replace("tmpfiles.org/", "tmpfiles.org/dl/")
        except Exception:
            pass
    return None


def upload_video_publico(video_path):
    """Sobe o vídeo pra URL pública direta. Tenta litterbox → uguu.se → tmpfiles."""
    from politica import garantir_1080 as _g1080  # 31/10 REGRA da dona: nada sai com menos de 1080p
    video_path = type(video_path)(_g1080(video_path)) if not isinstance(video_path, str) else str(_g1080(video_path))
    # 02/11: tmpfiles fora (o link dele é página HTML, o Instagram recusava o reel); 2 voltas nos que servem o mp4
    from postar_ms_energy import _e_video
    for volta in (1, 2):
        for name, fn in [("litterbox", _upload_litterbox), ("catbox", _upload_catbox), ("uguu.se", _upload_uguu)]:
            try:
                url = fn(video_path)
                if url and _e_video(url):
                    return url
                print(f"  {name} falhou{' (link não é vídeo)' if url else ''}, tentando proximo...")
            except Exception as e:
                print(f"  {name} erro: {e}, tentando proximo...")
        if volta == 1 and str(video_path).lower().endswith(".mp4") and os.environ.get("IG_LINK_DRIVE", "1") != "0":
            # 24/12: os 3 sites fora ao mesmo tempo = 4 contas da API sem postar. Link temporario do Drive, so deste
            # arquivo, retirado no fim do processo (drive_link_temp.py). IG_LINK_DRIVE=0 desliga.
            try:
                import drive_link_temp
                url = drive_link_temp.subir(video_path)
                if _e_video(url) and _link_inteiro(url, os.path.getsize(video_path)):
                    print("  link temporario pelo Drive")
                    return url
                print("  drive falhou (link nao entrega o video)")
            except Exception as e:  # noqa: BLE001
                print(f"  drive erro: {type(e).__name__}: {str(e)[:120]}")
        if volta == 1:
            time.sleep(20)
    return None


def _base_url(token):
    """Retorna a base URL certa conforme o tipo de token."""
    if token.startswith("IGAA"):
        return GRAPH_IG_URL
    return GRAPH_FB_URL


def _http_err(e):
    body = e.read().decode("utf-8", "replace")
    try:
        err = json.loads(body) if body.startswith("{") else body
    except ValueError:
        err = body
    return {"error": err, "status": e.code}


def graph_post(path, params, method="POST"):
    """Faz requisição à Graph API (detecta IG vs FB pelo token)."""
    base = _base_url(params.get("access_token", ""))
    url = f"{base}/{path}"
    data = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(url, data=data, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as e:
        return _http_err(e)
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        return {"error": str(e), "status": 0}


def graph_get(path, params):
    """GET na Graph API (detecta IG vs FB pelo token)."""
    base = _base_url(params.get("access_token", ""))
    qs = urllib.parse.urlencode(params)
    url = f"{base}/{path}?{qs}"
    req = urllib.request.Request(url)
    last_err = None
    for tent in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode())
        except urllib.error.HTTPError as e:
            return _http_err(e)
        except (urllib.error.URLError, TimeoutError, OSError) as e:
            last_err = e
            if tent < 2:
                time.sleep(3)
    return {"error": str(last_err), "status": 0}


def postar_reel(conta, video_url, caption="", share_to_feed=True, thumb_offset=None, publicar=True):
    """Posta um Reel no Instagram. Retorna (sucesso, msg).
    25/10: share_to_feed=true EXPLICITO (o Reel tambem vai pro feed de quem segue; no @msenergycap os Reels chegavam a
    2-8 contas com 2 mil seguidores) e thumb_offset (ms do quadro da capa; o 1o quadro as vezes e escuro).
    publicar=False: cria e espera o container ficar pronto, sem publicar (teste de parametros; expira em 24 h)."""
    token = conta["data"]["accessToken"]

    if token.startswith("IGAA"):
        me = graph_get("me", {"fields": "user_id", "access_token": token})
        ig_id = me.get("user_id") or me.get("id")
        if not ig_id:
            return False, f"nao consegui pegar ig user_id: {me}"
    else:
        ig_id = conta["data"]["instagramBusinessAccountId"]

    # Passo 1: Criar container
    params = {
        "media_type": "REELS",
        "video_url": video_url,
        "caption": caption,
        "share_to_feed": "true" if share_to_feed else "false",
        "access_token": token,
    }
    if thumb_offset is not None:
        params["thumb_offset"] = str(int(thumb_offset))
    resp = graph_post(f"{ig_id}/media", params)
    if "error" in resp:
        err = resp["error"]
        if isinstance(err, dict):
            msg = err.get("error", {}).get("message", str(err))
            code = err.get("error", {}).get("code", 0)
        else:
            msg = str(err)
            code = resp.get("status", 0)
        return False, f"container falhou: [{code}] {msg}"

    container_id = resp.get("id")
    if not container_id:
        return False, f"sem container_id: {resp}"

    # Passo 2: Aguardar processamento (até 150s)
    for _ in range(30):
        time.sleep(5)
        status_resp = graph_get(container_id, {
            "fields": "status_code,status",
            "access_token": token
        })
        status = status_resp.get("status_code", "")
        if status == "FINISHED":
            break
        if status == "ERROR":
            return False, f"processamento deu erro: {status_resp}"
    else:
        return False, f"timeout processamento (status={status})"
    if not publicar:
        return True, f"container pronto, NAO publicado (teste): {container_id}"

    # Passo 3: Publicar
    pub_resp = graph_post(f"{ig_id}/media_publish", {
        "creation_id": container_id,
        "access_token": token,
    })
    if "error" in pub_resp and pub_resp.get("status") == 0:
        # 02/12: a resposta do publish caiu (rede) — confere se o Reel saiu, para não repostar o mesmo vídeo
        time.sleep(10)
        st = graph_get(container_id, {"fields": "status_code", "access_token": token})
        if st.get("status_code") == "PUBLISHED":
            return True, f"publicado (confirmado pelo container)! media_id=container_{container_id}"
    if "error" in pub_resp:
        err = pub_resp["error"]
        if isinstance(err, dict):
            msg = err.get("error", {}).get("message", str(err))
        else:
            msg = str(err)
        return False, f"publish falhou: {msg}"

    media_id = pub_resp.get("id", "?")
    return True, f"publicado! media_id={media_id}"


def main():
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--video", required=True)
    parser.add_argument("--caption", default="")
    parser.add_argument("--conta", help="Nome da conta (parcial)")
    parser.add_argument("--listar", action="store_true")
    parser.add_argument("--capa-ms", type=int, help="quadro da capa em milissegundos (thumb_offset)")
    parser.add_argument("--so-reels", action="store_true", help="NAO mandar pro feed (share_to_feed=false)")
    parser.add_argument("--teste-container", action="store_true",
                        help="cria o container e confere os parametros, SEM publicar")
    args = parser.parse_args()

    contas = carregar_contas()

    if args.listar:
        for i, c in enumerate(contas):
            print(f"  [{i}] {c['name']}")
        return

    if args.conta:
        filtradas = [c for c in contas if args.conta.lower() in c["name"].lower()]
        if not filtradas:
            print(f"Conta '{args.conta}' nao encontrada!")
            return
        contas = filtradas

    # Upload do vídeo pra URL pública
    video = Path(args.video)
    if not video.exists():
        print(f"Video nao encontrado: {video}")
        return

    print(f"Subindo video pra litterbox ({video.stat().st_size/1024/1024:.1f} MB)...")
    url = upload_video_publico(str(video))
    if not url:
        print("FALHA no upload pra litterbox!")
        return
    print(f"URL: {url}")

    for conta in contas:
        nome = conta["name"]
        print(f"\n[{nome}] Postando reel...")
        ok, msg = postar_reel(conta, url, caption=args.caption, share_to_feed=not args.so_reels,
                              thumb_offset=args.capa_ms, publicar=not args.teste_container)
        if ok:
            print(f"  OK: {msg}")
        else:
            print(f"  FALHA: {msg}")


if __name__ == "__main__":
    main()
