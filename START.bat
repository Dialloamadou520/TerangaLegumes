@echo off
echo ========================================
echo    Teranga Legumes - Demarrage
echo    La fraicheur du marche, la teranga en plus
echo ========================================
echo.

echo Verification de Node.js...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERREUR] Node.js n'est pas installe!
    echo Telechargez-le sur: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js: OK
echo.

echo Verification de XAMPP...
tasklist /FI "IMAGENAME eq httpd.exe" 2>NUL | find /I /N "httpd.exe">NUL
if %errorlevel% neq 0 (
    echo [ATTENTION] Apache ne semble pas demarre!
    echo Veuillez demarrer Apache dans XAMPP Control Panel
    echo.
)

tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe">NUL
if %errorlevel% neq 0 (
    echo [ATTENTION] MySQL ne semble pas demarre!
    echo Veuillez demarrer MySQL dans XAMPP Control Panel
    echo.
)

echo.
echo Installation des dependances si necessaire...
if not exist "node_modules\" (
    echo Installation en cours...
    call npm install
) else (
    echo Dependances deja installees
)

echo.
echo ========================================
echo Demarrage du serveur de developpement...
echo ========================================
echo.
echo L'application va s'ouvrir sur http://localhost:3000
echo.
echo Pour arreter le serveur, appuyez sur Ctrl+C
echo.

call npm run dev

pause
