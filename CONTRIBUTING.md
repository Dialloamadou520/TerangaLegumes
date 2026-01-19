# 🤝 Guide de Contribution - Teranga Légumes

Merci de votre intérêt pour contribuer à Teranga Légumes ! Ce document vous guidera dans le processus de contribution.

## 📋 Table des Matières

1. [Code de Conduite](#code-de-conduite)
2. [Comment Contribuer](#comment-contribuer)
3. [Standards de Code](#standards-de-code)
4. [Processus de Pull Request](#processus-de-pull-request)
5. [Signaler des Bugs](#signaler-des-bugs)
6. [Proposer des Fonctionnalités](#proposer-des-fonctionnalités)

## 🌟 Code de Conduite

En participant à ce projet, vous acceptez de respecter notre code de conduite :

- Soyez respectueux et inclusif
- Acceptez les critiques constructives
- Concentrez-vous sur ce qui est meilleur pour la communauté
- Faites preuve d'empathie envers les autres membres

## 🚀 Comment Contribuer

### 1. Fork le Projet

Cliquez sur le bouton "Fork" en haut à droite du repository.

### 2. Cloner votre Fork

```bash
git clone https://github.com/votre-username/TerangaLegumes.git
cd TerangaLegumes
```

### 3. Créer une Branche

```bash
git checkout -b feature/ma-nouvelle-fonctionnalite
```

Conventions de nommage des branches :
- `feature/` - Nouvelles fonctionnalités
- `fix/` - Corrections de bugs
- `docs/` - Documentation
- `refactor/` - Refactoring de code
- `test/` - Ajout de tests

### 4. Faire vos Modifications

- Écrivez du code propre et bien commenté
- Suivez les standards de code du projet
- Testez vos modifications

### 5. Commit vos Changements

```bash
git add .
git commit -m "feat: ajout de la fonctionnalité X"
```

Conventions de messages de commit :
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `docs:` - Documentation
- `style:` - Formatage, point-virgules manquants, etc.
- `refactor:` - Refactoring de code
- `test:` - Ajout de tests
- `chore:` - Maintenance

### 6. Push vers votre Fork

```bash
git push origin feature/ma-nouvelle-fonctionnalite
```

### 7. Créer une Pull Request

1. Allez sur votre fork sur GitHub
2. Cliquez sur "New Pull Request"
3. Sélectionnez votre branche
4. Remplissez le template de PR
5. Soumettez la PR

## 💻 Standards de Code

### JavaScript/React

```javascript
// ✅ Bon
const ProductCard = ({ product }) => {
  const [isLoading, setIsLoading] = useState(false)
  
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
    </div>
  )
}

// ❌ Mauvais
const productcard = (props) => {
  return <div><h3>{props.product.name}</h3></div>
}
```

**Règles:**
- Utilisez des noms de composants en PascalCase
- Utilisez des hooks de manière appropriée
- Destructurez les props
- Utilisez des noms de variables descriptifs

### CSS/TailwindCSS

```jsx
// ✅ Bon
<button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
  Ajouter au panier
</button>

// ❌ Mauvais
<button className="btn-primary">
  Ajouter au panier
</button>
```

**Règles:**
- Utilisez les classes utilitaires Tailwind
- Évitez les styles inline
- Utilisez les couleurs du thème

### PHP

```php
// ✅ Bon
class Product {
    private $conn;
    
    public function __construct($db) {
        $this->conn = $db;
    }
    
    public function read() {
        $query = "SELECT * FROM products WHERE in_stock = TRUE";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }
}

// ❌ Mauvais
function getProducts() {
    global $db;
    return mysqli_query($db, "SELECT * FROM products");
}
```

**Règles:**
- Utilisez PDO au lieu de mysqli
- Utilisez des requêtes préparées
- Suivez les principes POO
- Gérez les erreurs correctement

## 🔄 Processus de Pull Request

### Checklist avant de Soumettre

- [ ] Le code compile sans erreurs
- [ ] Les tests passent (si applicable)
- [ ] Le code suit les standards du projet
- [ ] La documentation est à jour
- [ ] Les commits sont bien formatés
- [ ] La PR a une description claire

### Template de Pull Request

```markdown
## Description
Brève description de vos changements

## Type de Changement
- [ ] Bug fix
- [ ] Nouvelle fonctionnalité
- [ ] Breaking change
- [ ] Documentation

## Comment Tester
Étapes pour tester vos changements

## Captures d'Écran
Si applicable

## Checklist
- [ ] Mon code suit les standards du projet
- [ ] J'ai testé mes changements
- [ ] J'ai mis à jour la documentation
```

### Revue de Code

Votre PR sera revue par les mainteneurs. Soyez patient et réceptif aux commentaires.

## 🐛 Signaler des Bugs

### Avant de Signaler

1. Vérifiez que le bug n'a pas déjà été signalé
2. Assurez-vous que c'est bien un bug et non une fonctionnalité
3. Collectez les informations nécessaires

### Template de Bug Report

```markdown
## Description du Bug
Description claire et concise du bug

## Étapes pour Reproduire
1. Aller sur '...'
2. Cliquer sur '...'
3. Voir l'erreur

## Comportement Attendu
Ce qui devrait se passer

## Comportement Actuel
Ce qui se passe réellement

## Captures d'Écran
Si applicable

## Environnement
- OS: [e.g. Windows 10]
- Navigateur: [e.g. Chrome 120]
- Version Node: [e.g. 18.0.0]
```

## 💡 Proposer des Fonctionnalités

### Template de Feature Request

```markdown
## Problème à Résoudre
Quel problème cette fonctionnalité résout-elle ?

## Solution Proposée
Description de la fonctionnalité

## Alternatives Considérées
Autres solutions envisagées

## Informations Additionnelles
Contexte supplémentaire
```

## 🎯 Domaines de Contribution

### Frontend
- Amélioration de l'UI/UX
- Optimisation des performances
- Accessibilité
- Responsive design

### Backend
- API REST
- Optimisation des requêtes
- Sécurité
- Gestion des erreurs

### Documentation
- Guides d'utilisation
- Tutoriels
- Traductions
- Exemples de code

### Tests
- Tests unitaires
- Tests d'intégration
- Tests E2E

## 📚 Ressources

- [Documentation React](https://react.dev/)
- [Documentation TailwindCSS](https://tailwindcss.com/)
- [Documentation PHP](https://www.php.net/)
- [Guide Git](https://git-scm.com/doc)

## 🙏 Remerciements

Merci à tous les contributeurs qui aident à améliorer Teranga Légumes !

## 📞 Questions ?

Si vous avez des questions, n'hésitez pas à :
- Ouvrir une issue
- Contacter l'équipe
- Rejoindre notre communauté

---

**Ensemble, rendons les légumes frais accessibles à tous ! 🌿**
