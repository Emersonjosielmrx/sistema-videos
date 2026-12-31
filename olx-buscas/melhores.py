# -*- coding: utf-8 -*-
"""Melhores custo-benefício ATUAIS (só com entrega ativa) e os NOVOS da rodada, para o chat do Claude (dona 30/12/2026). PS4 é a prioridade.
Só leitura na OLX: não manda mensagem nem Telegram. Catálogo: estado/melhores.json.   python melhores.py [--teste]  (--teste não grava a hora da rodada)"""
import re, sys, time
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding='utf-8')
import olx_buscas as o, olx_chat as c, pesquisa_revenda as r, vigia_revenda as w

T0, PRAZO, TESTE = time.time(), 140, '--teste' in sys.argv
o.log = lambda t: None
_cfg, _ia = o.cfg, o.pedir_ia  # Gemini da fila trava até 3 min por leitura (30/12): aqui só os que respondem em segundos
o.cfg = lambda: {**_cfg(), 'modelos_texto': ['kr/claude-sonnet-4.5', 'kr/claude-haiku-4.5'], 'modelos_foto': ['kr/claude-sonnet-4.5', 'kr/claude-haiku-4.5']}
o.pedir_ia = lambda m, c, n, timeout=40: _ia(m, c, n, 40)
E = o.BASE / 'estado'; ARQ = E / 'melhores.json'
S = o.ler(ARQ, {}); C = S.setdefault('cat', {}); antes = S.get('rodada', 0)
B = {b['id']: b for b in o.ler(o.BUSCAS, [])}
conv, ped = o.ler(c.CONVERSAS, {}), o.ler(E / 'pedidos_entrega.json', {}).get('pedidos', {})
sobra = lambda: PRAZO - (time.time() - T0)


def abre(url):
    """detalhe, None = fora do ar ou sem entrega; erro de rede sobe."""
    try:
        d = o.detalhe(url, r.CEP)
    except RuntimeError as e:
        if re.search('410|404', str(e)):
            return None
        raise
    return d if d['entrega'] else None


def paralelo(f, l, n=4):
    def g(x):
        if sobra() < 0:
            return x, 'tempo'
        try:
            return x, f(x)
        except Exception as e:
            return x, 'erro ' + str(e)[:40]
    with ThreadPoolExecutor(n) as ex:
        return list(ex.map(g, l))


# ---------- PS4: todos com entrega até 1200 que a busca já aprovou ----------
b1, julg, atuais, falhou = B[1], o.ler(o.VISTOS, {}).get('1', {}), {}, ''
try:
    for pg in range(1, 13):
        l = o.baixar_anuncios(f"{b1['url']}&opst=2&sp=1&ps=300&pe=1200&o={pg}")
        atuais.update({str(a['listId']): a for a in l if o.preco(a)})
        if len(l) < 40:
            break
        time.sleep(.5)
except Exception as e:
    falhou = str(e)[:80]
bons = {k: a for k, a in atuais.items() if (julg.get(k) or {}).get('ok_menos_preco')}
falta = [k for k, a in bons.items() if (C.get(k) or {}).get('p') != o.preco(a)]


def le_ps4(k):
    a = bons[k]; d = abre(a['url'])
    if not d:
        return None
    v = o.julgar_por_codigo(a, b1, d)
    tx = f"{a['subject']} {d['props'].get('Modelo') or ''} {d['descricao'][:600]}"
    jg = re.findall(r'\b(\d{1,2})\s*(?:jogos?|m[íi]dias?)\s*(?:f[íi]sic|em disco|em cd)', tx, re.I)
    return {'perfil': 'ps4', 'p': o.preco(a), 'total': round(o.total(o.preco(a), d)), 'tit': a['subject'], 'local': a.get('location'), 'url': a['url'],
            'controles': v['controles'], 'hd_gb': v['hd_gb'], 'jogos_fisicos': int(jg[0]) if jg else None, 'ruim': v['estado'] == 'defeito',
            'slim': bool(c.SLIM.search(f"{a['subject']} {d['props'].get('Modelo') or ''}")), 'desc': re.sub(r'\s+', ' ', d['descricao'])[:260]}


for k, x in paralelo(le_ps4, falta):
    if isinstance(x, dict):
        C[k] = {**x, 'visto': (C.get(k) or {}).get('visto', time.time())}
    elif x is None:
        C.pop(k, None)
faltou = sum((C.get(k) or {}).get('p') != o.preco(a) for k, a in bons.items())
if atuais and not falhou:
    for k in [k for k, x in C.items() if x['perfil'] == 'ps4' and k not in atuais]:
        C.pop(k)

o.gravar(ARQ, S)
# ---------- iPhone e notebook: pesquisa de 29/12 + avisos das vigias ----------
P = o.ler(E / 'rev3.json', {}); fb = P.get('fb') or {}
for pf in ('iphone', 'note'):
    for k, v in P[pf]['lidos'].items():
        if k not in C and k not in S.setdefault('fora', []) and v.get('total') and r.vale(pf, v) and w.bom(pf, v) and w.cats(pf, v) and not w.GRAVE.search(str(v.get('defeitos') or '')):
            C[k] = {'perfil': pf, 'p': v['preco'], 'total': round(v['total']), 'tit': v['tit'], 'local': v.get('local'), 'url': v['url'], 'cat': w.cats(pf, v)[0],
                    'bateria': v.get('bateria_pct') or v.get('bateria'), 'desc': f"{v.get('resumo')} | defeitos: {v.get('defeitos') or 'nenhum dito'}", 'visto': 1}
for v in o.ler(E / 'avisos.json', {}).values():
    k = v['listId']
    if v['busca'] == 3 and k not in C and k not in S['fora'] and not w.GRAVE.search(str(v.get('alerta') or '')):
        m = r.mod_iphone(v['titulo']) or next((m for m in sorted(r.IPH, key=len, reverse=True) if m in (v.get('resumo') or '').lower()), None)
        if m:
            C[k] = {'perfil': 'iphone', 'p': 0, 'total': 0, 'tit': v['titulo'], 'url': v['url'], 'cat': m, 'desc': f"{v.get('resumo')} | defeitos: {v.get('alerta') or 'nenhum dito'}", 'visto': time.time()}


b5, j5 = B.get(4), o.ler(o.VISTOS, {}).get('4', {})
if b5:
    try:
        for a in o.baixar_anuncios(o.montar_url(b5)):
            k = str(a['listId'])
            if (j5.get(k) or {}).get('ok') and k not in C and k not in S['fora']:
                C[k] = {'perfil': 'ps5', 'p': o.preco(a), 'total': 0, 'tit': a['subject'], 'local': a.get('location'), 'url': a['url'], 'desc': '', 'visto': time.time()}
    except Exception as e:
        falhou = falhou or 'PS5 ' + str(e)[:60]


def confere(k):
    x = C[k]; d = abre(x['url'])
    if not d:
        return None
    if x['perfil'] == 'note' and not x.get('foto'):
        v = {'fotos': d['fotos'], 'classe': '', 'cpu': None}
        if not w.confere_note(v):
            return None
        if not v['foto_obs'].startswith('não consegui'):
            x['foto'] = v['foto_obs']
    if x['perfil'] == 'ps5':
        x['desc'] = re.sub(r'\s+', ' ', d['descricao'])[:260]
    return {'frete': d.get('frete')}


import html, json


def preco_atual(k):
    """preço de hoje + confirma que segue no ar e com entrega"""
    ok = confere(k)
    if ok is None:
        return None
    ad = json.loads(html.unescape(re.search(r'<script id="initial-data"[^>]*data-json="([^"]*)"', o._get(C[k]['url'])).group(1)))['ad']
    p = o.preco(ad)
    return {'p': p, 'total': round(p + (ok['frete'] if isinstance(ok['frete'], (int, float)) else 50))}


for k, x in paralelo(preco_atual, [k for k, x in C.items() if x['perfil'] != 'ps4']):
    if isinstance(x, dict):
        C[k].update(x)
    elif x is None:
        C.pop(k); S['fora'].append(k)

o.gravar(ARQ, S)
# ---------- nota: quanto fica abaixo do que vale ----------


# número do anúncio cresce ~18 mil por hora: 'novo' = publicado nas últimas ~6 h e ainda não mostrado (anúncio antigo lido tarde não conta)
RECENTE = max([int(k) for k in atuais] + [0]) - 110000


def novo(k):
    return C[k]['visto'] > antes > 0 and (C[k]['perfil'] != 'ps4' or int(k) > RECENTE)


def folga(x):
    if x['perfil'] == 'ps4':  # meta dela: 800 + extras; Slim/Pro têm preferência
        return 800 + o.valor_extras(b1, x) + (50 if x['slim'] else 0) - x['total']
    if x['perfil'] == 'ps5':
        return 2000 - x['total'] if x['total'] else -9999
    ref = fb.get(x['cat']) if x['perfil'] == 'iphone' else fb.get('note i5')
    return ref[0] - x['total'] if ref and ref[2] >= 3 and x['total'] else -9999


QUEBRA = re.compile(r'desliga(ndo)? sozinh|precisa(ndo)? de (reparo|conserto)|n[ãa]o liga|liga e desliga|defeito grave', re.I)


def ordem(pf):
    return sorted((k for k, x in C.items() if x['perfil'] == pf and not x.get('ruim') and folga(x) > -9999
                   and not (pf != 'ps4' and QUEBRA.search(x['tit'] + ' ' + x['desc']))), key=lambda k: -folga(C[k]))


def ia_ps4(k):
    x = C[k]; d = abre(x['url'])
    if not d:
        return None
    v = o.julgar({'subject': x['tit'], 'priceValue': f"R$ {x['p']}"}, b1, d)
    if not v or v.get('sem_ia'):
        return 'sem ia'
    num = lambda q: isinstance(v.get(q), (int, float)) and not isinstance(v.get(q), bool)
    pr = v['preco_real'] if num('preco_real') and v['preco_real'] > x['p'] else x['p']
    return {**{q: v[q] if num(q) else x[q] for q in ('controles', 'hd_gb', 'jogos_fisicos')}, 'ruim': not o.aprovado(v, b1), 'lido': x['p'], 'total': x['total'] - x['p'] + pr,
            'desc': f"{v.get('resumo')} | {v.get('itens')} | alerta: {v.get('alerta') or 'nenhum'}"}


for _ in range(3):  # a IA lê os primeiros colocados; quem cai dá lugar ao próximo
    l = [k for k in ordem('ps4')[:9] + [k for k in ordem('ps4') if novo(k)][:6] if C[k].get('lido') != C[k]['p']]
    if not l or sobra() < 25:
        break
    for k, x in paralelo(ia_ps4, list(dict.fromkeys(l)), 3):
        if isinstance(x, dict):
            C[k].update(x)
        elif x is None:
            C.pop(k)
    o.gravar(ARQ, S)


def linha(k):
    x = C[k]; ex = ''
    if x['perfil'] == 'ps4':
        ex = f"{'Slim/Pro' if x['slim'] else 'Fat ou não diz'} | controles {x['controles']} | hd {x['hd_gb']} | jogos em disco {x['jogos_fisicos']} | {'lido por IA' if x.get('lido') else 'SEM IA, conferir'}"
    elif x['perfil'] == 'ps5':
        ex = 'PS5'
    elif x['perfil'] == 'iphone':
        ex = f"iPhone {x['cat']} | bateria {x.get('bateria')} | em Paragominas a partir de {fb[x['cat']][0]}"
    else:
        ex = f"{x['cat']} | bateria {x.get('bateria')} | foto: {x.get('foto') or 'NÃO CONFERIDA'}"
    st = (conv.get(k) or {}).get('status')
    print(f"- total {x['total']} (item {x['p']}) | folga {folga(x)} | {x['tit']} | {x.get('local')} | {ex} | {x['desc'][:300]}"
          + (f' | conversa: {st}' if st else '') + (' | ATIVOU A ENTREGA DEPOIS DO PEDIDO' if (ped.get(k) or {}).get('status') == 'ativou' else '') + f"\n  {x['url']}")


print('MELHORES', time.strftime('%d/%m %H:%M'), '| PS4 com entrega', len(atuais), 'aprovados', len(bons), 'ainda não lidos', faltou, '| falha:', falhou or 'nenhuma')
for pf, n in (('ps4', 6), ('ps5', 4), ('iphone', 4), ('note', 4)):
    print(f'\n== MELHORES ATUAIS {pf}')
    for k in ordem(pf)[:n]:
        linha(k)
for pf, n in (('ps4', 5), ('ps5', 4), ('iphone', 3), ('note', 3)):
    l = [k for k in ordem(pf) if novo(k)]
    print(f'\n== NOVOS DA RODADA {pf}:', len(l), '' if antes else '(primeira vez: sem comparação)')
    for k in l[:n]:
        linha(k)
if not TESTE:
    S['rodada'] = T0
S['fora'] = S['fora'][-3000:]
o.gravar(ARQ, S)
print(f'FIM_MELHORES {time.time() - T0:.0f}s')