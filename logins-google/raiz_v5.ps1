$ErrorActionPreference='Continue'
$base='D:\jb-work\inovare'
$v5="$base\v5"

"=== 1) arquivos atuais na raiz ==="
Get-ChildItem $base -File -Force | Select-Object Name, Length | Format-Table -AutoSize

"=== 2) arquivos da v5 ==="
Get-ChildItem $v5 -File -Force | Select-Object Name, Length | Format-Table -AutoSize

"=== 3) substituir arquivos da raiz pelos da v5 ==="
# arquivos que a raiz usa (mesma lista da v5)
$arquivos = @('.nojekyll','1150_1202.js','1400_1402.js','cache.html','Cache.manifest','goldhen.bin','index.html','nexhen.bin','rpc_worker.js','style.css','worker.js')
foreach ($f in $arquivos) {
  $origem = Join-Path $v5 $f
  $destino = Join-Path $base $f
  if (Test-Path $origem) {
    Copy-Item $origem $destino -Force
    "ok: $f"
  } else {
    "pulou: $f (nao existe na v5)"
  }
}

"=== 4) ajustar o Cache.manifest da raiz (sem '/v5' no comentario) ==="
$t=[int][double]::Parse((Get-Date -UFormat %s))
$m=[IO.File]::ReadAllText("$base\Cache.manifest",[Text.Encoding]::UTF8)
$m=$m -replace '# Inovare v\d+ - \d+', "# Inovare - $t"
[IO.File]::WriteAllText("$base\Cache.manifest",$m,(New-Object Text.UTF8Encoding $false))
Get-Content "$base\Cache.manifest" -Encoding UTF8

"=== 5) ajustar o index.html da raiz: tirar 'v5' do rodape ==="
$i=[IO.File]::ReadAllText("$base\index.html",[Text.Encoding]::UTF8)
$i=$i -replace 'Inovare Desbloqueio - v5', 'Inovare Desbloqueio'
$i=$i -replace '<title>Inovare Desbloqueio - Escolha o modo</title>', '<title>Inovare Desbloqueio</title>'
[IO.File]::WriteAllText("$base\index.html",$i,(New-Object Text.UTF8Encoding $false))

"=== 6) confirmar hashes raiz == v5 ==="
foreach ($f in 'index.html','nexhen.bin','goldhen.bin','1400_1402.js') {
  $hr = (Get-FileHash (Join-Path $base $f) -Algorithm SHA256).Hash.Substring(0,16)
  $hv = (Get-FileHash (Join-Path $v5 $f) -Algorithm SHA256).Hash.Substring(0,16)
  "{0,-18} raiz={1}  v5={2}  {3}" -f $f, $hr, $hv, $(if ($f -eq 'index.html') { '(index mudou - rodape tirou v5)' } elseif ($hr -eq $hv) { 'IGUAL' } else { 'DIFERENTE!' })
}

"=== 7) commit + push ==="
Set-Location $base
git add -A
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "raiz: promover v5 (aprovada) como versao estavel sem numeracao" 2>&1
git push origin main 2>&1
git log --oneline -3
