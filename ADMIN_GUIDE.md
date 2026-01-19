# 🔐 Guide d'Administration - Teranga Légumes

Guide complet pour utiliser le tableau de bord administrateur.

## 📊 Accès au Tableau de Bord

### URL d'Accès
```
http://localhost:3000/admin
```

### Navigation
Le tableau de bord admin dispose de 4 sections principales :
- **Tableau de Bord** - Vue d'ensemble et statistiques
- **Produits** - Gestion du catalogue
- **Commandes** - Suivi et gestion des commandes
- **Clients** - Base de données clients

---

## 📈 Tableau de Bord (Dashboard)

### Métriques Principales

#### 1. Cartes de Statistiques
- **Chiffre d'Affaires** - Revenu total avec croissance
- **Commandes** - Nombre total de commandes
- **Clients** - Nombre de clients enregistrés
- **Produits** - Nombre de produits en stock

#### 2. Indicateurs de Performance
- **Panier Moyen** - Valeur moyenne par commande
- **Taux de Conversion** - Pourcentage visiteurs → clients
- **Abandon de Panier** - Taux d'abandon (à optimiser)

#### 3. Produits les Plus Vendus
Top 5 des produits par :
- Nombre de ventes
- Chiffre d'affaires généré

#### 4. Zones de Livraison Populaires
Répartition géographique des commandes :
- Dakar Plateau
- Almadies
- Ouakam
- Mermoz
- Autres zones

#### 5. Commandes Récentes
Liste des 5 dernières commandes avec :
- ID commande
- Client
- Montant
- Statut
- Date

---

## 📦 Gestion des Produits

### Fonctionnalités

#### Lister les Produits
- Vue tableau avec toutes les informations
- Recherche par nom
- Filtrage par catégorie

#### Ajouter un Produit
1. Cliquer sur "Ajouter un produit"
2. Remplir le formulaire :
   - Nom du produit
   - Catégorie
   - Prix (FCFA)
   - Unité (kg, pièce, etc.)
   - Image (URL)
   - Description
   - Stock disponible
   - Produit de saison (Oui/Non)
3. Valider

#### Modifier un Produit
1. Cliquer sur l'icône crayon (Edit)
2. Modifier les informations
3. Enregistrer

#### Supprimer un Produit
1. Cliquer sur l'icône corbeille (Trash)
2. Confirmer la suppression

### Informations Affichées
- Nom du produit
- Catégorie
- Prix unitaire
- Stock disponible
- Statut (En stock / Rupture)

---

## 🛒 Gestion des Commandes

### Vue d'Ensemble

#### Filtrage
Filtrer les commandes par statut :
- Tous les statuts
- En attente
- Confirmée
- En cours
- Livrée
- Annulée

#### Informations par Commande
- **ID** - Numéro unique de commande
- **Client** - Nom et email
- **Articles** - Nombre d'articles
- **Montant** - Total en FCFA
- **Statut** - État actuel
- **Date** - Date de commande

### Gestion des Statuts

#### Workflow de Commande
```
En attente → Confirmée → En cours → Livrée
                ↓
            Annulée
```

#### Modifier le Statut
1. Sélectionner le nouveau statut dans le menu déroulant
2. Le changement est automatique

#### Voir les Détails
Cliquer sur l'icône œil pour voir :
- Détails complets de la commande
- Liste des produits
- Informations de livraison
- Historique des statuts

---

## 👥 Gestion des Clients

### Vue Clients

#### Informations Affichées
Chaque carte client affiche :
- **Nom complet**
- **Email**
- **Téléphone**
- **Ville**
- **Nombre de commandes**
- **Total dépensé**
- **Date dernière commande**

#### Tri
Les clients sont triés par :
- Total dépensé (décroissant)
- Clients les plus fidèles en premier

### Métriques Client

#### Segmentation
- **VIP** - Plus de 200,000 FCFA dépensés
- **Fidèle** - Plus de 10 commandes
- **Nouveau** - Moins de 3 commandes

---

## 🔧 API Backend Admin

### Endpoints Disponibles

#### Statistiques
```
GET /api/admin/stats.php
```
Retourne toutes les statistiques du dashboard

#### Commandes
```
GET /api/admin/orders.php?status=all
PUT /api/admin/orders.php
```
Lister et mettre à jour les commandes

#### Clients
```
GET /api/admin/customers.php
```
Lister tous les clients avec statistiques

#### Produits
```
GET /api/products/read.php
POST /api/products/create.php (à créer)
PUT /api/products/update.php
DELETE /api/products/delete.php
```

---

## 📊 Métriques à Suivre

### KPIs Essentiels

#### 1. Taux de Conversion
```
Formule: (Nombre de commandes / Nombre de visiteurs) × 100
Objectif: > 3%
```

#### 2. Panier Moyen
```
Formule: Chiffre d'affaires / Nombre de commandes
Objectif: > 15,000 FCFA
```

#### 3. Taux d'Abandon de Panier
```
Formule: (Paniers abandonnés / Paniers créés) × 100
Objectif: < 60%
```

#### 4. Valeur Vie Client (CLV)
```
Formule: Panier moyen × Fréquence d'achat × Durée de vie
```

#### 5. Taux de Rétention
```
Formule: (Clients récurrents / Total clients) × 100
Objectif: > 40%
```

---

## 🎯 Actions Recommandées

### Quotidiennes
- [ ] Vérifier les nouvelles commandes
- [ ] Mettre à jour les statuts de livraison
- [ ] Répondre aux messages de contact
- [ ] Vérifier les stocks faibles

### Hebdomadaires
- [ ] Analyser les produits les plus vendus
- [ ] Identifier les produits à faible rotation
- [ ] Examiner les zones de livraison
- [ ] Contacter les clients VIP

### Mensuelles
- [ ] Analyser le taux de conversion
- [ ] Évaluer le panier moyen
- [ ] Calculer la valeur vie client
- [ ] Planifier les promotions
- [ ] Mettre à jour le catalogue

---

## 🚨 Alertes et Notifications

### Alertes Importantes

#### Stock Faible
- Produit < 10 unités
- Action: Réapprovisionner

#### Commande en Attente
- Commande > 24h sans confirmation
- Action: Contacter le client

#### Abandon de Panier
- Panier > 48h sans commande
- Action: Email de rappel

---

## 🔒 Sécurité

### Bonnes Pratiques

1. **Accès Restreint**
   - URL admin non publique
   - Authentification requise (à implémenter)

2. **Sauvegarde Régulière**
   - Backup quotidien de la base de données
   - Sauvegarde des images produits

3. **Logs d'Activité**
   - Enregistrer les modifications
   - Tracer les actions admin

---

## 📱 Responsive

Le tableau de bord est optimisé pour :
- **Desktop** - Expérience complète
- **Tablette** - Navigation adaptée
- **Mobile** - Vue simplifiée

---

## 🆘 Dépannage

### Problèmes Courants

#### Les statistiques ne se chargent pas
```
Solution:
1. Vérifier que XAMPP MySQL est démarré
2. Vérifier la connexion dans api/config/database.php
3. Consulter les logs d'erreur PHP
```

#### Impossible de modifier un produit
```
Solution:
1. Vérifier les permissions de fichiers
2. Vérifier la connexion API
3. Consulter la console navigateur (F12)
```

#### Les commandes n'apparaissent pas
```
Solution:
1. Vérifier que des commandes existent en DB
2. Tester l'endpoint: /api/admin/orders.php
3. Vérifier les erreurs SQL
```

---

## 📞 Support

Pour toute question sur l'administration :
- Consulter la documentation technique
- Vérifier les logs d'erreur
- Contacter le support technique

---

**Tableau de bord créé pour Teranga Légumes** 🌿
