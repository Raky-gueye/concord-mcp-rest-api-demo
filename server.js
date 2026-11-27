const express = require("express");

const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" }
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((entry) => entry.id === id);

  if (!user) {
    return res.status(404).json({ error: "Utilisateur introuvable" });
  }

  return res.json(user);
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const id = users.reduce((highest, user) => Math.max(highest, user.id), 0) + 1;
  const user = { id, name, email };
  users.push(user);

  return res.status(201).json(user);
});

function resetUsers() {
  users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" }
  ];
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`API disponible sur http://localhost:${port}`);
  });
}

module.exports = { app, resetUsers };
