# Configuration WhatsApp pour les Notifications de Commandes

## Vue d'ensemble
Le système envoie automatiquement une notification WhatsApp à l'administrateur chaque fois qu'un client valide une commande.

## Prérequis
Pour activer les notifications WhatsApp, vous devez :
1. Avoir un compte WhatsApp Business
2. Créer une application sur Meta for Developers
3. Obtenir les credentials de l'API WhatsApp Business

## Étapes de Configuration

### 1. Créer une Application Meta

1. Allez sur [Meta for Developers](https://developers.facebook.com/)
2. Créez une nouvelle application
3. Ajoutez le produit "WhatsApp" à votre application

### 2. Obtenir les Credentials

Vous aurez besoin de :
- **WHATSAPP_API_TOKEN** : Token d'accès permanent de votre application
- **WHATSAPP_PHONE_NUMBER_ID** : ID du numéro de téléphone WhatsApp Business
- **WHATSAPP_ADMIN_PHONE** : Votre numéro de téléphone (format international sans +, ex: 221771234567)

### 3. Configuration du fichier .env

Créez un fichier `.env` à la racine du projet (si ce n'est pas déjà fait) et ajoutez :

```env
# Configuration WhatsApp Business API
WHATSAPP_API_URL=https://graph.facebook.com/v18.0
WHATSAPP_API_TOKEN=votre_token_ici
WHATSAPP_PHONE_NUMBER_ID=votre_phone_number_id_ici
WHATSAPP_ADMIN_PHONE=221xxxxxxxxx
```

### 4. Charger les Variables d'Environnement en PHP

Ajoutez ce code dans votre fichier `api/config/database.php` ou créez un fichier `api/config/env.php` :

```php
<?php
// Charger les variables d'environnement
$envFile = __DIR__ . '/../../.env';
if (file_exists($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) {
            continue;
        }
        list($name, $value) = explode('=', $line, 2);
        $name = trim($name);
        $value = trim($value);
        if (!array_key_exists($name, $_SERVER) && !array_key_exists($name, $_ENV)) {
            putenv(sprintf('%s=%s', $name, $value));
            $_ENV[$name] = $value;
            $_SERVER[$name] = $value;
        }
    }
}
?>
```

## Format du Message WhatsApp

Lorsqu'une commande est validée, vous recevrez un message formaté contenant :

```
🛒 NOUVELLE COMMANDE

📋 Commande #123

👤 Client:
Nom: Prénom Nom
Téléphone: 221771234567
Email: client@example.com

📍 Livraison:
Adresse: Adresse complète
Ville: Dakar

🛍️ Articles:
• Produit 1 x2 - 5 000 FCFA
• Produit 2 x1 - 3 000 FCFA

💰 Total: 8 000 FCFA

📝 Notes: Notes du client (si présentes)

⏰ 03/01/2026 à 16:30
```

## Test de la Configuration

Pour tester si la configuration fonctionne :

1. Assurez-vous que toutes les variables d'environnement sont correctement configurées
2. Créez une commande test via l'interface
3. Vérifiez que vous recevez la notification sur WhatsApp

## Dépannage

### Aucune notification reçue
- Vérifiez que le fichier `.env` existe et contient les bonnes valeurs
- Vérifiez que les variables d'environnement sont chargées (ajoutez `var_dump(getenv('WHATSAPP_API_TOKEN'));` pour tester)
- Vérifiez les logs PHP pour voir les erreurs éventuelles
- Assurez-vous que votre token WhatsApp est valide et n'a pas expiré

### Erreur d'API WhatsApp
- Vérifiez que votre numéro de téléphone est au format international (221xxxxxxxxx pour le Sénégal)
- Assurez-vous que votre compte WhatsApp Business est vérifié
- Vérifiez les limites de votre compte (nombre de messages par jour)

## Sécurité

⚠️ **Important** : 
- Ne commitez JAMAIS le fichier `.env` dans Git
- Le fichier `.env` est déjà dans `.gitignore`
- Gardez vos tokens secrets et ne les partagez pas

## Support

Pour obtenir de l'aide sur l'API WhatsApp Business :
- [Documentation officielle WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)
- [Guide de démarrage rapide](https://developers.facebook.com/docs/whatsapp/cloud-api/get-started)
