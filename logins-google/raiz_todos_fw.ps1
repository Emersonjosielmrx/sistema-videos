$ErrorActionPreference='Continue'
$base='D:\jb-work\inovare'

"=== 1) novo index.html da raiz (todos firmwares + visual v5) ==="
Copy-Item 'D:\logins-google\raiz_index.html' "$base\index.html" -Force
"index.html: $((Get-Item "$base\index.html").Length) bytes"

"=== 2) Cache.manifest com TODOS os exploits ==="
$t=[int][double]::Parse((Get-Date -UFormat %s))
$manifest = @"
CACHE MANIFEST
# Inovare - $t

CACHE:
index.html
style.css
exploit5.js
exploit6.js
exploit7_9.js
exploit10.js
1150_1202.js
1250_13.js
1302_1352.js
1400_1402.js
worker.js
rpc_worker.js
goldhen.bin
nexhen.bin
payload.bin

NETWORK:
*
"@
[IO.File]::WriteAllText("$base\Cache.manifest", $manifest.Replace("`r`n","`n"), (New-Object Text.UTF8Encoding $false))
Get-Content "$base\Cache.manifest" -Encoding UTF8

"=== 3) arquivos presentes na raiz (conferir que todos do manifest existem) ==="
$precisa = @('index.html','style.css','exploit5.js','exploit6.js','exploit7_9.js','exploit10.js','1150_1202.js','1250_13.js','1302_1352.js','1400_1402.js','worker.js','rpc_worker.js','goldhen.bin','nexhen.bin','payload.bin')
foreach ($f in $precisa) {
  $p = Join-Path $base $f
  if (Test-Path $p) { "ok   $f  ($((Get-Item $p).Length) bytes)" } else { "FALTA $f" }
}

"=== 4) commit + push ==="
Set-Location $base
git add -A
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "raiz: suporte a TODOS os firmwares (5.05 ate 14.02) com visual v5" 2>&1
git push origin main 2>&1
git log --oneline -2
