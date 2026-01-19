# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2024-12-30

### Ajouté

#### Frontend
- Interface utilisateur moderne avec React 18 et TailwindCSS
- Navigation fluide avec React Router
- Page d'accueil avec présentation et produits vedettes
- Catalogue de produits avec filtres et recherche
- Système de panier avec persistance localStorage
- Processus de commande complet
- Page À Propos avec mission et valeurs
- Page Contact avec formulaire
- Design responsive pour tous les appareils
- Composants réutilisables (Navbar, Footer, ProductCard)
- Context API pour la gestion du panier
- Icônes modernes avec Lucide React

#### Backend
- API REST en PHP
- Modèle de données pour les produits
- Endpoints pour la lecture des produits
- Endpoint pour la création de commandes
- Endpoint pour les messages de contact
- Configuration de base de données avec PDO
- Gestion des erreurs et validation des données

#### Base de Données
- Schéma complet avec 7 tables
- Tables: categories, products, customers, orders, order_items, contact_messages
- 6 catégories de légumes
- 12 produits d'exemple avec images
- Relations et contraintes d'intégrité

#### Documentation
- README.md complet avec instructions
- Guide d'installation détaillé (INSTALLATION.md)
- Guide de contribution (CONTRIBUTING.md)
- Changelog
- Licence MIT
- Fichier .env.example pour la configuration

#### Configuration
- Configuration Vite pour le développement
- Configuration TailwindCSS avec palette personnalisée
- Configuration ESLint pour la qualité du code
- Fichier .htaccess pour le routing
- Fichier .gitignore

### Fonctionnalités

- ✅ Catalogue de produits avec images
- ✅ Filtrage par catégorie
- ✅ Recherche de produits
- ✅ Filtre produits de saison
- ✅ Ajout au panier avec animation
- ✅ Gestion des quantités
- ✅ Calcul automatique du total
- ✅ Formulaire de commande
- ✅ Formulaire de contact
- ✅ Design responsive
- ✅ Navigation intuitive
- ✅ Persistance du panier

### Sécurité

- Requêtes préparées PDO contre les injections SQL
- Validation des données côté serveur
- Headers CORS configurés
- Sanitization des entrées utilisateur

### Performance

- Build optimisé avec Vite
- Images optimisées via Unsplash
- Lazy loading des composants
- CSS optimisé avec TailwindCSS

## [À venir] - Roadmap

### Version 1.1.0
- [ ] Authentification utilisateur
- [ ] Espace client personnel
- [ ] Historique des commandes
- [ ] Système de favoris

### Version 1.2.0
- [ ] Paiement en ligne (Wave, Orange Money)
- [ ] Notifications email
- [ ] Suivi de livraison
- [ ] Programme de fidélité

### Version 2.0.0
- [ ] Application mobile React Native
- [ ] Tableau de bord administrateur
- [ ] Gestion des stocks en temps réel
- [ ] Système de notation et avis
- [ ] Chat en direct avec support

---

Pour plus d'informations, consultez le [README.md](README.md)
