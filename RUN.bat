@echo off
chcp 65001 >nul
cls
echo ╔════════════════════════════════════════════════════════════╗
echo ║          🌿 TERANGA LÉGUMES - SERVEUR DE DEV 🌿           ║
echo ║     La fraîcheur du marché, la teranga en plus            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

echo [1/3] Vérification de l'environnement...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé!
    echo 📥 Téléchargez-le sur: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js installé

echo.
echo [2/3] Vérification des dépendances...
if not exist "node_modules\" (
    echo 📦 Installation des dépendances en cours...
    cmd /c "npm install"
    if %errorlevel% neq 0 (
        echo ❌ Erreur lors de l'installation
        pause
        exit /b 1
    )
    echo ✅ Dépendances installées
) else (
    echo ✅ Dépendances déjà installées
)

echo.
echo [3/3] Démarrage du serveur...
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║  🚀 Le serveur va démarrer sur http://localhost:3000      ║
echo ║  📱 L'application s'ouvrira automatiquement               ║
echo ║  🛑 Pour arrêter: Ctrl+C dans cette fenêtre              ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

cmd /c "npm run dev"

pause
