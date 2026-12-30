# -*- coding: utf-8 -*-
"""Monta tela3.html, painel3.html e cadastro3.html a partir das páginas da v2 (que não são alteradas).
Cada troca confere que o trecho existe exatamente 1 vez: se a v2 mudar, isto para em vez de gerar página errada."""
from pathlib import Path

A = Path(__file__).parent
V2 = A.parent / "petshop"
LIBS = ('<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>\n'
        '<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js"></script>\n<script>\n')


def faz(origem, destino, pares, todos=()):
    t = (V2 / origem).read_text(encoding="utf-8").replace("\r\n", "\n")
    for a, b in [("<script>\n", LIBS), ("__CENA__\n", "__CENA__\n__CENA3__\n"), ("__CENA_CSS__\n", "__CENA_CSS__\n__CENA3_CSS__\n"),
                 ("'/webhook/pet-api'", "'/webhook/pet3-api'"), *pares]:
        assert t.count(a) == 1, (origem, t.count(a), a[:90])
        t = t.replace(a, b)
    for a, b in todos:
        assert a in t, (origem, a)
        t = t.replace(a, b)
    (A / destino).write_text(t, encoding="utf-8", newline="\n")


# ───────── TELA (TV e tutor) ─────────
faz("tela.html", "tela3.html", [
    ("#050507", "#CDEBFA"),
    (".tv{display:grid;grid-template-columns:1fr 340px;gap:16px;padding:16px;min-height:100vh;position:relative;z-index:1}\n@media (max-width:1100px){.tv{grid-template-columns:1fr}}",
     ".tv{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:16px;padding:16px;height:100vh;position:relative;z-index:1}\n.tv>div:first-child{display:flex;flex-direction:column;min-height:0;min-width:0}#cena{flex:1;min-height:0}.lado{min-height:0;overflow:hidden}.lado .feed{min-height:150px}.lado .eqa{max-height:210px}\n"
     "@media (max-width:1100px){.tv{grid-template-columns:minmax(0,1fr);height:auto;padding:10px}#cena{height:62vh;flex:none}.lado{overflow:visible}.topo-tv .relogio{display:none}}\n"
     ".vans{background:var(--card);border:1px solid var(--borda);border-radius:18px;padding:12px 14px;font-weight:700;font-size:14.5px;display:grid;gap:6px}.vans small{color:var(--mu);font-weight:600}"),
    ("CENA = Cena($('#cena'), { publico: true });", "CENA = abreCena($('#cena'), { publico: true, tv: !tutor, meu: tutor });"),
    ("<div class=\"prontos\"><h3>🎉 Prontos para buscar</h3><div id=\"pr\"></div></div>", "<div class=\"vans\" id=\"vans\" hidden></div>\n      <div class=\"prontos\"><h3>🎉 Prontos para buscar</h3><div id=\"pr\"></div></div>"),
    ("prontos = ativos.filter(p => p.status === 'pronto');", "prontos = ativos.filter(p => p.status === 'pronto' && !p.leva_traz);\n  $('#vans').innerHTML = textoVans(s); $('#vans').hidden = !(s.vans || []).length;"),
    ("$('#k1').textContent = ativos.length;", "$('#k1').textContent = ativos.filter(p => !['aguardando_coleta', 'coletando', 'em_rota_entrega'].includes(p.logistica)).length;"),
    ("<div class=\"it${e.equipe ? ' ia' : ''}\">${e.equipe ? `<b>🤖 ${esc(quem(e.equipe) || 'IA')}</b> ` : ''}", "<div class=\"it${ehIA(s, e) ? ' ia' : ''}\">${ehIA(s, e) ? `<b>🤖 ${esc(quem(e.equipe) || 'IA')}</b> ` : ''}"),
    ("atividadesEquipe(s)", "atividades3(s)"),
    ("<h3>💚 Seu pet já foi entregue</h3>", "<h3>💚 Seu pet já está com você</h3>"),
    ("    $('#meu').innerHTML = `<h3 style=\"font-size:19px\">${esc(m.nome)}", """    if (m.leva_traz) { // leva e traz: coleta e entrega entram na linha do tempo
      const v = { aguardando_coleta: 0, coletando: 1, na_loja: m.status === 'pronto' ? 3 : 2, em_rota_entrega: 4, entregue_casa: 5 }[m.logistica] ?? 2;
      $('#meu').innerHTML = `<h3 style="font-size:19px">${esc(m.nome)} 🚐</h3><div class="mu">${esc(m.servico)} · leva e traz</div><div class="linha-tempo">${[['📅', 'Coleta agendada'], ['🚐', 'Van a caminho para buscar'],
        [(est.find(e => e.id === m.estacao_id) || {}).emoji || '🛁', v === 2 ? 'Na loja: ' + ((est.find(e => e.id === m.estacao_id) || {}).nome || '') + ' (' + m.passo + ' de ' + m.total + ')' : 'Na loja'], ['🎉', 'Pronto, a van já vai sair'], ['🚐', 'Voltando para casa'], ['🏡', 'Entregue em casa']]
        .map(([e, n], i) => `<div class="lt ${i < v ? 'feito' : i === v ? 'agora' : 'futuro'}"><div class="b">${i < v ? '✓' : esc(e)}</div><div class="n">${esc(n)}</div></div>`).join('')}</div>`; return;
    }
    $('#meu').innerHTML = `<h3 style="font-size:19px">${esc(m.nome)}"""),
    ("async function ciclo() {\n", "let CICLANDO = false;\nasync function ciclo() {\n  if (CICLANDO) return; CICLANDO = true; try { await cicloDe(); } finally { CICLANDO = false; } // servidor lento não empilha pedidos\n}\nasync function cicloDe() {\n"),
])

# ───────── PAINEL ─────────
faz("painel.html", "painel3.html", [
    ("__CSS__\n.vivo{display:grid;grid-template-columns:1fr 330px;gap:16px}", "__CSS__\n.vivo{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:16px}.vivo #cena{height:min(68vh,720px)}@media (max-width:700px){.vivo #cena{height:56vh}}"),
    ("window.TOKEN = guarda.ler('pet_token');", """// o n8n abre a página isolada (sem localStorage): o window.name guarda a sessão quando a página recarrega
const mem = () => { try { return JSON.parse(window.name.startsWith('pet3:') ? window.name.slice(5) : '{}'); } catch (e) { return {}; } };
guarda.ler = k => mem()[k] ?? null; guarda.gravar = (k, v) => { const m = mem(); if (v == null) delete m[k]; else m[k] = v; window.name = 'pet3:' + JSON.stringify(m); };
window.TOKEN = guarda.ler('pet3_token');"""),
    ("tema();\nlet EU", "let EU"),
    ("const dono = () =>", "tema();\nconst dono = () =>"),
    ("CENA = Cena($('#cena'), { publico: false,", "CENA = abreCena($('#cena'), { publico: false,"),
    ("const prev = Cena($('#prev'), { publico: true });", "const prev = CENA = Previa3D($('#prev'));"),
    ("  const ciclo = async () => {\n    const j = await api('tela', {}, 1); if (!j.ok) return;", "  const minha = CENA; let indo = false;\n  const ciclo = async () => {\n    if (indo) return; indo = true; const j = await api('tela', {}, 1); indo = false; if (!j.ok || CENA !== minha) return;"),
    ("atividadesEquipe(j)", "atividades3(j)"),
    ("${e.equipe ? `<b style=\"color:#22d3ee\">", "${ehIA(j, e) ? `<b style=\"color:#22d3ee\">"),
    ("${esc(e.emoji || '')} ${esc(e.nome || '')} · ${p.passo}/${p.total}", "${LOGI[p.logistica] || `${esc(e.emoji || '')} ${esc(e.nome || '')} · ${p.passo}/${p.total}`}"),
    ("<div class=\"card\"><h3>👥 Equipe agora</h3>", "<div class=\"card\" id=\"cvan\"><h3>🚐 Leva e traz</h3><div id=\"vans\" class=\"pq\" style=\"display:grid;gap:6px\"></div></div>\n      <div class=\"card\"><h3>✨ Registrar na tela</h3><div class=\"linha\">${[['limpeza', '🧹 Limpeza'], ['estoque', '📦 Estoque'], ['reuniao', '👥 Reunião']].map(([k, n]) => `<button class=\"btn pq\" onclick=\"registra('${k}')\">${n}</button>`).join('')}</div></div>\n      <div class=\"card\"><h3>👥 Equipe agora</h3>"),
    ("    $('#fila').innerHTML = at.length", "    $('#vans').innerHTML = textoVans(j); $('#cvan').hidden = !j.vans.length;\n    $('#fila').innerHTML = at.length"),
    ("<div style=\"display:grid;gap:14px;align-content:start\">", "<div style=\"display:grid;gap:14px;align-content:start;grid-template-columns:minmax(0,1fr);min-width:0\">"),
    # ações do pet
    ("${p.status === 'pronto' ? '<button class=\"btn ok gr\" data-a=\"entregar\">💚 Entregar ao tutor</button>' : `<button class=\"btn pri gr\" data-a=\"avancar\">Avançar ➜ ${esc((rota[p.passo] || {}).nome || '')}</button>`}",
     "${LOGB[p.logistica] ? `<button class=\"btn pri gr\" data-a=\"avancar\">${LOGB[p.logistica]}</button>` : p.status === 'pronto' ? (p.leva_traz ? '<button class=\"btn ok gr\" data-a=\"avancar\">🚐 Sair para entregar</button>' : '<button class=\"btn ok gr\" data-a=\"entregar\">💚 Entregar ao tutor</button>') : `<button class=\"btn pri gr\" data-a=\"avancar\">Avançar ➜ ${esc((rota[p.passo] || {}).nome || '')}</button>`}"),
    ("${p.passo > 1 ? '<button class=\"btn\" data-a=\"voltar\">", "${naRua ? '' : `<button class=\"btn\" data-i=\"carinho\">💕 Carinho</button><button class=\"btn\" data-i=\"brincadeira\">🎾 Brincar</button>${p.pago ? '<span class=\"selo ok\">pago</span>' : '<button class=\"btn\" data-i=\"pagamento\">💳 Receber</button>'}`}\n      ${p.passo > 1 && !naRua ? '<button class=\"btn\" data-a=\"voltar\">"),
    ("${p.status !== 'pronto' ? '<button class=\"btn\" data-a=\"entregar\">Pular para pronto</button>' : ''}", "${p.status !== 'pronto' && !naRua ? `<button class=\"btn\" data-a=\"entregar\">${p.leva_traz ? 'Pular e mandar entregar' : 'Finalizar e entregar'}</button>` : ''}"),
    ("  const resp = SIT.equipe.filter(q => q.estacao_id === p.estacao_id);", "  const resp = SIT.equipe.filter(q => q.estacao_id === p.estacao_id), naRua = ['aguardando_coleta', 'coletando', 'em_rota_entrega'].includes(p.logistica);"),
    ("    ${p.obs ? `<div class=\"nota\"", "    ${p.leva_traz ? `<div class=\"nota\" style=\"margin-bottom:12px\">🚐 Leva e traz${p.endereco ? ': ' + esc(p.endereco) : ''}${LOGI[p.logistica] ? ' · ' + LOGI[p.logistica] : ''}</div>` : ''}\n    ${p.obs ? `<div class=\"nota\""),
    ("{ avancar: 'Foi para a próxima etapa 🐾',", "{ avancar: naRua || (p.leva_traz && p.status === 'pronto') ? 'Leva e traz atualizado 🚐' : 'Foi para a próxima etapa 🐾',"),
    ("  $$('[data-mv]', m).forEach(b => b.onclick = async () => {", "  $$('[data-i]', m).forEach(b => b.onclick = () => ocupado(b, async () => { if (await chama('interacao', { tipo: b.dataset.i, id: p.id, equipe: p.responsavel_id || '' }, 'Apareceu na tela ✨')) m.fechar(); }));\n  $$('[data-mv]', m).forEach(b => b.onclick = async () => { if (naRua) return aviso('O pet ainda não está na loja.', true);"),
    ("function linkTutor(p) {", """function registra(tipo) {
  if (!SIT) return; const hs = SIT.equipe.filter(q => q.tipo !== 'ia' && !q.motorista);
  const m = modal(`<h3>${tipo === 'limpeza' ? '🧹 Limpeza de sala' : tipo === 'estoque' ? '📦 Chegou estoque' : '👥 Reunião rápida'}</h3><label>Quem</label><select id="q">${hs.map(q => `<option value="${q.id}">${esc(q.nome)}</option>`).join('')}</select>
    ${tipo === 'limpeza' ? `<label>Sala</label><select id="e">${SIT.estacoes.map(e => `<option value="${e.id}">${esc(e.emoji)} ${esc(e.nome)}</option>`).join('')}</select>` : `<label>${tipo === 'estoque' ? 'O que chegou' : 'Assunto'}</label><input id="t" maxlength="80">`}
    <div class="acoes"><button class="btn" data-fechar>Cancelar</button><button class="btn pri" id="ok">Mostrar na tela</button></div>`);
  $('#ok', m).onclick = () => ocupado($('#ok', m), async () => { if (await chama('interacao', { tipo, equipe: $('#q', m).value, estacao: $('#e', m) ? $('#e', m).value : '', texto: $('#t', m) ? $('#t', m).value : '' }, 'Apareceu na tela ✨')) m.fechar(); });
}
const LOGI = { aguardando_coleta: '📅 aguardando a van buscar', coletando: '🚐 van indo buscar', em_rota_entrega: '🚐 voltando para casa' };
const LOGB = { aguardando_coleta: '🚐 Van saiu para buscar', coletando: '🏠 Chegou na loja', em_rota_entrega: '💚 Entregue em casa' };
function linkTutor(p) {"""),
    # entrada com leva e traz
    ("      <button class=\"btn pri gr bl\" style=\"margin-top:16px\" id=\"ok\">🐾 Dar entrada</button>", "      <label class=\"linha\" style=\"margin-top:14px\"><span class=\"chave\"><input type=\"checkbox\" id=\"lt\"><span></span></span>🚐 Leva e traz (a van busca e entrega)</label>\n      <div id=\"cxe\" hidden><label>Endereço de coleta</label><input id=\"en\" maxlength=\"200\" placeholder=\"rua, número, bairro\"></div>\n      <button class=\"btn pri gr bl\" style=\"margin-top:16px\" id=\"ok\">🐾 Dar entrada</button>"),
    ("  // raça conhecida → espécie", "  const veLT = () => { const s = servs.find(x => x.id === +($('input[name=sv]:checked') || {}).value); if (s && s.leva_traz) $('#lt').checked = true; $('#cxe').hidden = !$('#lt').checked; };\n  $$('input[name=sv]').forEach(i => i.addEventListener('change', veLT)); $('#lt').onchange = veLT; veLT();\n  // raça conhecida → espécie"),
    ("    const j = await chama('entrada', { pet_nome:", "    if ($('#lt').checked && $('#en').value.trim().length < 5) return aviso('Para leva e traz, diga o endereço de coleta.', true);\n    const j = await chama('entrada', { leva_traz: $('#lt').checked, endereco: $('#lt').checked ? $('#en').value : '', pet_nome:"),
    ("$$('#pn,#ra,#ob,#tn,#tz').forEach", "$$('#pn,#ra,#ob,#tn,#tz,#en').forEach"),
    # montagem
    ("6 serviços com preço e uma equipe de 6 pessoas e 4 agentes de IA. Depois é só editar.", "7 serviços com preço (um com leva e traz), 7 pessoas com motorista, 5 agentes de IA e a van. Depois é só editar."),
    # equipe: motorista
    ("Agentes de IA aparecem como robozinhos sentados digitando, com balão de fala.", "Agentes de IA aparecem como robôs na sala deles, com balão de fala."),
    ("<div class=\"mu pq\">${esc(q.funcao || '')}</div></div>${q.tipo === 'ia'", "<div class=\"mu pq\">${esc(q.funcao || '')}</div></div>${q.motorista ? '<span class=\"selo av\">🚐</span>' : ''}${q.tipo === 'ia'"),
    ("    <label>Estação onde fica</label>", "    ${ia ? '' : `<label class=\"linha\" style=\"margin-top:14px\"><span class=\"chave\"><input type=\"checkbox\" id=\"mt\" ${q.motorista ? 'checked' : ''}><span></span></span>🚐 É motorista do leva e traz</label>`}\n    <label>Estação onde fica</label>"),
    ("emoji: emo, estacao_id: $('#e', m).value, ativo:", "emoji: emo, motorista: $('#mt', m) ? $('#mt', m).checked : false, estacao_id: $('#e', m).value, ativo:"),
    # abas
    ("{ id: 'equipe', nome: 'Equipe e IA', icone: 'pessoas' },", "{ id: 'equipe', nome: 'Equipe e IA', icone: 'pessoas' }, { id: 'vans', nome: 'Vans', icone: 'caixa' },"),
    ("equipe: telaEquipe,\n", "equipe: telaEquipe, vans: telaVans,\n"),
    ("// ── SIMULAÇÃO ──\n", """// ── VANS ──
async function telaVans() {
  marcaAba('vans', 'Vans do leva e traz', `<button class="btn pri" id="nv">${ic('mais')}<span>Nova van</span></button>`);
  await recarrega(); const st = { parada: ['na loja', 'ok'], coleta: ['buscando pet', 'info'], entrega: ['entregando', 'av'] };
  $('#tela').innerHTML = (EU.vans.length ? `<div class="gauto aparece">${EU.vans.map(v => `<div class="card" style="cursor:pointer;${v.ativo ? '' : 'opacity:.5'}" data-v="${v.id}"><div class="linha"><div class="avatar" style="background:${esc(v.cor)}">🚐</div>
    <div class="esp"><b>${esc(v.nome)}</b><div class="mu pq">${esc(v.placa || 'sem placa')}</div></div><span class="selo ${st[v.status][1]}">${st[v.status][0]}</span></div></div>`).join('')}</div>` : '<div class="vazio"><div class="em">🚐</div><b>Nenhuma van ainda</b>Cadastre a van para usar o leva e traz.</div>')
    + (EU.equipe.some(q => q.motorista && q.ativo) ? '' : '<div class="nota" style="margin-top:12px">Falta um motorista: em <b>Equipe e IA</b>, abra a pessoa e ligue "É motorista".</div>');
  const edita = v => { const m = modal(`<h3>${v.id ? 'Editar van' : 'Nova van'}</h3><div class="g3"><div><label>Nome</label><input id="n" maxlength="40" value="${esc(v.nome || '')}"></div><div><label>Placa</label><input id="p" maxlength="10" value="${esc(v.placa || '')}"></div><div><label>Cor</label><input type="color" id="c" value="${esc(v.cor || '#14B8A6')}"></div></div>
      <label class="linha" style="margin-top:14px"><span class="chave"><input type="checkbox" id="at" ${v.ativo !== false ? 'checked' : ''}><span></span></span>Ativa</label>
      <div class="acoes">${v.id ? '<button class="btn er fant" id="ex">Excluir</button><span class="esp"></span>' : ''}<button class="btn" data-fechar>Cancelar</button><button class="btn pri" id="ok">Salvar</button></div>`);
    $('#ok', m).onclick = () => ocupado($('#ok', m), async () => { if (await chama('van_salvar', { id: v.id || '', nome: $('#n', m).value, placa: $('#p', m).value, cor: $('#c', m).value, ativo: $('#at', m).checked }, 'Salvo')) { m.fechar(); telaVans(); } });
    if ($('#ex', m)) $('#ex', m).onclick = async () => { if (!await confirma('Excluir a van ' + v.nome + '?', 'Excluir')) return; if (await chama('van_excluir', { id: v.id }, 'Excluída')) { m.fechar(); telaVans(); } }; };
  $$('[data-v]').forEach(c => c.onclick = () => edita(EU.vans.find(v => v.id == c.dataset.v))); $('#nv').onclick = () => edita({});
}

// ── SIMULAÇÃO ──
"""),
], todos=[("'/webhook/pet-tv?", "'/webhook/pet3-tv?"), ("/webhook/pet-criar", "/webhook/pet3-criar"), ("'pet_token'", "'pet3_token'"), ("o fluxo \"3 SIMULADOR\"", "o fluxo \"v3 3D · 3 SIMULADOR\"")])

# ───────── CADASTRO ─────────
faz("cadastro.html", "cadastro3.html", [
    (".demo{margin-top:20px}", ".demo{margin-top:20px;height:400px}@media (max-width:950px){.demo{height:320px}}"),
    ("Cada pet vira um bonequinho com o nome dele que anda pelas salas: recepção, banho, secagem, tosa, pronto para buscar. A equipe e os agentes de IA aparecem trabalhando.",
     "Um escritório virtual em 3D: cada pet aparece com a cara da raça dele e anda pelas salas, a equipe dá banho, tosa, limpa e faz carinho, os agentes de IA atendem, e a van busca e entrega em casa."),
    ("<span><b>Modo demonstração</b>", "<span><b>Leva e traz</b>: a van sai, busca o pet na casa do tutor e leva de volta</span></div>\n      <div>__IC_OK__<span><b>Modo demonstração</b>"),
    ("const demo = Cena($('#demo'), { publico: true });", "const demo = abreCena($('#demo'), { publico: true });"),
    ("demo.atualiza({ agora:", "demo.atualiza({ conta: { nome: $('#nome').value || 'Seu pet shop', cor: '#14B8A6', mascote_emoji: '🐶', tema: 'dia' }, vans: [{ id: 1, nome: 'Van', cor: '#14B8A6', status: 'parada' }], agora:"),
    ("setInterval(passoDemo, 2600);", "setInterval(passoDemo, 9000);"),
    ("p.e = (p.e + 1) % 4; });", "p.e = Math.min(3, p.e + 1) === p.e ? 0 : p.e + 1; });"),
    ("status: p.e === 3 ? 'pronto' : 'andamento', desde", "status: p.e === 3 ? 'pronto' : 'andamento', logistica: 'na_loja', desde"),
    ("  guarda.gravar('pet_conta', j.conta);\n", ""),
    ("href=\"pet-painel\"", "href=\"pet3-painel\""),
], todos=[("/webhook/pet-painel?", "/webhook/pet3-painel?"), ("/webhook/pet-tv?", "/webhook/pet3-tv?")])
print("páginas da v3 montadas")
