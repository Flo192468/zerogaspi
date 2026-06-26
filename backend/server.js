const express = require("express");
const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const { Utilisateur, Offre, Reservation, RecetteAntiGaspi } = require("./models");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = process.env.DB_PATH || ":memory:";

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

if (DB_PATH !== ":memory:") {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
}

const db = new sqlite3.Database(DB_PATH);

function initDatabase() {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nom TEXT NOT NULL,
        type TEXT NOT NULL,
        hameau TEXT,
        contact TEXT
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS offres (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        titre TEXT NOT NULL,
        description TEXT,
        quantite INTEGER NOT NULL,
        type_denree TEXT NOT NULL,
        date_limite TEXT NOT NULL,
        statut TEXT NOT NULL,
        source TEXT NOT NULL
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS reservations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        offre_id INTEGER NOT NULL,
        user_id INTEGER NOT NULL,
        date_reservation TEXT NOT NULL,
        statut TEXT NOT NULL
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS recettes_anti_gaspi (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        legume TEXT NOT NULL,
        recette TEXT NOT NULL,
        lien TEXT
      )
    `);

    db.get(`SELECT COUNT(*) AS count FROM offres`, [], (err, row) => {
      if (err) {
        return;
      }

      const count = row?.count || 0;
      if (count === 0) {
        const demoUser = ["La Mie Artisanale", "pro", "Centre", "la-mie@example.com"];
        const insertUser = db.prepare(`
          INSERT INTO users (nom, type, hameau, contact)
          VALUES (?, ?, ?, ?)
        `);
        insertUser.run(demoUser);
        insertUser.finalize();

        const demoOffers = [
          [
            1,
            "Panier de viennoiseries",
            "12 unités • À retirer avant 20h",
            12,
            "boulangerie",
            "2026-06-26",
            "active",
            "restaurant",
          ],
          [1, "Caisse fruits & légumes", "8 unités • 3 réservations", 8, "legumes", "2026-06-27", "active", "jardin"],
          [1, "Boîte fromages du jour", "5 unités • Expire demain", 5, "fromage", "2026-06-26", "urgent", "commerce"],
        ];

        const insertOffer = db.prepare(`
          INSERT INTO offres (user_id, titre, description, quantite, type_denree, date_limite, statut, source)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `);

        demoOffers.forEach((offer) => insertOffer.run(offer));
        insertOffer.finalize();

        const demoReservation = [1, 1, "2026-06-25", "confirmée"];

        const insertReservation = db.prepare(`
          INSERT INTO reservations (offre_id, user_id, date_reservation, statut)
          VALUES (?, ?, ?, ?)
        `);
        insertReservation.run(demoReservation);
        insertReservation.finalize();
      }
    });
  });
}

initDatabase();

app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur l’API ZeroGaspi !" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/users", (req, res) => {
  try {
    const { nom, type, hameau, contact } = req.body;
    const utilisateur = new Utilisateur(nom, type, hameau, contact);

    const query = `
      INSERT INTO users (nom, type, hameau, contact)
      VALUES (?, ?, ?, ?)
    `;

    db.run(query, [utilisateur.nom, utilisateur.type, utilisateur.hameau, utilisateur.contact], function (err) {
      if (err) {
        return res.status(500).json({ error: "Impossible d’ajouter l’utilisateur.", details: err.message });
      }

      res.status(201).json({ id: this.lastID, ...utilisateur });
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/users", (req, res) => {
  db.all("SELECT id, nom, type, hameau, contact FROM users ORDER BY id DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Impossible de lire les utilisateurs.", details: err.message });
    }

    res.json(rows);
  });
});

app.post("/offres", (req, res) => {
  try {
    const { userId, titre, description, quantite, typeDenree, dateLimite, statut, source } = req.body;
    const offre = new Offre(userId, titre, description, quantite, typeDenree, dateLimite, statut, source);

    const query = `
      INSERT INTO offres (user_id, titre, description, quantite, type_denree, date_limite, statut, source)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
      query,
      [
        offre.userId,
        offre.titre,
        offre.description,
        offre.quantite,
        offre.typeDenree,
        offre.dateLimite,
        offre.statut,
        offre.source,
      ],
      function (err) {
        if (err) {
          return res.status(500).json({ error: "Impossible de créer l’offre.", details: err.message });
        }

        res.status(201).json({ id: this.lastID, ...offre });
      },
    );
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/offres", (req, res) => {
  const query = `
    SELECT id, user_id AS userId, titre, description, quantite, type_denree AS typeDenree, date_limite AS dateLimite, statut, source
    FROM offres
    ORDER BY id DESC
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Impossible de lire les offres.", details: err.message });
    }

    res.json(rows);
  });
});

app.post("/reservations", (req, res) => {
  try {
    const { offreId, userId, dateReservation, statut } = req.body;
    const reservation = new Reservation(offreId, userId, dateReservation, statut);

    const query = `
      INSERT INTO reservations (offre_id, user_id, date_reservation, statut)
      VALUES (?, ?, ?, ?)
    `;

    db.run(query, [reservation.offreId, reservation.userId, reservation.dateReservation, reservation.statut], function (err) {
      if (err) {
        return res.status(500).json({ error: "Impossible d’enregistrer la réservation.", details: err.message });
      }

      res.status(201).json({ id: this.lastID, ...reservation });
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/reservations", (req, res) => {
  const query = `
    SELECT id, offre_id AS offreId, user_id AS userId, date_reservation AS dateReservation, statut
    FROM reservations
    ORDER BY id DESC
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Impossible de lire les réservations.", details: err.message });
    }

    res.json(rows);
  });
});

app.post("/recettes-anti-gaspi", (req, res) => {
  try {
    const { legume, recette, lien } = req.body;
    const recetteAntiGaspi = new RecetteAntiGaspi(legume, recette, lien);

    const query = `
      INSERT INTO recettes_anti_gaspi (legume, recette, lien)
      VALUES (?, ?, ?)
    `;

    db.run(query, [recetteAntiGaspi.legume, recetteAntiGaspi.recette, recetteAntiGaspi.lien], function (err) {
      if (err) {
        return res.status(500).json({ error: "Impossible d’ajouter la recette.", details: err.message });
      }

      res.status(201).json({ id: this.lastID, ...recetteAntiGaspi });
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/recettes-anti-gaspi", (req, res) => {
  db.all("SELECT id, legume, recette, lien FROM recettes_anti_gaspi ORDER BY id DESC", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Impossible de lire les recettes.", details: err.message });
    }

    res.json(rows);
  });
});

const server = app.listen(PORT, () => {
  console.log(`Serveur en cours d’exécution sur http://localhost:${PORT}`);
});

module.exports = { app, server, db };
