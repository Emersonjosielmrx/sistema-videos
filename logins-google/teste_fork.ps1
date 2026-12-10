$gh = 'D:\tools\gh\gh.exe'
"== auth"; & $gh auth status 2>&1
"== fork"; & $gh repo fork octocat/Spoon-Knife --clone=false 2>&1
Start-Sleep 5
"== view"; & $gh repo view Emersonjosielmrx/Spoon-Knife --json nameWithOwner,isFork,parent,url 2>&1
"== clone"; if (Test-Path D:\teste-fork) { Remove-Item D:\teste-fork -Recurse -Force }
New-Item -ItemType Directory D:\teste-fork | Out-Null
git clone https://github.com/Emersonjosielmrx/Spoon-Knife.git D:\teste-fork\Spoon-Knife 2>&1
"== remote"; git -C D:\teste-fork\Spoon-Knife remote -v 2>&1
"== log"; git -C D:\teste-fork\Spoon-Knife log --oneline -3 2>&1
"== push dry-run"; git -C D:\teste-fork\Spoon-Knife push --dry-run origin HEAD 2>&1