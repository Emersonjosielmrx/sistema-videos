$ErrorActionPreference = 'Continue'
New-Item -ItemType Directory -Force 'D:\ps4-dev' | Out-Null
Set-Location 'D:\ps4-dev'

"=== 1) Limpar tentativa anterior ==="
if (Test-Path 'D:\ps4-dev\nexHEN') { Remove-Item 'D:\ps4-dev\nexHEN' -Recurse -Force }

"=== 2) Clonar nexHEN de ItsJokerZz (tem Source Release de dez/2026) ==="
git clone https://github.com/ItsJokerZz/nexHEN.git 'D:\ps4-dev\nexHEN' 2>&1

"=== 3) Estrutura do repo ==="
Get-ChildItem 'D:\ps4-dev\nexHEN' -Force | Select-Object Name,Length | Format-Table -AutoSize
"=== Pastas internas ==="
Get-ChildItem 'D:\ps4-dev\nexHEN' -Directory -Recurse -Depth 2 | Select-Object FullName | Format-Table -AutoSize

"=== 4) Arquivos .c e .h ==="
Get-ChildItem 'D:\ps4-dev\nexHEN' -Recurse -Include *.c,*.h,*.cpp,*.hpp -File | Select-Object FullName,Length | Format-Table -AutoSize

"=== 5) Makefile / build system ==="
Get-ChildItem 'D:\ps4-dev\nexHEN' -Recurse -Include Makefile,*.sh,*.bat,*.yml,CMakeLists.txt -File | Select-Object FullName | Format-Table -AutoSize

"=== 6) README ==="
if (Test-Path 'D:\ps4-dev\nexHEN\README.md') { Get-Content 'D:\ps4-dev\nexHEN\README.md' -TotalCount 50 }
