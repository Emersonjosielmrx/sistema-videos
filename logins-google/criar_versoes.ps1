$ErrorActionPreference = 'Stop'
Set-Location 'D:\jb-work\inovare'
$base = 'D:\jb-work\inovare'

# ==============================================================
# V1 = raiz atual (ja tem tradução). So copiar.
# ==============================================================
"=== criando /v1 (so traducao) ==="
if (Test-Path "$base\v1") { Remove-Item "$base\v1" -Recurse -Force }
New-Item -ItemType Directory "$base\v1" | Out-Null
$files = @('index.html','cache.html','style.css','Cache.manifest','1150_1202.js','1250_13.js','1302_1352.js','1400_1402.js','exploit5.js','exploit6.js','exploit7_9.js','exploit10.js','worker.js','rpc_worker.js','payload.bin')
foreach ($f in $files) { Copy-Item "$base\$f" "$base\v1\$f" -Force }
New-Item -ItemType File "$base\v1\.nojekyll" -Force | Out-Null

# ==============================================================
# V2 = tradução + travado só no 12.02
# ==============================================================
"=== criando /v2 (travado em 12.02) ==="
if (Test-Path "$base\v2") { Remove-Item "$base\v2" -Recurse -Force }
New-Item -ItemType Directory "$base\v2" | Out-Null

# Só os arquivos do 12.02
$files2 = @('cache.html','style.css','1150_1202.js','worker.js','rpc_worker.js','payload.bin')
foreach ($f in $files2) { Copy-Item "$base\$f" "$base\v2\$f" -Force }
New-Item -ItemType File "$base\v2\.nojekyll" -Force | Out-Null

# index.html simples: só aceita 12.02 e 12.00
$idxV2 = @'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Inovare Desbloqueio - PS4 12.02</title>
<link rel="stylesheet" href="style.css">
<script>
if (window.applicationCache && window.applicationCache.status === 0) {
  window.location.replace("cache.html");
}
</script>
</head>
<body>
<br>
<h1 style='text-shadow: 4px 4px 4px black;font-size:30px;text-align:center;color:yellow;'>Inovare Desbloqueio</h1>
<h1 id=progress style='font-size:25px;text-align:center;color:white;'>Iniciando desbloqueio...</h1><br>

<script>
var outputConsole = document.getElementById("progress");
window.log = function (msg, color) {
  if (color === undefined) color = "#cccccc";
  outputConsole.innerHTML = '<span style="color:' + color + '">' + msg + '</span><br>';
};
window.logger = window.log;

window.addEventListener('error', function (event) {
  var reason = event.error;
  var msg = 'Erro inesperado\n';
  if (reason) { msg += reason + '\n'; }
  alert(msg);
  return true;
});

var uaFull = navigator.userAgent;
var match = uaFull.match(/PlayStation 4[ /]([\d.]+)/i);
var isPS4 = match !== null;
var fwVersion = isPS4 ? match[1] : "Unknown";
var fwNum = parseFloat(fwVersion);

function onScriptError() {
  progress.innerHTML = "Arquivo nao encontrado. Limpe os dados do navegador e abra online.";
}

if (!isPS4) {
  document.addEventListener("DOMContentLoaded", function () {
    progress.innerHTML = "Apenas para PS4 com firmware 12.02 ou 12.00";
  });
} else if (fwNum >= 11.50 && fwNum <= 12.02) {
  var script = document.createElement('script');
  script.src = "1150_1202.js";
  script.onerror = onScriptError;
  document.head.appendChild(script);
} else {
  document.addEventListener("DOMContentLoaded", function () {
    progress.innerHTML = "Firmware " + fwVersion + " nao suportado. Esta versao funciona em 12.02 ou 12.00.";
  });
}
</script>
</body>
</html>
'@
[IO.File]::WriteAllText("$base\v2\index.html", $idxV2, (New-Object Text.UTF8Encoding $false))

# Cache.manifest da v2 (so os 6 arquivos)
$t = [int][double]::Parse((Get-Date -UFormat %s))
$maniV2 = @"
CACHE MANIFEST
# Inovare v2 - $t

CACHE:
index.html
style.css
1150_1202.js
worker.js
rpc_worker.js
payload.bin

NETWORK:
*
"@
[IO.File]::WriteAllText("$base\v2\Cache.manifest", $maniV2, (New-Object Text.UTF8Encoding $false))

# ==============================================================
# V3 = v2 + dois botoes (GoldHEN e nexHEN)
# ==============================================================
"=== criando /v3 (2 botoes GoldHEN + nexHEN) ==="
if (Test-Path "$base\v3") { Remove-Item "$base\v3" -Recurse -Force }
New-Item -ItemType Directory "$base\v3" | Out-Null

# Copia os arquivos da v2
foreach ($f in $files2) { Copy-Item "$base\v2\$f" "$base\v3\$f" -Force }
New-Item -ItemType File "$base\v3\.nojekyll" -Force | Out-Null

# Baixa o payload do GoldHEN da versao g2allpro do Karo
"  baixando goldhen.bin de g2allpro..."
Invoke-WebRequest -Uri 'https://kar0218.github.io/g2allpro/payload.bin' -OutFile "$base\v3\goldhen.bin" -UseBasicParsing
Copy-Item "$base\v2\payload.bin" "$base\v3\nexhen.bin" -Force

# No 1150_1202.js original, trocar fetch("payload.bin") por fetch(window.PAYLOAD_FILE || "goldhen.bin")
$js = [IO.File]::ReadAllText("$base\v3\1150_1202.js", [Text.Encoding]::UTF8)
$js = $js.Replace('const prsp = await fetch("payload.bin");', 'const prsp = await fetch(window.PAYLOAD_FILE || "goldhen.bin");')
[IO.File]::WriteAllText("$base\v3\1150_1202.js", $js, (New-Object Text.UTF8Encoding $false))

$idxV3 = @'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Inovare Desbloqueio - Escolha o modo</title>
<link rel="stylesheet" href="style.css">
<script>
if (window.applicationCache && window.applicationCache.status === 0) {
  window.location.replace("cache.html");
}
</script>
</head>
<body>
<br>
<h1 style='font-size:30px;text-align:center;color:yellow;'>Inovare Desbloqueio</h1>
<h1 id=progress style='font-size:22px;text-align:center;color:white;'>Escolha um modo abaixo:</h1><br>

<div style='text-align:center;margin:20px;'>
<button id='b1' onclick='escolher("goldhen.bin","GoldHEN")' style='background:#d97706;color:white;font-size:22px;padding:20px 40px;margin:10px;border:3px solid white;border-radius:14px;cursor:pointer;'>
GoldHEN (recomendado)
</button>
<br>
<button id='b2' onclick='escolher("nexhen.bin","nexHEN")' style='background:#2563eb;color:white;font-size:22px;padding:20px 40px;margin:10px;border:3px solid white;border-radius:14px;cursor:pointer;'>
nexHEN (alternativa)
</button>
</div>

<script>
var outputConsole = document.getElementById("progress");
window.log = function (msg, color) {
  if (color === undefined) color = "#cccccc";
  outputConsole.innerHTML = '<span style="color:' + color + '">' + msg + '</span><br>';
};
window.logger = window.log;
window.addEventListener('error', function (event) {
  var reason = event.error;
  alert('Erro: ' + (reason ? reason : 'sem detalhes'));
  return true;
});

var uaFull = navigator.userAgent;
var match = uaFull.match(/PlayStation 4[ /]([\d.]+)/i);
var isPS4 = match !== null;
var fwVersion = isPS4 ? match[1] : "Unknown";
var fwNum = parseFloat(fwVersion);

if (!isPS4) {
  outputConsole.innerHTML = "Apenas para PS4 com firmware 12.02 ou 12.00";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
} else if (!(fwNum >= 11.50 && fwNum <= 12.02)) {
  outputConsole.innerHTML = "Firmware " + fwVersion + " nao suportado.";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
}

function escolher(arq, nome) {
  window.PAYLOAD_FILE = arq;
  window.PAYLOAD_NAME = nome;
  outputConsole.innerHTML = "Carregando " + nome + "...";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
  var s = document.createElement('script');
  s.src = "1150_1202.js";
  s.onerror = function () {
    outputConsole.innerHTML = "Arquivo nao encontrado. Limpe dados do navegador e abra online.";
  };
  document.head.appendChild(s);
}
</script>
</body>
</html>
'@
[IO.File]::WriteAllText("$base\v3\index.html", $idxV3, (New-Object Text.UTF8Encoding $false))

$t = [int][double]::Parse((Get-Date -UFormat %s))
$maniV3 = @"
CACHE MANIFEST
# Inovare v3 - $t

CACHE:
index.html
style.css
1150_1202.js
worker.js
rpc_worker.js
goldhen.bin
nexhen.bin

NETWORK:
*
"@
[IO.File]::WriteAllText("$base\v3\Cache.manifest", $maniV3, (New-Object Text.UTF8Encoding $false))

# ==============================================================
# V4 = v3 + nomes em PT-BR (Modo Completo / Modo Leve)
# ==============================================================
"=== criando /v4 (nomes PT-BR) ==="
if (Test-Path "$base\v4") { Remove-Item "$base\v4" -Recurse -Force }
New-Item -ItemType Directory "$base\v4" | Out-Null

# Copia tudo da v3
$filesV3 = Get-ChildItem "$base\v3" -Force
foreach ($f in $filesV3) {
  if (-not $f.PSIsContainer) {
    Copy-Item $f.FullName "$base\v4\$($f.Name)" -Force
  }
}

$idxV4 = @'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Inovare Desbloqueio - Escolha o modo</title>
<link rel="stylesheet" href="style.css">
<script>
if (window.applicationCache && window.applicationCache.status === 0) {
  window.location.replace("cache.html");
}
</script>
</head>
<body>
<br>
<h1 style='font-size:30px;text-align:center;color:yellow;'>Inovare Desbloqueio</h1>
<h1 id=progress style='font-size:22px;text-align:center;color:white;'>Escolha um modo abaixo:</h1><br>

<div style='text-align:center;margin:20px;'>
<button id='b1' onclick='escolher("goldhen.bin","Modo Completo")' style='background:#d97706;color:white;font-size:22px;padding:20px 40px;margin:10px;border:3px solid white;border-radius:14px;cursor:pointer;'>
Modo Completo (recomendado)
</button>
<br>
<button id='b2' onclick='escolher("nexhen.bin","Modo Leve")' style='background:#2563eb;color:white;font-size:22px;padding:20px 40px;margin:10px;border:3px solid white;border-radius:14px;cursor:pointer;'>
Modo Leve (alternativa)
</button>
</div>

<script>
var outputConsole = document.getElementById("progress");
window.log = function (msg, color) {
  if (color === undefined) color = "#cccccc";
  outputConsole.innerHTML = '<span style="color:' + color + '">' + msg + '</span><br>';
};
window.logger = window.log;
window.addEventListener('error', function (event) {
  var reason = event.error;
  alert('Erro: ' + (reason ? reason : 'sem detalhes'));
  return true;
});

var uaFull = navigator.userAgent;
var match = uaFull.match(/PlayStation 4[ /]([\d.]+)/i);
var isPS4 = match !== null;
var fwVersion = isPS4 ? match[1] : "Unknown";
var fwNum = parseFloat(fwVersion);

if (!isPS4) {
  outputConsole.innerHTML = "Apenas para PS4 com firmware 12.02 ou 12.00";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
} else if (!(fwNum >= 11.50 && fwNum <= 12.02)) {
  outputConsole.innerHTML = "Firmware " + fwVersion + " nao suportado.";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
}

function escolher(arq, nome) {
  window.PAYLOAD_FILE = arq;
  window.PAYLOAD_NAME = nome;
  outputConsole.innerHTML = "Carregando " + nome + "...";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
  var s = document.createElement('script');
  s.src = "1150_1202.js";
  s.onerror = function () {
    outputConsole.innerHTML = "Arquivo nao encontrado. Limpe dados do navegador e abra online.";
  };
  document.head.appendChild(s);
}
</script>
</body>
</html>
'@
[IO.File]::WriteAllText("$base\v4\index.html", $idxV4, (New-Object Text.UTF8Encoding $false))

$t = [int][double]::Parse((Get-Date -UFormat %s))
$maniV4 = @"
CACHE MANIFEST
# Inovare v4 - $t

CACHE:
index.html
style.css
1150_1202.js
worker.js
rpc_worker.js
goldhen.bin
nexhen.bin

NETWORK:
*
"@
[IO.File]::WriteAllText("$base\v4\Cache.manifest", $maniV4, (New-Object Text.UTF8Encoding $false))

"=== estrutura final ==="
Get-ChildItem "$base\v1","$base\v2","$base\v3","$base\v4" -Force | Select-Object FullName,Length | Format-Table -AutoSize

git add -A
git commit -m "Versoes de teste: /v1 traducao, /v2 travado 12.02, /v3 2 botoes, /v4 nomes PT-BR"
git push origin main 2>&1
git log --oneline -3
