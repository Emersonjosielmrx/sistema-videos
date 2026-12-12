$ErrorActionPreference='Continue'
$env:GH_PROMPT_DISABLED='1'
Set-Location 'D:\ps4-dev\nexHEN'

"=== 1) voltar para o ramo ptbr (ja tem a traducao principal) ==="
git checkout ptbr 2>&1
git status --short | Select-Object -First 5

"=== 2) aplicar patches da v6 ==="
python -I D:\ps4-dev\v6_patch.py D:\ps4-dev\nexHEN\source\shellui 2>&1

"=== 3) status das mudancas ==="
git status --short | Select-Object -First 10

"=== 4) criar ramo v6 e push ==="
git checkout -B v6 2>&1
git add source/shellui
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v6: Sobre com contato Emerson Dev + remover botao atualizar + quick menu PT-BR" 2>&1

git push fork v6:v6 --force 2>&1

Start-Sleep 20
"=== 5) runs ==="
gh run list -R Emersonjosielmrx/nexHEN -L 3 2>&1
