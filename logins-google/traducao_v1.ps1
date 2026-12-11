Set-Location 'D:\jb-work\inovare'

# ---------- index.html ----------
$idx = [IO.File]::ReadAllText('D:\jb-work\inovare\index.html', [Text.Encoding]::UTF8)

# Titulo da aba
$idx = $idx.Replace(
  '<title>Karo Host Auto Exploit nexHEN PS4 5.05 & 6.72 & (7.XX - 14.02) FW</title>',
  '<title>Inovare Desbloqueio - PS4</title>'
)

# H1 do topo
$idx = $idx.Replace(
  'Karo Host Auto Exploit nexHEN PS4 5.05 & 6.72 & (7.XX - 14.02) FW',
  'Inovare Desbloqueio'
)

# Mensagem inicial
$idx = $idx.Replace(
  '>Jailbreaking....<',
  '>Iniciando desbloqueio...<'
)

# Creditos (textos em volta)
$idx = $idx.Replace('Designed, Compiled by :', 'Baseado no trabalho de:')
$idx = $idx.Replace('Super Special Thanks To :', 'Agradecimentos especiais a:')

# Mensagens de erro/aviso
$idx = $idx.Replace(
  'Content not Found! - Clear Browser Data and Re-Install Cache ...',
  'Arquivo nao encontrado. Limpe os dados do navegador e abra online.'
)
$idx = $idx.Replace(
  'Only for PS4 with Firmware 5.05 and 6.72 and 7.00 to 14.02',
  'Apenas para PS4 com firmware 5.05, 6.72 e 7.00 a 14.02'
)
$idx = $idx.Replace(
  'Loading nexHEN v1.0.0 ...',
  'Carregando nexHEN v1.0.0...'
)
$idx = $idx.Replace(
  'Exploit error: ',
  'Erro no desbloqueio: '
)
$idx = $idx.Replace(
  "'Unhandled error\\n'",
  "'Erro inesperado\\n'"
)

[IO.File]::WriteAllText('D:\jb-work\inovare\index.html', $idx, (New-Object Text.UTF8Encoding $false))
"index.html: traduzido"

# ---------- cache.html ----------
$cache = [IO.File]::ReadAllText('D:\jb-work\inovare\cache.html', [Text.Encoding]::UTF8)
$cache = $cache.Replace(
  '<title>Karo Host Auto Exploit nexHEN PS4 5.05 & 6.72 & (7.XX - 14.02) FW</title>',
  '<title>Inovare Desbloqueio - Instalando</title>'
)
$cache = $cache.Replace(
  'Karo Host Auto Exploit nexHEN PS4 5.05 & 6.72 & (7.XX - 14.02) FW',
  'Inovare Desbloqueio'
)
$cache = $cache.Replace('>Caching... Wait<', '>Instalando... Aguarde<')
$cache = $cache.Replace('Installing Offline Cache: ', 'Instalando cache offline: ')
$cache = $cache.Replace('Page Cached Successfully!!', 'Instalado com sucesso!')
$cache = $cache.Replace('Reopen the Page !!', 'Feche e abra a pagina de novo!')
$cache = $cache.Replace('Designed, Compiled by :', 'Baseado no trabalho de:')
$cache = $cache.Replace('Super Special Thanks To :', 'Agradecimentos especiais a:')

[IO.File]::WriteAllText('D:\jb-work\inovare\cache.html', $cache, (New-Object Text.UTF8Encoding $false))
"cache.html: traduzido"

# Bump Cache.manifest para o PS4 pegar a versao nova
$t = [int][double]::Parse((Get-Date -UFormat %s))
$mani = [IO.File]::ReadAllText('D:\jb-work\inovare\Cache.manifest', [Text.Encoding]::UTF8)
$mani = $mani -replace '# Inovare v\d+ - \d+', "# Inovare v3 - $t"
[IO.File]::WriteAllText('D:\jb-work\inovare\Cache.manifest', $mani, (New-Object Text.UTF8Encoding $false))
"Cache.manifest: timestamp novo"

git add -A
git commit -m "Traducao PT-BR dos textos visiveis (sem mudar logica)"
git push origin main 2>&1
git log --oneline -3
