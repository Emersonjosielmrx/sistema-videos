# -*- coding: utf-8 -*-
"""Gera teste.sql: aplica o schema e testa as regras dentro de uma transação com ROLLBACK (não muda nada no banco)."""
from pathlib import Path

A = Path(__file__).parent
SQL = (A / "schema.sql").read_text(encoding="utf-8")


def dv(b, n=2):
    for _ in range(n):
        m = len(b)
        s = sum((ord(c) - 48) * (((m - 1 - i) % 8) + 2) for i, c in enumerate(b)) % 11
        b += str(0 if s < 2 else 11 - s)
    return b


E, C, S = dv("112223330001"), dv("445556660001"), dv("778889990001")


def chave(num, mod="55", emi=E):
    return dv(f"352612{emi}{mod}001{num:09d}1{num:08d}"[:43], 1)


def nfe(num, crt="3", data="2026-12-10T10:00:00-03:00", v=1000, ibs=1, cbs=9, cst="000", grupo=True, mod="55", prot="100", emi=E, dest=C, ch=None, amb=1, fin=1):
    k = ch or chave(num, mod, emi)
    g = f"<IBSCBS><CST>{cst}</CST><cClassTrib>000001</cClassTrib><gIBSCBS><vBC>{v}</vBC><gIBSUF><pIBSUF>0.1</pIBSUF></gIBSUF><gIBSMun><pIBSMun>0</pIBSMun></gIBSMun><gCBS><pCBS>0.9</pCBS></gCBS></gIBSCBS></IBSCBS>" if grupo else ""
    t = f"<IBSCBSTot><gIBS><vIBS>{ibs}</vIBS></gIBS><gCBS><vCBS>{cbs}</vCBS></gCBS></IBSCBSTot>" if grupo else ""
    p = f"<protNFe><infProt><cStat>{prot}</cStat></infProt></protNFe>" if prot else ""
    d = f"<dest><CNPJ>{dest}</CNPJ><xNome>Compra &amp; Cia</xNome></dest>" if dest else ""
    return (f'<?xml version="1.0" encoding="UTF-8"?><nfeProc xmlns="http://www.portalfiscal.inf.br/nfe"><NFe><infNFe Id="NFe{k}"><ide><mod>{mod}</mod><serie>1</serie><nNF>{num}</nNF><dhEmi>{data}</dhEmi><tpNF>1</tpNF><tpAmb>{amb}</tpAmb><finNFe>{fin}</finNFe></ide>'
            f'<emit><CNPJ>{emi}</CNPJ><xNome>Vende SA</xNome><CRT>{crt}</CRT></emit>{d}<det nItem="1"><imposto>{g}</imposto></det><total><ICMSTot><vNF>{v}</vNF></ICMSTot>{t}</total></infNFe></NFe>{p}</nfeProc>')


CTE = (f'<cteProc xmlns="http://www.portalfiscal.inf.br/cte"><CTe><infCte Id="CTe{chave(77, "57", S)}"><ide><mod>57</mod><serie>1</serie><nCT>77</nCT><dhEmi>2026-12-05T08:00:00-03:00</dhEmi><tpAmb>1</tpAmb><toma3><toma>3</toma></toma3></ide>'
       f'<emit><CNPJ>{S}</CNPJ><xNome>Frete</xNome><CRT>3</CRT></emit><rem><CNPJ>{E}</CNPJ></rem><dest><CNPJ>{C}</CNPJ></dest><vPrest><vTPrest>500</vTPrest></vPrest><imp><IBSCBS><CST>000</CST><gIBSCBS><vBC>500</vBC><vIBS>0.50</vIBS><gCBS><vCBS>4.50</vCBS></gCBS></gIBSCBS></IBSCBS></imp></infCte></CTe><protCTe><infProt><cStat>100</cStat></infProt></protCTe></cteProc>')
NFSE = (f'<NFSe xmlns="http://www.sped.fazenda.gov.br/nfse"><infNFSe Id="NFS{"1" * 50}"><nNFSe>9</nNFSe><cStat>100</cStat><emit><CNPJ>{E}</CNPJ><xNome>Vende SA</xNome></emit><IBSCBS><totCIBS><gIBS><vIBSTot>0.30</vIBSTot></gIBS><gCBS><vCBS>2.70</vCBS></gCBS></totCIBS></IBSCBS>'
        f'<DPS><infDPS><tpAmb>1</tpAmb><dhEmi>2026-12-06T08:00:00-03:00</dhEmi><serie>1</serie><prest><CNPJ>{E}</CNPJ><regTrib><opSimpNac>1</opSimpNac></regTrib></prest><toma><CNPJ>{C}</CNPJ></toma><valores><vServPrest><vServ>300</vServ></vServPrest></valores></infDPS></DPS></infNFSe></NFSe>')


def canc(k, st="135"):
    return f'<procEventoNFe xmlns="http://www.portalfiscal.inf.br/nfe"><evento><infEvento><chNFe>{k}</chNFe><tpEvento>110111</tpEvento></infEvento></evento><retEvento><infEvento><cStat>{st}</cStat><chNFe>{k}</chNFe></infEvento></retEvento></procEventoNFe>'


Q = lambda s: "'" + s.replace("'", "''") + "'"  # noqa: E731
L = []


def nota(nome, xml, sit, mot=None):
    L.append(f"r := af_api(jsonb_build_object('acao','receber_nota','token',t,'xml',{Q(xml)}));")
    L.append(f"IF r->'documentos'->0->>'status' IS DISTINCT FROM {Q(sit)} OR coalesce(r->'documentos'->0->>'motivo','') !~ {Q(mot or '^$')} THEN RAISE EXCEPTION 'FALHOU {nome}: %', r; END IF;")


def acao(nome, dados, cond, tok=True):
    L.append(f"r := af_api(jsonb_build_object({dados}{chr(44) + Q('token') + ',t' if tok else ''}));")
    L.append(f"IF NOT coalesce({cond}, false) THEN RAISE EXCEPTION 'FALHOU {nome}: %', r; END IF;")


OK = "(r->>'ok')::boolean"
NAO = "NOT (r->>'ok')::boolean"
acao("conta", "'acao','criar_conta','nome','Teste','email','t@teste.local','senha','segredo12'", OK, False)
L.append("t := r->>'token'; api := r->>'api_token';")
for cn, no, reg in ((E, "Vende", "presumido"), (C, "Compra", "real"), (S, "Simples SA", "simples")):
    acao("cliente " + no, f"'acao','cadastrar_cliente','cnpj','{cn}','razao_social','{no}','regime','{reg}'", OK)
nota("normal", nfe(1), "recebido")
nota("sem grupo", nfe(2, grupo=False), "suspeita", "sem o grupo")
nota("sem destaque", nfe(3, ibs=0, cbs=0), "suspeita", "sem destaque de IBS; sem destaque de CBS")
nota("aliquota zero", nfe(4, ibs=0, cbs=0, cst="200"), "recebido")
nota("valor baixo", nfe(5, v=4, ibs=0, cbs=0.04), "recebido")
nota("acima do teto", nfe(6, cbs=90), "suspeita", "acima")
nota("teste", nfe(7, amb=2), "suspeita", "homologação")
nota("sem protocolo", nfe(8, prot=""), "suspeita", "protocolo")
nota("chave errada", nfe(9, ch=chave(9)[:43] + str((int(chave(9)[43]) + 1) % 10)), "suspeita", "dígito")
nota("numero repetido", nfe(1, ch=chave(10)), "suspeita", "mesmo número")
nota("simples dez/26", nfe(20, crt="1", grupo=False, emi=S), "recebido")
nota("simples jan/27", nfe(21, crt="1", grupo=False, emi=S, data="2027-01-15T10:00:00-03:00"), "suspeita", "^data de emissão no futuro$")
nota("simples mar/27", nfe(22, crt="1", grupo=False, emi=S, data="2027-03-02T10:00:00-03:00"), "suspeita", "sem o grupo")
nota("mei mar/27", nfe(23, crt="4", grupo=False, emi=S, data="2027-03-02T10:00:00-03:00"), "suspeita", "^data de emissão no futuro$")
nota("normal jan/27", nfe(24, data="2027-01-05T10:00:00-03:00", ibs=1, cbs=104), "suspeita", "^data de emissão no futuro$")
nota("cte", CTE, "recebido")
nota("nfse", NFSE, "recebido")
acao("cte do tomador", f"'acao','listar','oque','notas','periodo','2026-12','cnpj','{C}','busca','frete'", "jsonb_array_length(r->'notas') = 1 AND (r->'notas'->0->>'tipo') = 'entrada' AND (r->'notas'->0->>'cbs_valor')::numeric = 4.5")
acao("rejeitada", f"'acao','receber_nota','xml',{Q(nfe(30, prot='539'))}", NAO)
acao("& no nome", "'acao','listar','oque','notas','periodo','2026-12','busca','Compra & Cia'", "jsonb_array_length(r->'notas') > 0")
acao("cancelar sem confirmação", f"'acao','receber_nota','xml',{Q(canc(chave(1), '999'))}", NAO)
acao("cancelar", f"'acao','receber_nota','xml',{Q(canc(chave(1)))}", OK + " AND (r->>'notas_canceladas')::int = 2")
acao("cancelar antes", f"'acao','receber_nota','xml',{Q(canc(chave(40)))}", OK)
nota("nota chega cancelada", nfe(40), "cancelada")
nota("reenvio segue cancelada", nfe(1), "cancelada", "cancelada")
acao("lista suspeitas", f"'acao','listar','oque','notas','periodo','2026-12','cnpj','{E}','status','suspeita'", "jsonb_array_length(r->'notas') = 7")
L.append("i := (r->'notas'->0->>'id')::int;")
acao("ia explica", "'acao','explicar_nota','id',i", "(r->>'ia')::boolean AND r->'contexto'->>'motivo' <> '' AND r::text !~ '[0-9]{14}'")
acao("ia pergunta", "'acao','perguntar','periodo','2026-12','pergunta','o que revisar?'", "(r->'contexto'->>'para_revisar')::int > 0 AND r::text !~ '[0-9]{14}'")
acao("ia sem acesso", "'acao','perguntar','token','x','pergunta','o que revisar?'", NAO, False)
acao("ia vazia", "'acao','perguntar','pergunta',''", NAO)
acao("revisar", "'acao','nota_revisar','id',i,'texto','conferi'", OK)
acao("monitor", "'acao','monitorar'", OK + " AND jsonb_array_length(r->'alertas_novos') > 0")
acao("monitor não repete", "'acao','monitorar'", "r->'alertas_novos' = '[]'")
acao("detalhe revisada", "'acao','nota_detalhe','id',i", "r->'nota'->>'status' = 'revisada'")
acao("reabrir", "'acao','nota_reabrir','id',i", OK)
acao("excluir nota", "'acao','nota_excluir','id',i", OK)
acao("link", f"'acao','link_envio','cnpj','{E}'", OK)
L.append("lk := r->>'link';")
acao("envio info", "'acao','envio_info','link',lk", "r->>'cliente' = 'Vende'", False)
acao("envio nota", f"'acao','envio_nota','link',lk,'xml',{Q(nfe(50))}", "r = '{\"ok\":true}'", False)
acao("envio repetido", f"'acao','envio_nota','link',lk,'xml',{Q(nfe(50, cbs=1))}", "(r->>'ja_recebida')::boolean", False)
acao("envio de outro", f"'acao','envio_nota','link',lk,'xml',{Q(nfe(51, emi=S, dest=None))}", NAO, False)
acao("envio cancelamento", f"'acao','envio_nota','link',lk,'xml',{Q(canc(chave(50)))}", NAO, False)
acao("lote", f"'acao','receber_lote','xmls',jsonb_build_array({Q(nfe(80))},'<a/>',{Q(nfe(81))})", OK + " AND (r->'itens'->0->>'ok')::boolean AND NOT (r->'itens'->1->>'ok')::boolean AND (r->'itens'->2->>'ok')::boolean")
acao("lote pelo link", f"'acao','envio_lote','link',lk,'xmls',jsonb_build_array({Q(nfe(82))},{Q(nfe(83, emi=S, dest=None))})", "(r->'itens'->0->>'ok')::boolean AND NOT (r->'itens'->1->>'ok')::boolean", False)
acao("lote sem acesso", f"'acao','receber_lote','token','x','xmls',jsonb_build_array({Q(nfe(84))})", NAO, False)
acao("link não lista", "'acao','listar','token',lk", NAO, False)
acao("exemplo", "'acao','preencher_exemplo'", OK)
acao("painel do exemplo", "'acao','listar','oque','painel'", "(r->'resumo'->>'divergencias_abertas')::int = 3 AND r->'divergencias' @> '[{\"suspeitas\":\"102\"}]' AND r->'divergencias' @> '[{\"suspeitas\":\"302\"}]' AND jsonb_array_length(r->'meses') = 6")
acao("limpar exemplo", "'acao','limpar_exemplo'", OK)
acao("limpou", "'acao','listar','oque','painel'", "(r->'resumo'->>'clientes')::int = 3")
acao("simulador", f"'acao','simular_regime','cnpj','{E}','anexo','III','faturamento',1000000,'folha',200000", OK + " AND (r->'regular'->>'irpj')::numeric = 56000 AND (r->'regular'->>'csll')::numeric = 28800 AND (r->'simples'->>'das')::numeric = 124360")
acao("simulador 10 mi", f"'acao','simular_regime','cnpj','{E}','anexo','III','faturamento',10000000,'folha',0", "(r->'regular'->>'irpj')::numeric = 856000 AND r->>'simples' IS NULL")
acao("relatório", "'acao','gerar_relatorio','periodo','2026-12'", "jsonb_array_length(r->'relatorios') = 3")
acao("senha errada", "'acao','trocar_senha','atual','x','senha','novasenha1'", NAO)
acao("senha", "'acao','trocar_senha','atual','segredo12','senha','novasenha1'", OK)
acao("login novo", "'acao','login','email','t@teste.local','senha','novasenha1'", OK, False)
acao("token de integração", "'acao','listar','oque','painel','token',api", OK, False)
L.append("r := af_rotina(); IF NOT (r->>'ok')::boolean THEN RAISE EXCEPTION 'FALHOU rotina: %', r; END IF;")
acao("excluir cliente com notas", f"'acao','excluir_cliente','cnpj','{E}'", NAO + " AND (r->>'notas')::int > 0")
acao("excluir tudo", f"'acao','excluir_cliente','cnpj','{E}','apagar_tudo',true", OK)

if __name__ == "__main__":
    corpo = "\n  ".join(L)
    (A / "teste.sql").write_text(
        "BEGIN;\nSET LOCAL ROLE aulas;\n" + SQL + "\nDO $t$ DECLARE r jsonb; t text; api text; lk text; i int;\nBEGIN\n  " + corpo +
        f"\n  RAISE NOTICE 'TUDO OK ({len([x for x in L if x.startswith('IF')])} testes)';\nEND $t$;\nROLLBACK;\n", encoding="utf-8", newline="\n")
    print("teste.sql gerado")
