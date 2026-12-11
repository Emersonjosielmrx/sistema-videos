$ErrorActionPreference = 'Stop'
$base = 'D:\jb-work\inovare'

# Restaurar 1150_1202.js e 1400_1402.js ORIGINAIS (sem traducao do exploit)
# Pegando da pasta v1 que tem os originais do Karo
Copy-Item "$base\v1\1150_1202.js" "$base\v3\1150_1202.js" -Force
Copy-Item "$base\v1\1400_1402.js" "$base\v3\1400_1402.js" -Force
"restaurados os .js originais na v3"

# Reaplicar APENAS o patch do payload no 1150_1202.js (pra escolher goldhen vs nexhen)
$js = [IO.File]::ReadAllText("$base\v3\1150_1202.js", [Text.Encoding]::UTF8)
$js = $js.Replace('const prsp = await fetch("payload.bin");', 'const prsp = await fetch(window.PAYLOAD_FILE || "goldhen.bin");')
[IO.File]::WriteAllText("$base\v3\1150_1202.js", $js, (New-Object Text.UTF8Encoding $false))
"1150_1202.js: so patch do payload"

# Fazer o mesmo no 1400_1402.js (pra 14.02)
$js2 = [IO.File]::ReadAllText("$base\v3\1400_1402.js", [Text.Encoding]::UTF8)
# No 1400 o fetch eh via URL dinamica, entao o PAYLOAD_FILE nao se encaixa igual
# Vamos ver se tem "payload.bin" direto como path
if ($js2.Contains('fetch("payload.bin")')) {
  $js2 = $js2.Replace('fetch("payload.bin")', 'fetch(window.PAYLOAD_FILE || "goldhen.bin")')
  "1400_1402.js: patch do payload aplicado"
} else {
  "1400_1402.js: fetch do payload nao encontrado em formato direto, mantido original"
}
[IO.File]::WriteAllText("$base\v3\1400_1402.js", $js2, (New-Object Text.UTF8Encoding $false))

# Bump manifest
Set-Location "$base"
$t = [int][double]::Parse((Get-Date -UFormat %s))
$mani = [IO.File]::ReadAllText("$base\v3\Cache.manifest", [Text.Encoding]::UTF8)
$mani = $mani -replace '# Inovare v3 - \d+', "# Inovare v3 - $t"
[IO.File]::WriteAllText("$base\v3\Cache.manifest", $mani, (New-Object Text.UTF8Encoding $false))

git add -A
git commit -m "v3 corrigida: exploit original (sem traducao interna), so patch do payload"
git push origin main 2>&1
git log --oneline -3
