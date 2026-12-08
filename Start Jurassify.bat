@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Jurassify - Local Server
where php >nul 2>&1 || (echo ERROR: PHP is not on PATH. & goto :setup)
if not exist .env goto :setup
if not exist vendor\autoload.php goto :setup
if not exist public\build\manifest.json goto :setup
if exist public\hot (
    where node >nul 2>&1 || (echo Node.js is required to check the Vite marker. & goto :setup)
    node scripts/check-vite-marker.mjs
    if errorlevel 1 (
        pause
        exit /b 1
    )
)
echo.
echo Jurassify is starting at http://127.0.0.1:8000
echo Open that address in your browser. Press Ctrl+C to stop the server.
echo For source updates use Update Jurassify.bat. For hot reload use Developer Mode.bat.
echo.
php artisan serve --host=127.0.0.1 --port=8000
if errorlevel 1 (echo Server stopped with an error. & pause)
exit /b

:setup
echo Run Setup Jurassify.bat first.
pause
exit /b 1
