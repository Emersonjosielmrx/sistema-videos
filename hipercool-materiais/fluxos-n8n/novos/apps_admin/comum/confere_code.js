// Confere a sintaxe dos nós Code de um fluxo gerado: node confere_code.js fluxo.json
const j = require(require('path').resolve(process.argv[2]));
let erros = 0;
for (const n of j.nodes.filter(n => n.type.endsWith('.code'))) {
  try { new Function('$input', '$', '$json', '$items', n.parameters.jsCode); console.log('ok  ', n.name); }
  catch (e) { erros++; console.log('ERRO', n.name, e.message); }
}
for (const n of j.nodes.filter(n => !n.type.endsWith('respondToWebhook') || !/<html/i.test(JSON.stringify(n.parameters)))) {
  const t = JSON.stringify(n.parameters);
  const m = t.match(/\$\('([^']+)'\)/g) || [];
  for (const x of m) { const alvo = x.slice(3, -2); if (!j.nodes.some(k => k.name === alvo)) { erros++; console.log('REF ', n.name, '->', alvo); } }
}
// nós "soltos": nem respondem nem passam adiante (fim de cadeia esquecido)
const fins = /respondToWebhook|stickyNote/;
for (const n of j.nodes) {
  if (fins.test(n.type) || n.parameters && n.parameters.__fim) continue;
  const sai = (j.connections[n.name] || { main: [] }).main.some(s => s && s.length);
  if (!sai) console.log('FIM ', n.name, '(sem saída ligada — confira se é mesmo o fim)');
}
console.log(erros ? erros + ' problema(s)' : 'tudo ok');
