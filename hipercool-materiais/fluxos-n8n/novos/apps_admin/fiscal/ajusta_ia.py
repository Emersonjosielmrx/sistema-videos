# -*- coding: utf-8 -*-
"""Uma vez só (já rodado): troca o modelo da IA no gera.py e põe um modelo de reserva."""
from pathlib import Path

a = Path(__file__).parent / "gera.py"
t = a.read_text(encoding="utf-8")
a.with_name("gera.py.bak").write_text(t, encoding="utf-8", newline="\n")
for x, y in [
    ('chat(SIS, "JSON.stringify($json.r.contexto)", tokens=900, temp=0.2)', 'chat(SIS, CONTEXTO, modelo="gemini/gemini-3.5-flash-lite", tokens=900, temp=0.2)'),
    ('LE_IA = """', "CONTEXTO = \"JSON.stringify($('🐘 af_api').first().json.r.contexto)\"\nLE_IA = \"\"\""),
    ('    lig(ia["name"], lr["name"])\n', '''    # se o primeiro modelo falhar, um segundo responde
    tem = se("🔀 A IA respondeu?", "af-se-resp", "={{ !!($json.choices && $json.choices[0] && $json.choices[0].message && $json.choices[0].message.content) }}", [0, 0])
    i2 = copy.deepcopy(ia)
    i2.update(name="🤖 IA reserva", id="af-ia-2")
    i2["parameters"]["jsonBody"] = chat(SIS, CONTEXTO, modelo="gemini/gemini-2.5-flash-lite", tokens=900, temp=0.2)
    lig(ia["name"], tem["name"])
    lig(tem["name"], lr["name"], i2["name"])
    lig(i2["name"], lr["name"])
'''),
    ('"🤖 IA responde": (1120, -260), "🧩 Lê a resposta": (1340, -260), "📤 Responde": (1560, -140),',
     '"🤖 IA responde": (1120, -300), "🔀 A IA respondeu?": (1340, -300), "🤖 IA reserva": (1560, -160), "🧩 Lê a resposta": (1780, -300), "📤 Responde": (1780, 0),'),
    ("env_r, sw, ia, lr, ag", "env_r, sw, ia, tem, i2, lr, ag"),
    ("380, -480, 1360, 640, 4)", "380, -480, 1580, 640, 4)"),
    ("-640, -480, 420, 500, 6)", "-640, -480, 420, 580, 6)"),
]:
    assert t.count(x) == 1, (t.count(x), x)
    t = t.replace(x, y)
a.write_text(t, encoding="utf-8", newline="\n")
print("gera.py ajustado")
