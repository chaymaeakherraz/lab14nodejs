# Gestionnaire de Tâches Collaboratif

Application temps réel développée avec React.js, Node.js, MongoDB et Socket.IO.

---

## Technologies utilisées

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- dotenv
- cors

### Frontend
- React.js
- Axios
- Socket.IO Client

---

## Fonctionnalités

- Ajouter une tâche
- Afficher les tâches
- Modifier le statut des tâches
- Supprimer des tâches
- Communication en temps réel avec Socket.IO
- API REST avec Express
- Base de données MongoDB

---

# Installation du projet

## 1. Cloner le projet

```bash
git clone https://github.com/chaimaeakherraz/lab13nodejs.git
```

---

# Backend

## 2. Aller dans le dossier backend

```bash
cd backend
```

## 3. Installer les dépendances

```bash
npm install
```

## 4. Installer les packages nécessaires

```bash
npm install express mongoose cors dotenv socket.io
npm install --save-dev nodemon
```

## 5. Créer le fichier .env

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/task-manager
```

## 6. Lancer le backend

```bash
npm run dev
```

Backend disponible sur :

```bash
http://localhost:4000
```

Test API :

```bash
http://localhost:4000/api/tasks
```

---

# Frontend

## 7. Aller dans le dossier frontend

```bash
cd frontend
```

## 8. Installer les dépendances

```bash
npm install
```

## 9. Installer Axios et Socket.IO Client

```bash
npm install axios socket.io-client
```

## 10. Démarrer React

```bash
npm start
```

Frontend disponible sur :

```bash
http://localhost:3000
```

---

# MongoDB

Ouvrir MongoDB Compass puis vérifier la connexion :

```bash
mongodb://127.0.0.1:27017
```

Créer la base de données :

```bash
task-manager
```

---

# Structure du projet

## Backend

```bash
backend/
│
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── index.js
│
├── package.json
└── .env
```

## Frontend

```bash
frontend/
│
├── src/
│   ├── components/
│   ├── App.js
│   └── index.js
│
├── public/
└── package.json
```

---

# Scripts npm

## Backend

```json
"scripts": {
  "start": "node src/index.js",
  "dev": "nodemon src/index.js"
}
```

## Frontend

```json
"scripts": {
  "start": "react-scripts start"
}
```

---

# Résultat attendu

- Backend fonctionnel sur le port 4000
- Frontend React fonctionnel sur le port 3000
- MongoDB connecté correctement
- Gestion des tâches en temps réel
- Synchronisation automatique avec Socket.IO

---



https://github.com/user-attachments/assets/69c40e6a-9fde-4b00-aca0-b86dfecbc8e3

