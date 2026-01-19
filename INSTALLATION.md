# 📦 Guide d'Installation - Teranga Légumes

Ce guide vous accompagne dans l'installation complète de la plateforme Teranga Légumes.

## 📋 Table des Matières

1. [Prérequis](#prérequis)
2. [Installation du Frontend](#installation-du-frontend)
3. [Configuration du Backend](#configuration-du-backend)
4. [Configuration de la Base de Données](#configuration-de-la-base-de-données)
5. [Lancement de l'Application](#lancement-de-lapplication)
6. [Dépannage](#dépannage)

## 🔧 Prérequis

### Logiciels Requis

- **Node.js** (v16 ou supérieur) - [Télécharger](https://nodejs.org/)
- **XAMPP** (v8.0 ou supérieur) - [Télécharger](https://www.apachefriends.org/)
- **Git** (optionnel) - [Télécharger](https://git-scm.com/)

### Vérification des Installations

```bash
# Vérifier Node.js
node --version

# Vérifier npm
npm --version
```

## 🎨 Installation du Frontend

### Étape 1: Accéder au Projet

```bash
cd c:\xampp\htdocs\TerangaLegumes
```

### Étape 2: Installer les Dépendances

```bash
npm install
```

Cette commande installera toutes les dépendances nécessaires :
- React et React DOM
- React Router pour la navigation
- TailwindCSS pour le styling
- Lucide React pour les icônes
- Vite comme build tool

### Étape 3: Configuration (Optionnel)

Si vous souhaitez modifier le port du serveur de développement, éditez `vite.config.js` :

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Modifier ce port si nécessaire
    open: true
  }
})
```

## 🔌 Configuration du Backend

### Étape 1: Démarrer XAMPP

1. Lancez le **XAMPP Control Panel**
2. Démarrez **Apache**
3. Démarrez **MySQL**

### Étape 2: Configuration de la Base de Données

#### Accéder à phpMyAdmin

1. Ouvrez votre navigateur
2. Allez sur `http://localhost/phpmyadmin`

#### Créer la Base de Données

**Option 1: Via l'interface phpMyAdmin**
1. Cliquez sur "Nouvelle base de données"
2. Nom: `teranga_legumes`
3. Interclassement: `utf8mb4_unicode_ci`
4. Cliquez sur "Créer"

**Option 2: Via SQL**
1. Cliquez sur l'onglet "SQL"
2. Copiez le contenu du fichier `database/schema.sql`
3. Cliquez sur "Exécuter"

### Étape 3: Importer le Schéma

1. Sélectionnez la base de données `teranga_legumes`
2. Cliquez sur "Importer"
3. Choisissez le fichier `database/schema.sql`
4. Cliquez sur "Exécuter"

Cela créera automatiquement :
- ✅ Toutes les tables nécessaires
- ✅ Les catégories de produits
- ✅ 12 produits d'exemple avec images

### Étape 4: Vérifier la Configuration PHP

Éditez `api/config/database.php` si nécessaire :

```php
private $host = "localhost";      // Hôte de la base de données
private $db_name = "teranga_legumes"; // Nom de la base de données
private $username = "root";       // Utilisateur MySQL (par défaut: root)
private $password = "";           // Mot de passe MySQL (vide par défaut)
```

## 🚀 Lancement de l'Application

### Mode Développement

#### Terminal 1: Frontend React

```bash
cd c:\xampp\htdocs\TerangaLegumes
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

#### Terminal 2: Backend PHP (XAMPP doit être lancé)

Le backend PHP est automatiquement accessible via XAMPP sur :
- API: `http://localhost/TerangaLegumes/api/`

### Tester l'API

Vous pouvez tester l'API avec ces URLs :

```
# Lister tous les produits
http://localhost/TerangaLegumes/api/products/read.php

# Créer une commande (POST)
http://localhost/TerangaLegumes/api/orders/create.php

# Envoyer un message de contact (POST)
http://localhost/TerangaLegumes/api/contact/create.php
```

## 🏗️ Build de Production

### Compiler le Frontend

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist/`

### Déployer en Production

1. Copiez le contenu du dossier `dist/` vers votre serveur web
2. Assurez-vous que le fichier `.htaccess` est présent
3. Configurez votre serveur pour pointer vers le dossier de production
4. Mettez à jour `api/config/database.php` avec les credentials de production

## 🔍 Vérification de l'Installation

### Checklist Frontend

- [ ] `npm install` s'est exécuté sans erreur
- [ ] `npm run dev` démarre le serveur
- [ ] L'application s'ouvre sur `http://localhost:3000`
- [ ] La page d'accueil s'affiche correctement
- [ ] Les produits sont visibles
- [ ] Le panier fonctionne

### Checklist Backend

- [ ] XAMPP Apache et MySQL sont démarrés
- [ ] phpMyAdmin est accessible
- [ ] La base de données `teranga_legumes` existe
- [ ] Les tables sont créées
- [ ] Les produits d'exemple sont insérés
- [ ] L'API retourne les produits

## 🐛 Dépannage

### Problème: npm install échoue

**Solution:**
```bash
# Nettoyer le cache npm
npm cache clean --force

# Supprimer node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstaller
npm install
```

### Problème: Port 3000 déjà utilisé

**Solution:**
Modifiez le port dans `vite.config.js` ou tuez le processus :

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Problème: Erreur de connexion MySQL

**Solutions:**
1. Vérifiez que MySQL est démarré dans XAMPP
2. Vérifiez les credentials dans `api/config/database.php`
3. Vérifiez que la base de données existe

### Problème: CORS Error

**Solution:**
Les headers CORS sont déjà configurés dans les fichiers API. Si le problème persiste :

1. Vérifiez que Apache est démarré
2. Vérifiez que `mod_headers` est activé dans Apache
3. Redémarrez Apache

### Problème: Images ne s'affichent pas

**Solution:**
Les images utilisent Unsplash. Vérifiez votre connexion internet.

### Problème: Styles Tailwind ne s'appliquent pas

**Solution:**
```bash
# Reconstruire les styles
npm run build

# Ou redémarrer le serveur de dev
npm run dev
```

## 📞 Support

Si vous rencontrez des problèmes non résolus :

1. Vérifiez la console du navigateur (F12)
2. Vérifiez les logs d'erreur de XAMPP
3. Consultez le fichier README.md
4. Contactez l'équipe de support

## 🎉 Installation Réussie !

Si tous les points de la checklist sont validés, votre installation est complète !

Vous pouvez maintenant :
- ✅ Naviguer sur le site
- ✅ Ajouter des produits au panier
- ✅ Passer des commandes
- ✅ Contacter l'équipe

**Bon développement avec Teranga Légumes ! 🌿**
