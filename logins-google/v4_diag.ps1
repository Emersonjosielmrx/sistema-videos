$ErrorActionPreference='Continue'
"=== v3 arquivos ==="
Get-ChildItem 'D:\jb-work\inovare\v3' | Select-Object Name,Length | Format-Table -AutoSize
"=== v4 arquivos ==="
Get-ChildItem 'D:\jb-work\inovare\v4' | Select-Object Name,Length | Format-Table -AutoSize
"=== v4 index.html ==="
Get-Content 'D:\jb-work\inovare\v4\index.html' -Encoding UTF8
"=== v4 Cache.manifest ==="
Get-Content 'D:\jb-work\inovare\v4\Cache.manifest' -Encoding UTF8
"=== v3 Cache.manifest ==="
Get-Content 'D:\jb-work\inovare\v3\Cache.manifest' -Encoding UTF8
