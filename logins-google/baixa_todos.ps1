Set-Location 'D:\jb-work\inovare'
$files = @('1250_13.js','1302_1352.js','1400_1402.js','exploit5.js','exploit6.js','exploit7_9.js','exploit10.js')
foreach ($f in $files) {
  "baixando $f..."
  Invoke-WebRequest -Uri "https://kar0218.github.io/n2allpro/$f" -OutFile "D:\jb-work\inovare\$f" -UseBasicParsing
}
"=== tamanhos ==="
Get-ChildItem 'D:\jb-work\inovare' -Force | Select-Object Name,Length | Format-Table -AutoSize

# Atualiza Cache.manifest com os 13 arquivos (igual Karo mas com timestamp)
$t = [int][double]::Parse((Get-Date -UFormat %s))
$manifest = @"
CACHE MANIFEST
# Inovare v2 - $t

CACHE:
index.html
style.css
1150_1202.js
1250_13.js
1302_1352.js
1400_1402.js
exploit5.js
exploit6.js
exploit7_9.js
exploit10.js
worker.js
rpc_worker.js
payload.bin

NETWORK:
*
"@
[IO.File]::WriteAllText('D:\jb-work\inovare\Cache.manifest', $manifest.Replace("`r`n","`n"), (New-Object Text.UTF8Encoding $false))
"=== manifest ==="
Get-Content 'D:\jb-work\inovare\Cache.manifest'

git add -A
git commit -m "Adiciona todos os scripts de firmware (igual Karo) para suportar qualquer PS4"
git push origin main 2>&1
git log --oneline -3
