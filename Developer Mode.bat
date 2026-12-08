@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Jurassify - Developer Mode
where php >nul 2>&1 || goto :setup
where node >nul 2>&1 || goto :setup
if not exist .env goto :setup
if not exist vendor\autoload.php goto :setup
if not exist node_modules\.bin\concurrently.cmd goto :setup
if exist public\hot (
    where node >nul 2>&1 || (echo Node.js is required to check the Vite marker. & goto :setup)
    node scripts/check-vite-marker.mjs
    if errorlevel 1 (
        goto :fail
    )
)
for %%D in (storage\framework\views storage\framework\cache\data storage\framework\sessions storage\framework\testing storage\logs bootstrap\cache) do (
    if not exist "%%D\" mkdir "%%D"
    if not exist "%%D\" goto :fail
)
php artisan optimize:clear
if errorlevel 1 goto :fail
echo Starting Laravel and Vite at http://127.0.0.1:8000.
echo This mode uses additional resources. Press Ctrl+C to stop both servers.
call node_modules\.bin\concurrently.cmd --kill-others --names laravel,vite "php artisan serve --host=127.0.0.1 --port=8000" "npm run dev"
if errorlevel 1 goto :fail
exit /b 0
:setup
echo Run Setup Jurassify.bat first.
:fail
echo Developer Mode stopped. Review the terminal output.
pause
exit /b 1
