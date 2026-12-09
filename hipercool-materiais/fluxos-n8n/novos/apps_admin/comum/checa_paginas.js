// Confere a sintaxe do JavaScript das páginas (respostas HTML) de um fluxo gerado. Uso: node checa_paginas.js fluxo.json
const fs = require('fs');
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let n = 0, erros = 0;
for (const no of j.nodes) {
  const b = no.parameters && no.parameters.responseBody;
  if (typeof b !== 'string' || !b.includes('<script>')) continue;
  for (const s of b.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    try { new Function(s[1]); n++; } catch (e) { erros++; console.log('ERRO', no.name, e.message); }
  }
}
console.log('scripts ok:', n, '| erros:', erros, '| nós:', j.nodes.length);
process.exit(erros ? 1 : 0);
