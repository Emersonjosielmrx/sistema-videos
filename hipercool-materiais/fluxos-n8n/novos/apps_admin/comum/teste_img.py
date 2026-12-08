# -*- coding: utf-8 -*-
"""Fluxo temporário para testar o roteador de imagem: /webhook/teste-img-rot (POST {modo, prompt, ref_b64?})."""
import sys
from pathlib import Path

AQUI = Path(__file__).parent
sys.path.insert(0, str(AQUI))
from hermes_base import Fluxo, ROTEADOR, grava  # noqa: E402

f = Fluxo("🧪 teste roteador de imagem (apagar)", tempo_max=300)
w = f.webhook("🔔 teste", "teste-img-rot", [0, 0], metodo="POST")
sw = f.se("🔀 chat?", "={{ $json.body.modo === 'chat' }}", [200, 0])
gen = f.no("🌐 generations", "n8n-nodes-base.httpRequest", 4.2, {
    "method": "POST", "url": "http://157.173.207.22:20128/v1/images/generations", "authentication": "predefinedCredentialType", "nodeCredentialType": "openAiApi",
    "sendBody": True, "specifyBody": "json",
    "jsonBody": "={{ JSON.stringify(Object.assign({ model: $json.body.modelo || 'antigravity/gemini-3.1-flash-image', n: 1, prompt: $json.body.prompt }, $json.body.ref_b64 ? { image: 'data:image/jpeg;base64,' + $json.body.ref_b64 } : {})) }}",
    "options": {"timeout": 180000, "response": {"response": {"neverError": True}}}}, [400, 100], ROTEADOR, onError="continueRegularOutput")
cht = f.no("🌐 chat", "n8n-nodes-base.httpRequest", 4.2, {
    "method": "POST", "url": "http://157.173.207.22:20128/v1/chat/completions", "authentication": "predefinedCredentialType", "nodeCredentialType": "openAiApi",
    "sendBody": True, "specifyBody": "json",
    "jsonBody": "={{ JSON.stringify({ model: $json.body.modelo || 'antigravity/gemini-3.1-flash-image', messages: [{ role: 'user', content: [{ type: 'text', text: $json.body.prompt }].concat($json.body.ref_b64 ? [{ type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + $json.body.ref_b64 } }] : []) }] }) }}",
    "options": {"timeout": 180000, "response": {"response": {"neverError": True}}}}, [400, -100], ROTEADOR, onError="continueRegularOutput")
res = f.codigo("🧩 resumo", r"""// Resume a resposta sem devolver o base64 inteiro (só o tamanho e onde está a imagem).
const r = $input.first().json;
const t = JSON.stringify(r);
const achados = [];
const anda = (o, cam) => { if (o && typeof o === 'object') { for (const k in o) anda(o[k], cam + '.' + k); } else if (typeof o === 'string' && o.length > 2000) achados.push({ cam, tam: o.length, ini: o.slice(0, 40) }); };
anda(r, '$');
let img = '';
for (const a of achados) { const m = String(eval('r' + a.cam.slice(1).replace(/\.(\d+)/g, '[$1]')) || ''); const b = m.match(/base64,([A-Za-z0-9+/=]+)/); img = b ? b[1] : (/^[A-Za-z0-9+/=]+$/.test(m.slice(0, 100)) ? m : img); if (img) break; }
return [{ json: { tamanho_total: t.length, achados, curto: t.replace(/[A-Za-z0-9+/=]{300,}/g, '<b64>').slice(0, 1500), img } }];""", [600, 0])
sm = f.se("🔀 modelos?", "={{ $json.body.modo === 'modelos' }}", [100, 200])
mod = f.no("🌐 modelos", "n8n-nodes-base.httpRequest", 4.2, {
    "url": "http://157.173.207.22:20128/v1/models", "authentication": "predefinedCredentialType", "nodeCredentialType": "openAiApi",
    "options": {"timeout": 30000, "response": {"response": {"neverError": True}}}}, [300, 300], ROTEADOR, onError="continueRegularOutput")
f.liga(w, sm)
f.liga(sm, mod, 0)
f.liga(mod, f.responde_json("📤 modelos", "($json.data || []).map(m => m.id).filter(i => /image|imagen|flux|dall|gpt-image|banana|seedream|sdxl|draw/i.test(i))", [500, 300]))
f.liga(sm, sw, 1)
f.liga(sw, cht, 0)
f.liga(sw, gen, 1)
f.liga(cht, res)
f.liga(gen, res)
f.liga(res, f.responde_json("📤 resposta", "$json", [800, 0]))
grava(f, AQUI, "teste_img.json")
