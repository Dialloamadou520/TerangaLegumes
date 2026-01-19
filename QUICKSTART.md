# 🚀 Démarrage Rapide - Teranga Légumes

Guide de démarrage rapide pour lancer la plateforme en quelques minutes.

## ⚡ Installation Express

### 1. Installer les dépendances (2 minutes)

```bash
cd c:\xampp\htdocs\TerangaLegumes
npm install
```

### 2. Configurer la base de données (3 minutes)

#### Démarrer XAMPP
1. Ouvrir **XAMPP Control Panel**
2. Cliquer sur **Start** pour Apache
3. Cliquer sur **Start** pour MySQL

#### Créer la base de données
1. Ouvrir `http://localhost/phpmyadmin`
2. Cliquer sur **SQL**
3. Copier-coller le contenu de `database/schema.sql`
4. Cliquer sur **Exécuter**

✅ La base de données est créée avec 12 produits d'exemple !

### 3. Lancer l'application (1 minute)

```bash
npm run dev
```

🎉 L'application s'ouvre automatiquement sur `http://localhost:3000`

## 📱 Tester les Fonctionnalités

### Navigation
- **Accueil** : `http://localhost:3000/`
- **Produits** : `http://localhost:3000/products`
- **Panier** : `http://localhost:3000/cart`
- **À Propos** : `http://localhost:3000/about`
- **Contact** : `http://localhost:3000/contact`

### Scénario de Test Complet

1. **Parcourir les produits**
   - Aller sur la page Produits
   - Utiliser les filtres par catégorie
   - Rechercher "tomate"
   - Activer "Produits de saison uniquement"

2. **Ajouter au panier**
   - Cliquer sur "Ajouter" sur plusieurs produits
   - Vérifier le badge de notification sur l'icône panier
   - Aller sur la page Panier

3. **Gérer le panier**
   - Modifier les quantités avec +/-
   - Supprimer un produit
   - Vérifier le calcul du total

4. **Passer une commande**
   - Cliquer sur "Passer la commande"
   - Remplir le formulaire
   - Soumettre la commande
   - Voir la confirmation

5. **Contacter l'équipe**
   - Aller sur Contact
   - Remplir le formulaire
   - Envoyer le message

## 🛠️ Commandes Utiles

```bash
# Développement
npm run dev          # Lancer le serveur de dev

# Production
npm run build        # Compiler pour production
npm run preview      # Prévisualiser le build

# Qualité du code
npm run lint         # Vérifier le code
```

## 🎨 Personnalisation Rapide

### Modifier les couleurs

Éditez `tailwind.config.js` :

```javascript
colors: {
  primary: {
    600: '#22c55e',  // Votre couleur principale
  }
}
```

### Ajouter des produits

Éditez `src/data/products.js` ou ajoutez-les via phpMyAdmin.

### Modifier le logo

Remplacez `public/logo.svg` par votre logo.

## 📊 Structure des Fichiers Clés

```
TerangaLegumes/
├── src/
│   ├── pages/           # Pages de l'application
│   ├── components/      # Composants réutilisables
│   ├── context/         # Gestion d'état
│   └── data/           # Données statiques
├── api/                # Backend PHP
├── database/           # Scripts SQL
└── public/             # Fichiers statiques
```

## 🐛 Problèmes Courants

### Le serveur ne démarre pas
```bash
# Vérifier si le port 3000 est libre
netstat -ano | findstr :3000

# Utiliser un autre port
# Modifier vite.config.js, ligne "port: 3000"
```

### Les produits ne s'affichent pas
- Vérifier que XAMPP MySQL est démarré
- Vérifier que la base de données est créée
- Vérifier `api/config/database.php`

### Erreur npm install
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Images ne se chargent pas
- Vérifier la connexion internet (images Unsplash)
- Les images se chargeront une fois en ligne

## 📚 Prochaines Étapes

1. ✅ Tester toutes les fonctionnalités
2. 📖 Lire le [README.md](README.md) complet
3. 🔧 Consulter [INSTALLATION.md](INSTALLATION.md) pour plus de détails
4. 🚀 Voir [DEPLOYMENT.md](DEPLOYMENT.md) pour le déploiement

## 💡 Astuces

- **F12** pour ouvrir les DevTools et voir les erreurs
- **Ctrl+C** dans le terminal pour arrêter le serveur
- Le panier est sauvegardé dans le localStorage
- Les modifications de code rechargent automatiquement la page

## 🎯 Fonctionnalités Disponibles

- ✅ Catalogue de 12 produits
- ✅ 6 catégories de légumes
- ✅ Recherche et filtres
- ✅ Panier avec persistance
- ✅ Processus de commande
- ✅ Formulaire de contact
- ✅ Design responsive
- ✅ Interface en français

## 📞 Besoin d'Aide ?

- 📖 Documentation complète : [README.md](README.md)
- 🔧 Guide d'installation : [INSTALLATION.md](INSTALLATION.md)
- 🤝 Guide de contribution : [CONTRIBUTING.md](CONTRIBUTING.md)

---

**Temps total d'installation : ~6 minutes**

**Bon développement avec Teranga Légumes ! 🌿**
