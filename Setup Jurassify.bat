@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title Jurassify - Local Setup

echo ==============================================
echo Jurassify 2.0 - local setup
echo ==============================================
where php >nul 2>&1 || (echo ERROR: PHP 8.2+ is required on PATH. & goto :fail)
where composer >nul 2>&1 || (echo ERROR: Composer 2 is required on PATH. & goto :fail)
where node >nul 2>&1 || (echo ERROR: Node.js 22.12+ LTS is recommended. & goto :fail)
where npm >nul 2>&1 || (echo ERROR: npm is required on PATH. & goto :fail)
php -r "if (version_compare(PHP_VERSION,'8.2.0','<')) {fwrite(STDERR,'PHP 8.2+ is required'.PHP_EOL); exit(1);}"
if errorlevel 1 goto :fail
node -e "const [a,b]=process.versions.node.split('.').map(Number); if(!((a===20&&b>=19)||(a===22&&b>=12)||a>22)){console.error('Use Node.js 20.19+ or 22.12+');process.exit(1)}"
if errorlevel 1 goto :fail

if not exist .env copy /y .env.example .env >nul
if not exist .env goto :fail
if not exist database\database.sqlite type nul > database\database.sqlite

echo Preparing Laravel runtime directories...
for %%D in (storage\framework\views storage\framework\cache\data storage\framework\sessions storage\framework\testing storage\logs bootstrap\cache) do (
    if not exist "%%D\" mkdir "%%D"
    if not exist "%%D\" (echo ERROR: Could not create %%D. & goto :fail)
)


echo [1/5] Installing PHP dependencies...
call composer install --no-interaction --prefer-dist
if errorlevel 1 goto :fail

echo [2/5] Checking local application key...
php scripts/ensure-app-key.php
if errorlevel 1 goto :fail
php artisan config:clear
if errorlevel 1 goto :fail

echo [3/5] Applying pending database migrations only...
php artisan migrate
if errorlevel 1 goto :fail

echo [4/5] Installing Node dependencies and updating package-lock.json...
call npm install --no-audit --no-fund
if errorlevel 1 goto :fail

echo [5/5] Building the frontend...
call npm run build
if errorlevel 1 goto :fail
if not exist public\build\manifest.json (echo ERROR: Build manifest missing. & goto :fail)

echo.
echo Setup finished. Run Start Jurassify.bat to start the local server.
echo Review and commit the updated package-lock.json after testing.
pause
exit /b 0

:fail
echo.
echo Setup stopped. Fix the first error above before continuing.
echo Existing environment and database files have not been reset.
pause
exit /b 1
