@echo off
chcp 65001 >nul
cls
echo ╔════════════════════════════════════════════════════════════╗
echo ║     🗄️  TERANGA LÉGUMES - CONFIGURATION BASE DE DONNÉES   ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

echo Ce script va vous guider pour configurer la base de données.
echo.
echo ÉTAPES À SUIVRE:
echo ════════════════
echo.
echo 1️⃣  Démarrer XAMPP
echo    - Ouvrir XAMPP Control Panel
echo    - Cliquer sur START pour Apache
echo    - Cliquer sur START pour MySQL
echo.
echo 2️⃣  Ouvrir phpMyAdmin
echo    - Aller sur: http://localhost/phpmyadmin
echo.
echo 3️⃣  Créer la base de données
echo    - Cliquer sur l'onglet "SQL"
echo    - Copier le contenu du fichier: database\schema.sql
echo    - Coller dans la zone de texte
echo    - Cliquer sur "Exécuter"
echo.
echo 4️⃣  Vérifier
echo    - La base "teranga_legumes" doit apparaître à gauche
echo    - Elle doit contenir 7 tables
echo    - La table "products" doit contenir 12 produits
echo.
echo ════════════════════════════════════════════════════════════
echo.

set /p continue="Voulez-vous ouvrir phpMyAdmin maintenant? (O/N): "
if /i "%continue%"=="O" (
    start http://localhost/phpmyadmin
    echo.
    echo ✅ phpMyAdmin ouvert dans votre navigateur
    echo.
    echo 📄 Le fichier SQL se trouve dans: database\schema.sql
    echo.
    explorer /select,"%~dp0database\schema.sql"
)

echo.
echo Une fois la base de données configurée, lancez RUN.bat
echo.
pause
