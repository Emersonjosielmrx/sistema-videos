$ErrorActionPreference = 'Continue'
$env:GH_PROMPT_DISABLED = '1'
$w = 'D:\ps4-dev\build-ptbr'
New-Item -ItemType Directory -Force $w | Out-Null
Get-ChildItem $w -Recurse -File -ErrorAction SilentlyContinue | Remove-Item -Force -Confirm:$false

"=== 1) baixar artefato ==="
gh run download 48905593460 -R Emersonjosielmrx/nexHEN -n nexHEN-PS4 -D $w 2>&1
Get-ChildItem $w -Recurse -File | Select-Object FullName, Length | Format-Table -AutoSize

$bin = Get-ChildItem $w -Recurse -Filter payload.bin | Select-Object -First 1
if (-not $bin) { "ERRO: payload.bin nao veio"; exit 1 }

"=== 2) os textos traduzidos estao no binario? (pode estar comprimido) ==="
$bytes = [IO.File]::ReadAllBytes($bin.FullName)
$txt = [Text.Encoding]::UTF8.GetString($bytes)
foreach ($s in 'Instalador de Pacotes','Configura','Package Installer') { "{0,-22} {1}" -f $s, $txt.Contains($s) }
$elf = Get-ChildItem $w -Recurse -Filter *.elf | Select-Object -First 1
if ($elf) { $t2 = [Text.Encoding]::UTF8.GetString([IO.File]::ReadAllBytes($elf.FullName)); foreach ($s in 'Instalador de Pacotes','Package Installer') { "ELF {0,-22} {1}" -f $s, $t2.Contains($s) } }

"=== 3) copiar para v4 ==="
$v4 = 'D:\jb-work\inovare\v4'
Get-ChildItem $v4 | Select-Object Name, Length | Format-Table -AutoSize
if (Test-Path "$v4\nexhen.bin") { Copy-Item "$v4\nexhen.bin" 'D:\ps4-dev\nexhen.bin.v4-antigo.bak' -Force }
Copy-Item $bin.FullName "$v4\nexhen.bin" -Force
"novo nexhen.bin: $((Get-Item "$v4\nexhen.bin").Length) bytes"
(Get-FileHash "$v4\nexhen.bin" -Algorithm SHA256).Hash

$t = [int][double]::Parse((Get-Date -UFormat %s))
$m = [IO.File]::ReadAllText("$v4\Cache.manifest", [Text.Encoding]::UTF8)
$m2 = $m -replace '# Inovare v\d+ - \d+', "# Inovare v4 - $t"
if ($m2 -eq $m) { $m2 = $m -replace '(CACHE MANIFEST\r?\n)', "`$1# Inovare v4 - $t`n" }
[IO.File]::WriteAllText("$v4\Cache.manifest", $m2, (New-Object Text.UTF8Encoding $false))
Get-Content "$v4\Cache.manifest" -TotalCount 3

"=== 4) commit e push ==="
Set-Location 'D:\jb-work\inovare'
git add v4
git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -m "v4: nexHEN compilado com menu em PT-BR" 2>&1
git push origin main 2>&1
git log --oneline -2
