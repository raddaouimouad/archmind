# ArchMind AI 🧠

> **Virtual Software Architect** — plateforme de gouvernance architecturale qui aide les entreprises à maintenir un code propre, standardisé et maintenable.

---

## C'est quoi ArchMind AI ?

ArchMind AI est une plateforme web intelligente qui analyse le code source de vos projets et détecte automatiquement les violations d'architecture (business logic dans les controllers, raw SQL, dépendances circulaires, etc.).

### Problème résolu
- Chaque développeur code à sa manière → architecture incohérente
- Pas de standardisation entre les freelances et l'équipe interne
- Quand un dev quitte → la connaissance technique se perd
- La dette technique s'accumule sans qu'on s'en rende compte

### Solution
ArchMind joue le rôle d'un **architecte logiciel virtuel** qui :
- Définit des règles d'architecture par projet
- Analyse le code soumis par les développeurs
- Génère un score de qualité (0–100)
- Propose des suggestions de correction concrètes

---

## Stack Technique

| Couche | Technologie |
|--------|------------|
| Frontend | React 18 + Vite + React Router v6 |
| Backend | Laravel 11 + Sanctum (API tokens) |
| Base de données | MySQL (via XAMPP) |
| Charts | Recharts |
| HTTP Client | Axios |

---

## Fonctionnalités MVP

- ✅ Authentification (login / logout / token Bearer)
- ✅ Dashboard avec score d'architecture global
- ✅ Gestion des projets (CRUD)
- ✅ Analyse de code avec détection de violations
- ✅ Système de règles par projet
- ✅ Historique des analyses
- ✅ Gestion des développeurs / freelances
- ✅ Rapports de violations

---

## Structure du Projet

```
archmind/
├── archmind-api/          ← Backend Laravel
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   ├── AuthController.php
│   │   │   ├── ProjectController.php
│   │   │   ├── AnalysisController.php
│   │   │   ├── RuleController.php
│   │   │   └── DashboardController.php
│   │   └── Models/
│   │       ├── User.php
│   │       ├── Project.php
│   │       ├── Analysis.php
│   │       └── Rule.php
│   ├── database/migrations/
│   ├── routes/
│   │   └── api.php
│   └── bootstrap/app.php
│
└── archmind-frontend/     ← Frontend React
    ├── src/
    │   ├── services/api.js
    │   ├── context/AuthContext.jsx
    │   ├── hooks/useFetch.js
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   └── UI.jsx
    │   └── pages/
    │       ├── Login.jsx
    │       ├── Dashboard.jsx
    │       ├── Projects.jsx
    │       ├── Analyses.jsx
    │       ├── Rules.jsx
    │       ├── Violations.jsx
    │       └── Developers.jsx
    └── .env.local
```

---

## Installation après Git Clone

### Prérequis
- PHP 8.2+
- Composer
- Node.js 18+
- XAMPP (Apache + MySQL)

---

### 1. Cloner le projet

```bash
git clone https://github.com/TON_USERNAME/archmind.git
cd archmind
```

---

### 2. Setup Backend (Laravel)

```bash
cd archmind-api

# Installer les dépendances PHP
composer install

# Copier le fichier d'environnement
cp .env.example .env

# Générer la clé de l'application
php artisan key:generate
```

Ouvrir **`.env`** et configurer la base de données :

```env
APP_NAME=ArchMindAI
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=archmind
DB_USERNAME=root
DB_PASSWORD=

FRONTEND_URL=http://localhost:3000
SANCTUM_STATEFUL_DOMAINS=localhost:3000
SESSION_DOMAIN=localhost
```

Créer la base de données dans phpMyAdmin (ou MySQL CLI) :

```sql
CREATE DATABASE archmind;
```

Lancer les migrations + seeder :

```bash
php artisan migrate
php artisan db:seed --class=UserSeeder
```

Démarrer le serveur Laravel :

```bash
php artisan serve
# → http://localhost:8000
```

---

### 3. Setup Frontend (React)

```bash
cd ../archmind-frontend

# Installer les dépendances JS
npm install

# Copier le fichier d'environnement
cp .env.example .env.local
```

Le fichier `.env.local` doit contenir :

```env
VITE_API_URL=http://localhost:8000/api
```

Démarrer le serveur React :

```bash
npm run dev
# → http://localhost:3000
```

---

### 4. Connexion

Ouvrir **http://localhost:3000** et se connecter avec :

```
Email    : admin@demo.com
Password : password
```

---

## Upload sur GitHub

### Première fois (nouveau repo)

```bash
# 1. Initialiser Git dans le dossier racine
cd archmind
git init

# 2. Créer .gitignore (voir section ci-dessous)

# 3. Ajouter tous les fichiers
git add .
git commit -m "first commit — ArchMind AI"

# 4. Créer le repo sur GitHub (github.com → New repository → archmind)
# Ensuite lier et pousser :
git remote add origin https://github.com/TON_USERNAME/archmind.git
git branch -M main
git push -u origin main
```

---

### `.gitignore` — fichiers à ne pas pusher

Créer **`archmind-api/.gitignore`** :

```
/vendor
/node_modules
.env
.env.local
/.idea
/.vscode
/storage/logs/*.log
/storage/framework/cache
/storage/framework/sessions
/storage/framework/views
/bootstrap/cache/*.php
```

Créer **`archmind-frontend/.gitignore`** :

```
node_modules
dist
.env.local
.env
```

---

### Push des modifications suivantes

```bash
git add .
git commit -m "description de ce que tu as changé"
git push
```

---

### Si tu travailles en équipe

```bash
# Récupérer les dernières modifications
git pull

# Créer une branche pour une nouvelle feature
git checkout -b feature/nom-de-la-feature

# Merger dans main quand c'est prêt
git checkout main
git merge feature/nom-de-la-feature
git push
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Connexion |
| POST | `/api/auth/logout` | Déconnexion |
| GET | `/api/auth/me` | Utilisateur connecté |
| GET | `/api/dashboard/stats` | Statistiques globales |
| GET | `/api/dashboard/activity` | Activité récente |
| GET | `/api/projects` | Liste des projets |
| POST | `/api/projects` | Créer un projet |
| DELETE | `/api/projects/{id}` | Supprimer un projet |
| POST | `/api/projects/{id}/analyses` | Lancer une analyse |
| GET | `/api/analyses/history` | Historique des analyses |
| GET | `/api/projects/{id}/rules` | Règles d'un projet |
| POST | `/api/projects/{id}/rules` | Ajouter une règle |

---

## Auteur

Projet développé dans le cadre d'une plateforme de gouvernance architecturale pour startups et entreprises tech.
