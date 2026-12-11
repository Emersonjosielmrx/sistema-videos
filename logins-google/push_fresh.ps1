Set-Location 'D:\jb-work\inovare'
git add -A
git commit -m "Baseline atualizada: arquivos baixados direto do Karo no ar (payload.bin agora bate)"
git push origin main 2>&1
git log --oneline -3
