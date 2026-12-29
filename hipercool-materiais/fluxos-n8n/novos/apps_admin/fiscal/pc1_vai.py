# -*- coding: utf-8 -*-
"""Roda no pc1: monta o SQL, gera o fluxo, confere o JavaScript e testa no banco com ROLLBACK."""
import subprocess
import sys
from pathlib import Path

A = Path(__file__).parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
FERR = A.parent / "_ferr" / "sql.py"
for c in ([sys.executable, "monta_sql.py"], [sys.executable, "teste.py"], [sys.executable, "gera.py"],
          ["node", str(A.parent / "comum" / "checa_paginas.js"), "fiscal.json"], [sys.executable, str(FERR), "aplica", "teste.sql"]):
    r = subprocess.run(c, cwd=A, capture_output=True, timeout=150)
    print("$", Path(c[1]).name, "->", r.returncode)
    print((r.stdout + r.stderr).decode("utf-8", "replace")[-2500:])
    if r.returncode:
        sys.exit(1)
