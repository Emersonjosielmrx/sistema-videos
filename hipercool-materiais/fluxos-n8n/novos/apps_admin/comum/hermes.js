// Funções comuns dos painéis novos (API, avisos, janelas, fotos, ícones, menu lateral). API = endereço do webhook da API.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const brl0 = v => 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { maximumFractionDigits: 0 });
const numIn = v => { const s = String(v ?? '').trim(); if (!s) return 0; return s.includes(',') ? Number(s.replace(/\./g, '').replace(',', '.')) || 0 : Number(s) || 0; };
const dataBR = d => d ? new Date(String(d).length === 10 ? d + 'T12:00:00' : d).toLocaleDateString('pt-BR') : '';
const horaBR = d => d ? new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
const guarda = { ler(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, gravar(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
const iniciais = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(p => p[0]).join('').toUpperCase();
function quando(iso) { if (!iso) return ''; const s = (Date.now() - new Date(iso)) / 1000; if (s < 60) return 'agora'; if (s < 3600) return Math.floor(s / 60) + ' min'; if (s < 86400) return Math.floor(s / 3600) + ' h'; if (s < 86400 * 7) return Math.floor(s / 86400) + ' d'; return dataBR(iso); }

// ícones (traço, estilo lucide)
const ICONES = {
  inicio: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  caixa: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  pessoas: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  config: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  mais: '<path d="M12 5v14M5 12h14"/>', sair: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  lua: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  dinheiro: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', olho: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  ok: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', lapis: '<path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  lixo: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  copiar: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>', estrela: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  baixar: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>', whats: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', relogio: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  grafico: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>', tesoura: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
  imagem: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>', presente: '<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
  sorriso: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>', varinha: '<path d="m15 4 5 5M4 20 15 9M17 2v4M21 6h-4M19 11v2M3 7h2"/>',
  busca: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>', alvo: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  mensagem: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', tag: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/>',
  pix: '<path d="m12 2 4 4-4 4-4-4zM12 14l4 4-4 4-4-4zM2 12l4-4 4 4-4 4zM14 12l4-4 4 4-4 4z"/>', cartao: '<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24">${ICONES[n] || ICONES.doc}</svg>`;

async function api(acao, dados = {}, tentativas = 2) {
  for (let i = 0; i < tentativas; i++) {
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ acao, token: window.TOKEN || '', ...dados }) });
      const t = await r.text(); let j;
      try { j = JSON.parse(t); } catch (e) { throw new Error(r.status >= 500 ? 'O servidor demorou. Tente de novo.' : 'Resposta inválida do servidor.'); }
      if (j && j.sair && typeof sair === 'function') { sair(true); throw new Error(j.erro); }
      return j;
    } catch (e) {
      if (i === tentativas - 1) return { ok: false, erro: e.message && e.message !== 'Failed to fetch' ? e.message : 'Sem conexão. Tente de novo.' };
      await new Promise(r => setTimeout(r, 900));
    }
  }
}
function aviso(msg, erro = false) {
  $$('.toast').forEach(x => x.remove());
  const t = document.createElement('div'); t.className = 'toast' + (erro ? ' er' : ''); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), erro ? 5000 : 2800);
}
async function chama(acao, dados, ok) { const j = await api(acao, dados); if (!j.ok) { aviso(j.erro || 'Algo deu errado.', true); return null; } if (ok) aviso(ok); return j; }
async function ocupado(botao, fn) { const o = botao.innerHTML; botao.disabled = true; botao.innerHTML = '<span class="girando"></span>'; try { return await fn(); } finally { botao.disabled = false; botao.innerHTML = o; } }
function modal(html, aoAbrir, larga = false) {
  const f = document.createElement('div'); f.className = 'modal-fundo';
  f.innerHTML = `<div class="modal${larga ? ' larga' : ''}" role="dialog">${html}</div>`;
  f.addEventListener('mousedown', e => { if (e.target === f) f.remove(); });
  document.body.appendChild(f);
  const m = f.firstChild; m.fechar = () => f.remove();
  $$('[data-fechar]', m).forEach(b => b.onclick = m.fechar);
  if (aoAbrir) aoAbrir(m);
  return m;
}
function confirma(msg, sim = 'Sim') { return new Promise(res => { const m = modal(`<h3>${esc(msg)}</h3><div class="acoes"><button class="btn" data-n>Cancelar</button><button class="btn pri" data-s>${esc(sim)}</button></div>`);
  $('[data-n]', m).onclick = () => { m.fechar(); res(false); }; $('[data-s]', m).onclick = () => { m.fechar(); res(true); }; }); }
function copiar(t, msg = 'Copiado!') { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => aviso(msg)).catch(() => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); aviso(msg); }); }
function reduzFoto(arquivo, max = 1400, qual = 0.85, tipo = 'image/jpeg') {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(arquivo); const img = new Image();
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)); const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); const g = c.getContext('2d');
      if (tipo === 'image/jpeg') { g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); }
      g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL(tipo, qual).split(',')[1]); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Não consegui abrir essa foto (use JPG ou PNG).')); };
    img.src = url;
  });
}
function tema() { const s = guarda.ler('tema'); if (s) document.documentElement.dataset.theme = s; }
function trocaTema() { const n = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = n; guarda.gravar('tema', n); }
function bipe() { try { const c = new (window.AudioContext || window.webkitAudioContext)(); const o = c.createOscillator(); const g = c.createGain();
  o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .12; o.start(); setTimeout(() => { o.frequency.value = 1320; }, 140); setTimeout(() => { o.stop(); c.close(); }, 320); } catch (e) {} }
function pixCopiaECola({ chave, nome, cidade, valor, txid }) {
  const emv = (id, v) => id + String(String(v).length).padStart(2, '0') + v;
  const ascii = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().toUpperCase();
  let s = emv('00', '01') + emv('26', emv('00', 'br.gov.bcb.pix') + emv('01', chave)) + emv('52', '0000') + emv('53', '986');
  if (valor > 0) s += emv('54', Number(valor).toFixed(2));
  s += emv('58', 'BR') + emv('59', ascii(nome).slice(0, 25) || 'LOJA') + emv('60', ascii(cidade).slice(0, 15) || 'BRASIL');
  s += emv('62', emv('05', String(txid || '***').replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || '***')) + '6304';
  let crc = 0xFFFF;
  for (let i = 0; i < s.length; i++) { crc ^= s.charCodeAt(i) << 8; for (let j = 0; j < 8; j++) { crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1); crc &= 0xFFFF; } }
  return s + crc.toString(16).toUpperCase().padStart(4, '0');
}
// monta a casca do painel: barra lateral + topo. abas = [{id, nome, icone, grupo?}]
function casca({ marca, sub, logo, abas, usuario, papel, aoAbrir }) {
  $('#app').innerHTML = `<div class="app" id="casca"><aside class="side">
      <div class="marca"><div class="logo">${logo ? `<img src="${esc(logo)}" alt="">` : esc(marca.slice(0, 1))}</div><div style="min-width:0"><div class="nm">${esc(marca)}</div><div class="sb">${esc(sub || '')}</div></div></div>
      <nav class="nav">${abas.map(a => (a.grupo ? `<div class="grupo">${esc(a.grupo)}</div>` : '') + `<button data-aba="${a.id}">${ic(a.icone)}<span>${esc(a.nome)}</span><span class="bolha" hidden></span></button>`).join('')}</nav>
      <div class="pe"><div class="avatar">${esc(iniciais(usuario))}</div><div class="quem"><b>${esc(usuario)}</b><span>${esc(papel)}</span></div>
        <button class="btn fant ic" title="Tema claro/escuro" onclick="trocaTema()">${ic('lua')}</button><button class="btn fant ic" title="Sair" onclick="sair()">${ic('sair')}</button></div>
    </aside><div class="principal"><header class="topo"><button class="btn fant ic menu-cel" id="abre-menu">${ic('menu')}</button><h1 id="titulo"></h1><div class="acoes" id="acoes-topo"></div></header><main id="tela"></main></div></div>`;
  $('#abre-menu').onclick = () => $('#casca').classList.toggle('menu-aberto');
  $('#casca').addEventListener('click', e => { if (e.target.id === 'casca') $('#casca').classList.remove('menu-aberto'); });
  $$('[data-aba]').forEach(b => b.onclick = () => { $('#casca').classList.remove('menu-aberto'); aoAbrir(b.dataset.aba); });
}
function marcaAba(id, titulo, acoesHtml = '') {
  $$('[data-aba]').forEach(b => b.classList.toggle('on', b.dataset.aba === id));
  $('#titulo').textContent = titulo; $('#acoes-topo').innerHTML = acoesHtml; location.hash = id; window.scrollTo(0, 0);
}
function bolha(aba, n) { const b = $(`[data-aba="${aba}"] .bolha`); if (b) { b.hidden = !n; b.textContent = n; } }
function telaEntrar({ titulo, emoji, campos, rodape, aoEntrar, erro }) {
  $('#app').innerHTML = `<div class="login"><div class="card aparece"><div class="topo-l"><div class="logo">${emoji}</div><h2>${esc(titulo)}</h2></div>
    ${erro ? `<div class="alerta">${esc(erro)}</div>` : ''}${campos}<button class="btn pri gr bl" style="margin-top:18px" id="entrar">Entrar</button>
    <p class="mu pq" style="margin-top:14px;text-align:center">${rodape || ''}</p></div></div>`;
  const ir = () => ocupado($('#entrar'), aoEntrar);
  $('#entrar').onclick = ir; $$('.login input').forEach(i => i.onkeydown = e => { if (e.key === 'Enter') ir(); });
}
