const test = require("node:test");
const assert = require("node:assert/strict");

const { server, db } = require("../backend/server");

function getBaseUrl() {
  const address = server.address();
  return `http://127.0.0.1:${address.port}`;
}

test("POST /offres puis GET /offres renvoient une offre créée", async () => {
  await new Promise((resolve) => db.run("DELETE FROM offres", resolve));

  const response = await fetch(`${getBaseUrl()}/offres`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: 1,
      titre: "Boîte de légumes",
      description: "Surplus de légumes du jardin",
      quantite: 8,
      typeDenree: "légumes",
      dateLimite: "2026-06-30",
      statut: "active",
      source: "jardin",
    }),
  });

  assert.equal(response.status, 201);

  const listResponse = await fetch(`${getBaseUrl()}/offres`);
  assert.equal(listResponse.status, 200);

  const data = await listResponse.json();
  assert.equal(Array.isArray(data), true);
  assert.equal(data.length, 1);
  assert.equal(data[0].titre, "Boîte de légumes");
});

process.on("exit", () => {
  server.close();
});
