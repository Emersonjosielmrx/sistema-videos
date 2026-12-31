# -*- coding: utf-8 -*-
"""Anúncio barato SEM entrega: aperta o botão "Solicitar" da OLX (dona 30/12/2026), que pede ao vendedor para ativar o pagamento online.
  procurar() e conferir() rodam no laço da revenda (só leitura); clicar() roda no laço do chat, pelo Chrome logado.
Quando a entrega ativa, as vigias normais assumem: avisam com o frete real e mandam a oferta. Estado: estado/pedidos_entrega.json"""
import html, json, re, time
from concurrent.futures import ThreadPoolExecutor
from datetime import date

import olx_buscas as o
import pesquisa_revenda as r
import vigia_revenda as w

ARQ = o.BASE / 'estado' / 'pedidos_entrega.json'
PAGINAS = 8  # para antes, na primeira página sem novidade
URL = {'ps4': 'https://www.olx.com.br/games/consoles-de-video-game?q=ps4&sf=1&ps=150&pe=1200',
       'ps5': 'https://www.olx.com.br/games/consoles-de-video-game?q=ps5&sf=1&ps=700&pe=2000',
       'iphone': 'https://www.olx.com.br/celulares/apple?sf=1&ps=500&pe=1225',
       'note': 'https://www.olx.com.br/informatica/notebooks?sf=1&ps=100&pe=335'}
MAX_DIA, POR_VOLTA, ESPERA_S, DIAS, LER = 20, 4, 45, 5, 25


def anuncio(url):
    m = re.search(r'<script id="initial-data"[^>]*data-json="([^"]*)"', o._get(url))
    return json.loads(html.unescape(m.group(1)))['ad']


def tem_botao(ad):
    return any(s.get('actionId') == 'optin' for s in ad.get('stickyCTA') or [])


def barato(perfil, a, b):
    """Mesmo critério das vigias, com o frete estimado. Devolve a leitura do anúncio, False, ou None se não deu para ler."""
    if perfil in ('ps4', 'ps5'):
        det = o.detalhe(a['url'], b.get('cep'))
        v = o.julgar(a, b, det)
        if v is None:
            return None
        if not o.aprovado(v, b):
            return False
        p = v['preco_real'] if isinstance(v.get('preco_real'), (int, float)) else o.preco(a)
        v['total'] = o.total(p, det)
        return v if v['total'] <= o.teto(b, v) or o.vale_mil(b, v, p) else False
    x = {**r.item(a), 'sem_entrega_ok': True}
    v = r.le(perfil, x)
    if v.get('erro'):
        return None
    if not v.get('total') or not r.vale(perfil, v) or v.get('face_id') == 'ruim' or w.GRAVE.search(str(v.get('defeitos') or '')):
        return False
    if perfil == 'note' and (not w.bom('note', v) or not w.confere_note(v)):
        return False
    return v if any(v['total'] <= w.teto(b, b['lim'], c) for c in w.cats(perfil, v)) else False


def serve(perfil, a, b):
    """Corte pelo título e preço, antes de abrir."""
    if perfil not in ('ps4', 'ps5'):
        return w.interessa(perfil, r.item(a), b, b['lim'])
    c, t = b['codigo'], a.get('subject') or ''
    return bool(re.search(c['tem'], t, re.I)) and not re.search(c['lixo'], t, re.I)


def procurar():
    S = o.ler(ARQ, {})
    vistos = S.get('vistos', {})
    B = {{1: 'ps4', 4: 'ps5'}.get(b['id']) or b['perfil']: b for b in o.ler(o.BUSCAS, []) if b.get('ativa', True) and (b['id'] in (1, 4) or b.get('lim'))}
    for perfil, b in B.items():
        achei = []
        for pg in range(1, PAGINAS + 1):
            l = [a for a in o.baixar_anuncios(f'{URL[perfil]}&o={pg}') if o.preco(a) and not (a.get('olxDelivery') or {}).get('enabled')]
            novos = [a for a in l if vistos.get(str(a['listId']), 10 ** 9) > o.preco(a)]
            achei += [a for a in novos if serve(perfil, a, b)]
            vistos.update({str(a['listId']): o.preco(a) for a in novos if not serve(perfil, a, b)})
            if not novos:
                break
            time.sleep(1)

        def ve(a):
            try:
                a['botao'] = tem_botao(anuncio(a['url']))
                if not a['botao'] and perfil != 'ps5':  # PS5: sem o botão, pergunta pelo chat (dona 30/12)
                    return a, False
                return a, barato(perfil, a, b)
            except Exception as e:
                o.log(f"pedir entrega {a['listId']}: {str(e)[:60]}")
                return a, None
        with ThreadPoolExecutor(3) as ex:
            res = list(ex.map(ve, achei[:LER]))
        ok = [(a, v) for a, v in res if v]
        vistos.update({str(a['listId']): o.preco(a) for a, v in res if v is not None})
        with o.trava_arq:
            S = o.ler(ARQ, {})
            for a, v in ok:
                S.setdefault('pedidos', {}).setdefault(str(a['listId']), {
                    'perfil': perfil, 'busca': b['id'], 'x': r.item(a),
                    'v': {k: v.get(k) for k in ('resumo', 'itens', 'duvidas', 'controles', 'hd_gb', 'jogos_fisicos', 'total')}, 'total_estimado': round(v['total']), 'resumo': v.get('resumo'), 'status': 'fila', 'achado': time.time()})
            S['vistos'] = dict(list(vistos.items())[-20000:])
            o.gravar(ARQ, S)
        for a, v in ok:
            p = S['pedidos'][str(a['listId'])]
            if not a['botao'] and p['status'] == 'fila':
                with o.trava_arq:
                    S = o.ler(ARQ, {})
                    S['pedidos'][str(a['listId'])].update(status='perguntado', quando=time.time())
                    o.gravar(ARQ, S)
                mensagem(p)
        if res:
            o.log(f'pedir entrega [{perfil}]: {len(res)} lidos sem entrega, {len(ok)} baratos')


def conferir():
    """Quem ativou a entrega volta para a vigia normal como anúncio novo."""
    S = o.ler(ARQ, {})
    if time.time() - S.get('conferido', 0) < 1500:
        return
    muda = {}
    for lid, p in S.get('pedidos', {}).items():
        if p['status'] not in ('pedido', 'perguntado'):
            continue
        try:
            if (anuncio(p['x']['url']).get('olxDelivery') or {}).get('enabled'):
                muda[lid] = 'ativou'
        except Exception as e:
            if re.search('410|404', str(e)):
                muda[lid] = 'saiu do ar'
        if lid not in muda and time.time() - p['quando'] > DIAS * 86400:
            muda[lid] = 'não ativou'
        time.sleep(1)
    for lid, st in muda.items():
        p = S['pedidos'][lid]
        o.log(f"pedir entrega {lid}: {st}")
        if st == 'ativou' and p['perfil'] != 'ps4':  # o PS4 a busca de 5 min acha sozinha
            R = o.ler(w.ARQ, {})
            if p['perfil'] in R:
                R[p['perfil']]['vistos'][lid] = p['x']['p']
                R[p['perfil']]['pend'][lid] = {**p['x'], 'pediu': True}
                o.gravar(w.ARQ, R)
    with o.trava_arq:
        S = o.ler(ARQ, {})
        for lid, st in muda.items():
            S['pedidos'][lid].update(status=st, mudou=time.time())
        S['conferido'] = time.time()
        o.gravar(ARQ, S)


def apertar(pg, url):
    """True = a OLX confirmou o pedido; None = não tem mais o botão."""
    pg.goto(url, wait_until='domcontentloaded', timeout=70000)
    pg.wait_for_timeout(5000)
    bt = pg.locator('button:visible', has_text=re.compile(r'^\s*Solicitar\s*$'))
    if not bt.count():
        return None
    with pg.expect_response(lambda x: 'payment-by-chat-api' in x.url and x.request.method == 'POST', timeout=30000) as resp:
        bt.first.click(timeout=10000)
    if resp.value.status not in (200, 201):
        raise RuntimeError(f'pedido recusado: HTTP {resp.value.status}')
    return True


def mensagem(p):
    """Junto com o pedido vai a oferta pelo chat, na cota normal de mensagens, atrás dos achados que já têm entrega."""
    import olx_chat as c
    b = next(x for x in o.ler(o.BUSCAS, []) if x['id'] == p['busca'])
    x, v = p['x'], p['v']
    a = {'listId': x['id'], 'subject': x['subject'], 'priceValue': x['priceValue'], 'url': x['url']}
    if p['perfil'] == 'ps4' and v['total'] > o.teto(b, v):
        c.negociar(b, a, v)
        with o.trava_arq:
            F = o.ler(c.FILA, [])
            for i in F:
                if i['listId'] == x['id'] and i.get('texto') and 'ativar a entrega' not in i['texto']:
                    i['texto'] += ' Consegue ativar a entrega pela olx ?'
            o.gravar(c.FILA, F)
        return
    of = c.oferta(b, a)
    if p['perfil'] == 'ps5':  # a mensagem pronta já pergunta do envio; fica atrás dos PS4 Slim/Pro com oferta de 1000
        return c.enfileirar(b, a, v, {**of, 'falta': 1, 'slim': True})
    of['texto'] = (of.get('texto') or 'Ate quanto faz ? Tudo funcionando ?') + ' Consegue ativar a entrega pela olx ?'
    c.enfileirar(b, a, v, {**of, 'falta': 1, 'regras': w.REGRAS.get(p['perfil'])})


def clicar():
    import olx_chat as c
    S = o.ler(ARQ, {})
    hoje = date.today().isoformat()
    feitos = sum(1 for p in S.get('pedidos', {}).values() if p.get('dia') == hoje)
    fila = [k for k, p in S.get('pedidos', {}).items() if p['status'] == 'fila'][:max(0, min(POR_VOLTA, MAX_DIA - feitos))]
    if not fila or time.time() < S.get('pausa', 0) or c.sem_login():
        return
    with c.navegador() as pg:
        for i, lid in enumerate(fila):
            if i:
                time.sleep(ESPERA_S)
            p, novo, pausa = S['pedidos'][lid], {}, 0
            try:
                ok = apertar(pg, p['x']['url'])
                novo = {'status': 'pedido', 'quando': time.time(), 'dia': hoje} if ok else {'status': 'sem botão'}
            except Exception as e:
                novo = {'falhas': p.get('falhas', 0) + 1}
                if novo['falhas'] >= 3:
                    novo['status'] = 'falhou'
                if 'recusado' in str(e):
                    pausa = time.time() + 12 * 3600
                o.log(f'pedir entrega {lid} falhou: {str(e)[:80]}')
            with o.trava_arq:
                S = o.ler(ARQ, {})
                S['pedidos'][lid].update(novo)
                if pausa:
                    S['pausa'] = pausa
                o.gravar(ARQ, S)
            if novo.get('status') == 'pedido':
                o.log(f"pedir entrega {lid}: pedi ao vendedor ({p['x']['subject']}, {p['x']['priceValue']})")
                try:
                    mensagem(S['pedidos'][lid])
                except Exception as e:
                    o.log(f'pedir entrega {lid}: mensagem não entrou na fila: {str(e)[:80]}')
            if pausa:
                break