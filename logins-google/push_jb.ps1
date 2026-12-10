$gh = 'D:\tools\gh\gh.exe'
Set-Location 'D:\jb-work\jb'
"== check repo"
& $gh repo view Emersonjosielmrx/jb --json url 2>&1
if ($LASTEXITCODE -ne 0) {
  "== create & push"
  & $gh repo create Emersonjosielmrx/jb --public --source=. --remote=origin --push 2>&1
} else {
  "== push existing"
  git remote set-url origin https://github.com/Emersonjosielmrx/jb.git 2>$null
  if ($LASTEXITCODE -ne 0) { git remote add origin https://github.com/Emersonjosielmrx/jb.git 2>&1 }
  git push -u origin main --force 2>&1
}
"== enable pages"
& $gh api -X POST repos/Emersonjosielmrx/jb/pages -f 'source[branch]=main' -f 'source[path]=/' 2>&1
"== pages status"
& $gh api repos/Emersonjosielmrx/jb/pages --jq '{url: .html_url, status: .status}' 2>&1
