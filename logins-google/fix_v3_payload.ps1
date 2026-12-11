$base = 'D:\jb-work\inovare'

# Ler o index.html atual da v3 e adicionar sessionStorage.payload_path na funcao escolher
$idx = [IO.File]::ReadAllText("$base\v3\index.html", [Text.Encoding]::UTF8)

$old = @'
function escolher(arq, nome) {
  if (!fwOk) return;
  window.PAYLOAD_FILE = arq;
  window.PAYLOAD_NAME = nome;
  b1.classList.add("disabled"); b2.classList.add("disabled");
  window.log("Carregando " + nome + "... (aguarde ate 60 segundos)", "#facc15");
  var s = document.createElement('script');
  s.src = fwScript;
  s.onerror = function () {
    window.log("Arquivo nao encontrado. Limpe dados do navegador e abra online.", "#f87171");
  };
  document.head.appendChild(s);
}
'@

$new = @'
function escolher(arq, nome) {
  if (!fwOk) return;
  window.PAYLOAD_FILE = arq;
  window.PAYLOAD_NAME = nome;
  // 14.02 e outros leem payload_path do sessionStorage; setar antes do exploit rodar
  try {
    sessionStorage.setItem("payload_path", "./" + arq);
    sessionStorage.setItem("PL_URL", "./" + arq);
  } catch (e) {}
  b1.classList.add("disabled"); b2.classList.add("disabled");
  window.log("Carregando " + nome + "... (aguarde ate 60 segundos)", "#facc15");
  var s = document.createElement('script');
  s.src = fwScript;
  s.onerror = function () {
    window.log("Arquivo nao encontrado. Limpe dados do navegador e abra online.", "#f87171");
  };
  document.head.appendChild(s);
}
'@

if ($idx.Contains($old)) {
  $idx = $idx.Replace($old, $new)
  [IO.File]::WriteAllText("$base\v3\index.html", $idx, (New-Object Text.UTF8Encoding $false))
  "index.html v3: sessionStorage.payload_path adicionado"
} else {
  "ERRO: nao achou o bloco de funcao escolher"
  exit 1
}

# bump manifest
$t = [int][double]::Parse((Get-Date -UFormat %s))
$mani = [IO.File]::ReadAllText("$base\v3\Cache.manifest", [Text.Encoding]::UTF8)
$mani = $mani -replace '# Inovare v3 - \d+', "# Inovare v3 - $t"
[IO.File]::WriteAllText("$base\v3\Cache.manifest", $mani, (New-Object Text.UTF8Encoding $false))

Set-Location "$base"
git add -A
git commit -m "v3: setar sessionStorage.payload_path antes do exploit (fix carregamento do payload no 14.02)"
git push origin main 2>&1
git log --oneline -3
