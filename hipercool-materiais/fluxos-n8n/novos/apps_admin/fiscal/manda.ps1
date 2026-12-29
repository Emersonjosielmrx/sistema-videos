param([string]$Cmd = 'pc1_vai.py', [int]$Timeout = 200)
# copia a pasta para o pc1 e roda um .py de lá
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$d = 'D:/hipercool-materiais/fluxos-n8n/novos/apps_admin/fiscal'
& C:\Users\emerson-macbook\trab-n8n\pc1.ps1 "New-Item -ItemType Directory -Force $d | Out-Null" 40
$j = Start-Job { param($o, $d) scp -q -o ConnectTimeout=10 $o "pc1:$d/" } -ArgumentList (Get-ChildItem $PSScriptRoot -File | % FullName), $d
if (-not (Wait-Job $j -Timeout 60)) { 'scp demorou' }; Receive-Job $j
& C:\Users\emerson-macbook\trab-n8n\pc1.ps1 "Set-Location $d; python -X utf8 $Cmd" $Timeout
