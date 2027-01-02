@echo off
cd /d %~dp0
powershell -NoProfile -ExecutionPolicy Bypass -File update-hair.ps1
pause
