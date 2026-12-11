$ErrorActionPreference = 'Continue'
New-Item -ItemType Directory -Force 'D:\ps4-dev' | Out-Null
Set-Location 'D:\ps4-dev'

"=== 1) Baixando OpenOrbis Toolchain (release mais recente) ==="
if (-not (Test-Path 'D:\ps4-dev\OpenOrbis-PS4-Toolchain')) {
  # Pega a URL do zip mais recente via API do GitHub
  try {
    $rel = Invoke-RestMethod -Uri 'https://api.github.com/repos/OpenOrbis/OpenOrbis-PS4-Toolchain/releases/latest' -UseBasicParsing
    $zipUrl = ($rel.assets | Where-Object { $_.name -match 'toolchain.*\.zip$' -or $_.name -match 'Windows.*\.zip$' } | Select-Object -First 1).browser_download_url
    if (-not $zipUrl) { $zipUrl = ($rel.assets | Select-Object -First 1).browser_download_url }
    "URL: $zipUrl"
    Invoke-WebRequest -Uri $zipUrl -OutFile 'D:\ps4-dev\OpenOrbis.zip' -UseBasicParsing -TimeoutSec 300
    "Baixado: $((Get-Item 'D:\ps4-dev\OpenOrbis.zip').Length / 1MB) MB"
    Expand-Archive 'D:\ps4-dev\OpenOrbis.zip' -DestinationPath 'D:\ps4-dev\OpenOrbis-PS4-Toolchain' -Force
    "OpenOrbis extraido"
  } catch {
    "ERRO baixar OpenOrbis: $_"
  }
} else {
  "OpenOrbis ja existe"
}

"=== 2) Clonando repo do nexHEN (SiSTR0) ==="
if (-not (Test-Path 'D:\ps4-dev\nexHEN')) {
  # Tentar varios forks conhecidos
  $repos = @('https://github.com/SiSTR0/PS4-nexHEN.git', 'https://github.com/SiSTR0/nexHEN.git')
  foreach ($r in $repos) {
    "tentando: $r"
    git clone $r 'D:\ps4-dev\nexHEN' 2>&1
    if (Test-Path 'D:\ps4-dev\nexHEN\Makefile' -or (Test-Path 'D:\ps4-dev\nexHEN\main.c')) { break }
    if (Test-Path 'D:\ps4-dev\nexHEN') { Remove-Item 'D:\ps4-dev\nexHEN' -Recurse -Force }
  }
}

if (Test-Path 'D:\ps4-dev\nexHEN') {
  "=== estrutura do nexHEN ==="
  Get-ChildItem 'D:\ps4-dev\nexHEN' -Recurse -File | Where-Object { $_.Extension -in '.c','.h','.cpp','.hpp' -or $_.Name -eq 'Makefile' } | Select-Object FullName,Length | Format-Table -AutoSize
}

"=== 3) Buscando strings do menu em arquivos .c ==="
if (Test-Path 'D:\ps4-dev\nexHEN') {
  $strs = Get-ChildItem 'D:\ps4-dev\nexHEN' -Recurse -Include *.c,*.h,*.cpp | Select-String -Pattern '"[A-Z][a-zA-Z ]{4,30}"' | Select-Object -First 30 Path,LineNumber,Line
  $strs | Format-Table -AutoSize
}
