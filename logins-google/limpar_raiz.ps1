$ErrorActionPreference='Continue'
$base='D:\jb-work\inovare'
Set-Location $base

"=== arquivos da raiz antes ==="
Get-ChildItem $base -File -Force | Select-Object Name, Length | Format-Table -AutoSize

"=== remover arquivos antigos que sobraram (nao sao usados pelo novo index) ==="
$velhos = @('payload.bin','exploit5.js','exploit6.js','exploit7_9.js','exploit10.js','1250_13.js','1302_1352.js')
foreach ($f in $velhos) {
  $p = Join-Path $base $f
  if (Test-Path $p) {
    git rm $p 2>&1 | Out-Null
    "removido: $f"
  }
}

"=== arquivos da raiz depois ==="
Get-ChildItem $base -File -Force | Select-Object Name, Length | Format-Table -AutoSize

"=== commit + push ==="
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "raiz: remover exploits antigos que nao sao mais usados" 2>&1
git push origin main 2>&1
git log --oneline -2
