$ErrorActionPreference='Continue'
$base='D:\jb-work\inovare'
$store="$base\store"

"=== 1) criar pasta /store/ ==="
New-Item -ItemType Directory -Force $store | Out-Null

"=== 2) copiar o index.html da loja ==="
Copy-Item 'D:\logins-google\inovare_store_index.html' "$store\index.html" -Force
"index.html: $((Get-Item "$store\index.html").Length) bytes"

"=== 3) commit + push ==="
Set-Location $base
git add store
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "Inovare Store: pagina da loja lendo catalogo do SuperPSX (1774 jogos)" 2>&1
git push origin main 2>&1
git log --oneline -2
