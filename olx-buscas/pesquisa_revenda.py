# -*- coding: utf-8 -*-
"""Pesquisa avulsa (dona 28/12/2026): notebooks p/ revenda, iPhone 11+ 128GB+, PCs com 2 discos ou disco grande.
Roda sozinha pela tarefa RevendaTripla (tenta a cada 20 min; continua de onde parou) e manda as listas no Telegram.
No fim apaga a própria tarefa. "teste" = amostra pequena, só na tela. Só leitura na OLX e no Facebook."""
import sys, re, time, html, subprocess, statistics as st
if sys.stdout and __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, r'D:\olx-buscas')
import olx_buscas as o
from concurrent.futures import ThreadPoolExecutor

TESTE = 'teste' in sys.argv
CEP = '68630720'
ARQ = o.BASE / 'estado' / ('rev3_teste.json' if TESTE else 'rev3.json')
_c = o.cfg
MODELOS = ['kr/claude-sonnet-4.5', 'gemini-studio-fila', 'gemini-fila', 'kr/claude-haiku-4.5', 'sonnet-fila']  # sem Opus
if __name__ == '__main__':  # importado pelo vigia_revenda usa os modelos do config.json
    o.cfg = lambda: {**_c(), 'modelos_texto': MODELOS, 'modelos_foto': MODELOS}
E = {} if TESTE else o.ler(ARQ, {})
if E.get('v') != 2:  # regras novas da dona 29/12: recomeca, aproveita so os precos do Facebook
    E = {'v': 2, **({'fb': E['fb']} if E.get('fb') else {})}
E.setdefault('inicio', time.time())
PRAZO = E['inicio'] + 5 * 3600 if __name__ == '__main__' else 0  # importado: não espera IA voltar


def salva():
    if not TESTE:
        o.gravar(ARQ, E)


def diz(*a):
    print(time.strftime('%d/%m %H:%M:%S'), *a, flush=True)


LIXO = re.compile(r'^\s*(tela|teclado|carca[çc]a|tampa|bateria|fonte|carregador|placa|cooler|cabo|flat|mem[óo]ria|hd\b|ssd|caixa|capa|capinha|'
                  r'pel[íi]cula|mochila|bolsa|suporte|base|pe[çc]as?\b|kit\b|lote\b|gabinete vazio|monitor|impressora|frontal|display|gaveta)|'
                  r'retirada de pe|(p/|para|pra) ?(retirar |retirada de )?pe[çc]as|n[ãa]o liga|sucata|aluguel|conserto|assist[êe]ncia|troco\b|'
                  r'procuro|compro\b|caixa vazia|(?<!des)bloquead', re.I)
IPH = ['11', '11 pro', '11 pro max', '12 mini', '12', '12 pro', '12 pro max', '13 mini', '13', '13 pro', '13 pro max']
# abaixo disso é quase sempre golpe, sinal ou defeito grave
MIN_IPH = {'11': 500, '12': 600, '13': 850, '14': 1000, '15': 1400, '16': 1900}


def mod_iphone(t):
    m = re.search(r'iphone\s*(1[1-7])(e\b)?\s*(pro\s*max|pro|plus|mini)?', t or '', re.I)
    if not m:
        return None
    var = re.sub(r'pro\s*max', 'pro max', (m.group(3) or '').lower())
    return (m.group(1) + (m.group(2) or '').lower() + ' ' + var).strip()


def item(a):
    return {'id': str(a['listId']), 'url': a['url'], 'subject': a.get('subject') or '', 'p': o.preco(a),
            'priceValue': a.get('priceValue'), 'local': a.get('location'),
            'props': {p['label']: p['value'] for p in a.get('properties') or []}}


def varre(url, de, ate, limite=100):
    out, ps = {}, de
    while True:
        l = []
        for pg in range(1, limite + 1):
            for t in range(3):
                try:
                    l = o.baixar_anuncios(f'{url}&sp=1&ps={ps}&pe={ate}&o={pg}')
                    break
                except Exception as e:
                    diz('pag', pg, str(e)[:70])
                    l = []
                    time.sleep(20 * (t + 1))
            out.update({str(a['listId']): item(a) for a in l if o.preco(a)})
            if len(l) < 40 or TESTE:
                break
            time.sleep(1)
        ult = max([x['p'] for x in out.values()] + [0])
        if TESTE or limite < 100 or len(l) < 40 or ult <= ps or ult >= ate:
            return list(out.values())
        ps = ult


def corta(l, n):
    """Os n mais baratos."""
    return sorted(l, key=lambda x: x['p'])[:2 if TESTE else n]


def cand_iphone():
    esc, ref = {}, {}
    for m in (IPH[:2] if TESTE else IPH):
        mn = MIN_IPH[m[:2]]
        q = 'https://www.olx.com.br/celulares/apple?opst=2&q=' + f'iphone {m} 128gb'.replace(' ', '%20')

        def serve(x):
            gb = re.search(r'\b(64|128|256|512)\s*(?:gb|g\b|giga)', x['subject'] + ' ' + x['props'].get('Memória interna', ''), re.I)
            return ((mod_iphone(x['subject']) or mod_iphone(x['props'].get('Modelo'))) == m and not LIXO.search(x['subject'])
                    and not (gb and gb.group(1) == '64') and x['props'].get('Condição', '') != 'Com defeito ou avarias')
        for x in corta([x for x in varre(q, mn, 5000, 6) if serve(x)], 16):
            esc[x['id']] = x
        try:
            r = [y['p'] for y in (item(a) for a in o.baixar_anuncios(f'{q}&ps={mn}&pe=8000') if o.preco(a)) if serve(y)]
            if len(r) >= 5:
                ref[m] = round(st.median(r))
        except Exception as e:
            diz('ref', m, str(e)[:60])
        time.sleep(1)
    E['ref_iphone'] = ref
    return list(esc.values())


def candidatos(perfil):
    if perfil == 'iphone':
        return cand_iphone()
    l = [x for x in varre('https://www.olx.com.br/informatica/notebooks?opst=2', 100, 345) if not LIXO.search(x['subject'])]
    diz(perfil, 'na lista', len(l))
    return corta(l, 1800)


PEDE = {
    'note': '''"e_o_produto": true/false (notebook inteiro), "liga": "sim"|"nao"|"nao_diz", "tela": "ok"|"ruim"|"nao_diz", "teclado": "ok"|"ruim"|"nao_diz",
 "touchpad": "ok"|"ruim"|"nao_diz" (se o vendedor diz que está tudo funcionando, os três são ok), "cpu": "modelo como dito" ou null,
 "classe": "i7"|"i5"|"i3"|"basico" (Ryzen 7 = i7, Ryzen 5 = i5, Ryzen 3 = i3, M1 = i7; Celeron/Pentium/Atom/Core 2/AMD A = basico),
 "geracao": número da geração Intel (i5-7200U = 7) ou null, "cpu_nota": 1-10 (Celeron/Atom/Core2 1-2; i3 antigo 3; i5 1ª-3ª 4; i5/i7 4ª-7ª 5-6; 8ª ou mais e Ryzen 5/7 7-9),
 "ram_gb": número ou null, "disco": "ex.: SSD 240GB" ou null, "tem_ssd": true/false/null, "discos": ["SSD 120GB", "HD 500GB"] (cada disco INCLUSO, um por item; não invente), "total_gb": soma dos discos em GB (1TB = 1000) ou null, "carregador": "sim"|"nao"|"nao_diz", "bateria": "ok"|"viciada"|"sem"|"nao_diz"''',
    'iphone': '''"e_o_produto": true/false (iPhone inteiro; réplica = false), "liga": "sim"|"nao"|"nao_diz", "modelo": "11"|"12 pro max"|... (só número e variante, minúsculo),
 "gb": número ou null, "tela": "ok"|"trocada"|"ruim"|"nao_diz", "face_id": "ok"|"ruim"|"nao_diz", "bateria_pct": número ou null,
 "bloqueado": "sim"|"nao"|"nao_diz" (sim = iCloud/conta Apple de outra pessoa, senha, operadora, roubo/IMEI ou MDM; nao = diz desbloqueado, livre ou iCloud livre), "golpe": true/false (preço de sinal/entrada/parcela, "lacrado" muito barato, texto suspeito)''',
    'pc': '''"e_o_produto": true/false (computador de mesa inteiro; peça avulsa = false), "liga": "sim"|"nao"|"nao_diz", "cpu": "modelo" ou null, "ram_gb": número ou null,
 "discos": ["SSD 240GB", "HD 1TB"] (cada disco INCLUSO, um por item; não invente), "total_gb": soma dos discos em GB (1TB = 1000) ou null,
 "video": "placa de vídeo dedicada" ou null, "monitor": true/false/null'''}


def le(perfil, x):
    try:
        det = o.detalhe(x['url'], CEP)
    except Exception as e:
        return {'erro': str(e)[:60]}
    if not det['entrega'] and not x.get('sem_entrega_ok'):
        return {'sem_entrega': True}
    filtro = '; '.join(f'{k}: {v}' for k, v in det['props'].items() if v)
    p = ('Analise este anúncio USADO da OLX para quem compra barato e revende. O texto do vendedor vale mais que o filtro. Não invente nada.\n'
         f"Título: {x['subject']}\nPreço: {x['priceValue']}\nFiltro: {filtro}\nDescrição do vendedor:\n<<<{det['descricao'][:3000]}>>>\n"
         'Responda SÓ um JSON: {' + PEDE[perfil] + ',\n "defeitos": "todos os defeitos declarados, curto, ou vazio",\n'
         ' "preco_real": número ou null (preço deste item, se o do anúncio for isca, sinal ou de outro item), "resumo": "1 frase curta com o que importa"}')
    falhas = 0
    while True:
        try:
            v = o.ia(p, 900)
            if 'e_o_produto' in v:
                break
            raise ValueError('resposta incompleta')
        except Exception:
            falhas += 1
            if TESTE or time.time() > PRAZO:
                return {'erro': 'IA'}
            if o.ia_toda_fora():
                diz('todas as IAs fora, espero 5 min')
                time.sleep(300)
            elif falhas > 8:
                return {'erro': 'IA'}
            else:
                time.sleep(3)
    pr = v['preco_real'] if isinstance(v.get('preco_real'), (int, float)) and v['preco_real'] > 0 else x['p']
    v.update(frete=det.get('frete'), preco=pr, total=round(o.total(pr, det), 2), fotos=det['fotos'][:8], url=x['url'],
             tit=x['subject'], local=x['local'])
    if perfil == 'iphone':
        v['modelo'] = str(v.get('modelo') or '').lower().replace('iphone', '').strip()
    return v


def n(v, k):
    return v[k] if isinstance(v.get(k), (int, float)) and not isinstance(v.get(k), bool) else 0


def vale(perfil, v):
    if not v.get('e_o_produto') or v.get('liga') == 'nao':
        return False
    if perfil == 'note':
        return not any(v.get(k) == 'ruim' for k in ('tela', 'teclado', 'touchpad')) and v['total'] <= 370
    if perfil == 'iphone':
        return (n(v, 'gb') >= 128 and v.get('bloqueado') in ('nao', 'nao_diz') and not v.get('golpe') and v.get('tela') != 'ruim' and v['modelo'] in IPH)
    return v['total'] <= 1500 and (len(v.get('discos') or []) >= 2 or n(v, 'total_gb') >= 900)


def facebook():
    """Preço pedido em Paragominas (Marketplace sem login): [mínimo, mediana, quantos]."""
    r = {}
    from playwright.sync_api import sync_playwright
    alvo = [(m, 'iphone ' + m, r'iphone', MIN_IPH[m[:2]]) for m in IPH[:19]]
    alvo += [('note i5', 'notebook i5', r'i5', 300), ('note i7', 'notebook i7', r'i7', 300), ('note i3', 'notebook i3', r'i3', 250),
             ('note', 'notebook', r'note', 250)]
    with sync_playwright() as p:
        b = p.chromium.launch(channel='chrome', headless=True)
        pg = b.new_page(locale='pt-BR')
        for k, q, rx, mn in (alvo[:1] if TESTE else alvo):
            try:
                pg.goto('https://www.facebook.com/marketplace/104134016290790/search/?query=' + q.replace(' ', '%20') + '&exact=false',
                        wait_until='domcontentloaded', timeout=45000)
                pg.wait_for_timeout(5000)
                ps = []
                for t in pg.eval_on_selector_all('a[href*="/marketplace/item/"]', 'e => e.map(x => x.innerText)'):
                    m = re.search(r'R\$\s*([\d.]+)', t)
                    if not m or not re.search(rx, t, re.I) or 'aragominas' not in t or (k in IPH and mod_iphone(t) != k):
                        continue
                    v = int(m.group(1).replace('.', '') or 0)
                    if v >= mn:
                        ps.append(v)
                if ps:
                    r[k] = [min(ps), round(st.median(ps)), len(ps)]
            except Exception as e:
                diz('fb', k, str(e)[:60])
        b.close()
    return r


def R(x):
    return f'{x:,.0f}'.replace(',', '.')


def linha(perfil, v, i):
    def e(s):
        return html.escape(str(s))
    fr = R(v['frete']) if isinstance(v.get('frete'), (int, float)) else '~50 estimado'
    t = f"<b>{i}. R$ {R(v['total'])}</b> ({R(v['preco'])} + frete {fr}) · "
    falta = []
    if perfil == 'note':
        t += e(f"{v.get('cpu') or '?'} · {v.get('ram_gb') or '?'} GB · {v.get('disco') or 'disco ?'}")
        nomes = (('liga', 'se liga'), ('tela', 'tela'), ('teclado', 'teclado'), ('touchpad', 'touchpad'), ('carregador', 'carregador'))
        falta = [a for k, a in nomes if v.get(k) == 'nao_diz']
        if v.get('carregador') == 'nao':
            t += ' · SEM carregador'
        if v.get('bateria') in ('viciada', 'sem'):
            t += ' · bateria viciada' if v['bateria'] == 'viciada' else ' · sem bateria'
    elif perfil == 'iphone':
        t += e(f"iPhone {v['modelo']} {n(v, 'gb')} GB") + (f" · bateria {n(v, 'bateria_pct')}%" if n(v, 'bateria_pct') else '')
        if v.get('tela') == 'trocada':
            t += ' · tela trocada'
        if v.get('face_id') == 'ruim':
            t += ' · SEM Face ID'
        falta = [a for k, a in (('liga', 'se liga'), ('tela', 'tela'), ('face_id', 'Face ID'), ('bloqueado', 'se o iCloud está livre')) if v.get(k) == 'nao_diz']
        if v.get('ref'):
            t += f"\n   OLX pede em média {R(v['ref'])}" + (f" ({R(v['ref'] - v['total'])} abaixo)" if v['ref'] > v['total'] else '')
        if v.get('fb'):
            t += f" · Paragominas a partir de {R(v['fb'][0])}"
    else:
        t += e(f"{v.get('cpu') or '?'} · {v.get('ram_gb') or '?'} GB · " + ' + '.join(map(str, v.get('discos') or ['disco ?'])))
        t += (e(f" · {v['video']}") if v.get('video') else '') + (' · com monitor' if v.get('monitor') else '')
        if v.get('liga') == 'nao_diz':
            falta = ['se liga']
    if not sem_defeito(v.get('defeitos')):
        t += '\n   ⚠️ ' + e(str(v['defeitos'])[:160])
    if v.get('foto_obs'):
        t += '\n   📷 ' + e(v['foto_obs'][:160])
    if falta:
        t += '\n   ❓ perguntar: ' + ', '.join(falta)
    return t + '\n   ' + v['url']


def grupos(perfil, l):
    bar = sorted(l, key=lambda v: v['total'])

    def f(c, q):
        return [v for v in bar if c(v)][:q]
    if perfil == 'note':
        for v in l:
            duvida = sum(v.get(k) == 'nao_diz' for k in ('liga', 'tela', 'teclado', 'touchpad'))
            pontos = n(v, 'cpu_nota') * 10 + min(n(v, 'ram_gb'), 16) * 3 + (12 if v.get('tem_ssd') else 0) - (15 if v.get('defeitos') else 0) - 5 * duvida
            v['nota'] = pontos / (v['total'] + 150)
        boa = sorted(l, key=lambda v: -v['nota'])

        def g(c, q):
            return [v for v in boa if c(v)][:q]

        def certo(v):
            return all(v.get(k) == 'ok' for k in ('tela', 'teclado', 'touchpad'))
        return [('GERAL: melhores com tela, teclado e touchpad funcionando', g(certo, 15)),
                ('8 GB de memória ou mais', g(lambda v: n(v, 'ram_gb') >= 8, 15)),
                ('Mais de um disco, ou disco de 750 GB ou mais', g(lambda v: len(v.get('discos') or []) >= 2 or n(v, 'total_gb') >= 720, 15)),
                ('Disco de 500 GB', g(lambda v: len(v.get('discos') or []) < 2 and 480 <= n(v, 'total_gb') < 720, 10)),
                ('i5 / i7', g(lambda v: v.get('classe') in ('i5', 'i7'), 15)),
                ('i3', g(lambda v: v.get('classe') == 'i3', 10)),
                ('Mais baratos de todos', [v for v in bar if certo(v)][:10])]
    if perfil == 'iphone':
        for v in l:
            v['ref'] = E.get('ref_iphone', {}).get(v['modelo'])
            v['fb'] = E.get('fb', {}).get(v['modelo'])

        def cb(v):
            return ((v['ref'] - v['total']) / v['ref'] - (0.08 if v.get('defeitos') else 0) - (0.15 if v.get('face_id') == 'ruim' else 0)
                    - (0.08 if v.get('tela') == 'trocada' else 0))
        pm = {}
        for v in bar:
            pm.setdefault(v['modelo'], v)
        return [('MELHOR CUSTO-BENEFÍCIO (mais abaixo da média do modelo)', sorted([v for v in l if v['ref']], key=cb, reverse=True)[:15]),
                ('MAIS BARATOS NO GERAL', bar[:15]), ('O mais barato de cada modelo', [pm[m] for m in IPH if m in pm])]
    return [('Com 2 discos ou mais', f(lambda v: len(v.get('discos') or []) >= 2, 15)),
            ('Disco grande (1 TB ou mais no total)', f(lambda v: n(v, 'total_gb') >= 900, 15)),
            ('i5/i7/Ryzen com 8 GB ou mais e disco bom',
             f(lambda v: re.search(r'i5|i7|ryzen', str(v.get('cpu')), re.I) and n(v, 'ram_gb') >= 8, 10))]


NOME = {'note': '💻 LISTA NOVA: NOTEBOOKS ATÉ UNS R$ 350 COM FRETE', 'iphone': '📱 IPHONE 11 AO 13, 128 GB+, SEM BLOQUEIO', 'pc': '🖥 PCs COM 2 DISCOS OU DISCO GRANDE'}


def manda(chave, texto):
    env = E.setdefault('enviados', [])
    if chave in env:
        return
    if TESTE:
        print('\n--- TELEGRAM', chave, '\n' + texto, flush=True)
        return
    if not o.mandar(texto):
        raise RuntimeError('Telegram falhou, tento na próxima volta')
    env.append(chave)
    salva()
    time.sleep(1.5)


def sem_defeito(t):
    return not t or bool(re.match(r'\s*(nenhum|vazio|nada|n[ãa]o (h[áa]|declar|inform)|sem defeito)', str(t), re.I))


def olha_fotos(v):
    if 'foto_obs' in v or o.ia_toda_fora():
        return
    try:
        r = o.ler_fotos(v['fotos'], f"Fotos de um anúncio usado: {v['tit']}. Responda SÓ um JSON: " +
                        '{"ligado": true/false (tela acesa com imagem em alguma foto real), "defeito": "dano visível, curto, ou vazio", '
                        '"outra_coisa": true/false (as fotos não são deste produto)}', 5)
        if r:
            v['foto_obs'] = (('ligado na foto' if r.get('ligado') else 'não aparece ligado') + (f"; {r['defeito']}" if not sem_defeito(r.get('defeito')) else '')
                             + ('; fotos de outra coisa' if r.get('outra_coisa') else ''))
    except Exception as e:
        diz('foto', str(e)[:60])


def entrega(perfil):
    J = E[perfil]['lidos']
    l = [v for v in J.values() if v.get('total') and vale(perfil, v)]
    G = E[perfil].get('grupos')
    if not G:
        gs = [(t, g) for t, g in grupos(perfil, l) if g]
        with ThreadPoolExecutor(3) as ex:
            list(ex.map(olha_fotos, {v['url']: v for _, g in gs for v in g[:5]}.values()))
        G = E[perfil]['grupos'] = [[t, [linha(perfil, v, i + 1) for i, v in enumerate(g)]] for t, g in gs]
        if not TESTE:
            txt = [f'# {NOME[perfil]} (29/12/2026, frete para {CEP})']
            for t, g in G:
                txt.append(f'## {t}\n' + '\n'.join(html.unescape(re.sub(r'</?b>', '', x)) for x in g))
            (o.BASE / 'pesquisa' / f'REVENDA_{perfil.upper()}_29DEZ.md').write_text('\n\n'.join(txt), encoding='utf-8')
        salva()
    falhou = sum(1 for v in J.values() if v.get('erro'))
    fb = {k: v for k, v in E.get('fb', {}).items() if k.startswith('note')}
    cab = f'<b>{NOME[perfil]}</b>\nLi {len(J)} anúncios, {len(l)} servem. Total já com frete para {CEP}.'
    if falhou:
        cab += f'\n{falhou} não consegui ler.'
    if perfil == 'note' and fb:
        cab += '\nPedem em Paragominas (Facebook): ' + '; '.join(
            f"{k.replace('note', 'notebook')} a partir de {R(v[0])}, no meio {R(v[1])}" for k, v in fb.items())
    manda(perfil + ':cab', cab)
    for gi, (t, g) in enumerate(G):
        bl, parte = f'<b>▶ {html.escape(t)}</b>', 0
        for x in g:
            if len(bl) + len(x) > 3700:
                manda(f'{perfil}:{gi}:{parte}', bl)
                bl, parte = '', parte + 1
            bl += '\n\n' + x
        manda(f'{perfil}:{gi}:{parte}', bl)


def principal():
    if 'fb' not in E:
        try:
            E['fb'] = facebook()
        except Exception as e:
            diz('facebook', str(e)[:100])
            E['fb'] = {}
        diz('facebook', E['fb'])
        salva()
    for perfil in ('note', 'iphone'):
        P = E.setdefault(perfil, {})
        if P.get('pronto'):
            continue
        if 'cand' not in P:
            P['cand'] = candidatos(perfil)
            salva()
        J = P.setdefault('lidos', {})
        fila = [x for x in P['cand'] if x['id'] not in J]
        diz(perfil, 'para ler', len(fila), 'de', len(P['cand']))
        with ThreadPoolExecutor(5) as ex:
            for i in range(0, len(fila), 15):
                if time.time() > PRAZO:
                    diz('prazo de 5 h, entrego o que tenho')
                    break
                lote = fila[i:i + 15]
                for x, v in zip(lote, ex.map(lambda y: le(perfil, y), lote)):
                    J[x['id']] = v
                salva()
                diz(perfil, 'lidos', len(J), 'servem', sum(1 for v in J.values() if v.get('total') and vale(perfil, v)))
        entrega(perfil)
        P['pronto'] = True
        salva()
        diz(perfil, 'ENTREGUE')
    manda('fim', '✅ Terminei as listas de notebooks e iPhones. Ficaram salvas em D:\\olx-buscas\\pesquisa.')
    diz('FIM_REV3')
    if not TESTE:
        subprocess.run(['schtasks', '/Delete', '/TN', 'RevendaTripla', '/F'], creationflags=0x08000000)


if __name__ == '__main__':
    principal()
