# API REST de gestion des utilisateurs

API REST développée avec Node.js et Express permettant de gérer des utilisateurs.

## Technologies

- Node.js
- Express 5
- Supertest
- Node.js Test Runner

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start
```

L'API est accessible sur http://localhost:3000.

## Tests

```bash
npm test
```

## Endpoints

| Méthode | Route | Description |
|---|---|---|
| GET | /users | Lister les utilisateurs |
| GET | /users/:id | Consulter un utilisateur |
| POST | /users | Ajouter un utilisateur |

## Exemple de création

```json
{
  "name": "Charlie",
  "email": "charlie@example.com"
}
```

## Stockage

Les données sont conservées temporairement en mémoire.
