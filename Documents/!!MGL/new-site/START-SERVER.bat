@echo off
REM Simple HTTP server launcher for Windows
REM This script will serve the website on localhost:3000

setlocal enabledelayedexpansion

echo.
echo =========================================
echo   Marsha Goluboff Low - Website Server
echo =========================================
echo.

REM Check if Node.js is available
where node >nul 2>nul
if %ERRORLEVEL% == 0 (
    echo [OK] Node.js found. Starting server...
    echo.
    echo 🚀 Server running at http://localhost:3000
    echo Press Ctrl+C to stop
    echo.
    node serve.mjs
    exit /b 0
)

REM Check if Python 3 is available
where python >nul 2>nul
if %ERRORLEVEL% == 0 (
    echo [OK] Python found. Starting server...
    echo.
    echo 🚀 Server running at http://localhost:3000
    echo Press Ctrl+C to stop
    echo.
    python -m http.server 3000
    exit /b 0
)

REM Check if Python 2 is available
where py >nul 2>nul
if %ERRORLEVEL% == 0 (
    echo [OK] Python found. Starting server...
    echo.
    echo 🚀 Server running at http://localhost:3000
    echo Press Ctrl+C to stop
    echo.
    py -m SimpleHTTPServer 3000
    exit /b 0
)

REM No server found
echo [ERROR] Neither Node.js nor Python found!
echo.
echo Please install one of the following:
echo - Node.js: https://nodejs.org (recommended)
echo - Python: https://python.org
echo.
echo Alternatively, you can:
echo - Open index.html directly in your browser
echo - Use any other HTTP server (VS Code Live Server, etc.)
echo.
pause
