# 🔐 Guide d'Authentification Admin - Teranga Légumes

Guide complet pour l'authentification et la sécurité du tableau de bord administrateur.

## 🚀 Accès au Tableau de Bord

### URL de Connexion
```
http://localhost:3000/admin/login
```

### Identifiants par Défaut
```
Email: admin@terangalegumes.sn
Mot de passe: admin123
```

⚠️ **Important**: Changez ces identifiants en production !

---

## 📋 Configuration de la Base de Données

### 1. Créer la Table Admin

Exécutez le fichier SQL dans phpMyAdmin :

```bash
database/admin_users.sql
```

Ou copiez-collez ce code SQL :

```sql
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'super_admin') DEFAULT 'admin',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO admin_users (name, email, password, role) VALUES
('Administrateur', 'admin@terangalegumes.sn', 
 '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 
 'super_admin');
```

### 2. Vérifier l'Installation

Dans phpMyAdmin :
1. Sélectionnez la base `teranga_legumes`
2. Vérifiez que la table `admin_users` existe
3. Vérifiez qu'un utilisateur est présent

---

## 🔑 Système d'Authentification

### Fonctionnement

#### 1. Page de Connexion
- Formulaire avec email et mot de passe
- Validation côté client
- Messages d'erreur clairs
- Design moderne et sécurisé

#### 2. Vérification Backend
```php
// api/admin/login.php
- Vérification de l'email dans la base de données
- Comparaison du mot de passe hashé
- Génération d'un token de session
- Mise à jour de la date de dernière connexion
```

#### 3. Stockage de la Session
```javascript
// localStorage
{
  id: 1,
  name: "Administrateur",
  email: "admin@terangalegumes.sn",
  token: "generated-token"
}
```

#### 4. Protection des Routes
```javascript
// ProtectedRoute.jsx
- Vérifie si l'utilisateur est authentifié
- Redirige vers /admin/login si non connecté
- Affiche un loader pendant la vérification
```

---

## 🛡️ Sécurité

### Mots de Passe

#### Hashage Sécurisé
Les mots de passe sont hashés avec `password_hash()` de PHP :

```php
// Créer un nouveau mot de passe
$password = 'mon_mot_de_passe';
$hash = password_hash($password, PASSWORD_DEFAULT);
```

#### Vérification
```php
// Vérifier un mot de passe
if (password_verify($password, $hash)) {
    // Mot de passe correct
}
```

### Tokens de Session

#### Génération
```php
$token = bin2hex(random_bytes(32));
```

#### Stockage
- Token stocké dans localStorage (frontend)
- À améliorer : Utiliser httpOnly cookies en production

---

## 👤 Gestion des Utilisateurs Admin

### Créer un Nouvel Administrateur

#### Via phpMyAdmin

1. Générer le hash du mot de passe :
```php
<?php
echo password_hash('nouveau_mot_de_passe', PASSWORD_DEFAULT);
?>
```

2. Insérer dans la base de données :
```sql
INSERT INTO admin_users (name, email, password, role) VALUES
('Nom Admin', 'email@example.com', 'hash_généré', 'admin');
```

#### Via Script PHP

Créez un fichier `create_admin.php` :

```php
<?php
include_once 'api/config/database.php';

$database = new Database();
$db = $database->getConnection();

$name = "Nouveau Admin";
$email = "nouveau@terangalegumes.sn";
$password = password_hash("mot_de_passe", PASSWORD_DEFAULT);
$role = "admin";

$query = "INSERT INTO admin_users (name, email, password, role) 
          VALUES (:name, :email, :password, :role)";
$stmt = $db->prepare($query);
$stmt->bindParam(':name', $name);
$stmt->bindParam(':email', $email);
$stmt->bindParam(':password', $password);
$stmt->bindParam(':role', $role);

if ($stmt->execute()) {
    echo "Admin créé avec succès!";
} else {
    echo "Erreur lors de la création";
}
?>
```

### Rôles Disponibles

#### super_admin
- Accès complet
- Peut gérer les autres admins
- Toutes les permissions

#### admin
- Accès au dashboard
- Gestion des produits, commandes, clients
- Pas de gestion des admins

---

## 🔄 Flux d'Authentification

### 1. Connexion

```
Utilisateur entre email/password
        ↓
Frontend envoie à /api/admin/login.php
        ↓
Backend vérifie les credentials
        ↓
Si valide: Retourne user + token
        ↓
Frontend stocke dans localStorage
        ↓
Redirection vers /admin
```

### 2. Navigation

```
Utilisateur accède à /admin/*
        ↓
ProtectedRoute vérifie localStorage
        ↓
Si token présent: Affiche la page
Si absent: Redirige vers /admin/login
```

### 3. Déconnexion

```
Utilisateur clique sur "Déconnexion"
        ↓
Frontend supprime localStorage
        ↓
Redirection vers /admin/login
```

---

## 🧪 Tests

### Tester la Connexion

1. **Accéder à la page de connexion**
   ```
   http://localhost:3000/admin/login
   ```

2. **Utiliser les identifiants de test**
   ```
   Email: admin@terangalegumes.sn
   Mot de passe: admin123
   ```

3. **Vérifier la redirection**
   - Doit rediriger vers `/admin`
   - Nom affiché dans le header
   - Bouton déconnexion visible

4. **Tester la protection**
   - Se déconnecter
   - Essayer d'accéder à `/admin`
   - Doit rediriger vers `/admin/login`

---

## 🔧 Configuration

### Variables d'Environnement

Créez un fichier `.env` :

```env
# JWT Secret (pour tokens sécurisés)
JWT_SECRET=votre_secret_tres_long_et_aleatoire

# Session timeout (en secondes)
SESSION_TIMEOUT=3600

# Nombre max de tentatives de connexion
MAX_LOGIN_ATTEMPTS=5
```

### Configuration API

Dans `api/admin/login.php`, vous pouvez ajouter :

```php
// Limitation des tentatives
$max_attempts = 5;
$lockout_time = 900; // 15 minutes

// Vérifier les tentatives
$query = "SELECT login_attempts, last_attempt 
          FROM admin_users WHERE email = :email";
// ... logique de limitation
```

---

## 🚨 Améliorations de Sécurité

### Pour la Production

#### 1. HTTPS Obligatoire
```apache
# .htaccess
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

#### 2. Tokens JWT
Remplacer les tokens simples par JWT :

```bash
npm install jsonwebtoken
```

```javascript
// Backend
const jwt = require('jsonwebtoken');
const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
  expiresIn: '1h'
});
```

#### 3. Rate Limiting
Limiter les tentatives de connexion :

```php
// Après 5 tentatives échouées
if ($attempts >= 5) {
    $lockout_until = time() + 900; // 15 minutes
    // Bloquer les tentatives
}
```

#### 4. 2FA (Authentification à 2 Facteurs)
Ajouter une couche de sécurité supplémentaire :

```bash
npm install speakeasy qrcode
```

#### 5. Logs de Sécurité
Enregistrer toutes les tentatives de connexion :

```sql
CREATE TABLE admin_login_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    admin_id INT,
    email VARCHAR(100),
    ip_address VARCHAR(45),
    success BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📊 Monitoring

### Surveiller les Connexions

```sql
-- Dernières connexions
SELECT name, email, last_login 
FROM admin_users 
ORDER BY last_login DESC;

-- Tentatives échouées
SELECT email, COUNT(*) as attempts
FROM admin_login_logs
WHERE success = FALSE
AND created_at > NOW() - INTERVAL 1 HOUR
GROUP BY email;
```

---

## 🆘 Dépannage

### Impossible de se connecter

#### Vérifier la base de données
```sql
SELECT * FROM admin_users WHERE email = 'admin@terangalegumes.sn';
```

#### Réinitialiser le mot de passe
```sql
UPDATE admin_users 
SET password = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
WHERE email = 'admin@terangalegumes.sn';
-- Mot de passe: admin123
```

#### Vérifier l'API
```bash
# Tester l'endpoint
curl -X POST http://localhost/TerangaLegumes/api/admin/login.php \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@terangalegumes.sn","password":"admin123"}'
```

### Déconnexion automatique

#### Augmenter le timeout
```javascript
// AuthContext.jsx
// Ajouter un timeout de session
useEffect(() => {
  const timeout = setTimeout(() => {
    logout();
  }, 3600000); // 1 heure
  
  return () => clearTimeout(timeout);
}, []);
```

---

## 📞 Support

Pour toute question sur l'authentification :
- Consulter ce guide
- Vérifier les logs PHP
- Tester l'API directement

---

**Système d'authentification sécurisé pour Teranga Légumes** 🔐
