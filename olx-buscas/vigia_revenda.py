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


DANO = re.compile(r'trinc|quebrad|rachad|mancha|danificad|outra coisa', re.I)
PECAS = re.compile(r'pe[çc]as|n[ãa]o (d[áa]|tem) (v[íi]deo|imagem)|problema na placa|liga e desliga|n[ãa]o (sabe|foi testad)|recondicion', re.I)
LEVE = re.compile(r'\s*(poucas |pequenas |leves )?marcas de uso\.?\s*$', re.I)


CPU_BOA = re.compile(r'\bi[579]\b|ryzen\s*[579]|\bm[1-4]\b', re.I)
CPU_FRACA = re.compile(r'celeron|pentium|atom|centrino|core\s*2|\bduo\b|dual.?core|quad.?core|\bi3\b|ryzen\s*3|phenom|athlon|turion|sempron|amd\s*(a\d|c-|e\d?-|e\d)', re.I)
VE_NOTE = '''Fotos de um notebook usado à venda. Olhe TODAS com atenção: o teclado tecla por tecla, o adesivo do processador e a tela de propriedades do sistema.
Escreva só o que dá para VER. Responda SÓ um JSON:
{"cpu_visto": "processador escrito na tela ou no adesivo, copiado" ou null, "ram_gb_vista": número ou null, "disco_visto": "como aparece, dizendo HD ou SSD se der" ou null,
 "ligado": true/false (tela acesa com imagem), "teclas_faltando": true/false/null, "tela_dano": "trinca, mancha, linha... ou vazio", "outros_danos": "curto ou vazio"}'''


def confere_note(v):
    """Cruza o texto do vendedor com as fotos (dona 30/12: 'i5' que na foto é Celeron, tecla faltando). False = a foto desmente."""
    f = None
    for _ in range(2):
        try:
            f = o.ler_fotos(v.get('fotos') or [], VE_NOTE, 8)
            if f:
                break
        except Exception as e:
            o.log(f'foto notebook: {str(e)[:60]}')
    if not f:
        v['foto_obs'] = 'não consegui conferir as fotos, olhe o processador e as teclas'
        return True
    cpu = str(f.get('cpu_visto') or '')
    if f.get('teclas_faltando') is True or not r.sem_defeito(f.get('tela_dano')):
        return False
    if CPU_BOA.search(cpu):
        v['classe'], v['cpu'] = 'i5', cpu
    elif CPU_FRACA.search(cpu):
        return False
    if r.n(f, 'ram_gb_vista') >= 1:
        v['ram_gb'] = f['ram_gb_vista']
    v['foto_obs'] = '; '.join(filter(None, [
        f'processador na foto: {cpu}' if CPU_BOA.search(cpu) else 'processador NÃO aparece na foto, perguntar', 'ligado na foto' if f.get('ligado') else 'não aparece ligado',
        f"disco na foto: {f['disco_visto']}" if f.get('disco_visto') else 'perguntar se é HD ou SSD e o tamanho',
        '' if r.sem_defeito(f.get('outros_danos')) else str(f['outros_danos'])]))
    return True


GRAVE = re.compile(r'(bot[ãa]o|conector|placa|[áa]udio|som|microfone|c[âa]mera|touch)[^,;.]*(n[ãa]o|ruim|problema|defeito|consertad|zuad|queimad)|(problema|defeito) n[oa] (bot|conector|placa|som)', re.I)
REGRAS = {'note': ['tela, teclado e touchpad têm que funcionar; bateria viciada é aceitável', 'pedir desconto; nunca passar do preço anunciado'],
          'iphone': ['só serve sem conta Apple/iCloud, com tela, toque e Face ID funcionando; traseira quebrada e bateria ruim são aceitáveis', 'pedir desconto; nunca passar do preço anunciado']}


def cats(perfil, v):
    if perfil == 'iphone':
        return [v['modelo']]
    if v.get('classe') not in ('i5', 'i7') or r.n(v, 'ram_gb') < 4:
        return []
    return ['i5/i7 com 8 GB ou mais' if r.n(v, 'ram_gb') >= 8 else 'i5/i7 com 4 a 7 GB']


def bom(perfil, v):
    """Serve de referência: sem dúvida sobre o que importa."""
    d = str(v.get('defeitos') or '')
    if DANO.search(v.get('foto_obs') or '') or PECAS.search(d):
        return False
    if perfil == 'note':
        return all(v.get(k) == 'ok' for k in ('tela', 'teclado', 'touchpad'))
    return (r.sem_defeito(d) or bool(LEVE.match(d))) and v.get('face_id') != 'ruim' and v.get('tela') != 'trocada'


def limites(perfil, lidos):
    """Mais barato bom de cada categoria, conferindo as fotos antes de aceitar como referência."""
    lim = {}
    for v in sorted((v for v in lidos.values() if v.get('total') and r.vale(perfil, v) and bom(perfil, v)), key=lambda v: v['total']):
        falta = [c for c in cats(perfil, v) if c not in lim]
        if falta:
            r.olha_fotos(v)
            if bom(perfil, v):
                lim.update({c: round(v['total']) for c in falta})
    return lim


def ativar(perfil, S, b):
    """Só depois que a pesquisa do perfil terminou: congela os limites e marca o que já existia como visto."""
    P = o.ler(PESQ, {}).get(perfil, {})
    if not P.get('pronto'):
        return False
    lim = b.get('lim') or limites(perfil, P['lidos'])
    if not lim:
        return False
    nome = {'note': '💻 Vigia de notebooks ligado', 'iphone': '📱 Vigia de iPhones ligado (11 ao 13, 128 GB+, sem bloqueio)'}[perfil]
    if not o.mandar(f'<b>{nome}</b>\nAviso anúncio novo com total (com frete) abaixo de:\n' + '\n'.join(f'• {html.escape(k)}: R$ {r.R(x)}' for k, x in lim.items())):
        return False
    S[perfil] = {'lim': lim, 'vistos': {x['id']: x['p'] for x in P['cand']}, 'pend': {}, 'varredura': time.time()}
    return True


def teto(b, lim, c):
    return min(lim.get(c, 0), b['max'])  # sem referência de hoje = não avisa


def interessa(perfil, x, b, lim):
    """Corte barato antes de abrir o anúncio."""
    if r.LIXO.search(x['subject']) or x['p'] < MIN[perfil]:
        return False
    if perfil == 'note':
        return x['p'] <= max(teto(b, lim, c) for c in lim)
    m = r.mod_iphone(x['subject']) or r.mod_iphone(x['props'].get('Modelo'))
    gb = re.search(r'\b(64|128|256|512)\s*(?:gb|g\b|giga)', x['subject'] + ' ' + x['props'].get('Memória interna', ''), re.I)
    if gb and gb.group(1) == '64':
        return False
    if not m:
        return bool(re.search('iphone', x['subject'], re.I)) and not re.search(r'iphone\s*([4-9]|x|se)', x['subject'], re.I)
    return m in r.IPH and r.MIN_IPH[m[:2]] <= x['p'] <= teto(b, lim, m)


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
    if v['total'] > max(teto(b, lim, c) for c in lim) or v.get('face_id') == 'ruim':
        return True
    if perfil == 'note':
        semia = str(v.get('defeitos') or '').startswith('SEM IA')
        if PECAS.search(str(v.get('defeitos') or '')) or not (semia or bom('note', v)) or (v.get('cpu') and v.get('classe') not in ('i5', 'i7')):
            return True
        if not confere_note(v):
            o.log(f"[{b['nome']}] foto desmente o anúncio: {x['url']}")
            return True
    ok = [c for c in cats(perfil, v) if v['total'] <= teto(b, lim, c)]
    if not ok:
        return True
    r.olha_fotos(v)
    v['fb'] = (o.ler(PESQ, {}).get('fb') or {}).get(v.get('modelo')) if perfil == 'iphone' else None
    cab = f"🔔 <b>{html.escape(b['nome'])}</b>\nIgual ou mais barato que os que você chamou: " + ', '.join(f'{html.escape(c)} (até R$ {r.R(teto(b, lim, c))})' for c in ok)
    if x.get('antes'):
        cab += f"\n⬇️ baixou de R$ {r.R(x['antes'])}"
    if x.get('pediu'):
        cab += '\n✅ o vendedor ativou a entrega que eu pedi'
    corpo = re.sub(r'^<b>1\. ', '<b>', r.linha(perfil, v, 1))
    mid = o.mandar(cab + f"\n{html.escape(x['subject'])}\n" + corpo, (v.get('fotos') or [None])[0])
    if mid:
        v['avisou'] = True
        if b.get('chat', True) and not GRAVE.search(str(v.get('defeitos') or '')):
            try:  # dona 30/12: chamar na hora com oferta de R$ 100 a menos
                import olx_chat
                olx_chat.enfileirar(b, {'listId': x['id'], 'subject': x['subject'], 'priceValue': f"R$ {x['p']}", 'url': x['url']}, v, {'regras': REGRAS[perfil]})
            except Exception as e:
                o.log(f'enfileirar chat falhou: {e}')
        o.registrar_aviso(mid, b, {'listId': x['id'], 'subject': x['subject'], 'priceValue': x['priceValue'], 'url': x['url']},
                          {'resumo': v.get('resumo'), 'alerta': v.get('defeitos')})
    return bool(mid)


def ciclo(S=None):
    ensaio = S is not None
    S = S if ensaio else o.ler(ARQ, {})
    for b in [b for b in o.ler(o.BUSCAS, []) if b.get('tipo') == 'revenda' and b.get('ativa', True)]:
        perfil = b['perfil']
        try:
            if perfil not in S and not ativar(perfil, S, b):
                continue
            P = S[perfil]
            if b.get('lim'):  # dona 30/12: preço dos anúncios em que ela mandou mensagem
                P['lim'] = b['lim']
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
                    avisados += bool(v.get('avisou'))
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
    tudo = {c: 350 for c in ('i5/i7 com 8 GB ou mais', 'i5/i7 com 4 a 7 GB')}
    agora = time.time()
    novos_ = novos
    globals()['novos'] = lambda perfil, b, S: novos_(perfil, b, S)[:5]
    if 'iphone' in sys.argv:
        todas.pop(0)
    ciclo({'note': {'lim': tudo, 'vistos': {}, 'pend': {}, 'varredura': agora}, 'iphone': {'lim': {m: 3000 for m in r.IPH}, 'vistos': {}, 'pend': {}, 'varredura': agora}})
    print('FIM_ENSAIO')