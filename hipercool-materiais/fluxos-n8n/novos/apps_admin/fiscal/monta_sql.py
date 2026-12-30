# -*- coding: utf-8 -*-
"""Monta schema.sql do Assistente Fiscal v2 a partir do SQL original (original.sql) + blocos novos."""
from pathlib import Path

A = Path(__file__).parent
L = (A / "original.sql").read_text(encoding="utf-8").split("\n")


def fatia(ini, fim):
    return "\n".join(L[ini - 1:fim]) + "\n"


def troca(t, a, b, vezes=1):
    assert t.count(a) == vezes, (t.count(a), a[:90])
    return t.replace(a, b)


TABELAS = r"""
-- ── v2: XML de NF-e, NFC-e, NFS-e nacional e CT-e, cancelamento, revisão, link do cliente, dados de exemplo ──
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS finalidade TEXT;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS csts TEXT;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS tem_grupo BOOLEAN;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS maior_base NUMERIC(18,2);
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS autorizada BOOLEAN;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS homologacao BOOLEAN;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS nome_emitente TEXT;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS nome_destinatario TEXT;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS revisao TEXT;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS revisado_em TIMESTAMPTZ;
ALTER TABLE af_documentos ADD COLUMN IF NOT EXISTS origem TEXT;
ALTER TABLE af_clientes   ADD COLUMN IF NOT EXISTS envio_token TEXT;
ALTER TABLE af_clientes   ADD COLUMN IF NOT EXISTS exemplo BOOLEAN NOT NULL DEFAULT false;
CREATE UNIQUE INDEX IF NOT EXISTS af_clientes_envio ON af_clientes (envio_token);
CREATE INDEX IF NOT EXISTS af_documentos_mes ON af_documentos (escritorio_id, data_emissao);
CREATE TABLE IF NOT EXISTS af_cancelamentos (
  escritorio_id INTEGER NOT NULL REFERENCES af_escritorios(id), chave TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (escritorio_id, chave)
);

CREATE OR REPLACE FUNCTION af_brl(v numeric) RETURNS text LANGUAGE sql IMMUTABLE AS
$$ SELECT 'R$ ' || translate(to_char(v, 'FM999,999,999,990.00'), ',.', '.,') $$;
-- um valor de texto do XML (sem se importar com o prefixo da tag)
CREATE OR REPLACE FUNCTION af_x(x xml, q text) RETURNS text LANGUAGE sql IMMUTABLE AS
$$ SELECT nullif(replace(replace(replace(trim((xpath(q, x))[1]::text), '&lt;', '<'), '&gt;', '>'), '&amp;', '&'), '') $$;
-- dígitos verificadores do CNPJ (número ou letra)
CREATE OR REPLACE FUNCTION af_dv(b text) RETURNS text LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE n int; m int; i int;
BEGIN
  FOR m IN 12..13 LOOP
    n := 0;
    FOR i IN 1..m LOOP n := n + (ascii(substr(b,i,1)) - 48) * (((m - i) % 8) + 2); END LOOP;
    n := n % 11; b := b || CASE WHEN n < 2 THEN 0 ELSE 11 - n END;
  END LOOP;
  RETURN b;
END $$;
-- dígito verificador da chave de 44 posições
CREATE OR REPLACE FUNCTION af_chave_ok(k text) RETURNS boolean LANGUAGE plpgsql IMMUTABLE AS $$
DECLARE n int := 0; i int;
BEGIN
  IF k !~ '^[0-9A-Z]{43}[0-9]$' THEN RETURN true; END IF;
  FOR i IN 1..43 LOOP n := n + (ascii(substr(k,i,1)) - 48) * (((43 - i) % 8) + 2); END LOOP;
  n := n % 11;
  RETURN right(k,1)::int = CASE WHEN n < 2 THEN 0 ELSE 11 - n END;
END $$;
"""

ACESSO = r"""
  -- várias notas numa chamada só; cada uma entra ou falha sozinha
  IF a IN ('receber_lote','envio_lote') THEN
    IF jsonb_typeof(p->'xmls') IS DISTINCT FROM 'array' OR jsonb_array_length(p->'xmls') NOT BETWEEN 1 AND 50 THEN
      RETURN jsonb_build_object('ok',false,'erro','Mande de 1 a 50 arquivos por vez.'); END IF;
    FOR v_t IN SELECT value FROM jsonb_array_elements_text(p->'xmls') WITH ORDINALITY ORDER BY ordinality LOOP
      BEGIN
        r := af_api(jsonb_build_object('acao', CASE a WHEN 'envio_lote' THEN 'envio_nota' ELSE 'receber_nota' END, 'token',p->>'token','link',p->>'link','ip',v_ip,'xml',v_t));
      EXCEPTION WHEN OTHERS THEN r := jsonb_build_object('ok',false,'erro','Não consegui ler esta nota.'); END;
      IF r ? 'sair' THEN RETURN r; END IF;
      v_itens := v_itens || jsonb_build_array(r);
    END LOOP;
    RETURN jsonb_build_object('ok',true,'itens',v_itens);
  END IF;
  -- link de envio do cliente: só entrega XML, não lê nada do escritório
  IF a IN ('envio_info','envio_nota') THEN
    SELECT * INTO c FROM af_clientes WHERE envio_token = p->>'link' AND length(p->>'link') >= 32;
    IF c.id IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','Este link não vale mais. Peça um novo ao seu contador.'); END IF;
    SELECT * INTO e FROM af_escritorios WHERE id = c.escritorio_id;
    IF a = 'envio_info' THEN RETURN jsonb_build_object('ok',true,'escritorio',e.nome,'cliente',c.razao_social); END IF;
    IF coalesce(p->>'xml','') = '' THEN RETURN jsonb_build_object('ok',false,'erro','Envie o arquivo XML da nota.'); END IF;
    SELECT count(*) INTO n FROM af_tentativas WHERE chave = '<SEGREDO_REMOVIDO>'||c.id AND created_at > now() - interval '1 hour';
    IF n >= 2000 THEN RETURN jsonb_build_object('ok',false,'erro','Muitos envios seguidos. Tente em 1 hora.'); END IF;
    INSERT INTO af_tentativas (chave) VALUES ('envio:'||c.id);
    v_esc := e.id; v_pub := true; v_so := c.cnpj; a := 'receber_nota';
    p := jsonb_build_object('xml', p->>'xml');
  ELSE
"""

CONTA = r"""
  IF a = 'salvar_conta' THEN
    IF length(trim(coalesce(p->>'nome',''))) < 2 THEN RETURN jsonb_build_object('ok',false,'erro','Informe o nome do escritório.'); END IF;
    UPDATE af_escritorios SET nome = left(trim(p->>'nome'),80), responsavel = left(p->>'responsavel',80), whatsapp = regexp_replace(coalesce(p->>'whatsapp',''),'\D','','g') WHERE id = v_esc;
    RETURN jsonb_build_object('ok',true);
  END IF;
  IF a = 'trocar_senha' THEN
    SELECT count(*) INTO n FROM af_tentativas WHERE chave = '<SEGREDO_REMOVIDO>'||v_esc AND created_at > now() - interval '15 minutes';
    IF n >= 8 THEN RETURN jsonb_build_object('ok',false,'erro','Muitas tentativas. Espere 15 minutos.'); END IF;
    IF crypt(coalesce(p->>'atual',''), e.senha_hash) <> e.senha_hash THEN
      INSERT INTO af_tentativas (chave) VALUES ('senha:'||v_esc);
      RETURN jsonb_build_object('ok',false,'erro','A senha atual não confere.'); END IF;
    IF length(coalesce(p->>'senha','')) < 8 THEN RETURN jsonb_build_object('ok',false,'erro','A senha nova precisa de pelo menos 8 caracteres.'); END IF;
    UPDATE af_escritorios SET senha_hash = crypt(p->>'senha', gen_salt('bf',10)) WHERE id = v_esc;
    DELETE FROM af_sessoes WHERE escritorio_id = v_esc AND sessao_hash <> v_chv;  -- derruba os outros aparelhos
    RETURN jsonb_build_object('ok',true);
  END IF;
  END IF;  -- fim do acesso com login
"""

CLIENTES = r"""
  IF a = 'link_envio' THEN
    UPDATE af_clientes SET envio_token = CASE WHEN envio_token IS NULL OR (p->>'trocar')::boolean THEN encode(gen_random_bytes(20),'hex') ELSE envio_token END
     WHERE escritorio_id = v_esc AND cnpj = v_cnpj RETURNING envio_token INTO v_t;
    IF v_t IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','Cliente não cadastrado.'); END IF;
    RETURN jsonb_build_object('ok',true,'link',v_t);
  END IF;

  IF a = 'excluir_cliente' OR a = 'limpar_exemplo' THEN
    IF a = 'excluir_cliente' THEN
      IF NOT EXISTS (SELECT 1 FROM af_clientes WHERE escritorio_id = v_esc AND cnpj = v_cnpj) THEN RETURN jsonb_build_object('ok',false,'erro','Cliente não cadastrado.'); END IF;
      SELECT count(*) INTO n FROM af_documentos WHERE escritorio_id = v_esc AND cliente_cnpj = v_cnpj;
      IF n > 0 AND NOT coalesce((p->>'apagar_tudo')::boolean,false) THEN
        RETURN jsonb_build_object('ok',false,'notas',n,'erro','Este cliente tem '||n||' nota(s). Confirme para apagar tudo dele.'); END IF;
    END IF;
    FOR c IN SELECT * FROM af_clientes WHERE escritorio_id = v_esc AND CASE WHEN a = 'limpar_exemplo' THEN exemplo ELSE cnpj = v_cnpj END LOOP
      DELETE FROM af_documentos   WHERE escritorio_id = v_esc AND cliente_cnpj = c.cnpj;
      DELETE FROM af_apuracoes    WHERE escritorio_id = v_esc AND cnpj = c.cnpj;
      DELETE FROM af_divergencias WHERE escritorio_id = v_esc AND cnpj = c.cnpj;
      DELETE FROM af_relatorios   WHERE escritorio_id = v_esc AND cnpj = c.cnpj;
      DELETE FROM af_simulacoes   WHERE escritorio_id = v_esc AND cnpj = c.cnpj;
      DELETE FROM af_alertas      WHERE escritorio_id = v_esc AND cnpj = c.cnpj;
      DELETE FROM af_clientes     WHERE id = c.id;
    END LOOP;
    RETURN jsonb_build_object('ok',true);
  END IF;

  -- dados de mentira para conhecer o sistema: passam pelas mesmas regras das notas reais
  IF a = 'preencher_exemplo' THEN
    v_t := af_dv('999999010001'); v_s := af_dv('999999020001'); v_rec := af_dv('999999030001');
    IF EXISTS (SELECT 1 FROM af_clientes WHERE escritorio_id = v_esc AND cnpj IN (v_t, v_s, v_rec)) THEN RETURN jsonb_build_object('ok',false,'erro','O exemplo já está na sua conta.'); END IF;
    INSERT INTO af_clientes (escritorio_id, cnpj, razao_social, regime, exemplo) VALUES
      (v_esc, v_t, 'Exemplo Mercado Bom Preço', 'presumido', true), (v_esc, v_s, 'Exemplo Padaria da Praça', 'simples', true), (v_esc, v_rec, 'Exemplo Metalúrgica Forte', 'real', true);
    FOR rec IN SELECT * FROM (VALUES
        ('101',v_t,v_rec,18500.00,18.50,166.50,'3','55',1), ('102',v_t,v_s,4200.00,4.20,37.80,'3','55',2), ('103',v_t,NULL,980.00,0,0,'3','65',3),
        ('301',v_rec,v_t,32000.00,32.00,288.00,'3','55',4), ('302',v_rec,v_t,15000.00,15.00,1350.00,'3','55',5), ('303',v_rec,NULL,7600.00,7.60,68.40,'3','55',6),
        ('201',v_s,NULL,310.00,0,0,'1','65',7)) t(num,emi,des,val,ibs,cbs,crt,md,seq) LOOP
      r := af_api(jsonb_build_object('acao','receber_nota','token',p->>'token','numero',rec.num,'serie','1','modelo',rec.md,'crt',rec.crt,'cnpj_emitente',rec.emi,
        'cnpj_destinatario',rec.des,'valor_total',rec.val,'ibs_valor',rec.ibs,'cbs_valor',rec.cbs,'data_emissao',(date_trunc('month',now()) + make_interval(mins => rec.seq))::text));
      IF NOT (r->>'ok')::boolean THEN RETURN r; END IF;
    END LOOP;
    PERFORM af_api(jsonb_build_object('acao','registrar_apuracao','token',p->>'token','cnpj',v_t,'debito',185.00,'credito',320.00));
    PERFORM af_api(jsonb_build_object('acao','conferir_apuracao','token',p->>'token','cnpj',v_t));
    RETURN jsonb_build_object('ok',true,'clientes',3);
  END IF;
"""

NOTA = r"""
  ---------------------------------------------------------------- notas
  IF a = 'receber_nota' THEN
    v_xml := coalesce(p->>'xml','');
    IF v_xml <> '' THEN
      IF v_xml ~* '<!DOCTYPE' THEN RETURN jsonb_build_object('ok',false,'erro','XML não aceito.'); END IF;
      BEGIN
        x := xmlparse(document regexp_replace(v_xml, '^\s*(\uFEFF)?\s*(<\?xml[^>]*\?>)?\s*', ''));
      EXCEPTION WHEN OTHERS THEN RETURN jsonb_build_object('ok',false,'erro','XML inválido ou incompleto.'); END;

      -- evento de cancelamento (NF-e, CT-e e NFS-e)
      v_t := coalesce(af_x(x,'string(//*[local-name()="infEvento"]/*[local-name()="chNFe" or local-name()="chCTe"])'), af_x(x,'string(//*[local-name()="infPedReg"]/*[local-name()="chNFSe"])'));
      IF v_t IS NOT NULL THEN
        IF v_pub THEN RETURN jsonb_build_object('ok',false,'erro','Isto é um cancelamento. Mande direto para o seu contador.'); END IF;
        IF coalesce(af_x(x,'string((//*[local-name()="tpEvento"])[1])'),'') NOT IN ('110111','110112') AND NOT (xpath('boolean(//*[local-name()="e101101" or local-name()="e105102"])', x))[1]::text::boolean THEN
          RETURN jsonb_build_object('ok',false,'erro','Este evento não é de cancelamento. Nada mudou.'); END IF;
        IF af_x(x,'string(//*[local-name()="infEvento"]/*[local-name()="chNFSe"])') IS NULL AND (xpath('boolean(//*[local-name()="infEvento"]/*[local-name()="chNFe" or local-name()="chCTe"])', x))[1]::text::boolean
           AND coalesce(af_x(x,'string(//*[local-name()="retEvento" or local-name()="retEventoCTe"]//*[local-name()="cStat"])'),'') NOT IN ('135','136','155') THEN
          RETURN jsonb_build_object('ok',false,'erro','O cancelamento está sem a confirmação da SEFAZ.'); END IF;
        INSERT INTO af_cancelamentos VALUES (v_esc, v_t) ON CONFLICT DO NOTHING;
        UPDATE af_documentos SET status = 'cancelada', motivo = 'cancelada na SEFAZ', updated_at = now() WHERE escritorio_id = v_esc AND chave_nfe = v_t;
        GET DIAGNOSTICS n = ROW_COUNT;
        RETURN jsonb_build_object('ok',true,'cancelamento',true,'chave_nfe',v_t,'documentos','[]'::jsonb,'notas_canceladas',n);
      END IF;

      v_doc := CASE WHEN (xpath('boolean(//*[local-name()="infNFe"])', x))[1]::text::boolean THEN 'nfe'
                    WHEN (xpath('boolean(//*[local-name()="infCte"])', x))[1]::text::boolean THEN 'cte'
                    WHEN (xpath('boolean(//*[local-name()="infNFSe"])', x))[1]::text::boolean THEN 'nfse' END;
      IF v_doc IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','XML não reconhecido. Aceita NF-e, NFC-e, CT-e, NFS-e nacional e cancelamento.'); END IF;
      IF v_doc = 'cte' THEN  -- quem toma o frete é quem tem o crédito
        v_s := af_x(x,'string(//*[local-name()="ide"]/*[starts-with(local-name(),"toma")]/*[local-name()="toma"])');
        v_s := CASE v_s WHEN '0' THEN 'rem' WHEN '1' THEN 'exped' WHEN '2' THEN 'receb' WHEN '3' THEN 'dest' WHEN '4' THEN 'toma4' ELSE 'toma' END;
      END IF;
      SELECT jsonb_object_agg(t.k, af_x(x, t.q)) INTO d FROM (VALUES
        ('nfe','chave_nfe',        'string(//*[local-name()="infNFe"]/@Id)'),
        ('nfe','modelo',           'string(//*[local-name()="ide"]/*[local-name()="mod"])'),
        ('nfe','tp',               'string(//*[local-name()="ide"]/*[local-name()="tpNF"])'),
        ('nfe','finalidade',       'string(//*[local-name()="ide"]/*[local-name()="finNFe"])'),
        ('nfe','numero',           'string(//*[local-name()="ide"]/*[local-name()="nNF"])'),
        ('nfe','serie',            'string(//*[local-name()="ide"]/*[local-name()="serie"])'),
        ('nfe','data_emissao',     'string(//*[local-name()="ide"]/*[local-name()="dhEmi"])'),
        ('nfe','cnpj_emitente',    'string(//*[local-name()="emit"]/*[local-name()="CNPJ"])'),
        ('nfe','crt',              'string(//*[local-name()="emit"]/*[local-name()="CRT"])'),
        ('nfe','cnpj_destinatario','string(//*[local-name()="dest"]/*[local-name()="CNPJ"])'),
        ('nfe','nome_emitente',    'string(//*[local-name()="emit"]/*[local-name()="xNome"])'),
        ('nfe','nome_destinatario','string(//*[local-name()="dest"]/*[local-name()="xNome"])'),
        ('nfe','valor_total',      'string(//*[local-name()="ICMSTot"]/*[local-name()="vNF"])'),
        ('nfe','ibs_valor',        'string(//*[local-name()="IBSCBSTot"]/*[local-name()="gIBS"]/*[local-name()="vIBS"])'),
        ('nfe','cbs_valor',        'string(//*[local-name()="IBSCBSTot"]/*[local-name()="gCBS"]/*[local-name()="vCBS"])'),
        ('nfe','is_valor',         'string(//*[local-name()="ISTot"]/*[local-name()="vIS"])'),
        ('nfe','prot',             'string(//*[local-name()="protNFe"]//*[local-name()="cStat"])'),
        ('cte','chave_nfe',        'string(//*[local-name()="infCte"]/@Id)'),
        ('cte','modelo',           'string(//*[local-name()="ide"]/*[local-name()="mod"])'),
        ('cte','numero',           'string(//*[local-name()="ide"]/*[local-name()="nCT"])'),
        ('cte','serie',            'string(//*[local-name()="ide"]/*[local-name()="serie"])'),
        ('cte','data_emissao',     'string(//*[local-name()="ide"]/*[local-name()="dhEmi"])'),
        ('cte','cnpj_emitente',    'string(//*[local-name()="emit"]/*[local-name()="CNPJ"])'),
        ('cte','crt',              'string(//*[local-name()="emit"]/*[local-name()="CRT"])'),
        ('cte','nome_emitente',    'string(//*[local-name()="emit"]/*[local-name()="xNome"])'),
        ('cte','cnpj_destinatario','string((//*[local-name()="'||v_s||'"]/*[local-name()="CNPJ"])[1])'),
        ('cte','nome_destinatario','string((//*[local-name()="'||v_s||'"]/*[local-name()="xNome"])[1])'),
        ('cte','valor_total',      'string(//*[local-name()="vPrest"]/*[local-name()="vTPrest"])'),
        ('cte','ibs_valor',        'string(//*[local-name()="imp"]//*[local-name()="gIBSCBS"]/*[local-name()="vIBS"])'),
        ('cte','cbs_valor',        'string(//*[local-name()="imp"]//*[local-name()="gCBS"]/*[local-name()="vCBS"])'),
        ('cte','prot',             'string(//*[local-name()="protCTe"]//*[local-name()="cStat"])'),
        ('nfse','chave_nfe',        'string(//*[local-name()="infNFSe"]/@Id)'),
        ('nfse','numero',           'string(//*[local-name()="infNFSe"]/*[local-name()="nNFSe"])'),
        ('nfse','serie',            'string(//*[local-name()="infDPS"]/*[local-name()="serie"])'),
        ('nfse','data_emissao',     'string(//*[local-name()="infDPS"]/*[local-name()="dhEmi"])'),
        ('nfse','cnpj_emitente',    'string((//*[local-name()="infDPS"]/*[local-name()="prest"]/*[local-name()="CNPJ"] | //*[local-name()="infNFSe"]/*[local-name()="emit"]/*[local-name()="CNPJ"])[1])'),
        ('nfse','nome_emitente',    'string(//*[local-name()="infNFSe"]/*[local-name()="emit"]/*[local-name()="xNome"])'),
        ('nfse','cnpj_destinatario','string(//*[local-name()="infDPS"]/*[local-name()="toma"]/*[local-name()="CNPJ"])'),
        ('nfse','nome_destinatario','string(//*[local-name()="infDPS"]/*[local-name()="toma"]/*[local-name()="xNome"])'),
        ('nfse','op',               'string(//*[local-name()="opSimpNac"])'),
        ('nfse','valor_total',      'string(//*[local-name()="vServPrest"]/*[local-name()="vServ"])'),
        ('nfse','ibs_valor',        'string(//*[local-name()="totCIBS"]//*[local-name()="vIBSTot"])'),
        ('nfse','cbs_valor',        'string(//*[local-name()="totCIBS"]//*[local-name()="vCBS"])'),
        ('nfse','prot',             'string(//*[local-name()="infNFSe"]/*[local-name()="cStat"])'),
        ('*','amb',              'string((//*[local-name()="tpAmb"])[1])'),
        ('*','ibs_uf',           'string((//*[local-name()="pIBSUF"])[1])'),
        ('*','ibs_mun',          'string((//*[local-name()="pIBSMun"])[1])'),
        ('*','cbs_aliquota',     'string((//*[local-name()="pCBS"])[1])')) t(doc,k,q) WHERE t.doc IN (v_doc,'*');
      IF d->>'chave_nfe' IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','A nota está sem a chave de acesso.'); END IF;
      IF v_doc <> 'nfse' AND d->>'prot' IS NOT NULL AND d->>'prot' NOT IN ('100','150') THEN
        RETURN jsonb_build_object('ok',false,'erro','A SEFAZ não autorizou esta nota (código '||(d->>'prot')||'). Ela não entra na conta.'); END IF;
      SELECT string_agg(DISTINCT z::text, ',') INTO v_t FROM unnest(xpath('//*[local-name()="IBSCBS" or local-name()="gIBSCBS"]/*[local-name()="CST"]/text()', x)) z;
      SELECT max(z::text::numeric) INTO f FROM unnest(xpath('//*[local-name()="gIBSCBS"]/*[local-name()="vBC"]/text()', x)) z;
      d := d || jsonb_build_object('chave_nfe', regexp_replace(d->>'chave_nfe','^(NFe|CTe|NFS)',''),
        'ibs_aliquota', coalesce((d->>'ibs_uf')::numeric,0) + coalesce((d->>'ibs_mun')::numeric,0),
        'csts', v_t, 'maior_base', f, 'tem_grupo', (xpath('boolean(//*[local-name()="IBSCBS"])', x))[1]::text::boolean,
        'autorizada', v_doc = 'nfse' OR d->>'prot' IS NOT NULL, 'homologacao', coalesce(d->>'amb','1') = '2');
      IF v_doc = 'nfse' THEN d := d || jsonb_build_object('modelo','nfse','crt', CASE d->>'op' WHEN '1' THEN '3' WHEN '2' THEN '4' WHEN '3' THEN '1' END); END IF;
      f := NULL;
    ELSE
      d := p - 'csts' - 'tem_grupo' - 'autorizada' - 'homologacao'; v_xml := (p - 'token' - 'ip' - 'acao')::text;
    END IF;
    d := d || jsonb_build_object(
      'cnpj_emitente', upper(regexp_replace(coalesce(d->>'cnpj_emitente',''),'[^0-9A-Za-z]','','g')),
      'cnpj_destinatario', upper(regexp_replace(coalesce(d->>'cnpj_destinatario',''),'[^0-9A-Za-z]','','g')));
    IF d->>'data_emissao' IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','Falta a data de emissão.'); END IF;
    IF d->>'valor_total' IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','Falta o valor total.'); END IF;
    FOREACH v_t IN ARRAY ARRAY['valor_total','ibs_valor','cbs_valor','is_valor','ibs_aliquota','cbs_aliquota'] LOOP
      IF (d->>v_t)::numeric < 0 OR (d->>v_t)::numeric = 'NaN' THEN RETURN jsonb_build_object('ok',false,'erro','Valor inválido em '||v_t||'.'); END IF;
    END LOOP;
    IF coalesce(d->>'chave_nfe','') = '' THEN
      IF coalesce(d->>'numero','') = '' THEN RETURN jsonb_build_object('ok',false,'erro','Informe a chave ou o número da nota.'); END IF;
      -- sem chave: identidade estável, para o reenvio não duplicar
      d := d || jsonb_build_object('chave_nfe','SEM-'||left(encode(sha256(convert_to(concat_ws('|',d->>'cnpj_emitente',d->>'modelo',d->>'serie',d->>'numero'),'UTF8')),'hex'),40));
    END IF;
    FOR c IN SELECT * FROM af_clientes WHERE escritorio_id = v_esc AND cnpj IN (d->>'cnpj_emitente', d->>'cnpj_destinatario') AND (v_so IS NULL OR cnpj = v_so) LOOP
      IF v_pub AND EXISTS (SELECT 1 FROM af_documentos WHERE escritorio_id = v_esc AND cliente_cnpj = c.cnpj AND chave_nfe = d->>'chave_nfe') THEN
        RETURN jsonb_build_object('ok',true,'ja_recebida',true); END IF;  -- pelo link ninguém troca uma nota que já está no escritório
      INSERT INTO af_documentos AS o (escritorio_id, cliente_cnpj, chave_nfe, tipo, cnpj_emitente, cnpj_destinatario, xml_original, hash_sha256,
        numero, serie, modelo, crt, data_emissao, valor_total, ibs_valor, ibs_aliquota, cbs_valor, cbs_aliquota, is_valor, status,
        finalidade, csts, tem_grupo, maior_base, autorizada, homologacao, nome_emitente, nome_destinatario, origem)
      VALUES (v_esc, c.cnpj, d->>'chave_nfe', CASE WHEN (c.cnpj = d->>'cnpj_emitente') = (coalesce(d->>'tp','1') <> '0') THEN 'saida' ELSE 'entrada' END,
        d->>'cnpj_emitente', d->>'cnpj_destinatario', v_xml, encode(sha256(convert_to(v_xml,'UTF8')),'hex'),
        d->>'numero', d->>'serie', coalesce(d->>'modelo','55'), nullif(d->>'crt',''), (d->>'data_emissao')::timestamptz, (d->>'valor_total')::numeric,
        coalesce((d->>'ibs_valor')::numeric,0), coalesce((d->>'ibs_aliquota')::numeric,0),
        coalesce((d->>'cbs_valor')::numeric,0), coalesce((d->>'cbs_aliquota')::numeric,0), coalesce((d->>'is_valor')::numeric,0),
        CASE WHEN EXISTS (SELECT 1 FROM af_cancelamentos k WHERE k.escritorio_id = v_esc AND k.chave = d->>'chave_nfe') THEN 'cancelada' ELSE 'recebido' END,
        d->>'finalidade', d->>'csts', (d->>'tem_grupo')::boolean, (d->>'maior_base')::numeric, (d->>'autorizada')::boolean, (d->>'homologacao')::boolean,
        left(d->>'nome_emitente',120), left(d->>'nome_destinatario',120), CASE WHEN v_pub THEN 'cliente' ELSE 'escritorio' END)
      ON CONFLICT (escritorio_id, cliente_cnpj, chave_nfe) DO UPDATE SET tipo=EXCLUDED.tipo, xml_original=EXCLUDED.xml_original,
        cnpj_emitente=EXCLUDED.cnpj_emitente, cnpj_destinatario=EXCLUDED.cnpj_destinatario, numero=EXCLUDED.numero, serie=EXCLUDED.serie,
        hash_sha256=EXCLUDED.hash_sha256, modelo=EXCLUDED.modelo, crt=EXCLUDED.crt, data_emissao=EXCLUDED.data_emissao, valor_total=EXCLUDED.valor_total,
        ibs_valor=EXCLUDED.ibs_valor, ibs_aliquota=EXCLUDED.ibs_aliquota, cbs_valor=EXCLUDED.cbs_valor, cbs_aliquota=EXCLUDED.cbs_aliquota,
        is_valor=EXCLUDED.is_valor, finalidade=EXCLUDED.finalidade, csts=EXCLUDED.csts, tem_grupo=EXCLUDED.tem_grupo, maior_base=EXCLUDED.maior_base,
        autorizada=EXCLUDED.autorizada, homologacao=EXCLUDED.homologacao, nome_emitente=EXCLUDED.nome_emitente, nome_destinatario=EXCLUDED.nome_destinatario,
        -- nota já revisada que voltou diferente precisa ser olhada de novo
        status = CASE WHEN o.status = 'revisada' AND o.hash_sha256 IS DISTINCT FROM EXCLUDED.hash_sha256 THEN 'recebido' ELSE o.status END, updated_at=now()
      RETURNING id, (xmax = 0) INTO v_id, v_nova;
      v_ids := v_ids || v_id;
    END LOOP;
    IF v_ids IS NULL THEN RETURN jsonb_build_object('ok',false,'erro', CASE WHEN v_pub THEN 'O CNPJ da sua empresa não aparece nesta nota.'
      ELSE 'Nenhum cliente seu aparece nesta nota. Cadastre o CNPJ '||(d->>'cnpj_emitente')||coalesce(' ou '||nullif(d->>'cnpj_destinatario',''),'')||'.' END); END IF;
  END IF;

  IF a IN ('receber_nota','monitorar') THEN  -- mesma regra de suspeita na chegada e no monitor
    UPDATE af_documentos o SET motivo = s.mot, status = CASE WHEN s.mot IS NULL THEN 'recebido' ELSE 'suspeita' END,
           alertado_em = CASE WHEN s.mot IS NULL THEN NULL ELSE o.alertado_em END, updated_at = now()
    FROM (SELECT k.id, nullif(concat_ws('; ',
            CASE WHEN k.homologacao THEN 'nota de teste (homologação), sem valor fiscal' END,
            CASE WHEN k.autorizada = false THEN 'arquivo sem o protocolo de autorização da SEFAZ' END,
            CASE WHEN NOT af_chave_ok(k.chave_nfe) THEN 'chave de acesso com dígito errado' END,
            CASE WHEN k.repetida THEN 'mesmo número e série de outra nota deste emitente' END,
            CASE WHEN k.data_emissao > now() + interval '1 day' THEN 'data de emissão no futuro' END,
            CASE WHEN k.valor_total = 0 AND coalesce(k.finalidade,'1') = '1' AND k.modelo NOT IN ('57','67') THEN 'valor total zerado' END,
            CASE WHEN k.exige AND k.tem_grupo = false THEN 'sem o grupo de IBS/CBS' END,
            -- centavos que somem no arredondamento, isenção e alíquota zero não são erro
            CASE WHEN k.exige AND k.tem_grupo IS DISTINCT FROM false AND k.trib AND k.ibs_valor = 0 AND k.base >= 10 THEN 'sem destaque de IBS' END,
            CASE WHEN k.exige AND k.tem_grupo IS DISTINCT FROM false AND k.trib AND k.cbs_valor = 0 AND k.base >= 1 THEN 'sem destaque de CBS' END,
            CASE WHEN k.teto IS NOT NULL AND coalesce(k.csts,'') !~ '620' AND k.ibs_valor + k.cbs_valor > k.valor_total * k.teto + greatest(0.05, k.valor_total * 0.0002) THEN 'IBS+CBS acima da alíquota cheia' END), '') AS mot
          FROM (SELECT z.*, coalesce(z.maior_base, z.valor_total) AS base, (z.csts IS NULL OR z.csts ~ '000') AS trib,
              EXISTS (SELECT 1 FROM af_documentos w WHERE w.escritorio_id = z.escritorio_id AND w.cliente_cnpj = z.cliente_cnpj AND w.id <> z.id AND w.status <> 'cancelada'
                AND w.cnpj_emitente = z.cnpj_emitente AND w.modelo = z.modelo AND w.numero = z.numero AND w.serie IS NOT DISTINCT FROM z.serie) AS repetida,
              -- destaque: NF-e, NFC-e e CT-e desde 03/08/2026, NFS-e desde 01/10/2026 (Atos Conjuntos RFB/CGIBS 4 e 7/2026);
              -- Simples que recolhe tudo no DAS: só a partir de 01/03/2027; quem optou por IBS/CBS por fora: 01/01/2027; MEI não informa
              CASE WHEN z.quem = 'mei' THEN false
                   WHEN z.quem = 'simples' THEN z.data_emissao >= '2027-03-01'::timestamptz
                   WHEN z.quem = 'hibrido' THEN z.data_emissao >= '2027-01-01'::timestamptz
                   ELSE z.data_emissao >= CASE WHEN z.modelo = 'nfse' THEN '2026-10-01' ELSE '2026-08-03' END::timestamptz END AS exige,
              CASE extract(year FROM z.data_emissao)::int WHEN 2026 THEN 0.01 WHEN 2027 THEN 0.105 END AS teto
            FROM (SELECT o2.*, CASE WHEN o2.crt = '4' THEN 'mei'
                      WHEN o2.cnpj_emitente = cl.cnpj AND cl.regime = 'hibrido' THEN 'hibrido'
                      WHEN o2.crt IN ('1','2') THEN 'simples' WHEN o2.crt IS NOT NULL THEN 'normal'
                      WHEN o2.cnpj_emitente = cl.cnpj AND cl.regime IN ('simples','mei') THEN cl.regime ELSE 'normal' END AS quem
                  FROM af_documentos o2 JOIN af_clientes cl ON cl.escritorio_id = o2.escritorio_id AND cl.cnpj = o2.cliente_cnpj
                  WHERE o2.escritorio_id = v_esc AND o2.status IN ('recebido','suspeita') AND (v_ids IS NULL OR o2.id = ANY(v_ids))) z) k) s
    WHERE o.id = s.id AND (o.motivo IS DISTINCT FROM s.mot OR (o.status = 'suspeita') <> (s.mot IS NOT NULL));
  END IF;

  IF a = 'receber_nota' THEN
    IF v_pub THEN RETURN jsonb_build_object('ok',true); END IF;
    SELECT jsonb_agg(jsonb_build_object('id',id,'cliente_cnpj',cliente_cnpj,'tipo',tipo,'status',status,'motivo',motivo)) INTO r FROM af_documentos WHERE id = ANY(v_ids);
    RETURN jsonb_build_object('ok',true,'chave_nfe',d->>'chave_nfe','nova',v_nova,'documentos',r);
  END IF;

  IF a IN ('nota_detalhe','nota_revisar','nota_reabrir','nota_excluir') THEN
    v_id := (p->>'id')::int;
    IF a = 'nota_detalhe' THEN
      SELECT to_jsonb(o) - 'escritorio_id' INTO r FROM af_documentos o WHERE id = v_id AND escritorio_id = v_esc;
      IF r IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','Nota não encontrada.'); END IF;
      RETURN jsonb_build_object('ok',true,'nota',r);
    ELSIF a = 'nota_revisar' THEN
      UPDATE af_documentos SET status = 'revisada', revisao = left(p->>'texto',300), revisado_em = now(), updated_at = now() WHERE id = v_id AND escritorio_id = v_esc AND status IN ('suspeita','recebido');
    ELSIF a = 'nota_reabrir' THEN
      UPDATE af_documentos SET status = CASE WHEN motivo IS NULL THEN 'recebido' ELSE 'suspeita' END, revisao = NULL, revisado_em = NULL, updated_at = now() WHERE id = v_id AND escritorio_id = v_esc AND status = 'revisada';
    ELSE
      DELETE FROM af_documentos WHERE id = v_id AND escritorio_id = v_esc;
    END IF;
    GET DIAGNOSTICS n = ROW_COUNT;
    RETURN CASE WHEN n = 1 THEN jsonb_build_object('ok',true) ELSE jsonb_build_object('ok',false,'erro','A nota não pôde ser mudada.') END;
  END IF;
  -- a IA recebe só o necessário: nada de nome, CNPJ ou chave
  IF a IN ('explicar_nota','perguntar') THEN
    SELECT count(*) INTO n FROM af_tentativas WHERE chave = 'ia:'||v_esc AND created_at > now() - interval '1 hour';
    IF n >= 40 THEN RETURN jsonb_build_object('ok',false,'erro','Limite de 40 perguntas por hora. Tente mais tarde.'); END IF;
    IF a = 'explicar_nota' THEN
      SELECT jsonb_build_object('pedido','explicar nota','documento',modelo,'tipo',tipo,'emissao',to_char(data_emissao,'DD/MM/YYYY'),'valor',valor_total,'ibs',ibs_valor,'cbs',cbs_valor,'cst',csts,'crt_do_emitente',crt,'motivo',motivo)
        INTO d FROM af_documentos WHERE id = (p->>'id')::int AND escritorio_id = v_esc AND motivo IS NOT NULL;
      IF d IS NULL THEN RETURN jsonb_build_object('ok',false,'erro','Esta nota não tem problema para explicar.'); END IF;
    ELSE
      v_t := left(trim(coalesce(p->>'pergunta','')),500);
      IF length(v_t) < 5 THEN RETURN jsonb_build_object('ok',false,'erro','Escreva a pergunta.'); END IF;
      SELECT jsonb_build_object('pedido','pergunta','pergunta',v_t,'mes',v_per,'clientes',(SELECT count(*) FROM af_clientes WHERE escritorio_id = v_esc),'notas',count(*),
          'para_revisar',count(*) FILTER (WHERE status = 'suspeita'),'debito',coalesce(sum(ibs_valor+cbs_valor) FILTER (WHERE tipo='saida'),0),'credito',coalesce(sum(ibs_valor+cbs_valor) FILTER (WHERE tipo='entrada'),0),
          'motivos',(SELECT coalesce(jsonb_object_agg(motivo,q),'{}') FROM (SELECT motivo, count(*) q FROM af_documentos WHERE escritorio_id = v_esc AND status = 'suspeita' AND to_char(data_emissao,'YYYY-MM') = v_per GROUP BY motivo ORDER BY 2 DESC LIMIT 10) k),
          'diferencas_com_o_fisco',(SELECT count(*) FROM af_divergencias WHERE escritorio_id = v_esc AND status = 'aberta' AND periodo = v_per))
        INTO d FROM af_documentos WHERE escritorio_id = v_esc AND status <> 'cancelada' AND to_char(data_emissao,'YYYY-MM') = v_per;
    END IF;
    INSERT INTO af_tentativas (chave) VALUES ('ia:'||v_esc);
    RETURN jsonb_build_object('ok',true,'ia',true,'contexto',d);
  END IF;
  IF a = 'alerta_lido' THEN
    UPDATE af_alertas SET status = 'lido' WHERE id = (p->>'id')::int AND escritorio_id = v_esc; RETURN jsonb_build_object('ok',true);
  END IF;
"""

LISTA = r"""
  IF a = 'listar' AND p->>'oque' = 'notas' THEN
    SELECT coalesce(jsonb_agg(to_jsonb(t)), '[]') INTO r FROM (
      SELECT o.id, o.cliente_cnpj, cl.razao_social, o.numero, o.serie, o.modelo, o.chave_nfe, o.tipo, o.data_emissao, o.valor_total, o.ibs_valor, o.cbs_valor, o.status, o.motivo, o.revisao, o.origem,
        CASE WHEN o.cnpj_emitente = o.cliente_cnpj THEN o.nome_destinatario ELSE o.nome_emitente END AS outro
      FROM af_documentos o JOIN af_clientes cl ON cl.escritorio_id = v_esc AND cl.cnpj = o.cliente_cnpj
      WHERE o.escritorio_id = v_esc AND o.data_emissao >= (v_per||'-01')::timestamptz AND o.data_emissao < (v_per||'-01')::timestamptz + interval '1 month' AND (v_cnpj = '' OR o.cliente_cnpj = v_cnpj)
        AND (coalesce(p->>'status','') = '' OR o.status = p->>'status') AND (coalesce(p->>'tipo','') = '' OR o.tipo = p->>'tipo')
        AND (coalesce(p->>'busca','') = '' OR position(lower(p->>'busca') IN lower(concat_ws(' ',o.numero,o.chave_nfe,o.nome_emitente,o.nome_destinatario,o.cnpj_emitente,o.cnpj_destinatario))) > 0)
      ORDER BY o.data_emissao DESC, o.id DESC LIMIT 1000) t;
    SELECT jsonb_build_object('qtd',count(*),'deb_ibs',coalesce(sum(ibs_valor) FILTER (WHERE tipo='saida'),0),'deb_cbs',coalesce(sum(cbs_valor) FILTER (WHERE tipo='saida'),0),
        'cre_ibs',coalesce(sum(ibs_valor) FILTER (WHERE tipo='entrada'),0),'cre_cbs',coalesce(sum(cbs_valor) FILTER (WHERE tipo='entrada'),0)) INTO d
      FROM af_documentos WHERE escritorio_id = v_esc AND status <> 'cancelada' AND data_emissao >= (v_per||'-01')::timestamptz AND data_emissao < (v_per||'-01')::timestamptz + interval '1 month' AND (v_cnpj = '' OR cliente_cnpj = v_cnpj);
    RETURN jsonb_build_object('ok',true,'periodo',v_per,'notas',r,'totais',d);
  END IF;
"""

CONFERE = r"""
  IF a = 'conferir_apuracao' THEN
    SELECT * INTO ap FROM af_apuracoes WHERE escritorio_id = v_esc AND cnpj = v_cnpj AND periodo = v_per AND fonte = 'fisco';
    IF NOT FOUND THEN RETURN jsonb_build_object('ok',false,'erro','Registre primeiro o demonstrativo do fisco de '||v_per||'.'); END IF;
    SELECT coalesce(sum(ibs_valor+cbs_valor) FILTER (WHERE tipo='saida'),0) AS deb, coalesce(sum(ibs_valor+cbs_valor) FILTER (WHERE tipo='entrada'),0) AS cre,
           count(*) AS qtd, count(*) FILTER (WHERE status='suspeita') AS susp INTO lv
      FROM af_documentos WHERE escritorio_id = v_esc AND cliente_cnpj = v_cnpj AND to_char(data_emissao,'YYYY-MM') = v_per AND status <> 'cancelada';
"""

ROTINA = r"""
-- ── rotina diária (nó ⏰): monitor de todos os escritórios e, no dia 1º, o relatório do mês anterior ──
CREATE OR REPLACE FUNCTION af_rotina() RETURNS jsonb LANGUAGE plpgsql SET timezone = 'America/Sao_Paulo' AS $rot$
DECLARE o record; s text; r jsonb; n int := 0; al int := 0; er int := 0;
BEGIN
  DELETE FROM af_tentativas WHERE created_at < now() - interval '1 day';
  DELETE FROM af_sessoes WHERE expira_em < now();
  FOR o IN SELECT id FROM af_escritorios ORDER BY id LOOP
    BEGIN
      s := encode(gen_random_bytes(24),'hex');
      INSERT INTO af_sessoes VALUES (encode(sha256(convert_to(s,'UTF8')),'hex'), o.id, now() + interval '5 minutes');
      r := af_api(jsonb_build_object('acao','monitorar','token',s));
      al := al + coalesce(jsonb_array_length(r->'alertas_novos'),0);
      IF extract(day FROM now()) = 1 THEN
        PERFORM af_api(jsonb_build_object('acao','gerar_relatorio','token',s,'periodo',to_char(now() - interval '1 day','YYYY-MM')));
      END IF;
      DELETE FROM af_sessoes WHERE sessao_hash = encode(sha256(convert_to(s,'UTF8')),'hex');
      n := n + 1;
    EXCEPTION WHEN OTHERS THEN er := er + 1; RAISE WARNING 'af_rotina escritorio %: %', o.id, SQLERRM;
    END;
  END LOOP;
  RETURN jsonb_build_object('ok',er = 0,'escritorios',n,'alertas_novos',al,'erros',er);
END $rot$;
"""

cab = fatia(74, 92)
cab = troca(cab, "  x xml; v_xml text; d jsonb;", "  x xml; v_xml text; d jsonb; v_doc text; v_pub boolean := false; v_so text;")
cli = fatia(146, 165)
cli = troca(cli, "('simples','mei','presumido','real')", "('simples','hibrido','mei','presumido','real')")
cli = troca(cli, "Regime deve ser simples, mei, presumido ou real.", "Regime deve ser simples, hibrido, mei, presumido ou real.")
painel = fatia(282, 302)
painel = troca(painel, "'responsavel',e.responsavel,", "'responsavel',e.responsavel,'email',e.email,'whatsapp',e.whatsapp,")
painel = troca(painel, "'whatsapp',whatsapp,'email',email)", "'whatsapp',whatsapp,'email',email,'exemplo',exemplo,'tem_link',envio_token IS NOT NULL)")
painel = troca(painel, "FROM af_alertas WHERE escritorio_id = v_esc ORDER", "FROM af_alertas WHERE escritorio_id = v_esc AND status = 'pendente' ORDER")
painel = troca(painel, "AND to_char(data_emissao,'YYYY-MM') = v_per),\n        'suspeitas'", "AND status <> 'cancelada' AND to_char(data_emissao,'YYYY-MM') = v_per),\n        'suspeitas'")
painel = troca(painel, "      'alertas', (SELECT", """      'meses', (SELECT jsonb_agg(to_jsonb(t) ORDER BY t.mes) FROM (SELECT to_char(g,'YYYY-MM') AS mes, count(o.id) AS notas,
          coalesce(sum(o.ibs_valor+o.cbs_valor) FILTER (WHERE o.tipo='saida'),0) AS debito, coalesce(sum(o.ibs_valor+o.cbs_valor) FILTER (WHERE o.tipo='entrada'),0) AS credito
        FROM generate_series((v_per||'-01')::timestamptz - interval '5 months', (v_per||'-01')::timestamptz, interval '1 month') g
        LEFT JOIN af_documentos o ON o.escritorio_id = v_esc AND o.status <> 'cancelada' AND o.data_emissao >= g AND o.data_emissao < g + interval '1 month' GROUP BY g) t),
      'por_cliente', (SELECT coalesce(jsonb_agg(to_jsonb(t)),'[]') FROM (SELECT cliente_cnpj AS cnpj, count(*) FILTER (WHERE status <> 'cancelada') AS notas, count(*) FILTER (WHERE status='suspeita') AS suspeitas,
          coalesce(sum(ibs_valor+cbs_valor) FILTER (WHERE tipo='saida' AND status <> 'cancelada'),0) AS debito, coalesce(sum(ibs_valor+cbs_valor) FILTER (WHERE tipo='entrada' AND status <> 'cancelada'),0) AS credito
        FROM af_documentos WHERE escritorio_id = v_esc AND data_emissao >= (v_per||'-01')::timestamptz AND data_emissao < (v_per||'-01')::timestamptz + interval '1 month' GROUP BY cliente_cnpj) t),
      'alertas', (SELECT""")
painel = troca(painel, "SELECT id, cnpj, tipo, valor_fisco, valor_livro, diferenca, status FROM af_divergencias WHERE escritorio_id = v_esc AND periodo = v_per", """SELECT g.id, g.cnpj, g.tipo, g.valor_fisco, g.valor_livro, g.diferenca, g.status,
          -- notas que sozinhas explicam a diferença
          (SELECT string_agg(coalesce(o.numero,o.chave_nfe), ', ') FROM af_documentos o WHERE g.tipo <> 'saldo' AND g.status = 'aberta' AND o.escritorio_id = v_esc AND o.cliente_cnpj = g.cnpj
             AND o.tipo = CASE g.tipo WHEN 'debito' THEN 'saida' ELSE 'entrada' END AND to_char(o.data_emissao,'YYYY-MM') = v_per AND g.diferenca <> 0 AND abs(o.ibs_valor+o.cbs_valor-abs(g.diferenca)) <= 0.01) AS suspeitas
        FROM af_divergencias g WHERE g.escritorio_id = v_esc AND g.periodo = v_per""")
conf2 = fatia(320, 337)
conf2 = troca(conf2, "replace(CASE rec.tipo", "(CASE rec.tipo")
conf2 = troca(conf2, "': fisco R$ '||rec.vf||' x notas R$ '||rec.vl||' (diferença R$ '||(rec.vf-rec.vl)||')', '.', ',')", "': fisco '||af_brl(rec.vf)||' x notas '||af_brl(rec.vl)||' (diferença '||af_brl(rec.vf-rec.vl)||')')")
rel = fatia(396, 436)
rel = troca(rel, "to_char(o.data_emissao,'YYYY-MM')=v_per)", "to_char(o.data_emissao,'YYYY-MM')=v_per AND o.status<>'cancelada')")
rel = troca(rel, "'R$ ' || replace(rec.saldo::text,'.',',')", "af_brl(rec.saldo)")
# funções auxiliares e regras fora do corpo principal
sim = fatia(339, 395)
sim = troca(sim, "    t_irpj := f * pres_ir * 0.15 + greatest(0, f * pres_ir - 240000) * 0.10;\n    t_csll := f * pres_cs * 0.09;",
"""    -- acima de R$ 5 milhões a presunção sobe 20% em 2027 (LC 224/2025 e LC 239/2026); na CSLL, 10% em jan/fev e 20% a partir de março
    pc := f * pres_ir + greatest(0, f - 5000000) * pres_ir * 0.20;
    t_irpj := pc * 0.15 + greatest(0, pc - 240000) * 0.10;
    t_csll := (f * pres_cs + greatest(0, f - 5000000) * pres_cs * (0.10 * 2 + 0.20 * 10) / 12) * 0.09;""")
sim = troca(sim, "IPI não entra na conta. Valide com o contador.", "IPI não entra na conta. A conta usa o ano cheio de CBS e IBS, mas a cobrança começa em 01/03/2027. Valide com o contador.")
sql = (fatia(1, 72) + TABELAS + "\n" + cab + fatia(93, 129) + ACESSO + fatia(130, 142) + CONTA + "\n" + fatia(144, 145) +
       cli + CLIENTES + NOTA + "\n" + fatia(255, 270) + LISTA + "\n" +
       painel + "\n" + fatia(304, 313) + CONFERE + conf2 + "\n" + sim + rel + ROTINA)
assert "{{" not in sql
(A / "schema.sql").write_text(sql, encoding="utf-8", newline="\n")
print("schema.sql", len(sql), "caracteres")
