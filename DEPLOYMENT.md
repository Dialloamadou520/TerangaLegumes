# 🚀 Guide de Déploiement - Teranga Légumes

Ce guide vous accompagne dans le déploiement de Teranga Légumes en production.

## 📋 Table des Matières

1. [Préparation](#préparation)
2. [Build de Production](#build-de-production)
3. [Déploiement Frontend](#déploiement-frontend)
4. [Déploiement Backend](#déploiement-backend)
5. [Configuration du Serveur](#configuration-du-serveur)
6. [Optimisations](#optimisations)
7. [Monitoring](#monitoring)

## 🔧 Préparation

### Checklist Pré-Déploiement

- [ ] Tests complets effectués
- [ ] Variables d'environnement configurées
- [ ] Base de données de production créée
- [ ] Certificat SSL obtenu
- [ ] Nom de domaine configuré
- [ ] Backups configurés

### Variables d'Environnement

Créez un fichier `.env` basé sur `.env.example` :

```bash
cp .env.example .env
```

Configurez les variables pour la production :

```env
DB_HOST=votre-serveur-mysql.com
DB_NAME=teranga_legumes_prod
DB_USER=votre_utilisateur
DB_PASSWORD=mot_de_passe_securise

APP_URL=https://terangalegumes.sn
API_URL=https://api.terangalegumes.sn

NODE_ENV=production
```

## 🏗️ Build de Production

### 1. Installer les Dépendances

```bash
npm ci --production
```

### 2. Build du Frontend

```bash
npm run build
```

Cela génère le dossier `dist/` avec les fichiers optimisés.

### 3. Vérifier le Build

```bash
npm run preview
```

## 🌐 Déploiement Frontend

### Option 1: Serveur Apache/Nginx

#### Apache

1. **Copier les fichiers**

```bash
scp -r dist/* user@server:/var/www/terangalegumes/
```

2. **Configuration Apache**

Créez `/etc/apache2/sites-available/terangalegumes.conf` :

```apache
<VirtualHost *:80>
    ServerName terangalegumes.sn
    ServerAlias www.terangalegumes.sn
    
    DocumentRoot /var/www/terangalegumes
    
    <Directory /var/www/terangalegumes>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
        
        # Routing pour React Router
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>
    
    ErrorLog ${APACHE_LOG_DIR}/terangalegumes-error.log
    CustomLog ${APACHE_LOG_DIR}/terangalegumes-access.log combined
</VirtualHost>
```

3. **Activer le site**

```bash
sudo a2ensite terangalegumes
sudo a2enmod rewrite
sudo systemctl reload apache2
```

#### Nginx

Configuration `/etc/nginx/sites-available/terangalegumes` :

```nginx
server {
    listen 80;
    server_name terangalegumes.sn www.terangalegumes.sn;
    
    root /var/www/terangalegumes;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache statique
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### Option 2: Netlify

1. **Installer Netlify CLI**

```bash
npm install -g netlify-cli
```

2. **Déployer**

```bash
netlify deploy --prod --dir=dist
```

### Option 3: Vercel

```bash
npm install -g vercel
vercel --prod
```

## 🔌 Déploiement Backend

### 1. Préparer le Serveur

```bash
# Installer PHP et extensions
sudo apt update
sudo apt install php8.1 php8.1-mysql php8.1-mbstring php8.1-xml

# Installer MySQL
sudo apt install mysql-server
```

### 2. Copier les Fichiers API

```bash
scp -r api/* user@server:/var/www/api/
```

### 3. Configuration MySQL

```sql
CREATE DATABASE teranga_legumes_prod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'teranga_user'@'localhost' IDENTIFIED BY 'mot_de_passe_securise';
GRANT ALL PRIVILEGES ON teranga_legumes_prod.* TO 'teranga_user'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Importer le Schéma

```bash
mysql -u teranga_user -p teranga_legumes_prod < database/schema.sql
```

### 5. Configurer l'API

Éditez `api/config/database.php` avec les credentials de production.

## 🔒 SSL/HTTPS

### Avec Let's Encrypt (Gratuit)

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-apache

# Obtenir le certificat
sudo certbot --apache -d terangalegumes.sn -d www.terangalegumes.sn

# Renouvellement automatique
sudo certbot renew --dry-run
```

## ⚡ Optimisations

### Frontend

1. **Compression Gzip**

Activé automatiquement par Vite lors du build.

2. **Minification**

```javascript
// vite.config.js
export default defineConfig({
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
  },
})
```

3. **Code Splitting**

Déjà configuré par défaut avec Vite.

### Backend

1. **OPcache PHP**

```ini
; php.ini
opcache.enable=1
opcache.memory_consumption=128
opcache.max_accelerated_files=10000
opcache.revalidate_freq=2
```

2. **Cache MySQL**

```sql
SET GLOBAL query_cache_size = 67108864;
SET GLOBAL query_cache_type = 1;
```

### Base de Données

1. **Index**

```sql
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_season ON products(is_season);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
```

2. **Optimisation des Requêtes**

Utilisez `EXPLAIN` pour analyser les requêtes lentes.

## 📊 Monitoring

### 1. Logs Apache/Nginx

```bash
# Surveiller les erreurs
tail -f /var/log/apache2/terangalegumes-error.log

# Surveiller l'accès
tail -f /var/log/apache2/terangalegumes-access.log
```

### 2. Monitoring MySQL

```sql
SHOW PROCESSLIST;
SHOW STATUS LIKE 'Slow_queries';
```

### 3. Uptime Monitoring

Utilisez des services comme:
- UptimeRobot
- Pingdom
- StatusCake

### 4. Analytics

Intégrez Google Analytics ou Matomo pour suivre l'utilisation.

## 🔄 Mises à Jour

### Processus de Mise à Jour

1. **Backup**

```bash
# Base de données
mysqldump -u user -p teranga_legumes_prod > backup_$(date +%Y%m%d).sql

# Fichiers
tar -czf backup_files_$(date +%Y%m%d).tar.gz /var/www/terangalegumes
```

2. **Déployer la nouvelle version**

```bash
npm run build
scp -r dist/* user@server:/var/www/terangalegumes/
```

3. **Vérifier**

Testez toutes les fonctionnalités critiques.

## 🛡️ Sécurité

### Checklist Sécurité

- [ ] HTTPS activé
- [ ] Certificat SSL valide
- [ ] Headers de sécurité configurés
- [ ] Firewall activé
- [ ] Mots de passe forts
- [ ] Backups automatiques
- [ ] Mises à jour régulières
- [ ] Monitoring actif

### Headers de Sécurité

```apache
# .htaccess
Header set X-Content-Type-Options "nosniff"
Header set X-Frame-Options "SAMEORIGIN"
Header set X-XSS-Protection "1; mode=block"
Header set Referrer-Policy "strict-origin-when-cross-origin"
```

## 📱 CDN (Optionnel)

Pour améliorer les performances globales :

1. **Cloudflare** (Gratuit)
   - Protection DDoS
   - Cache global
   - SSL gratuit

2. **Configuration**
   - Pointez votre DNS vers Cloudflare
   - Activez le cache
   - Configurez les règles de page

## 🎯 Checklist Post-Déploiement

- [ ] Site accessible via HTTPS
- [ ] Toutes les pages se chargent correctement
- [ ] API fonctionne
- [ ] Formulaires fonctionnent
- [ ] Panier fonctionne
- [ ] Commandes peuvent être passées
- [ ] Emails sont envoyés (si configuré)
- [ ] Monitoring en place
- [ ] Backups configurés
- [ ] DNS propagé
- [ ] Certificat SSL valide

## 📞 Support

En cas de problème lors du déploiement :

1. Vérifiez les logs serveur
2. Vérifiez la console navigateur
3. Testez l'API directement
4. Consultez la documentation

---

**Bon déploiement ! 🚀**
