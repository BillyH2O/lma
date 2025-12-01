# Configuration des variables d'environnement

Pour que le formulaire de contact fonctionne, vous devez configurer les variables d'environnement suivantes dans un fichier `.env.local` à la racine du projet.

## Variables requises

```env
EMAIL_USER=votre-email@gmail.com
EMAIL_PASSWORD=votre-mot-de-passe-application
ADMIN_EMAIL=contact@lma.industries
```

### Configuration Gmail

1. Activez l'authentification à deux facteurs sur votre compte Gmail
2. Générez un mot de passe d'application :
   - Allez dans votre compte Google > Sécurité
   - Sous "Connexion à Google", sélectionnez "Validation en deux étapes"
   - En bas, sélectionnez "Mots de passe des applications"
   - Générez un mot de passe pour "Mail"

## Exemple de fichier .env.local

```env
EMAIL_USER=votre-email@gmail.com
EMAIL_PASSWORD=votre-mot-de-passe-application
ADMIN_EMAIL=contact@lma.industries
```

## Installation

Après avoir configuré les variables d'environnement, installez les dépendances :

```bash
npm install
```

## Test

Une fois configuré, vous pouvez tester le formulaire de contact sur la page `/contact`.

