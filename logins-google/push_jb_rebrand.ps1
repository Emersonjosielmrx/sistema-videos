Set-Location 'D:\jb-work\jb'
"== push"
git push origin main 2>&1
"== log"
git log --oneline -5
"== files"
Get-ChildItem | Select-Object Name,Length | Format-Table -AutoSize
