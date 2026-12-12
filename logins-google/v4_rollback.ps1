$ErrorActionPreference='Continue'
$v4='D:\jb-work\inovare\v4'

"=== 1) comparar os dois binarios ==="
$novo = Get-Item 'D:\ps4-dev\nexhen-ptbr.bin'
$antigo = Get-Item 'D:\ps4-dev\nexhen.bin.v4-antigo.bak'
"novo (traduzido):  $($novo.Length) bytes  SHA=$((Get-FileHash $novo -Algorithm SHA256).Hash.Substring(0,16))"
"antigo (Karo):     $($antigo.Length) bytes  SHA=$((Get-FileHash $antigo -Algorithm SHA256).Hash.Substring(0,16))"

"=== 2) primeiros 64 bytes de cada (hex) ==="
$a = [IO.File]::ReadAllBytes($antigo.FullName)[0..63]
$n = [IO.File]::ReadAllBytes($novo.FullName)[0..63]
"antigo: " + (($a | ForEach-Object { '{0:x2}' -f $_ }) -join ' ')
"novo:   " + (($n | ForEach-Object { '{0:x2}' -f $_ }) -join ' ')

"=== 3) voltar a v4 para o nexhen.bin antigo (o que ja funcionou) ==="
Copy-Item $antigo.FullName "$v4\nexhen.bin" -Force
Copy-Item $antigo.FullName "$v4\payload.bin" -Force
"nexhen.bin agora: $((Get-Item "$v4\nexhen.bin").Length) bytes (deve ser 1720384)"

$t=[int][double]::Parse((Get-Date -UFormat %s))
$m=[IO.File]::ReadAllText("$v4\Cache.manifest",[Text.Encoding]::UTF8)
$m=$m -replace '# Inovare v\d+ - \d+', "# Inovare v4 - $t"
[IO.File]::WriteAllText("$v4\Cache.manifest",$m,(New-Object Text.UTF8Encoding $false))

Set-Location 'D:\jb-work\inovare'
git add v4
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v4: voltar o nexhen.bin original (o traduzido deu kernel exploit not confirmed)" 2>&1
git push origin main 2>&1
git log --oneline -2
