$gh = 'D:\tools\gh\gh.exe'
"== ativar pages inovare"
& $gh api -X POST repos/Emersonjosielmrx/inovare/pages -f 'source[branch]=main' -f 'source[path]=/' 2>&1
"== status pages"
& $gh api repos/Emersonjosielmrx/inovare/pages --jq '{url: .html_url, status: .status}' 2>&1
"== delete scope para jb"
& $gh auth refresh -h github.com -s delete_repo 2>&1
