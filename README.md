# 📘 Test Technique – Fullstack React (Next.js) & Python (FastAPI)

## 🚀 Objectif
Ce projet est une application **fullstack** composée de :

- **Frontend (Next.js – App Router)** :
  - Page `/` affichant une liste d’articles (titre, date, résumé).
  - Recherche plein texte (titre + résumé).
  - Tri par date (par défaut : récents → anciens, possibilité d’inverser).
  - Gestion des états : chargement, aucun résultat, erreur.
  - Widget de chat relié au backend Python.

- **Backend (FastAPI – Python)** :
  - Micro-service FAQ Finance avec un endpoint `POST /chat`.
  - Base de connaissances locale (`faq.json` avec 15 Q/R).
  - Matching simple par mots-clés / similarité.
  - Logging minimal (timestamp, question, réponse).

---

## 📂 Structure du projet
```
fullstack_test/
│
├── frontend/                  # Application Next.js
│   ├── package.json
│   └── src/
│       ├── app/
│       │   ├── api/
│       │   │   └── articles/
│       │   │       └── route.js      # API Next.js (GET articles)
│       │   ├── layout.js
│       │   ├── page.js               # Page principale (liste + chat)
│       │   └── globals.css
│       ├── data/
│       │   └── articles.json         # Données des articles (15 entrées)
│       └── lib/
│           └── articles.js           
│
├── python-service/            # Micro-service FastAPI
│   ├── requirements.txt
│   ├── main.py                 # Service FastAPI (/chat)
│   ├── faq.json                # Base FAQ (15 Q/R)
│   └── tests/
│       └── test_chat.py        # Test unitaire FastAPI
│
└── README.md                  # Documentation
```

---

## ⚙️ Prérequis
- **Node.js** ≥ 18
- **npm** 
- **Python** ≥ 3.9
- **pip** 

---

## ▶️ Installation & Lancement (copier et coller)

### 1. Clonez le projet
```bash
git clone https://github.com/Zoulalaina/fullstack_test.git
cd fullstack_test
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
👉 Accès sur [http://localhost:3000](http://localhost:3000)

### 3. Backend (FastAPI)
```bash
cd python_service
python -m venv venv
source venv/bin/activate   
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```
👉 Accès API sur [http://localhost:8001/chat](http://localhost:8001/chat)

---

## 🔑 Variables d’environnement
`frontend/.env.local` :

```
NEXT_PUBLIC_CHAT_URL=http://localhost:8001/chat
```

👉 Permet à Next.js de communiquer avec FastAPI.  
En production, vous pourrez remplacer cette URL par celle de votre serveur déployé.

---

## 📊 Jeux de données
- **Articles** : `frontend/src/data/articles.json` → contient 15 articles (finance / business).
- **FAQ Finance** : `python_service/faq.json` → contient 15 questions/réponses simples.

---


## 🛠️ Choix techniques
- **Frontend**
  - Next.js (App Router).
  - API Routes (`route.js`) pour `/api/articles`.
  - Gestion des états (loading, empty, error).
  - Bootstrap (style, responsive)
  - Variable d’environnement `NEXT_PUBLIC_CHAT_URL` pour le backend.
- **Backend**
  - FastAPI (léger, rapide, typé).
  - JSON local pour la FAQ.
  - Matching basique (mots-clés).
  - CORS activé pour dialogue avec Next.js.
- **Données**
  - JSON au lieu de SQLite/Prisma → gain de temps pour ce test.
- **Tests**
  - Vérification API `/chat` (pytest).

---

## 📈 Limites & améliorations possibles
- Améliorer le moteur de recherche FAQ (TF-IDF, scikit-learn).
- Ajouter une vraie base SQLite + Prisma côté frontend.
- Styliser davantage l’UI (ex. Tailwind).
- Ajouter pagination côté articles.
- Couvrir plus de cas de tests (tests e2e avec Playwright).


