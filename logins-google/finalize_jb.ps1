$ErrorActionPreference = 'Stop'
Set-Location 'D:\jb-work\jb'

# Aceitar 12.02 e 12.00 na index.html
$idxPath = 'D:\jb-work\jb\index.html'
$idx = [IO.File]::ReadAllText($idxPath, [Text.Encoding]::UTF8)
$old = 'else if (fwVersion !== "12.02") {'
$new = 'else if (fwVersion !== "12.02" && fwVersion !== "12.00") {'
if ($idx.Contains($old)) {
  $idx = $idx.Replace($old, $new)
  [IO.File]::WriteAllText($idxPath, $idx, (New-Object Text.UTF8Encoding $false))
  "index.html: 12.00 adicionado"
} else {
  "index.html: trecho nao encontrado, abortar"
  exit 1
}

"=== git status ==="
git status --short
"=== git diff stat ==="
git diff --stat
"=== commit ==="
git add -A
git commit -m "Correções Opus: PT-BR em L2474/L3059 do 1150_1202.js e aceitar PS4 12.00 (mesmo exploit)"
"=== push ==="
$gh = 'D:\tools\gh\gh.exe'
git push origin main 2>&1
"=== log final ==="
git log --oneline -3
