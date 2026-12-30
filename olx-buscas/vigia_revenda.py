# -*- coding: utf-8 -*-
"""Vigias de notebook e iPhone para revenda (dona 29/12/2026): avisam anúncio NOVO, ou que baixou, com total (preço + frete)
abaixo do mais barato bom que a pesquisa de 29/12 achou na mesma categoria/modelo.
São as buscas com "tipo": "revenda" em buscas.json (/pausar, /ligar, /del valem). Limites e vistos: estado/vigia_revenda.json.
  python vigia_revenda.py ensaio  -> mostra limites e um ciclo com limite folgado, só na tela"""
import html, re, sys, time
from concurrent.futures import ThreadPoolExecutor

import olx_buscas as o
import pesquisa_revenda as r

ARQ = o.BASE / 'estado' / 'vigia_revenda.json'
PESQ = o.BASE / 'estado' / 'rev3.json'
URL = {'note': 'https://www.olx.com.br/informatica/notebooks?opst=2', 'iphone': 'https://www.olx.com.br/celulares/apple?opst=2'}
MIN = {'note': 100, 'iphone': 500}
VARREDURA_H = 8  # de quanto em quanto tempo relê tudo abaixo do limite, para pegar quem baixou o preço


def cats(perfil, v):
    if perfil == 'iphone':
        return [v['modelo']]
    c = []
    if r.n(v, 'ram_gb') >= 8:
        c.append('8 GB ou mais')
    if len(v.get('discos') or []) >= 2 or r.n(v, 'total_gb') >= 720:
        c.append('2 discos ou 750 GB+')
    elif r.n(v, 'total_gb') >= 480:
        c.append('disco de 500 GB')
    c.append({'i7': 'i5/i7', 'i5': 'i5/i7', 'i3': 'i3'}.get(v.get('classe'), 'básico'))
    return c


def bom(perfil, v):
    """Serve de referência: sem dúvida sobre o que importa."""
    if perfil == 'note':
        return all(v.get(k) == 'ok' for k in ('tela', 'teclado', 'touchpad'))
    return r.sem_defeito(v.get('defeitos')) and v.get('face_id') != 'ruim' and v.get('tela') != 'trocada' and 'outra coisa' not in (v.get('foto_obs') or '')


def limites(perfil, lidos):
    lim = {}
    for v in sorted((v for v in lidos.values() if v.get('total') and r.vale(perfil, v) and bom(perfil, v)), key=lambda v: v['total']):
        for c in cats(perfil, v):
            lim.setdefault(c, round(v['total']))
    return lim


def ativar(perfil, S):
    """Só depois que a pesquisa do perfil terminou: congela os limites e marca o que já existia como visto."""
    P = o.ler(PESQ, {}).get(perfil, {})
    if not P.get('pronto'):
        return False
    lim = limites(perfil, P['lidos'])
    if not lim:
        return False
    nome = {'note': '💻 Vigia de notebooks ligado', 'iphone': '📱 Vigia de iPhones ligado (11 ao 13, 128 GB+, sem bloqueio)'}[perfil]
    if not o.mandar(f'<b>{nome}</b>\nAviso anúncio novo com total (com frete) abaixo de:\n' + '\n'.join(f'• {html.escape(k)}: R$ {r.R(x)}' for k, x in lim.items())):
        return False
    S[perfil] = {'lim': lim, 'vistos': {x['id']: x['p'] for x in P['cand']}, 'pend': {}, 'varredura': time.time()}
    return True


def teto(b, lim, c):
    return min(lim.get(c, b['max']), b['max'])


def interessa(perfil, x, b, lim):
    """Corte barato antes de abrir o anúncio."""
    if r.LIXO.search(x['subject']) or x['p'] < MIN[perfil]:
        return False
    if perfil == 'note':
        return x['p'] < max(teto(b, lim, c) for c in lim)
    m = r.mod_iphone(x['subject']) or r.mod_iphone(x['props'].get('Modelo'))
    gb = re.search(r'\b(64|128|256|512)\s*(?:gb|g\b|giga)', x['subject'] + ' ' + x['props'].get('Memória interna', ''), re.I)
    if gb and gb.group(1) == '64':
        return False
    if not m:
        return bool(re.search('iphone', x['subject'], re.I)) and not re.search(r'iphone\s*([4-9]|x|se)', x['subject'], re.I)
    return m in r.IPH and r.MIN_IPH[m[:2]] <= x['p'] < teto(b, lim, m)


def sem_ia(perfil, x):
    """Nenhuma IA no ar: o código lê o básico e ela confere olhando."""
    det = o.detalhe(x['url'], r.CEP)
    if not det['entrega']:
        return {'sem_entrega': True}
    t = x['subject'] + ' ' + ' '.join(f'{k} {v}' for k, v in det['props'].items()) + ' ' + det['descricao']
    if o.QUEBRADO.search(o.NEGADO.sub(' ', t)):
        return {'e_o_produto': False}
    ram = re.search(r'(\d+)\s*gb', det['props'].get('Memória RAM') or '', re.I)
    gb = re.search(r'\b(128|256|512)\s*(?:gb|giga)', t, re.I)
    cl = re.search(r'\b(i[357])\b', t, re.I)
    v = {'e_o_produto': True, 'liga': 'nao_diz', 'tela': 'nao_diz', 'teclado': 'nao_diz', 'touchpad': 'nao_diz', 'carregador': 'nao_diz',
         'face_id': 'nao_diz', 'bloqueado': 'sim' if re.search(r'(?<!des)bloquead|icloud (preso|ativo)', t, re.I) else 'nao_diz',
         'ram_gb': int(ram.group(1)) if ram else None, 'classe': cl.group(1).lower() if cl else 'basico', 'cpu': cl.group(1) if cl else None,
         'gb': int(gb.group(1)) if gb else None, 'modelo': r.mod_iphone(x['subject']) or r.mod_iphone(x['props'].get('Modelo')) or '',
         'defeitos': 'SEM IA, confira olhando: ' + re.sub(r'\s+', ' ', det['descricao'])[:120]}
    v.update(frete=det.get('frete'), preco=x['p'], total=round(o.total(x['p'], det), 2), fotos=det['fotos'][:5], url=x['url'], tit=x['subject'])
    return v


def novos(perfil, b, S):
    P = S[perfil]
    lim, vistos = P['lim'], P['vistos']
    topo = max(teto(b, lim, c) for c in lim)
    achei = []

    def ve(url, paginas):
        for pg in range(1, paginas + 1):
            l = [r.item(a) for a in o.baixar_anuncios(f'{url}&o={pg}') if o.preco(a)]
            ineditos = [x for x in l if x['id'] not in vistos or x['p'] < vistos[x['id']]]
            for x in ineditos:
                x['antes'] = vistos.get(x['id'])
                vistos[x['id']] = x['p']
                if interessa(perfil, x, b, lim):
                    achei.append(x)
            if len(l) < 40 or not ineditos and 'sf=1' in url:
                break
            time.sleep(2)
    ve(f"{URL[perfil]}&sf=1&ps={MIN[perfil]}&pe={topo}", 4)
    if time.time() - P.get('varredura', 0) > VARREDURA_H * 3600:
        if perfil == 'note':
            ve(f"{URL[perfil]}&sp=1&ps={MIN[perfil]}&pe={topo}", 60)
        else:
            for m in lim:
                ve(f"{URL[perfil]}&q={('iphone ' + m).replace(' ', '%20')}&sp=1&ps={r.MIN_IPH[m[:2]]}&pe={teto(b, lim, m)}", 5)
        P['varredura'] = time.time()
    return achei


def avisa(perfil, x, v, b, lim):
    """Devolve False só se era para avisar e o Telegram falhou."""
    if not v.get('total') or not r.vale(perfil, {**v, 'total': 0}):
        return True
    ok = [c for c in cats(perfil, v) if v['total'] < teto(b, lim, c)]
    if not ok:
        return True
    r.olha_fotos(v)
    v['fb'] = (o.ler(PESQ, {}).get('fb') or {}).get(v.get('modelo')) if perfil == 'iphone' else None
    cab = f"🔔 <b>{html.escape(b['nome'])}</b>\nMais barato que hoje em: " + ', '.join(f'{html.escape(c)} (era R$ {r.R(teto(b, lim, c))})' for c in ok)
    if x.get('antes'):
        cab += f"\n⬇️ baixou de R$ {r.R(x['antes'])}"
    corpo = re.sub(r'^<b>1\. ', '<b>', r.linha(perfil, v, 1))
    mid = o.mandar(cab + f"\n{html.escape(x['subject'])}\n" + corpo, (v.get('fotos') or [None])[0])
    if mid:
        o.registrar_aviso(mid, b, {'listId': x['id'], 'subject': x['subject'], 'priceValue': x['priceValue'], 'url': x['url']},
                          {'resumo': v.get('resumo'), 'alerta': v.get('defeitos')})
    return bool(mid)


def ciclo(S=None):
    ensaio = S is not None
    S = S if ensaio else o.ler(ARQ, {})
    for b in [b for b in o.ler(o.BUSCAS, []) if b.get('tipo') == 'revenda' and b.get('ativa', True)]:
        perfil = b['perfil']
        try:
            if perfil not in S and not ativar(perfil, S):
                continue
            P = S[perfil]
            for x in novos(perfil, b, S):
                P['pend'][x['id']] = x
            fila = list(P['pend'].values())[:40]
            with ThreadPoolExecutor(3) as ex:
                res = list(ex.map(lambda x: r.le(perfil, x), fila))
            avisados = 0
            for x, v in zip(fila, res):
                if v.get('erro'):
                    x['falhas'] = x.get('falhas', 0) + 1
                    try:
                        v = sem_ia(perfil, x) if v['erro'] == 'IA' else v
                    except Exception as e:
                        v = {'erro': str(e)[:60]}
                    if v.get('erro') and x['falhas'] < 5:
                        continue  # tenta na próxima volta
                if avisa(perfil, x, v, b, P['lim']):
                    P['pend'].pop(x['id'], None)
                    avisados += 1 if v.get('total') and any(v['total'] < teto(b, P['lim'], c) for c in cats(perfil, v)) and r.vale(perfil, {**v, 'total': 0}) else 0
            if len(P['vistos']) > 30000:
                P['vistos'] = dict(list(P['vistos'].items())[-20000:])
            P['ultima'], P['erro'] = time.strftime('%d/%m %H:%M'), None
            if fila or ensaio:
                o.log(f"[{b['nome']}] {len(fila)} novos lidos, {avisados} abaixo do limite")
        except Exception as e:
            if perfil in S:
                S[perfil]['erro'] = str(e)[:80]
            o.log(f"[{b['nome']}] erro: {str(e)[:120]}")
        if not ensaio:
            o.gravar(ARQ, S)


if __name__ == '__main__' and 'ensaio' in sys.argv:
    sys.stdout.reconfigure(encoding='utf-8')
    o.mandar = lambda t, foto=None: print('\n>>> AVISO\n' + t, flush=True) or 1
    o.registrar_aviso = lambda *a: None
    J = o.ler(PESQ, {})
    print('LIMITES NOTE', limites('note', J['note']['lidos']))
    print('LIMITES IPHONE', limites('iphone', J.get('iphone', {}).get('lidos', {})) or 'ainda sem leitura')
    todas = [{'id': 98, 'nome': 'ensaio note', 'tipo': 'revenda', 'perfil': 'note', 'max': 350}, {'id': 99, 'nome': 'ensaio iphone', 'tipo': 'revenda', 'perfil': 'iphone', 'max': 3000}]
    ler = o.ler
    o.ler = lambda p, padrao: todas if p == o.BUSCAS else ler(p, padrao)
    tudo = {c: 350 for c in ('i5/i7', 'i3', '8 GB ou mais')}
    agora = time.time()
    novos_ = novos
    globals()['novos'] = lambda perfil, b, S: novos_(perfil, b, S)[:5]
    if 'iphone' in sys.argv:
        todas.pop(0)
    ciclo({'note': {'lim': tudo, 'vistos': {}, 'pend': {}, 'varredura': agora}, 'iphone': {'lim': {m: 3000 for m in r.IPH}, 'vistos': {}, 'pend': {}, 'varredura': agora}})
    print('FIM_ENSAIO')