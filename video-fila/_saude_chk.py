import ocioso
out = []
for label, cmd in [("FREE_GB", "Get-PSDrive C | ForEach-Object { [math]::Round($_.Free/1GB,2) }"),
                   ("PASTAS_ANIME", "(Get-ChildItem C:\\recapd-e-animes\\workspace\\anime -Directory -ErrorAction SilentlyContinue | Measure-Object).Count"),
                   ("PASTAS_VELHAS_48h", "(Get-ChildItem C:\\recapd-e-animes\\workspace\\anime -Directory -ErrorAction SilentlyContinue | Where-Object { $_.LastWriteTime -lt (Get-Date).AddHours(-48) } | Measure-Object).Count")]:
    try:
        r = ocioso._ssh(cmd)
        out.append(label + " :: " + r.stdout.decode(errors="replace").strip() + " (rc " + str(r.returncode) + ")")
    except Exception as e:
        out.append(label + " ERRO " + type(e).__name__ + " " + str(e)[:120])
out.append("PC2_SHORT_DISCO_MIN :: " + str(getattr(ocioso, "PC2_SHORT_DISCO_MIN", "?")))
open(r"D:\video-fila\_saude_chk.txt", "w", encoding="utf-8").write("\n".join(out))