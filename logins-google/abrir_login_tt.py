"""Abre NA TELA do pc1 o Chrome de cada conta do TikTok com Google deslogado, ja na pagina de login do Google com o
e-mail preenchido, para a dona entrar. Nao digita senha, nao clica em nada, nao fecha as janelas."""
import sys, time
from urllib.parse import quote
sys.path.insert(0, r"D:\logins-google")
import cofre

CONTAS = ["vendeafiliados3", "entrevistacomia", "jornalcomia", "jogoscomia", "emersonjosiel0", "emersonjosiel2033",
          "fabricadeautomacoesia", "emersonjosiel2032", "emersonjosielmrx1995"]
for n in CONTAS:
    try:
        email, e = cofre.conta(n)
    except Exception as ex:  # noqa: BLE001
        print(f"{n}: nao achei no cofre ({type(ex).__name__})")
        continue
    url = ("https://accounts.google.com/ServiceLogin?Email=" + quote(email)
           + "&continue=" + quote("https://www.tiktok.com/"))
    try:
        cofre.abrir(email, url, visivel=True)
        print(f"{n}: aberto ({email}, porta {e.get('porta')})")
    except Exception as ex:  # noqa: BLE001
        print(f"{n}: NAO abriu ({type(ex).__name__}: {str(ex)[:120]})")
    time.sleep(4)
print("===FIM===")
