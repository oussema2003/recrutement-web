# Site de recrutement — Django + React

Application complète de recrutement avec backend Django REST Framework (JWT) et frontend React.

## Structure du projet

```
backend/          # Django (API)
  config/        # Settings, URLs principaux
  accounts/      # User personnalisé, auth (register, login, logout)
  jobs/          # Offres d'emploi, Candidatures
frontend/        # React (Vite)
  src/
    api/         # Client API
    context/     # AuthContext (JWT, rôles)
    components/  # Layout, etc.
    pages/       # Login, Register, Dashboards, Offres, etc.
```

## Backend (Django)

### Prérequis
- Python 3.10+

### Installation

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

pip install -r requirements.txt
```

### Base de données (déjà migrée si vous avez exécuté les commandes)

```bash
python manage.py migrate
python manage.py createsuperuser   # optionnel, pour l'admin Django
```

### Lancer le serveur

```bash
python manage.py runserver
```

API disponible sur **http://127.0.0.1:8000**

- **Inscription** : `POST /api/auth/register/`
- **Connexion** : `POST /api/auth/login/` (retourne `access`, `refresh`, `user`)
- **Déconnexion** : `POST /api/auth/logout/` (body: `{ "refresh": "..." }`)
- **Profil** : `GET /api/auth/me/`
- **Offres** : `GET/POST /api/offres/`, `GET/PATCH/DELETE /api/offres/:id/`
- **Offres actives** (candidats) : `GET /api/offres/actives/`
- **Postuler** : `POST /api/postuler/` (body: `{ "offre": id, "message": "...", "cv_url": "..." }`)
- **Mes candidatures** : `GET /api/mes-candidatures/`
- **Candidats** (RH) : `GET /api/candidats/`
- **Candidatures** (RH) : `GET /api/candidatures/`, `PATCH /api/candidatures/:id/` (statut)

### Rôles
- **RH** : créer/modifier/supprimer des offres, voir les candidats et les candidatures.
- **CANDIDAT** : voir les offres actives, postuler, voir ses candidatures.

---

## Frontend (React)

### Prérequis
- Node.js 18+

### Installation

```bash
cd frontend
npm install
```

### Lancer en dev

```bash
npm run dev
```

Ouvrir **http://localhost:3000**. Les appels vers `/api` sont proxyfiés vers le backend Django (port 8000).

### Build production

```bash
npm run build
```

---

## Utilisation

1. Démarrer le backend : `cd backend && venv\Scripts\activate && python manage.py runserver`
2. Démarrer le frontend : `cd frontend && npm run dev`
3. Aller sur http://localhost:3000
4. **S'inscrire** en choisissant le rôle (Candidat ou RH)
5. **Se connecter**, puis selon le rôle :
   - **Candidat** : voir les offres, postuler, consulter "Mes candidatures"
   - **RH** : créer des offres, voir la liste des candidats et des candidatures dans le Dashboard RH
