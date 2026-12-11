$ErrorActionPreference = 'Stop'
Set-Location 'D:\jb-work\inovare'
$base = 'D:\jb-work\inovare'

"=== criando /v3 ==="
if (Test-Path "$base\v3") { Remove-Item "$base\v3" -Recurse -Force }
New-Item -ItemType Directory "$base\v3" | Out-Null

# Copia arquivos (dos ORIGINAIS da raiz, nao da v2)
$files = @('cache.html','style.css','1150_1202.js','1400_1402.js','worker.js','rpc_worker.js')
foreach ($f in $files) { Copy-Item "$base\$f" "$base\v3\$f" -Force }

# payload nexHEN (igual ao da raiz) e goldhen baixado
Copy-Item "$base\payload.bin" "$base\v3\nexhen.bin" -Force
Invoke-WebRequest -Uri 'https://kar0218.github.io/g2allpro/payload.bin' -OutFile "$base\v3\goldhen.bin" -UseBasicParsing

New-Item -ItemType File "$base\v3\.nojekyll" -Force | Out-Null

# -------- traducao do 1150_1202.js --------
$js = [IO.File]::ReadAllText("$base\v3\1150_1202.js", [Text.Encoding]::UTF8)
$trad1150 = @{
  'nexHEN v1.0.0 Loaded :)' = 'nexHEN v1.0.0 instalado!'
  'nexHEN is Already Loaded' = 'nexHEN ja esta ativo'
  'Failed to Load! Restart Your Console ...' = 'Falhou ao carregar. Reinicie o PS4 e tente de novo.'
  'No offsets for this firmware: ' = 'Firmware sem suporte: '
  '"Unknown"' = '"desconhecido"'
  '"running the primitive..."' = '"executando a primitiva..."'
  '"scanning libkernel for syscall stubs..."' = '"procurando syscalls..."'
  '"wiring the worker..."' = '"conectando o worker..."'
  '"setting up the aio batches..."' = '"preparando os lotes AIO..."'
  '"dry run: everything but the racing delete..."' = '"ensaio: tudo menos o delete..."'
  '"racing..."' = '"corrida..."'
  '"leaking kernel addresses..."' = '"vazando enderecos do kernel..."'
  '"stage 3: crafting the aio queue entry..."' = '"etapa 3: preparando AIO..."'
  '"stage 4: kernel read..."' = '"etapa 4: lendo kernel..."'
  '"stage 5: kernel write..."' = '"etapa 5: escrevendo no kernel..."'
  '"stage 6: locating the kernel base..."' = '"etapa 6: localizando base do kernel..."'
  '"building KernelView..."' = '"construindo KernelView..."'
  '"stage 7: repairing the aliases..."' = '"etapa 7: reparando aliases..."'
  '"stage 8: jailbreak..."' = '"etapa 8: desbloqueio..."'
  '"stage 9: kernel patches..."' = '"etapa 9: patches do kernel..."'
  '"stage 10: loading the payload..."' = '"etapa 10: carregando payload..."'
  '"REPAIRED -- tearing down..."' = '"REPARADO - finalizando..."'
  '"KERNELVIEW LIVE -- REBOOT"' = '"KERNELVIEW ATIVO - REINICIE"'
  '"DOUBLE FREE' = '"DUPLA LIBERACAO'
  '"FREED BUT NOT RECLAIMED -- REBOOT NOW"' = '"LIBERADO MAS NAO RECUPERADO - REINICIE AGORA"'
  '"no win in "' = '"sem sucesso em "'
  '" attempts"' = '" tentativas"'
  'await fetch("payload.bin")' = 'await fetch(window.PAYLOAD_FILE || "goldhen.bin")'
}
foreach ($k in $trad1150.Keys) { $js = $js.Replace($k, $trad1150[$k]) }
[IO.File]::WriteAllText("$base\v3\1150_1202.js", $js, (New-Object Text.UTF8Encoding $false))
"1150_1202.js: traduzido + patch payload"

# -------- traducao do 1400_1402.js --------
$js2 = [IO.File]::ReadAllText("$base\v3\1400_1402.js", [Text.Encoding]::UTF8)
$trad1400 = @{
  '"not a PS4 browser - debug mode"' = '"nao e um navegador PS4 - modo debug"'
  '"firmware " + fwKey + " is not supported"' = '"firmware " + fwKey + " nao suportado"'
  '"testing WebKit primitive..."' = '"testando primitiva WebKit..."'
  '"running the primitive..."' = '"executando a primitiva..."'
  'await fetch(url)' = 'await fetch(url)'
}
foreach ($k in $trad1400.Keys) { $js2 = $js2.Replace($k, $trad1400[$k]) }
# Patch payload para 14.02 (se der)
$js2 = $js2.Replace('payload: "payload.bin"', 'payload: (typeof window !== "undefined" && window.PAYLOAD_FILE) || "payload.bin"')
[IO.File]::WriteAllText("$base\v3\1400_1402.js", $js2, (New-Object Text.UTF8Encoding $false))
"1400_1402.js: traduzido"

# -------- index.html da v3 --------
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
var fwOk = (fwNum >= 11.50 && fwNum <= 12.02) || (fwNum >= 14.00 && fwNum <= 14.02);
var fwScript = (fwNum >= 14.00 && fwNum <= 14.02) ? "1400_1402.js" : "1150_1202.js";

if (!isPS4) {
  outputConsole.innerHTML = "Apenas para PS4 (11.50-12.02 ou 14.00-14.02)";
  document.getElementById('b1').disabled = true;
  document.getElementById('b2').disabled = true;
} else if (!fwOk) {
  outputConsole.innerHTML = "Firmware " + fwVersion + " nao suportado por esta versao.";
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
  s.src = fwScript;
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

# Cache.manifest v3
$t = [int][double]::Parse((Get-Date -UFormat %s))
$maniV3 = @"
CACHE MANIFEST
# Inovare v3 - $t

CACHE:
index.html
style.css
1150_1202.js
1400_1402.js
worker.js
rpc_worker.js
goldhen.bin
nexhen.bin

NETWORK:
*
"@
[IO.File]::WriteAllText("$base\v3\Cache.manifest", $maniV3, (New-Object Text.UTF8Encoding $false))

"=== files v3 ==="
Get-ChildItem "$base\v3" -Force | Select-Object Name,Length | Format-Table -AutoSize

git add -A
git commit -m "v3: 2 botoes GoldHEN/nexHEN + firmware 11.50-12.02 e 14.00-14.02 + mensagens do exploit em PT-BR"
git push origin main 2>&1
git log --oneline -3
