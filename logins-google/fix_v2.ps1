Set-Location 'D:\jb-work\inovare'

# Baixa tambem 1400_1402.js se o PS4 for 14.02
if (-not (Test-Path 'D:\jb-work\inovare\v2\1400_1402.js')) {
  Copy-Item 'D:\jb-work\inovare\1400_1402.js' 'D:\jb-work\inovare\v2\1400_1402.js'
}

# index.html v2: aceita 11.50-12.02 e 14.00-14.02
$idxV2 = @'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Inovare Desbloqueio</title>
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
    progress.innerHTML = "Apenas para PS4 com firmware 12.02, 12.00 ou 14.00-14.02";
  });
} else if (fwNum >= 11.50 && fwNum <= 12.02) {
  var script = document.createElement('script');
  script.src = "1150_1202.js";
  script.onerror = onScriptError;
  document.head.appendChild(script);
} else if (fwNum >= 14.00 && fwNum <= 14.02) {
  var script = document.createElement('script');
  script.src = "1400_1402.js";
  script.onerror = onScriptError;
  document.head.appendChild(script);
} else {
  document.addEventListener("DOMContentLoaded", function () {
    progress.innerHTML = "Firmware " + fwVersion + " nao suportado por esta versao. Use v1.";
  });
}
</script>
</body>
</html>
'@
[IO.File]::WriteAllText('D:\jb-work\inovare\v2\index.html', $idxV2, (New-Object Text.UTF8Encoding $false))

$t = [int][double]::Parse((Get-Date -UFormat %s))
$maniV2 = @"
CACHE MANIFEST
# Inovare v2 - $t

CACHE:
index.html
style.css
1150_1202.js
1400_1402.js
worker.js
rpc_worker.js
payload.bin

NETWORK:
*
"@
[IO.File]::WriteAllText('D:\jb-work\inovare\v2\Cache.manifest', $maniV2, (New-Object Text.UTF8Encoding $false))

"=== files v2 ==="
Get-ChildItem 'D:\jb-work\inovare\v2' -Force | Select-Object Name,Length | Format-Table -AutoSize

git add -A
git commit -m "v2: aceita tambem 14.00-14.02"
git push origin main 2>&1
git log --oneline -3
