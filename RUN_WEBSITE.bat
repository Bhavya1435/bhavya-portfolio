@echo off
setlocal
cd /d "%~dp0"
echo.
echo Bhavya Portfolio - starting local website
echo.
where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js / npm was not found. Install Node.js LTS first.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing dependencies on first run...
  call npm install
  if errorlevel 1 (
    echo Installation failed. Check the messages above.
    pause
    exit /b 1
  )
)
echo.
echo Once ready, visit http://localhost:3000
echo Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
