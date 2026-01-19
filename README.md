# 🌿 Teranga Légumes

**La fraîcheur du marché, la teranga en plus**

Teranga Légumes est une plateforme moderne de vente et de livraison de légumes frais, conçue pour faciliter l'accès à des produits agricoles locaux, sains et de qualité au Sénégal.

![Teranga Légumes](https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200&h=400&fit=crop)

## 🎯 Objectif

Rendre les légumes frais accessibles à tous, à des prix justes, tout en promouvant la consommation locale et en soutenant les producteurs sénégalais.

## ✨ Fonctionnalités

- 🛒 **Catalogue de produits** - Navigation intuitive avec filtres par catégorie et recherche
- 🌱 **Produits de saison** - Mise en avant des légumes frais de saison
- 🛍️ **Panier intelligent** - Gestion complète du panier avec persistance locale
- 📦 **Processus de commande** - Formulaire de commande simple et efficace
- 📱 **Design responsive** - Interface optimisée pour tous les appareils
- 🎨 **UI moderne** - Design épuré avec TailwindCSS et composants réutilisables

## 🚀 Technologies Utilisées

### Frontend
- **React 18** - Bibliothèque JavaScript pour l'interface utilisateur
- **React Router** - Navigation entre les pages
- **TailwindCSS** - Framework CSS utilitaire pour le design
- **Lucide React** - Icônes modernes et élégantes
- **Vite** - Build tool rapide et moderne

### Backend (À venir)
- **PHP/MySQL** - API REST pour la gestion des produits et commandes
- **XAMPP** - Environnement de développement local

## 📋 Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn
- XAMPP (pour le backend PHP/MySQL)

## 🛠️ Installation

### 1. Cloner le projet

```bash
cd c:\xampp\htdocs\TerangaLegumes
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 📦 Scripts Disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm run preview` - Prévisualise la version de production
- `npm run lint` - Vérifie le code avec ESLint

## 🗂️ Structure du Projet

```
TerangaLegumes/
├── public/              # Fichiers statiques
├── src/
│   ├── components/      # Composants réutilisables
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── context/         # Contextes React
│   │   └── CartContext.jsx
│   ├── data/            # Données statiques
│   │   └── products.js
│   ├── pages/           # Pages de l'application
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── utils/           # Utilitaires
│   │   └── cn.js
│   ├── App.jsx          # Composant principal
│   ├── main.jsx         # Point d'entrée
│   └── index.css        # Styles globaux
├── api/                 # API Backend (à venir)
├── database/            # Scripts SQL (à venir)
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Palette de Couleurs

- **Primaire (Vert)** : #22c55e - Représente la fraîcheur et la nature
- **Jaune Teranga** : #FCD34D - Évoque la chaleur et l'hospitalité
- **Rouge** : #EF4444 - Pour les accents et alertes

## 📱 Pages de l'Application

1. **Accueil** - Page d'accueil avec présentation et produits vedettes
2. **Nos Produits** - Catalogue complet avec filtres et recherche
3. **Panier** - Gestion du panier d'achat
4. **Commande** - Formulaire de finalisation de commande
5. **À Propos** - Présentation de la mission et des valeurs
6. **Contact** - Formulaire de contact et informations

## 🔄 Fonctionnalités du Panier

- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique du total
- Persistance dans le localStorage
- Badge de notification sur l'icône panier

## 🌐 Déploiement

### Build de production

```bash
npm run build
```

Les fichiers compilés seront dans le dossier `dist/`

### Déploiement sur un serveur

1. Copier le contenu du dossier `dist/` vers votre serveur web
2. Configurer le serveur pour servir `index.html` pour toutes les routes
3. S'assurer que le backend API est accessible

## 🔮 Fonctionnalités Futures

- [ ] Authentification utilisateur
- [ ] Historique des commandes
- [ ] Système de paiement en ligne
- [ ] Notifications par email/SMS
- [ ] Programme de fidélité
- [ ] Application mobile (React Native)
- [ ] Tableau de bord administrateur
- [ ] Gestion des stocks en temps réel
- [ ] Système de notation et avis clients
- [ ] Intégration avec services de livraison

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 📞 Contact

**Teranga Légumes**
- Email: contact@terangalegumes.sn
- Téléphone: +221 XX XXX XX XX
- Adresse: Dakar, Sénégal

## 🙏 Remerciements

- Aux producteurs et maraîchers locaux du Sénégal
- À la communauté open-source pour les outils utilisés
- À tous ceux qui soutiennent l'agriculture locale

---

**Fait avec ❤️ au Sénégal**
