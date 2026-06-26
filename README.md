# 🥕 Zéro Gaspi

Plateforme antigaspillage alimentaire hyperlocale, conçue pour un village rural de 700 habitants.

Zéro Gaspi connecte les acteurs locaux — commerce, restaurant, cantine scolaire et particuliers — pour donner une seconde vie aux surplus alimentaires plutôt que de les jeter.

---

## 📍 Contexte

Dans une commune rurale, le gaspillage alimentaire est dispersé entre plusieurs sources qui ne se parlent pas :

- **Un commerce U** (grande distribution) — invendus proches DLC, produits "moches", obligation légale de don (loi Garot)
- **Un restaurant** — surplus de production quotidienne, plats du jour non vendus
- **Une cantine scolaire** — gaspillage structurel lié aux variations d'effectifs
- **Les jardins et potagers des habitants** — surproduction saisonnière (courgettes, tomates...) souvent perdue faute de visibilité

Zéro Gaspi centralise ces flux sur un seul outil simple, à l'échelle d'un village où tout le monde se connaît.

---

## 🎯 Objectifs

- Réduire le gaspillage alimentaire local, professionnel et particulier
- Faciliter le don et la récupération de denrées en quelques clics
- Renforcer le lien social et l'entraide villageoise
- Valoriser les démarches anti-gaspi des commerces et de la mairie

---

## ✨ Fonctionnalités principales

### Pour les professionnels (U, restaurant, cantine)

- Publication rapide d'une offre (quantité, type de denrée, date limite, lieu de retrait)
- Suivi des volumes sauvés (tableau de bord)

### Pour les particuliers (jardins/potagers)

- Profil "Producteur du jardin" pour signaler un surplus
- Dépôt possible à une boîte à dons commune (sans visite à domicile)
- Calendrier des récoltes pour anticiper les pics de saison
- Suggestions de recettes anti-gaspi selon les légumes disponibles

### Pour tous les habitants

- Fil d'actualité unique mêlant offres pro et dons de particuliers
- Réservation simple d'un produit ("je viens chercher")
- Notifications par hameau/quartier

---

## 🎨 Identité visuelle et expérience utilisateur

L’interface de Zéro Gaspi a été pensée pour être simple, chaleureuse et rassurante, avec une ambiance proche d’une application de ville connectée et d’un commerce local.

### Caractéristiques visuelles principales

- Palette de couleurs vertes et naturelles pour évoquer la fraîcheur, l’environnement et la transition écologique.
- Interface sobre et claire, avec beaucoup d’espace blanc pour faciliter la lecture.
- Boutons arrondis et cartes visuelles pour donner un rendu moderne, accessible et convivial.
- Mise en avant des paniers surprises, avec des visuels de produits frais et un système de réservation rapide.
- Style responsive, adapté aussi bien à un mobile qu’à un écran de bureau.

### Détails techniques visuels

**Couleurs principales** — identité écologique, propre et rassurante

| Rôle             | Code couleur |
| ---------------- | ------------ |
| Vert profond     | `#012d1d`    |
| Vert secondaire  | `#006c48`    |
| Blanc cassé      | `#f9faf2`    |
| Gris doux        | `#414844`    |

**Autres éléments visuels**

| Élément           | Valeur                                             | Objectif                                        |
| ----------------- | -------------------------------------------------- | ----------------------------------------------- |
| Fond principal    | `#f9faf2`                                          | Ambiance lumineuse et naturelle                 |
| Bordures / cartes | `0.25rem` par défaut, variantes `0.5rem`, `0.75rem` | Composants modernes et souples                  |
| Espacements       | `4px` `8px` `12px` `16px` `24px` `40px` `64px`    | Hiérarchie visuelle claire                      |
| Typographie       | Plus Jakarta Sans                                  | Rendu moderne et lisible                        |
| Composants        | Cartes avec ombres légères, boutons arrondis       | Interface agréable et interactive               |

### Expérience utilisateur attendue

- Une première impression rapide et compréhensible dès l’ouverture de l’application.
- Une navigation simple vers les offres disponibles à proximité.
- Un parcours de réservation fluide pour encourager l’usage au quotidien.
- Une identité visuelle cohérente avec l’objectif de réduire le gaspillage sans complexifier l’usage.

---

## 🛠️ Stack technique

| Couche          | Technologie                     |
| --------------- | ------------------------------- |
| Backend         | Node.js + Express.js            |
| Base de données | SQLite                          |
| Frontend        | HTML / JavaScript + TailwindCSS |

Stack volontairement légère, adaptée à une petite collectivité : hébergement peu coûteux, maintenance simple, pas de dépendance à un framework lourd.

---

## 🗂️ Modèle de données (simplifié)

```
users
├── id
├── nom
├── type        (pro / particulier / bénéficiaire)
├── hameau
└── contact

offres
├── id
├── user_id
├── titre
├── description
├── quantite
├── type_denree
├── date_limite
├── statut
└── source       (u / cantine / restaurant / jardin)

reservations
├── id
├── offre_id
├── user_id
├── date_reservation
└── statut

recettes_anti_gaspi
├── id
├── legume
├── recette
└── lien
```

---

## 🚀 Installation

```bash
git clone https://github.com/<votre-repo>/zero-gaspi.git
cd zero-gaspi
npm install
npm run dev
```

L'application est servie par défaut sur `http://localhost:3000`.

### Variables d'environnement

Créer un fichier `.env` à la racine :

```
PORT=3000
DB_PATH=./data/zero-gaspi.sqlite
```

---

## 🗺️ Feuille de route

- [ ] **Phase 0** — Diagnostic des volumes réels avec les 3 acteurs professionnels
- [ ] **Phase 1** — Pilote avec le commerce U + boîte à dons physique
- [ ] **Phase 2** — Intégration cantine + restaurant, ouverture de l'app aux habitants
- [ ] **Phase 3** — Volet jardins/potagers + calendrier des récoltes
- [ ] **Phase 4** — Volet pédagogique (ateliers école, compost collectif)

---

## 🤝 Portage du projet

Projet destiné à être porté par la mairie ou une association loi 1901, avec un fonctionnement communautaire plutôt que commercial. Pistes de financement : ADEME, Région, CAF, mécénat des enseignes partenaires.

---

## 📄 Licence

À définir selon le mode de portage (open source recommandé si développement mutualisé entre communes rurales).
