@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Please install Node.js 22 or 24, or use LAN hosting in ArmoredPatrol.exe.
  pause
  exit /b 1
)
node.exe ArmoredPatrolServer.cjs
pause
