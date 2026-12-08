# -*- coding: utf-8 -*-
import json, sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
B = "https://webhookn8n6.inovareinteligenciaartificial.com/webhook/teste-img-rot"
r = json.load(urllib.request.urlopen(urllib.request.Request(B, data=b'{"modo":"modelos"}', headers={"Content-Type": "application/json"}, method="POST"), timeout=60))
print(r)
