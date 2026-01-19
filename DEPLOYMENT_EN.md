# 🚀 Deployment Guide - Teranga Légumes

This guide walks you through deploying Teranga Légumes to production.

## 📋 Table of Contents

1. [Preparation](#preparation)
2. [Production Build](#production-build)
3. [Frontend Deployment](#frontend-deployment)
4. [Backend Deployment](#backend-deployment)
5. [Server Configuration](#server-configuration)
6. [Optimizations](#optimizations)
7. [Monitoring](#monitoring)

## 🔧 Preparation

### Pre-Deployment Checklist

- [ ] Complete tests performed
- [ ] Environment variables configured
- [ ] Production database created
- [ ] SSL certificate obtained
- [ ] Domain name configured
- [ ] Backups configured

### Environment Variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Configure variables for production:

```env
DB_HOST=your-mysql-server.com
DB_NAME=teranga_legumes_prod
DB_USER=your_user
DB_PASSWORD=secure_password

APP_URL=https://terangalegumes.sn
API_URL=https://api.terangalegumes.sn

NODE_ENV=production
```

## 🏗️ Production Build

### 1. Install Dependencies

```bash
npm ci --production
```

### 2. Build Frontend

```bash
npm run build
```

This generates the `dist/` folder with optimized files.

### 3. Verify Build

```bash
npm run preview
```

## 🌐 Frontend Deployment

### Option 1: Apache/Nginx Server

#### Apache

1. **Copy files**

```bash
scp -r dist/* user@server:/var/www/terangalegumes/
```

2. **Apache Configuration**

Create `/etc/apache2/sites-available/terangalegumes.conf`:

```apache
<VirtualHost *:80>
    ServerName terangalegumes.sn
    ServerAlias www.terangalegumes.sn
    
    DocumentRoot /var/www/terangalegumes
    
    <Directory /var/www/terangalegumes>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
        
        # Routing for React Router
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

3. **Enable site**

```bash
sudo a2ensite terangalegumes
sudo a2enmod rewrite
sudo systemctl reload apache2
```

#### Nginx

Configuration `/etc/nginx/sites-available/terangalegumes`:

```nginx
server {
    listen 80;
    server_name terangalegumes.sn www.terangalegumes.sn;
    
    root /var/www/terangalegumes;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Static cache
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

1. **Install Netlify CLI**

```bash
npm install -g netlify-cli
```

2. **Deploy**

```bash
netlify deploy --prod --dir=dist
```

### Option 3: Vercel

```bash
npm install -g vercel
vercel --prod
```

## 🔌 Backend Deployment

### 1. Prepare Server

```bash
# Install PHP and extensions
sudo apt update
sudo apt install php8.1 php8.1-mysql php8.1-mbstring php8.1-xml

# Install MySQL
sudo apt install mysql-server
```

### 2. Copy API Files

```bash
scp -r api/* user@server:/var/www/api/
```

### 3. MySQL Configuration

```sql
CREATE DATABASE teranga_legumes_prod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'teranga_user'@'localhost' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON teranga_legumes_prod.* TO 'teranga_user'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Import Schema

```bash
mysql -u teranga_user -p teranga_legumes_prod < database/schema.sql
```

### 5. Configure API

Edit `api/config/database.php` with production credentials.

## 🔒 SSL/HTTPS

### With Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-apache

# Obtain certificate
sudo certbot --apache -d terangalegumes.sn -d www.terangalegumes.sn

# Automatic renewal
sudo certbot renew --dry-run
```

## ⚡ Optimizations

### Frontend

1. **Gzip Compression**

Automatically enabled by Vite during build.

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

Already configured by default with Vite.

### Backend

1. **PHP OPcache**

```ini
; php.ini
opcache.enable=1
opcache.memory_consumption=128
opcache.max_accelerated_files=10000
opcache.revalidate_freq=2
```

2. **MySQL Cache**

```sql
SET GLOBAL query_cache_size = 67108864;
SET GLOBAL query_cache_type = 1;
```

### Database

1. **Indexes**

```sql
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_season ON products(is_season);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
```

2. **Query Optimization**

Use `EXPLAIN` to analyze slow queries.

## 📊 Monitoring

### 1. Apache/Nginx Logs

```bash
# Monitor errors
tail -f /var/log/apache2/terangalegumes-error.log

# Monitor access
tail -f /var/log/apache2/terangalegumes-access.log
```

### 2. MySQL Monitoring

```sql
SHOW PROCESSLIST;
SHOW STATUS LIKE 'Slow_queries';
```

### 3. Uptime Monitoring

Use services like:
- UptimeRobot
- Pingdom
- StatusCake

### 4. Analytics

Integrate Google Analytics or Matomo to track usage.

## 🔄 Updates

### Update Process

1. **Backup**

```bash
# Database
mysqldump -u user -p teranga_legumes_prod > backup_$(date +%Y%m%d).sql

# Files
tar -czf backup_files_$(date +%Y%m%d).tar.gz /var/www/terangalegumes
```

2. **Deploy new version**

```bash
npm run build
scp -r dist/* user@server:/var/www/terangalegumes/
```

3. **Verify**

Test all critical features.

## 🛡️ Security

### Security Checklist

- [ ] HTTPS enabled
- [ ] Valid SSL certificate
- [ ] Security headers configured
- [ ] Firewall enabled
- [ ] Strong passwords
- [ ] Automatic backups
- [ ] Regular updates
- [ ] Active monitoring

### Security Headers

```apache
# .htaccess
Header set X-Content-Type-Options "nosniff"
Header set X-Frame-Options "SAMEORIGIN"
Header set X-XSS-Protection "1; mode=block"
Header set Referrer-Policy "strict-origin-when-cross-origin"
```

## 📱 CDN (Optional)

To improve overall performance:

1. **Cloudflare** (Free)
   - DDoS protection
   - Global cache
   - Free SSL

2. **Configuration**
   - Point your DNS to Cloudflare
   - Enable cache
   - Configure page rules

## 🎯 Post-Deployment Checklist

- [ ] Site accessible via HTTPS
- [ ] All pages load correctly
- [ ] API works
- [ ] Forms work
- [ ] Cart works
- [ ] Orders can be placed
- [ ] Emails are sent (if configured)
- [ ] Monitoring in place
- [ ] Backups configured
- [ ] DNS propagated
- [ ] Valid SSL certificate

## 📞 Support

In case of deployment issues:

1. Check server logs
2. Check browser console
3. Test API directly
4. Consult documentation

---

**Happy deploying! 🚀**
