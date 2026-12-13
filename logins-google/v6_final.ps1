$ErrorActionPreference='Continue'
$env:GH_PROMPT_DISABLED='1'
Set-Location 'D:\ps4-dev\nexHEN'
git checkout v6 2>&1 | Out-Null

"=== topo da pagina Sobre ==="
python -I D:\ps4-dev\v6_about_topo.py D:\ps4-dev\nexHEN\source\shellui 2>&1

"=== conferir que about.cpp compila (sintaxe: contar chaves/aspas balanceadas basicamente) ==="
$ab = Get-Content source\shellui\toolbox\source\about.cpp -Encoding UTF8 -Raw
"aspas duplas: $(([regex]::Matches($ab, '"')).Count) (deve ser par)"

"=== remover os .bak para nao irem pro commit ==="
Get-ChildItem source\shellui -Recurse -Filter *.bak | Remove-Item -Force
Get-ChildItem source\shellui -Recurse -Filter *.orig | Remove-Item -Force

"=== commit final v6 ==="
git add -A
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v6: pagina Sobre completa com infos Inovare/Emerson (topo + listas + suporte)" 2>&1
git push fork v6:v6 2>&1

Start-Sleep 15
"=== runs ==="
gh run list -R Emersonjosielmrx/nexHEN -L 2 2>&1
