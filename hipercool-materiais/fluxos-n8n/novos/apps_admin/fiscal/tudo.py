# -*- coding: utf-8 -*-
"""Roda no pc1: testes do banco (com ROLLBACK), publica com cópia de segurança e testa no navegador. Para no primeiro erro e mostra o motivo."""
import subprocess
import sys
from pathlib import Path

A = Path(__file__).parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
for n in sys.argv[1:] or ["pc1_vai.py", "publica.py", "prints.py", "tamanhos.py"]:
    r = subprocess.run([sys.executable, "-X", "utf8", n], cwd=A, capture_output=True, timeout=360)
    print("#", n, r.returncode, "\n" + (r.stdout + r.stderr).decode("utf-8", "replace")[-(900 if n == "pc1_vai.py" else 4500):], flush=True)
    if r.returncode:
        sys.exit(1)
