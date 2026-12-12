$ErrorActionPreference='Continue'
$v3='D:\jb-work\inovare\v3'; $v4='D:\jb-work\inovare\v4'

"=== hashes v3 ==="
Get-ChildItem $v3 -File -Force | ForEach-Object { "{0,-18} {1,10}  {2}" -f $_.Name, $_.Length, (Get-FileHash $_.FullName -Algorithm SHA256).Hash.Substring(0,16) }
"=== hashes v4 ==="
Get-ChildItem $v4 -File -Force | ForEach-Object { "{0,-18} {1,10}  {2}" -f $_.Name, $_.Length, (Get-FileHash $_.FullName -Algorithm SHA256).Hash.Substring(0,16) }

"=== diferencas ==="
$v3f = Get-ChildItem $v3 -File -Force | Select-Object Name, Length, @{N='H';E={(Get-FileHash $_.FullName -Algorithm SHA256).Hash}}
$v4f = Get-ChildItem $v4 -File -Force | Select-Object Name, Length, @{N='H';E={(Get-FileHash $_.FullName -Algorithm SHA256).Hash}}
foreach ($a in $v3f) {
  $b = $v4f | Where-Object { $_.Name -eq $a.Name }
  if (-not $b) { "SO NA V3: $($a.Name)" }
  elseif ($b.H -ne $a.H) { "DIFERENTE: $($a.Name) (v3=$($a.Length) v4=$($b.Length))" }
}
foreach ($b in $v4f) {
  if (-not ($v3f | Where-Object { $_.Name -eq $b.Name })) { "SO NA V4: $($b.Name)" }
}
