# Gestion Scolaire — Module

Prototype ReactJS de gestion des frais scolaires.

## Installation

```bash
npm install
npm run dev
```

## Configuration EmailJS (obligatoire pour les emails)

1. Créer un compte sur https://www.emailjs.com (gratuit)
2. Ajouter un service email (Gmail, Outlook...)
3. Créer **2 templates** avec les variables suivantes :

   **Template Inscription** (`VITE_EMAILJS_TEMPLATE_INSCRIPTION_ID`) :
   - `{{to_name}}` — Nom de l'élève
   - `{{to_email}}` — Email du parent (champ "To email")
   - `{{matricule}}` — Matricule généré
   - `{{classe}}` — Classe de l'élève

   **Template Notification** (`VITE_EMAILJS_TEMPLATE_NOTIF_ID`) :
   - `{{to_email}}` — Destinataire
   - `{{subject}}` — Objet
   - `{{message}}` — Corps du message

4. Copier `.env.example` en `.env` et remplir :
```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_INSCRIPTION_ID=template_xxxxxxx
VITE_EMAILJS_TEMPLATE_NOTIF_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

## Connexion Dashboard (mode test)

- Email : `admin@ecole.com`
- Mot de passe : `admin123`

## Déploiement Netlify

```bash
npm run build
# Drag & drop le dossier dist/ sur app.netlify.com/drop
# Ou connecter le repo Git (le netlify.toml est déjà configuré)
```

## Stack

- React 18 + React Router v6
- Chart.js + react-chartjs-2
- EmailJS Browser SDK
- Vite + ESLint
- Pure CSS (pas de framework de style)
- localStorage pour la persistance
