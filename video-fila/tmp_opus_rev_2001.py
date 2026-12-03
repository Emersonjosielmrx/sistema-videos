import json, shutil, re
from pathlib import Path
from datetime import datetime
print("NOW", datetime.now().isoformat(timespec="seconds"))
ds = Path(r"D:\video-fila\disparar_sti.py").read_text("utf-8")
print("import datetime lines:", [l for l in ds.splitlines() if re.match(r"\s*(from datetime|import datetime)", l)])
print("ESPORTES_ATE in file:", "ESPORTES_ATE" in ds, "| bak exists:", Path(r"D:\video-fila\disparar_sti.py.bak_02dez_opus").exists())
p = Path(r"D:\projeto celular sub controle\canal_pronto\pedidos\20261203_1500_A3_el2068.json")
d = json.loads(p.read_text("utf-8"))
print("PEDIDO 1500:", d.get("estado"), d.get("atualizado"), (d.get("ocr") or {}).get("veredito"), str(d.get("erro") or "")[:150], Path(str(d.get("video_origem") or "")).name)
u = shutil.disk_usage("D:\\"); print("DISK_D free GB %.2f (%.1f%%)" % (u.free/1e9, 100*u.free/u.total))
for fn in ("disparar_sti.log", "disparar_sti_itau.log", "disparar_sti_asusx.log"):
    fp = Path(r"D:\video-fila\logs") / fn
    if fp.exists():
        ls = fp.read_text("utf-8", "replace").splitlines()
        bad = [l for l in ls[-200:] if re.search(r"\[!\]|Traceback|Error|falhou|NameError", l)]
        print(f"--- {fn} mtime={datetime.fromtimestamp(fp.stat().st_mtime):%H:%M} ---")
        for l in ls[-5:]: print("  ", l[:200])
        print("   bad(last200):", len(bad)); [print("   !", l[:200]) for l in bad[-4:]]
