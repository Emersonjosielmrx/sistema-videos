// node teste_recorte.js entrada.png saida.png  — testa o recorte fora do n8n
const fs = require('fs');
eval(fs.readFileSync(__dirname + '/recorte.js', 'utf8'));
const img = pngLe(fs.readFileSync(process.argv[2]));
console.time('recorte');
const r = recorta(img);
const fig = monta(img, r, { comTexto: true });
console.timeEnd('recorte');
console.log('fundo', r.fundo, 'pedacos', r.pedacos, 'cobre', r.cobre.toFixed(2), 'caixa', r.caixa);
fs.writeFileSync(process.argv[3], pngGrava(fig.w, fig.h, fig.rgba));
// prévia sobre xadrez para ver a transparência
const S = 512, v = new Uint8Array(S * S * 4);
for (let i = 0; i < S * S; i++) { const x = i % S, y = (i / S) | 0, q = ((x >> 4) + (y >> 4)) & 1 ? 200 : 140, a = fig.rgba[i * 4 + 3] / 255; for (let k = 0; k < 3; k++) v[i * 4 + k] = fig.rgba[i * 4 + k] * a + q * (1 - a); v[i * 4 + 3] = 255; }
fs.writeFileSync(process.argv[3].replace('.png', '_xadrez.png'), pngGrava(S, S, v));
const t = reduz(fig, 96); fs.writeFileSync(process.argv[3].replace('.png', '_96.png'), pngGrava(96, 96, t.rgba));
console.log(JSON.stringify(frase('Obrigado pela preferência!')), JSON.stringify(frase('Bom dia!')));
const z = zipa([{ nome: 'a.txt', dados: Buffer.from('oi') }, { nome: 'b.png', dados: pngGrava(96, 96, t.rgba) }]);
fs.writeFileSync(process.argv[3].replace('.png', '.zip'), z);
