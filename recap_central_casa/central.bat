@echo off
cd /d D:\recap_central_casa
set "LOG=central.log"
if not "%~1"=="" set "LOG=central_%~1.log"
"D:\recap_central_casa\venv\Scripts\python.exe" -X utf8 vps_central.py %* >> "%LOG%" 2>&1
