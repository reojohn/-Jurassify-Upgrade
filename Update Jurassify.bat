@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Jurassify - Apply Update
where php >nul 2>&1 || goto :setup
where npm >nul 2>&1 || goto :setup
if not exist .env goto :setup
if not exist vendor\autoload.php goto :setup
if not exist node_modules\.bin\vite.cmd goto :setup
where node >nul 2>&1 || goto :setup
echo Updating Jurassify Edition 09.1 in:
echo %CD%
node scripts/verify-design-release.mjs --port
if errorlevel 1 goto :fail
if exist public\hot (
    where node >nul 2>&1 || (echo Node.js is required to check the Vite marker. & goto :setup)
    node scripts/check-vite-marker.mjs
    if errorlevel 1 (
        goto :fail
    )
)
echo [1/3] Preparing Laravel runtime directories...
for %%D in (storage\framework\views storage\framework\cache\data storage\framework\sessions storage\framework\testing storage\logs bootstrap\cache) do (
    if not exist "%%D\" mkdir "%%D"
    if not exist "%%D\" goto :fail
)
echo [2/3] Clearing Laravel generated caches...
php artisan optimize:clear
if errorlevel 1 goto :fail
echo [3/3] Building frontend and generating Wayfinder routes...
call npm run build
if errorlevel 1 goto :fail
if not exist public\build\manifest.json goto :fail
node scripts/verify-design-release.mjs
if errorlevel 1 goto :fail
node scripts/report-build-size.mjs
if errorlevel 1 echo Build size report unavailable; continuing with verified build.
echo Update built successfully. Starting Jurassify Edition 09.1...
call "Start Jurassify.bat"
exit /b %errorlevel%
:setup
echo Required dependencies or .env are missing. Run Setup Jurassify.bat first.
:fail
echo Update stopped. Review the first error above. No database reset or dependency reinstall was performed.
pause
exit /b 1
