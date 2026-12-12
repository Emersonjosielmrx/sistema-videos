$ErrorActionPreference = 'Continue'
$env:GH_PROMPT_DISABLED = '1'
Set-Location 'D:\ps4-dev\nexHEN'
"=== 1) fork ==="
gh repo fork ItsJokerZz/nexHEN --clone=false 2>&1
Start-Sleep 8
gh repo view Emersonjosielmrx/nexHEN --json name,isFork,defaultBranchRef 2>&1

"=== 2) liberar Actions no fork ==="
gh api -X PUT repos/Emersonjosielmrx/nexHEN/actions/permissions -F enabled=true -f allowed_actions=all 2>&1
gh workflow enable Build -R Emersonjosielmrx/nexHEN 2>&1
gh workflow list -R Emersonjosielmrx/nexHEN 2>&1

"=== 3) ramo original e ramo ptbr ==="
git status --short | Select-Object -First 5
git remote remove fork 2>$null
git remote add fork https://github.com/Emersonjosielmrx/nexHEN.git
gh auth setup-git 2>&1
git checkout -B ptbr 2>&1
Expand-Archive -Path 'D:\ps4-dev\nexhen-ptbr.zip' -DestinationPath 'D:\ps4-dev\nexHEN' -Force
git status --short
git add source/shellui
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "Menu e avisos do shellui traduzidos para PT-BR" 2>&1
git push fork main:refs/heads/original 2>&1
git push -f fork ptbr:refs/heads/ptbr 2>&1
git checkout main 2>&1
Start-Sleep 20
"=== 4) runs ==="
gh run list -R Emersonjosielmrx/nexHEN -L 5 2>&1
