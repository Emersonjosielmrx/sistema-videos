$env:GH_PROMPT_DISABLED = ''
"" | gh auth refresh -h github.com -s workflow 2>&1
"=== FIM refresh ==="
gh auth status 2>&1
