$ErrorActionPreference = 'Continue'
New-Item -ItemType Directory -Force 'D:\ps4-dev' | Out-Null
Set-Location 'D:\ps4-dev'

"=== 1) Baixar OpenOrbis Toolchain v0.5.4 (.tar.gz, ~250MB) ==="
$url = 'https://github.com/OpenOrbis/OpenOrbis-PS4-Toolchain/releases/download/v0.5.4/toolchain-llvm-18.tar.gz'
if (-not (Test-Path 'D:\ps4-dev\toolchain.tar.gz')) {
  "baixando de $url ..."
  try {
    Invoke-WebRequest -Uri $url -OutFile 'D:\ps4-dev\toolchain.tar.gz' -UseBasicParsing -TimeoutSec 600
    "baixado: $([math]::Round((Get-Item 'D:\ps4-dev\toolchain.tar.gz').Length / 1MB, 1)) MB"
  } catch { "ERRO: $_"; exit 1 }
} else {
  "ja existe: $([math]::Round((Get-Item 'D:\ps4-dev\toolchain.tar.gz').Length / 1MB, 1)) MB"
}

"=== 2) Extrair com tar nativo do Windows 10 ==="
$dest = 'D:\ps4-dev\OpenOrbis-PS4-Toolchain'
if (-not (Test-Path $dest) -or ((Get-ChildItem $dest -ErrorAction SilentlyContinue).Count -eq 0)) {
  New-Item -ItemType Directory -Force $dest | Out-Null
  tar -xzf 'D:\ps4-dev\toolchain.tar.gz' -C $dest 2>&1
  "extraido"
} else {
  "ja extraido"
}

"=== 3) Conteudo extraido (primeiros niveis) ==="
Get-ChildItem $dest -Recurse -Directory -Depth 2 | Select-Object FullName | Format-Table -AutoSize

"=== 4) procurar clang e create-fself ==="
Get-ChildItem $dest -Recurse -File -Filter "clang*.exe" -ErrorAction SilentlyContinue | Select-Object FullName | Format-Table -AutoSize
Get-ChildItem $dest -Recurse -File -Filter "create-fself*" -ErrorAction SilentlyContinue | Select-Object FullName | Format-Table -AutoSize
Get-ChildItem $dest -Recurse -File -Filter "*.exe" -ErrorAction SilentlyContinue | Select-Object -First 15 FullName | Format-Table -AutoSize
