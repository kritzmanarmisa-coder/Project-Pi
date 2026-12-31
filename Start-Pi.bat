@echo off
cd /d "%~dp0docs"
py -3 --version >nul 2>&1
if errorlevel 1 (
  echo Install Python 3 with the Windows launcher or follow the VS Code instructions in SETUP.md.
  pause
  exit /b 1
)
echo Visit http://127.0.0.1:5500/ in your browser. Press Ctrl+C to stop.
py -3 -m http.server 5500 --bind 127.0.0.1
pause
