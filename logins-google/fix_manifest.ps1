Set-Location 'D:\jb-work\inovare'
$t = [int][double]::Parse((Get-Date -UFormat %s))
$manifest = @"
CACHE MANIFEST
# Inovare v1 - $t

CACHE:
index.html
style.css
1150_1202.js
worker.js
rpc_worker.js
payload.bin

NETWORK:
*
"@
[IO.File]::WriteAllText('D:\jb-work\inovare\Cache.manifest', $manifest.Replace("`r`n","`n"), (New-Object Text.UTF8Encoding $false))
"=== manifest novo ==="
Get-Content 'D:\jb-work\inovare\Cache.manifest'
git add -A
git commit -m "Cache.manifest: so arquivos que existem (sem os outros firmwares)"
git push origin main 2>&1
git log --oneline -3
