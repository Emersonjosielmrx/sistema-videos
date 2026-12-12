$ErrorActionPreference='Continue'
$v4='D:\jb-work\inovare\v4'

"=== 1) por o traduzido de volta ==="
Copy-Item 'D:\ps4-dev\nexhen-ptbr.bin' "$v4\nexhen.bin" -Force
"nexhen.bin: $((Get-Item "$v4\nexhen.bin").Length) bytes (traduzido - deve ser 1717920)"

$t=[int][double]::Parse((Get-Date -UFormat %s))
$m=[IO.File]::ReadAllText("$v4\Cache.manifest",[Text.Encoding]::UTF8)
$m=$m -replace '# Inovare v\d+ - \d+', "# Inovare v4 - $t"
[IO.File]::WriteAllText("$v4\Cache.manifest",$m,(New-Object Text.UTF8Encoding $false))

Set-Location 'D:\jb-work\inovare'
git add v4
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v4: testar de novo nexhen.bin traduzido (pode ter sido azar do kernel exploit)" 2>&1
git push origin main 2>&1
git log --oneline -1
