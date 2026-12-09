// node ajusta.js a.bmp b.bmp ...  → recorta cada uma e grava <nome>_x.png (sobre xadrez) para conferir
const fs = require('fs');
eval(fs.readFileSync(__dirname + '/recorte.js', 'utf8'));
for (const arq of process.argv.slice(2)) {
  const img = bmpLe(fs.readFileSync(arq));
  const t0 = Date.now(), r = recorta(img), fig = monta(img, r, { comTexto: true });
  console.log(arq, (Date.now() - t0) + 'ms', 'fundo', r.fundo, 'cobre', r.cobre.toFixed(2), 'pedacos', r.pedacos);
  const S = 512, v = new Uint8Array(S * S * 4);
  for (let i = 0; i < S * S; i++) { const x = i % S, y = (i / S) | 0, q = ((x >> 4) + (y >> 4)) & 1 ? 200 : 140, a = fig.rgba[i * 4 + 3] / 255; for (let k = 0; k < 3; k++) v[i * 4 + k] = fig.rgba[i * 4 + k] * a + q * (1 - a); v[i * 4 + 3] = 255; }
  fs.writeFileSync(arq.replace(/\.bmp$/, '_x.png'), pngGrava(S, S, v));
}
