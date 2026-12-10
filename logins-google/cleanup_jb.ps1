$ErrorActionPreference = 'Stop'
Set-Location 'D:\jb-work\jb'

"=== estado atual ==="
git log --oneline -5
"=== remoto ==="
git ls-remote origin main 2>&1

# .gitignore para bak e temporarios
$gi = "*.bak`n*.bak-*`n"
[IO.File]::WriteAllText('D:\jb-work\jb\.gitignore', $gi, (New-Object Text.UTF8Encoding $false))

# Remover o .bak do index e do working tree
git rm --cached '1150_1202.js.bak-revisao-opus-20261210' 2>&1
Remove-Item -Force '1150_1202.js.bak-revisao-opus-20261210' -ErrorAction SilentlyContinue

git add -A
git commit -m "Remover backup .bak do repo e adicionar .gitignore"
"=== push ==="
git push origin main 2>&1
"=== log final ==="
git log --oneline -5
"=== ls ==="
Get-ChildItem -Force | Select-Object Name,Length | Format-Table -AutoSize
