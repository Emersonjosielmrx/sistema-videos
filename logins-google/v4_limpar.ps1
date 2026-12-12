$ErrorActionPreference='Continue'
$v4='D:\jb-work\inovare\v4'

"=== 1) remover payload.bin extra (v3 nao tem) ==="
if (Test-Path "$v4\payload.bin") { Copy-Item "$v4\payload.bin" 'D:\ps4-dev\v4-payload-removido.bak' -Force; Remove-Item "$v4\payload.bin" -Force; "removido" } else { "ja nao existe" }

"=== 2) confirmar nexhen.bin = o original que funciona ==="
"nexhen.bin: $((Get-Item "$v4\nexhen.bin").Length) bytes SHA=$((Get-FileHash "$v4\nexhen.bin" -Algorithm SHA256).Hash.Substring(0,16)) (deve ser 1720384 / D871344BE1FEE78C)"

"=== 3) forcar cache totalmente novo (data nova no manifest) ==="
$t=[int][double]::Parse((Get-Date -UFormat %s))
$m=[IO.File]::ReadAllText("$v4\Cache.manifest",[Text.Encoding]::UTF8)
$m=$m -replace '# Inovare v\d+ - \d+', "# Inovare v4 - $t"
[IO.File]::WriteAllText("$v4\Cache.manifest",$m,(New-Object Text.UTF8Encoding $false))
Get-Content "$v4\Cache.manifest" -Encoding UTF8

"=== 4) arquivos finais (devem bater com a v3) ==="
Get-ChildItem $v4 -File -Force | ForEach-Object { "{0,-18} {1,10}" -f $_.Name, $_.Length }

"=== 5) publicar ==="
Set-Location 'D:\jb-work\inovare'
git add v4
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v4: remover payload.bin extra e forcar cache novo (ficar identica a v3)" 2>&1
git push origin main 2>&1
git log --oneline -1
