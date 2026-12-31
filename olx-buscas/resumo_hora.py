# -*- coding: utf-8 -*-
"""Novidades desde a última consulta, para o chat do Claude postar de hora em hora (dona 30/12/2026). Só leitura na OLX: não envia
mensagem nem Telegram. Estado: estado/resumo_hora.json.   python resumo_hora.py [--teste]  (--teste: últimas 10 h, sem gravar)"""
import re, sys, time
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(encoding='utf-8')
import olx_buscas as o, pesquisa_revenda as r, vigia_revenda as w

T0, TESTE = time.time(), '--teste' in sys.argv
E = o.BASE / 'estado'; ARQ = E / 'resumo_hora.json'; LOG = E / 'olx.log'
S = o.ler(ARQ, {})
if TESTE:
    S = {'t': T0 - 36000, 'avisos': [], 'log': max(0, LOG.stat().st_size - 60000), 'notes': []}
elif not S:
    S = {'t': T0 - 3600, 'avisos': list(o.ler(E / 'avisos.json', {})), 'log': LOG.stat().st_size, 'notes': []}
buscas = {b['id']: b for b in o.ler(o.BUSCAS, [])}
print('AGORA', time.strftime('%d/%m %H:%M'), '| desde', time.strftime('%d/%m %H:%M', time.localtime(S['t'])))
rev = o.ler(E / 'vigia_revenda.json', {})
print('VIGIAS PS4', buscas[1].get('ultima'), buscas[1].get('erro') or 'ok', '| PS5', (buscas.get(4) or {}).get('ultima'), (buscas.get(4) or {}).get('erro') or 'ok', '|', *(f"{p} {rev.get(p, {}).get('ultima')} {rev.get(p, {}).get('erro') or 'ok'} |" for p in ('note', 'iphone')))

av = o.ler(E / 'avisos.json', {})
novos = {k: v for k, v in av.items() if k not in S['avisos']}
print('\n== AVISOS NOVOS', len(novos))
for v in list(novos.values())[-20:]:
    linha = f"- {v.get('quando')} | {v.get('nome')} | {v.get('titulo')} | {v.get('preco')} | {v.get('resumo') or ''} | alerta: {v.get('alerta') or ''}"
    try:
        det = o.detalhe(v['url'], r.CEP)
        linha += f" | frete {det.get('frete')} | {'com entrega' if det['entrega'] else 'SEM ENTREGA'} | {re.sub(chr(10), ' ', det['descricao'])[:300]}"
    except Exception as e:
        linha += f' | não abriu: {str(e)[:40]}'
    print(linha + '\n  ' + str(v.get('url')))

tam = LOG.stat().st_size
with open(LOG, 'rb') as f:
    f.seek(S['log'] if S['log'] <= tam else 0)
    texto = f.read().decode('utf-8', 'replace')
print('\n== CHAT DO ROBÔ')
conv = o.ler(E / 'conversas.json', {})
for l in [l for l in texto.splitlines() if re.match(r'\d\d/\d\d [\d:]+ chat', l) and 'chat IA' not in l and 'chat ler' not in l and not re.search(r'chat \d{1,2}:', l)][-20:]:
    m = re.search(r'\b(\d{10})\b', l)
    print('-', l[:600], '|', (conv.get(m.group(1)) or {}).get('titulo') if m else '', f'| https://chat.olx.com.br/?list-id={m.group(1)}' if m else '')
print('decidir:', [(k, v.get('titulo')) for k, v in conv.items() if v.get('status') == 'decidir'], '| meta alcançada:', [(k, v.get('titulo')) for k, v in conv.items() if v.get('status') == 'pronto' and v.get('quieto')],
      '| PS4 na fila:', len(o.ler(E / 'fila_chat.json', [])))

print('\n== PEDIDOS DE ENTREGA (botão Solicitar)')
ped = o.ler(E / 'pedidos_entrega.json', {}).get('pedidos', {})
for k, p in ped.items():
    if max(p.get('quando', 0), p.get('mudou', 0)) > S['t']:
        print('-', p['status'], '|', p['perfil'], '|', p['x']['subject'], '|', p['x']['priceValue'], '| total estimado', p['total_estimado'], '|', p.get('resumo'), '\n  ' + p['x']['url'])
print('na fila', sum(p['status'] == 'fila' for p in ped.values()), '| esperando vendedor', sum(p['status'] == 'pedido' for p in ped.values()))

print('\n== NOTEBOOKS QUE A FOTO APROVA (o vigia pode ter pulado)')
A = {}
try:
    for pg in range(1, 5):
        l = o.baixar_anuncios(f"{w.URL['note']}&sf=1&ps=100&pe=350&o={pg}")
        A.update({str(a['listId']): a for a in l if o.preco(a) and (a.get('date') or 0) > S['t'] - 10800})
        if len(l) < 40 or max(a.get('date') or 0 for a in l) < S['t'] - 10800:
            break
        time.sleep(1)
except Exception as e:
    print('OLX falhou:', str(e)[:80])
RUIM = re.compile(r'n[ãa]o (est[áa] |esta )?(lig|d[áa] (v[íi]deo|imagem))|tela (quebrad|trincad)|placa queimad|teclado n[ãa]o func|falta(ndo)? tecla|sem tela|sucata|com defeito', re.I)


def ve(a):
    if time.time() - T0 > 90:
        return a, None, 'tempo'
    try:
        det = o.detalhe(a['url'], r.CEP)
        t = round(o.total(o.preco(a), det))
        tx = a['subject'] + ' ' + det['descricao']
        if not det['entrega'] or t > 350 or RUIM.search(tx) or 'defeito' in str(det['props'].get('Condição')).lower() or not w.CPU_BOA.search(tx + ' ' + ' '.join(map(str, det['props'].values()))):
            return a, None, ''
        v = {'fotos': det['fotos'], 'classe': '', 'cpu': None}
        ok = w.confere_note(v)
        return a, (t, det, v) if ok else None, ''
    except Exception as e:
        return a, None, str(e)[:40]


cand = [a for k, a in A.items() if k not in S['notes'] and not r.LIXO.search(a.get('subject') or '')]
feitos = []
with ThreadPoolExecutor(4) as ex:
    for a, x, erro in ex.map(ve, cand):
        if erro:
            print('- não li', a['listId'], erro)
            continue
        feitos.append(str(a['listId']))
        if x:
            t, det, v = x
            print(f"- total {t} (item {o.preco(a)} + frete {det.get('frete')}) | {a['subject']} | {a.get('location')} | {v.get('foto_obs')} | {re.sub(chr(10), ' ', det['descricao'])[:300]}\n  {a['url']}")
print('olhados', len(cand))
if not TESTE:
    o.gravar(ARQ, {'t': T0, 'avisos': list(av), 'log': tam, 'notes': (S['notes'] + feitos)[-2000:]})
print(f'FIM_RESUMO {time.time() - T0:.0f}s')