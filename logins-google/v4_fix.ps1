$ErrorActionPreference='Continue'
$v3='D:\jb-work\inovare\v3'; $v4='D:\jb-work\inovare\v4'
$novo='D:\ps4-dev\build-ptbr\payload.bin'

"=== 1) guardar o nexhen.bin traduzido ==="
Copy-Item "$v4\nexhen.bin" 'D:\ps4-dev\nexhen-ptbr.bin' -Force
"guardado: $((Get-Item 'D:\ps4-dev\nexhen-ptbr.bin').Length) bytes"

"=== 2) copiar TUDO da v3 para a v4 ==="
foreach ($f in Get-ChildItem $v3 -File -Force) { Copy-Item $f.FullName (Join-Path $v4 $f.Name) -Force; "  <- $($f.Name)" }
if (Test-Path "$v4\payload.bin") { Copy-Item 'D:\ps4-dev\nexhen-ptbr.bin' "$v4\payload.bin" -Force }

"=== 3) por de volta o nexhen.bin traduzido ==="
Copy-Item 'D:\ps4-dev\nexhen-ptbr.bin' "$v4\nexhen.bin" -Force

"=== 4) manifest da v4 com data nova ==="
$t=[int][double]::Parse((Get-Date -UFormat %s))
$m=[IO.File]::ReadAllText("$v4\Cache.manifest",[Text.Encoding]::UTF8)
$m=$m -replace '# Inovare v\d+ - \d+', "# Inovare v4 - $t"
[IO.File]::WriteAllText("$v4\Cache.manifest",$m,(New-Object Text.UTF8Encoding $false))

"=== 5) o index.html da v4 aceita 14.02 e tem o payload_path? ==="
$idx=[IO.File]::ReadAllText("$v4\index.html",[Text.Encoding]::UTF8)
"aceita 14.0x : " + ($idx -match '14\.0')
"payload_path : " + $idx.Contains('payload_path')
"1400_1402    : " + $idx.Contains('1400_1402')

"=== 6) arquivos finais da v4 ==="
Get-ChildItem $v4 -Force | Select-Object Name,Length | Format-Table -AutoSize
Get-Content "$v4\Cache.manifest" -Encoding UTF8

"=== 7) publicar ==="
Set-Location 'D:\jb-work\inovare'
git add v4
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v4: usar a pagina da v3 (aceita 14.02) mantendo o nexhen.bin em PT-BR" 2>&1
git push origin main 2>&1
git log --oneline -2
