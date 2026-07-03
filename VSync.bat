@echo off
cd /d "%~dp0"
start "VTuber Server" /min powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "%~dp0server.ps1"
ping -n 3 127.0.0.1 >nul
start "" "http://localhost:8000/"
