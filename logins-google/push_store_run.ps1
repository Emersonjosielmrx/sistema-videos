Set-Location D:\jb-work\inovare
git push origin main *>&1 | Out-File D:\logins-google\push_store.out.txt -Append -Encoding utf8
"EXIT=$LASTEXITCODE" | Out-File D:\logins-google\push_store.out.txt -Append -Encoding utf8
