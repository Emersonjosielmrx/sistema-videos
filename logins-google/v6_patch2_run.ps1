$ErrorActionPreference='Continue'
$env:GH_PROMPT_DISABLED='1'
Set-Location 'D:\ps4-dev\nexHEN'
git checkout v6 2>&1 | Out-Null

"=== aplicar patch v6 parte 2 (about + remover botao update) ==="
python -I D:\ps4-dev\v6_patch2.py D:\ps4-dev\nexHEN\source\shellui 2>&1

"=== mudancas ==="
git status --short | Select-Object -First 10

"=== commit + push ==="
git add source/shellui
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v6: substituir Sobre pelas infos Inovare/Emerson e remover botao de atualizar" 2>&1
git push fork v6:v6 2>&1

Start-Sleep 15
"=== runs ==="
gh run list -R Emersonjosielmrx/nexHEN -L 3 2>&1
