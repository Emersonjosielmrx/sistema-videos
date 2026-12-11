$ErrorActionPreference = 'Continue'
$tc = 'D:\ps4-dev\OpenOrbis-PS4-Toolchain\OpenOrbis\PS4Toolchain'

"=== 1) bin/windows completo ==="
Get-ChildItem "$tc\bin\windows" -File -ErrorAction SilentlyContinue | Select-Object Name,Length | Format-Table -AutoSize

"=== 2) clang no sistema (where/get-command) ==="
$c = Get-Command clang -ErrorAction SilentlyContinue
if ($c) { "clang sistema: $($c.Source)"; & clang --version 2>&1 | Select-Object -First 2 } else { "clang NAO esta no PATH do sistema" }
$cxx = Get-Command clang++ -ErrorAction SilentlyContinue
if ($cxx) { "clang++ sistema: $($cxx.Source)" } else { "clang++ NAO no PATH" }

"=== 3) LLVM instalado em Program Files? ==="
Get-ChildItem 'C:\Program Files\LLVM\bin\clang*.exe' -ErrorAction SilentlyContinue | Select-Object FullName
Get-ChildItem 'C:\Program Files (x86)\LLVM\bin\clang*.exe' -ErrorAction SilentlyContinue | Select-Object FullName

"=== 4) WSL disponivel? ==="
$wsl = Get-Command wsl -ErrorAction SilentlyContinue
if ($wsl) { "wsl existe: $($wsl.Source)"; wsl -l -v 2>&1 } else { "sem wsl" }

"=== 5) make / mingw ==="
$mk = Get-Command make -ErrorAction SilentlyContinue
if ($mk) { "make: $($mk.Source)" } else { "sem make no PATH" }

"=== 6) build_project.sh do nexHEN ==="
if (Test-Path 'D:\ps4-dev\nexHEN\source\build_project.sh') {
  Get-Content 'D:\ps4-dev\nexHEN\source\build_project.sh'
} else { "build_project.sh NAO encontrado" }

"=== 7) Makefiles (primeiro de cada modulo) ==="
Get-ChildItem 'D:\ps4-dev\nexHEN' -Recurse -Filter Makefile -File -ErrorAction SilentlyContinue | Select-Object FullName | Format-Table -AutoSize

"=== 8) conteudo do Makefile do toolbox (onde esta o menu) ==="
$tbm = 'D:\ps4-dev\nexHEN\source\shellui\toolbox\Makefile'
if (Test-Path $tbm) { Get-Content $tbm } else { "toolbox/Makefile nao existe"; Get-ChildItem 'D:\ps4-dev\nexHEN\source\shellui' -Directory -ErrorAction SilentlyContinue | Select-Object Name }
