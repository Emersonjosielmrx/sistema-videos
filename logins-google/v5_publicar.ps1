$ErrorActionPreference='Continue'
$base='D:\jb-work\inovare'
$v4="$base\v4"; $v5="$base\v5"

"=== 1) criar v5 como copia da v4 (que esta funcionando com o nexhen.bin TRADUZIDO) ==="
if (Test-Path $v5) { Remove-Item $v5 -Recurse -Force }
New-Item -ItemType Directory -Force $v5 | Out-Null
foreach ($f in Get-ChildItem $v4 -File -Force) {
  Copy-Item $f.FullName (Join-Path $v5 $f.Name) -Force
}
"arquivos copiados:"
Get-ChildItem $v5 -Force | Select-Object Name, Length | Format-Table -AutoSize

"=== 2) substituir o index.html com as melhorias ==="
Copy-Item 'D:\logins-google\v5_index.html' "$v5\index.html" -Force
"index.html: $((Get-Item "$v5\index.html").Length) bytes"

"=== 3) atualizar manifest com data nova (versao V5) ==="
$t=[int][double]::Parse((Get-Date -UFormat %s))
$m=[IO.File]::ReadAllText("$v5\Cache.manifest",[Text.Encoding]::UTF8)
$m=$m -replace '# Inovare v\d+ - \d+', "# Inovare v5 - $t"
[IO.File]::WriteAllText("$v5\Cache.manifest",$m,(New-Object Text.UTF8Encoding $false))
Get-Content "$v5\Cache.manifest" -Encoding UTF8

"=== 4) confirmar nexhen.bin = o traduzido (1717920) ==="
"v5 nexhen.bin: $((Get-Item "$v5\nexhen.bin").Length) bytes SHA=$((Get-FileHash "$v5\nexhen.bin" -Algorithm SHA256).Hash.Substring(0,16))"

"=== 5) commit + push ==="
Set-Location $base
git add v5
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v5: tela de erro que ensina, log na tela, nexHEN->Modo Leve, sem creditos" 2>&1
git push origin main 2>&1
git log --oneline -3

"=== 6) marcar v4 como estavel (criar tag) ==="
git tag v4-estavel 2>&1
git push origin v4-estavel 2>&1
"tags:"
git tag -l
