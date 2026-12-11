$ErrorActionPreference = 'Continue'
$gh = 'D:\tools\gh\gh.exe'

# 1) Deletar repo anterior (jb) para liberar o Pages — opcional
"== apagar jb (quieto se nao existir)"
& $gh repo delete Emersonjosielmrx/jb --yes 2>&1

# 2) Criar novo repo inovare
Set-Location 'D:\jb-work'
if (Test-Path 'D:\jb-work\inovare') { Remove-Item 'D:\jb-work\inovare' -Recurse -Force }
New-Item -ItemType Directory 'D:\jb-work\inovare' | Out-Null

# 3) Copiar arquivos ORIGINAIS do Karo (n2allpro = nexHEN) — baseline que funciona
$src = 'D:\jb-work\karo-src\n2allpro'
Copy-Item "$src\index.html"      'D:\jb-work\inovare\index.html'
Copy-Item "$src\cache.html"      'D:\jb-work\inovare\cache.html'
Copy-Item "$src\style.css"       'D:\jb-work\inovare\style.css'
Copy-Item "$src\Cache.manifest"  'D:\jb-work\inovare\Cache.manifest'
Copy-Item "$src\1150_1202.js"    'D:\jb-work\inovare\1150_1202.js'
Copy-Item "$src\worker.js"       'D:\jb-work\inovare\worker.js'
Copy-Item "$src\rpc_worker.js"   'D:\jb-work\inovare\rpc_worker.js'
Copy-Item "$src\payload.bin"     'D:\jb-work\inovare\payload.bin'
New-Item -ItemType File 'D:\jb-work\inovare\.nojekyll' | Out-Null

"== arquivos copiados"
Get-ChildItem 'D:\jb-work\inovare' -Force | Select-Object Name,Length | Format-Table -AutoSize

# 4) Git init + primeiro commit
Set-Location 'D:\jb-work\inovare'
git init -b main 2>&1
git add -A 2>&1
git commit -m "Baseline: copia exata do nexHEN do Karo (funciona antes de qualquer mudanca)"

# 5) Criar repo e fazer push
"== criar repo inovare"
& $gh repo create Emersonjosielmrx/inovare --public --source=. --remote=origin --push 2>&1

# 6) Habilitar Pages
"== habilitar pages"
& $gh api -X POST repos/Emersonjosielmrx/inovare/pages -f 'source[branch]=main' -f 'source[path]=/' 2>&1

"== estado"
& $gh api repos/Emersonjosielmrx/inovare/pages --jq '{url: .html_url, status: .status}' 2>&1
git log --oneline -3
