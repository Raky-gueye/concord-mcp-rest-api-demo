const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const { app, resetUsers } = require("./server");

test("GET /users lists users", async () => {
  resetUsers();
  const response = await request(app).get("/users");

  assert.equal(response.status, 200);
  assert.equal(response.body.length, 2);
  assert.equal(response.body[0].name, "Alice");
});

test("GET /users/:id returns a user", async () => {
  resetUsers();
  const response = await request(app).get("/users/2");

  assert.equal(response.status, 200);
  assert.equal(response.body.email, "bob@example.com");
});

test("GET /users/:id returns 404 for an unknown user", async () => {
  resetUsers();
  const response = await request(app).get("/users/999");

  assert.equal(response.status, 404);
  assert.equal(response.body.error, "Utilisateur introuvable");
});

test("POST /users adds a user", async () => {
  resetUsers();
  const response = await request(app)
    .post("/users")
    .send({ name: "Charlie", email: "charlie@example.com" });

  assert.equal(response.status, 201);
  assert.deepEqual(response.body, {
    id: 3,
    name: "Charlie",
    email: "charlie@example.com"
  });
});

test("POST /users rejects missing fields", async () => {
  resetUsers();
  const response = await request(app).post("/users").send({ name: "Charlie" });

  assert.equal(response.status, 400);
  assert.equal(response.body.error, "name and email are required");
});
