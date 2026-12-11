Set-Location 'D:\jb-work\inovare'
"=== antes do push ==="
git log --oneline -3
"=== push ==="
git push origin main 2>&1
"=== depois ==="
git log --oneline -3
git rev-parse main
git ls-remote origin main
