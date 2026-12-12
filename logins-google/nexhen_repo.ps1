$ErrorActionPreference = 'Continue'
Set-Location 'D:\ps4-dev\nexHEN'
"=== git status ==="
git remote -v
git branch --show-current
git status --short | Select-Object -First 10

"=== workflow so PS4 ==="
$wf = '.github\workflows\build.yml'
$t = [IO.File]::ReadAllText($wf)
$ps5 = "          - console: ps5`n            platform: PS5`n            sdk_var: PS5_PAYLOAD_SDK`n            files: |`n              output/nexHEN-PS5.elf`n"
$t = $t.Replace("`r`n", "`n")
if ($t.Contains($ps5)) { $t = $t.Replace($ps5, ''); "ps5 removido" } else { "bloco ps5 nao achado" }
$t = $t.Replace("on:`n  push:", "on:`n  workflow_dispatch:`n  push:")
[IO.File]::WriteAllText($wf, $t, (New-Object Text.UTF8Encoding $false))

git -c user.name=Emersonjosielmrx -c user.email=Emersonjosielmrx@users.noreply.github.com commit -am "CI: build apenas PS4" 2>&1

"=== criar repo privado e push ==="
gh repo view Emersonjosielmrx/nexhen-ptbr 2>&1 | Select-Object -First 2
gh repo create Emersonjosielmrx/nexhen-ptbr --private 2>&1
git remote remove meu 2>$null
git remote add meu https://github.com/Emersonjosielmrx/nexhen-ptbr.git
gh auth setup-git 2>&1
$br = git branch --show-current
git push meu "${br}:main" 2>&1
Start-Sleep 15
"=== runs ==="
gh run list -R Emersonjosielmrx/nexhen-ptbr -L 3 2>&1
