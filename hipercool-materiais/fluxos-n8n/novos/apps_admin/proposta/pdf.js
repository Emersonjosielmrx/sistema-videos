// Desenha a proposta em HTML A4 (capa escura + páginas creme, no visual da proposta da Jacqueline). A oficina imprime com o Chromium.
// P = proposta pública (prp_publica + texto da IA). BASE = endereço público (para logo e link de aceite).
function propostaHtml(P, BASE) {
  const A = P.agencia || {}, C = P.cliente || {}, T = P.texto || {};
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brl = v => 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const lista = (v, n) => (Array.isArray(v) ? v : []).filter(x => x && (typeof x !== 'string' || x.trim())).slice(0, n);
  // *palavra* = destaque dourado em itálico (título); **trecho** = marca-texto (parágrafos)
  const titulo = s => e(s).replace(/\*([^*]{1,40})\*/g, '<em>$1</em>');
  const marca = s => e(s).replace(/\*\*([^*]{1,160})\*\*/g, '<mark>$1</mark>').replace(/\*/g, '');
  const c1 = A.cor1 || '#14324A', c2 = A.cor2 || '#C9A227', c3 = A.cor3 || '#1F6F78';
  const cliente = C.empresa || C.nome || 'Cliente';
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const d = new Date(P.criado_em || Date.now());
  const quando = meses[d.getMonth()].replace(/^./, m => m.toUpperCase()) + ' de ' + d.getFullYear();
  const validade = P.validade ? new Date(P.validade + 'T12:00:00').toLocaleDateString('pt-BR') : '';
  const linkVer = BASE + '/webhook/prp-ver?c=' + P.codigo;
  const qr = 'https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=0&color=' + c1.slice(1) + '&data=' + encodeURIComponent(linkVer);
  const logo = A.logo ? `<img class="logo" src="${BASE}/webhook/prp-img?id=${A.logo}">` : '';
  const itensIA = {}; lista(T.itens, 40).forEach(x => { itensIA[String(x.servico_id)] = x; });
  const itens = lista(P.itens, 30);
  let pg = 1;
  const cab = (n, nome) => `<div class="cab"><span><b>${String(n).padStart(2, '0')}</b> · ${e(nome)}</span><span>${e(cliente)}</span></div>`;
  const rod = () => `<div class="rod"><i></i>${String(++pg).padStart(2, '0')}</div>`;
  let sec = 0;

  // ── capa ──
  const destaques = itens.slice(0, 4).map(it => `<div class="cd"><div class="em">${e(it.icone || '⚙️')}</div><div>${e(it.nome)}</div></div>`).join('');
  let h = `<section class="pg capa"><div class="luz1"></div><div class="luz2"></div>
    <div class="topo-capa">${logo}<span class="tag">Proposta comercial · ${e(A.nome || '')}</span></div>
    <h1>${titulo(T.titulo || P.titulo || 'Automação para ' + cliente)}</h1>
    <p class="lead">${marca(T.subtitulo || '')}</p>
    <div class="para"><span>Preparada para</span><b>${e(C.nome || '')}${C.empresa && C.nome ? ' · ' + e(C.empresa) : ''}</b></div>
    <div class="cds n${Math.min(itens.length, 4)}">${destaques}</div>
    <div class="pe-capa"><span>${e(quando)}</span><span>Proposta nº ${e(P.codigo.toUpperCase())}${validade ? ' · válida até ' + validade : ''}</span></div></section>`;

  // ── 01 objetivo ──
  const hoje = lista(T.hoje, 5), depois = lista(T.depois, 5), metricas = lista(T.metricas, 4);
  h += `<section class="pg">${cab(++sec, 'Objetivo')}
    <div class="sobre">O que vamos buscar</div><h2>${e(T.objetivo_titulo || 'Onde queremos chegar')}</h2>
    <p class="int">${marca(T.objetivo_texto || P.dor || '')}</p>
    <div class="dois"><div class="cx tracejada"><div class="mini">Hoje</div><ul class="pts">${hoje.map(x => `<li>${marca(x)}</li>`).join('')}</ul></div>
      <div class="cx verde"><div class="mini">Com a automação</div><ul class="vs">${depois.map(x => `<li>${marca(x)}</li>`).join('')}</ul></div></div>
    ${T.compromisso ? `<div class="cx escura"><h4>Nosso compromisso, com honestidade</h4><p>${marca(T.compromisso)}</p></div>` : ''}
    ${metricas.length ? `<div class="cx branca"><h4 class="esc">O que vamos acompanhar</h4><div class="mets">${metricas.map(m => `<div><div class="em">${e(m.icone || '📈')}</div><b>${e(m.nome)}</b><span>${e(m.detalhe || '')}</span></div>`).join('')}</div></div>` : ''}
    ${rod()}</section>`;

  // ── soluções (2 por página) + como vamos trabalhar ──
  const etapas = lista(T.etapas, 5), precisamos = lista(T.precisamos, 5);
  const blocoEtapas = (sobra) => `<div class="${sobra ? 'junto' : ''}"><div class="sobre">Do sim até estar funcionando</div><h2>Etapas e prazo</h2>
    <p class="int">Prazo estimado de <mark>${P.prazo_dias || 7} dias</mark> a partir da aprovação e do envio das informações.</p>
    <div class="cx branca"><div class="mini">Como funciona</div><div class="etapas n${etapas.length}">${etapas.map((x, k) => `<div class="et"><div class="nn">${k + 1}</div><b>${e(x.titulo)}</b><span>${e(x.texto || '')}</span>${x.dias ? `<i>${e(x.dias)}</i>` : ''}</div>`).join('<div class="seta">›</div>')}</div></div>
    ${precisamos.length ? `<div class="cx escura"><h4>O que precisamos de você</h4><ul class="vs cl">${precisamos.map(x => `<li>${e(x)}</li>`).join('')}</ul></div>` : ''}
    ${A.garantia && !sobra ? `<div class="faixa"><b>Garantia:</b> ${e(A.garantia)}</div>` : ''}</div>`;
  const solucao = it => { const x = itensIA[String(it.servico_id)] || {}; const ent = lista(it.entregaveis, 6);
    return `<div class="sol"><div class="sol-t"><div class="ico">${e(it.icone || '⚙️')}</div><div><div class="cat">${e(it.categoria || '')}</div><h3>${e(it.nome)}${it.qtd > 1 ? ` <small>× ${it.qtd}</small>` : ''}</h3></div></div>
      <p>${marca(x.como || it.resumo || '')}</p>
      ${x.beneficio ? `<div class="ben">✨ ${marca(x.beneficio)}</div>` : ''}
      ${ent.length ? `<ul class="vs duas">${ent.map(z => `<li>${e(z)}</li>`).join('')}</ul>` : ''}</div>`; };
  // a última página de soluções com 1 só (número ímpar, a partir de 3) recebe as etapas, se o texto for curto
  const ultimo = itens[itens.length - 1], xu = ultimo ? itensIA[String(ultimo.servico_id)] || {} : {};
  const junta = itens.length >= 3 && itens.length % 2 === 1 && String((xu.como || ultimo.resumo || '') + (xu.beneficio || '')).length < 300 &&
    lista(ultimo.entregaveis, 6).length <= 4 && precisamos.length <= 4 && etapas.length <= 4;
  const nPag = Math.ceil(itens.length / 2);
  for (let i = 0; i < itens.length; i += 2) {
    const par = itens.slice(i, i + 2), fim = i + 2 >= itens.length;
    h += `<section class="pg">${cab(++sec, fim && junta ? 'Soluções e etapas' : nPag > 1 ? `Soluções ${i / 2 + 1} de ${nPag}` : 'Soluções')}
      ${i === 0 ? `<div class="sobre">O que vamos implantar</div><h2>${itens.length === 1 ? 'A solução' : 'As soluções'}</h2>` : ''}
      ${par.map(solucao).join('')}${fim && junta ? blocoEtapas(true) : ''}
      ${rod()}</section>`;
  }
  if (!junta) h += `<section class="pg">${cab(++sec, 'Como vamos trabalhar')}${blocoEtapas(false)}${rod()}</section>`;

  // ── investimento ──
  const temMensal = Number(P.total_mensal) > 0;
  const bruto = itens.reduce((s, it) => s + Number(it.implantacao || 0) * (it.qtd || 1), 0);
  const desconto = Math.max(0, bruto - Number(P.total_implantacao || 0));
  const avista = Number(P.total_implantacao) * (1 - Number(A.desconto_avista || 0) / 100);
  const parc = Math.max(1, Number(A.parcelas_max || 1));
  const sinal = Number(P.total_implantacao) * Number(A.sinal_pct || 0) / 100;
  const pequeno = itens.length > 8 ? ' compacta' : '';
  h += `<section class="pg">${cab(++sec, 'Investimento')}
    <div class="sobre">Valores</div><h2>Investimento</h2>
    <table class="tab${pequeno}"><thead><tr><th>Automação</th><th class="d">Implantação</th>${temMensal ? '<th class="d">Mensal</th>' : ''}</tr></thead><tbody>
      ${itens.map(it => `<tr><td><span class="em">${e(it.icone || '⚙️')}</span> ${e(it.nome)}${it.qtd > 1 ? ` × ${it.qtd}` : ''}</td><td class="d">${Number(it.implantacao) ? brl(it.implantacao * (it.qtd || 1)) : '—'}</td>${temMensal ? `<td class="d">${Number(it.mensal) ? brl(it.mensal * (it.qtd || 1)) : '—'}</td>` : ''}</tr>`).join('')}
      ${desconto > 0.009 ? `<tr class="sub"><td>Desconto especial${Number(P.desconto_pct) ? ` (${Number(P.desconto_pct)}%)` : ''}</td><td class="d">− ${brl(desconto)}</td>${temMensal ? '<td></td>' : ''}</tr>` : ''}
    </tbody></table>
    <div class="totais${temMensal ? '' : ' um'}"><div class="tt escuro"><span>Implantação (pagamento único)</span><b>${brl(P.total_implantacao)}</b></div>
      ${temMensal ? `<div class="tt verde"><span>Mensalidade (manutenção, servidor e suporte)</span><b>${brl(P.total_mensal)}<small>/mês</small></b></div>` : ''}</div>
    <div class="dois">
      <div class="cx branca"><h4 class="esc">💳 Formas de pagamento</h4><ul class="vs">
        ${Number(A.desconto_avista) ? `<li>À vista no Pix: <b>${brl(avista)}</b> (${Number(A.desconto_avista)}% de desconto)</li>` : ''}
        ${parc > 1 ? `<li>Parcelado: até <b>${parc}× de ${brl(P.total_implantacao / parc)}</b></li>` : ''}
        ${Number(A.sinal_pct) && Number(A.sinal_pct) < 100 ? `<li>Ou <b>${Number(A.sinal_pct)}% de entrada</b> (${brl(sinal)}) e o restante na entrega</li>` : ''}
        ${temMensal ? '<li>Mensalidade começa a contar depois que tudo estiver funcionando</li>' : ''}</ul></div>
      <div class="cx branca"><h4 class="esc">📌 Condições</h4><ul class="pts">
        ${validade ? `<li>Proposta válida até <b>${validade}</b></li>` : ''}<li>Prazo: ${P.prazo_dias || 7} dias depois da aprovação</li>
        ${junta && A.garantia ? `<li>${e(A.garantia)}</li>` : ''}
        ${(A.condicoes || '').split(/\n+/).map(x => x.trim()).filter(Boolean).slice(0, 4).map(x => `<li>${e(x)}</li>`).join('')}</ul></div></div>
    ${rod()}</section>`;

  // ── fechamento ──
  h += `<section class="pg">${cab(++sec, 'Próximo passo')}
    <div class="sobre">Resumo</div><h2>${e(T.fechamento_titulo || 'Em poucas palavras')}</h2>
    <div class="cx escura"><p class="gr">${marca(T.resumo || '')}</p></div>
    <div class="aceite"><div class="qr"><img src="${qr}"></div><div><h4 class="esc">Aceite online em 1 minuto</h4>
      <p>Aponte a câmera do celular para o código ou abra o link abaixo. Lá você vê a proposta, tira dúvidas e aceita com o seu nome.</p>
      <div class="lk">${e(linkVer.replace(/^https?:\/\//, ''))}</div></div></div>
    <div class="contato">${logo}<div><b>${e(A.nome || '')}</b>${A.responsavel ? `<span>${e(A.responsavel)}</span>` : ''}
      <span>${[A.whatsapp ? '📱 ' + e(A.whatsapp.replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3')) : '', A.email ? '✉️ ' + e(A.email) : '', A.instagram ? '📸 @' + e(String(A.instagram).replace(/^@/, '')) : '', A.site ? '🌐 ' + e(A.site) : ''].filter(Boolean).join(' &nbsp;·&nbsp; ')}</span>
      ${A.documento ? `<span class="mu">${e(A.documento)}${A.cidade ? ' · ' + e(A.cidade) : ''}</span>` : ''}</div></div>
    <div class="fim">${e(T.fechamento || 'Vamos começar?')} ✨</div>
    ${rod()}</section>`;

  const css = `@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
  html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{font-family:Inter,"Noto Color Emoji",sans-serif;color:#2b3440;font-size:10.6pt;line-height:1.5}
  .pg{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;padding:20mm 18mm 22mm;background:#FBF8F1}
  .pg:last-child{page-break-after:auto}
  h1,h2,.fim,.capa .lead em{font-family:"Playfair Display",Georgia,serif;font-weight:400}
  mark{background:color-mix(in srgb,${c2} 26%,#fff);color:#1b2530;font-weight:700;padding:0 4px;border-radius:5px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .em{font-family:"Noto Color Emoji",sans-serif}
  .capa{background:linear-gradient(165deg,${c1} 0%,color-mix(in srgb,${c1} 60%,${c3}) 55%,${c3} 100%);color:#fff;padding:24mm 20mm;display:flex;flex-direction:column}
  .luz1{position:absolute;right:-40mm;top:-30mm;width:130mm;height:130mm;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,${c2} 45%,transparent),transparent)}
  .luz2{position:absolute;left:-40mm;bottom:-40mm;width:120mm;height:120mm;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.14),transparent)}
  .topo-capa{display:flex;align-items:center;gap:12px;position:relative}.topo-capa .logo{height:13mm;max-width:40mm;object-fit:contain;border-radius:8px}
  .tag{display:inline-block;border:1px solid color-mix(in srgb,${c2} 80%,transparent);color:${c2};border-radius:99px;padding:5px 16px;font-size:8.5pt;letter-spacing:.32em;text-transform:uppercase}
  .capa h1{font-size:40pt;line-height:1.08;margin-top:34mm;position:relative;max-width:165mm}.capa h1 em{color:${c2};font-style:italic}
  .capa .lead{font-size:12.5pt;color:rgba(255,255,255,.88);margin-top:9mm;max-width:150mm;position:relative}.capa .lead mark{background:rgba(255,255,255,.16);color:#fff}
  .para{margin-top:9mm;display:flex;flex-direction:column;gap:2px;position:relative}.para span{font-size:8.5pt;letter-spacing:.25em;text-transform:uppercase;color:${c2}}.para b{font-size:13pt}
  .cds{margin-top:auto;display:grid;gap:4mm;position:relative}.cds.n1{grid-template-columns:1fr}.cds.n2{grid-template-columns:1fr 1fr}.cds.n3{grid-template-columns:repeat(3,1fr)}.cds.n4{grid-template-columns:repeat(4,1fr)}
  .cd{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:6mm 4mm;text-align:center;font-size:9.5pt;line-height:1.35}
  .cd .em{font-size:20pt;margin-bottom:3mm}
  .pe-capa{display:flex;justify-content:space-between;margin-top:9mm;font-size:8.8pt;color:rgba(255,255,255,.62);position:relative}
  .cab{display:flex;justify-content:space-between;font-size:8.2pt;letter-spacing:.24em;text-transform:uppercase;color:#7b8590;padding-bottom:4mm;border-bottom:1px solid #e3dccd;margin-bottom:9mm}
  .cab b{color:${c3}}
  .rod{position:absolute;right:18mm;bottom:12mm;display:flex;align-items:center;gap:10px;font-size:8.5pt;color:#8a929b}.rod i{width:14mm;height:1.5px;background:${c2}}
  .sobre{font-size:8.6pt;letter-spacing:.3em;text-transform:uppercase;color:${c2};font-weight:600}
  h2{font-size:24pt;color:${c1};line-height:1.15;margin:2mm 0 4mm}
  .int{color:#5d6773;font-size:11pt;margin-bottom:7mm}
  .dois{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:5mm}
  .cx{border-radius:14px;padding:6mm;margin-bottom:5mm}.dois .cx{margin-bottom:0}
  .cx.tracejada{border:1.2px dashed #d9d0be;background:#fff}.cx.verde{background:${c3};color:#fff}.cx.escura{background:${c1};color:#fff}
  .cx.branca{background:#fff;border:1px solid #ece5d8;box-shadow:0 2px 10px rgba(20,30,40,.04)}
  .cx h4{color:${c2};font-size:12pt;margin-bottom:2mm}.cx h4.esc{color:${c1}}.cx.escura p{color:rgba(255,255,255,.9)}.cx.escura p.gr{font-size:12pt;line-height:1.6}
  .cx.escura mark,.cx.verde mark{background:rgba(255,255,255,.18);color:#fff}
  .mini{font-size:8pt;letter-spacing:.24em;text-transform:uppercase;color:#8a929b;margin-bottom:3mm}.cx.verde .mini{color:color-mix(in srgb,${c2} 70%,#fff)}
  ul{list-style:none}li{position:relative;padding-left:7mm;margin:2.2mm 0;line-height:1.42}
  .pts li::before{content:"";position:absolute;left:1mm;top:1.6mm;width:2.6mm;height:2.6mm;border-radius:50%;background:${c2}}
  .vs li::before{content:"✓";position:absolute;left:0;top:.2mm;width:4.4mm;height:4.4mm;border-radius:50%;background:${c3};color:#fff;font-size:7pt;display:grid;place-items:center;font-weight:700}
  .cx.verde .vs li::before,.cx.escura .vs li::before{background:${c2};color:${c1}}
  .vs.duas{display:grid;grid-template-columns:1fr 1fr;column-gap:6mm}
  .mets{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;text-align:center;margin-top:3mm}.mets .em{font-size:18pt}.mets b{display:block;color:#3b4652;font-size:9.5pt;margin-top:1mm}.mets span{font-size:8.6pt;color:#7b8590}
  .sol{background:#fff;border:1px solid #ece5d8;border-radius:16px;padding:6.5mm;margin-bottom:6mm;box-shadow:0 2px 12px rgba(20,30,40,.04)}
  .sol-t{display:flex;gap:4mm;align-items:center;margin-bottom:3mm}.ico{width:13mm;height:13mm;border-radius:12px;background:color-mix(in srgb,${c3} 12%,#fff);display:grid;place-items:center;font-size:18pt;font-family:"Noto Color Emoji"}
  .cat{font-size:7.8pt;letter-spacing:.22em;text-transform:uppercase;color:${c2};font-weight:600}.sol h3{font-size:14pt;color:${c1}}.sol h3 small{color:#8a929b;font-size:10pt}
  .sol p{color:#4b5562;margin-bottom:3mm}.ben{background:color-mix(in srgb,${c2} 12%,#fff);border-left:3px solid ${c2};border-radius:8px;padding:2.5mm 4mm;margin-bottom:3mm;font-weight:600;color:#3b4652}
  .etapas{display:flex;align-items:stretch;gap:2mm}.et{flex:1;border:1px solid #ece5d8;border-radius:12px;padding:4mm 3mm;text-align:center;display:flex;flex-direction:column;gap:1.5mm;background:#fff}
  .et .nn{width:8mm;height:8mm;border-radius:50%;background:${c1};color:#fff;font-weight:700;display:grid;place-items:center;margin:0 auto 1mm;font-size:9pt}
  .et b{color:${c1};font-size:9.6pt;line-height:1.25}.et span{font-size:8.5pt;color:#6b7580;line-height:1.35}.et i{font-style:normal;font-size:8pt;color:${c3};font-weight:700;margin-top:auto}
  .seta{align-self:center;color:${c2};font-size:14pt}
  .junto{margin-top:9mm;padding-top:7mm;border-top:1px solid #e3dccd}.junto h2{font-size:19pt}.junto .int{margin-bottom:4mm}.junto .cx{padding:5mm;margin-bottom:4mm}
  .faixa{background:#FFF8E6;border-left:4px solid ${c2};border-radius:0 12px 12px 0;padding:5mm 6mm;color:#4b5562}
  .tab{width:100%;border-collapse:separate;border-spacing:0;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #ece5d8;margin-bottom:5mm}
  .tab th{background:${c1};color:#fff;text-align:left;font-size:9pt;font-weight:600;padding:3.4mm 4mm}.tab td{padding:3mm 4mm;border-bottom:1px solid #f0eadf;font-size:10pt}
  .tab .d{text-align:right;white-space:nowrap}.tab tr.sub td{color:${c3};font-weight:700;background:#fbfaf6}.tab.compacta td{padding:1.8mm 4mm;font-size:9pt}
  .totais{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-bottom:5mm}.totais.um{grid-template-columns:1fr}
  .tt{border-radius:14px;padding:5mm 6mm;color:#fff;display:flex;flex-direction:column;gap:1mm}.tt span{font-size:8.6pt;opacity:.85;letter-spacing:.04em}.tt b{font-size:20pt;font-family:"Playfair Display",serif;font-weight:400}.tt b small{font-size:10pt;font-family:Inter}
  .tt.escuro{background:${c1}}.tt.verde{background:${c3}}
  .aceite{display:flex;gap:7mm;align-items:center;background:#fff;border:1px solid #ece5d8;border-radius:16px;padding:6mm;margin:6mm 0}.aceite .qr{width:36mm;height:36mm;flex:none;padding:2mm;border-radius:10px;border:1px solid #ece5d8}.aceite .qr img{width:100%;height:100%}
  .aceite p{color:#5d6773;margin:1.5mm 0 3mm}.lk{font-size:9pt;color:${c3};font-weight:600;word-break:break-all}
  .contato{display:flex;gap:5mm;align-items:center;padding:4mm 2mm}.contato .logo{height:14mm;max-width:34mm;object-fit:contain}.contato b{display:block;color:${c1};font-size:12pt}.contato span{display:block;color:#5d6773;font-size:9.4pt;margin-top:.8mm}.contato .mu{color:#8a929b}
  .fim{text-align:center;font-size:24pt;color:${c1};margin-top:8mm}`;
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Proposta ${e(P.codigo)}</title><style>${css}</style></head><body>${h}</body></html>`;
}
