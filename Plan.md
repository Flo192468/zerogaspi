# Plan de développement ZeroGaspi

## 1. État actuel du projet

### ✅ Ce qui est déjà en place

- Structure de projet organisée autour de :
  - frontend/
  - backend/
  - tests/
- Interface visuelle initiale avec une identité cohérente :
  - palette de couleurs verte,
  - typographie moderne,
  - cartes arrondies,
  - espacements réguliers.
- Page de dashboard commerçant créée avec :
  - en-tête de bienvenue,
  - indicateurs clés,
  - liste d’offres récentes,
  - actions rapides,
  - bloc d’impact.
- Backend Express.js fonctionnel avec SQLite.
- Routes API disponibles pour :
  - utilisateurs,
  - offres,
  - réservations,
  - recettes anti-gaspi.
- Base de données initialisée à partir du backend.

### ⚠️ Ce qui reste à faire

- Relier le frontend au backend via des appels API.
- Alimenter les interfaces avec des données réelles depuis SQLite.
- Ajouter un vrai cycle CRUD pour les offres et réservations.
- Rendre les pages interactives (création, lecture, mise à jour, suppression).
- Préparer une expérience plus pro avec gestion d’erreurs, chargement, feedback utilisateur.

---

## 2. Objectif principal

Transformer les interfaces statiques en interfaces dynamiques, connectées à :

- l’API backend,
- la base de données SQLite,
- les règles métier du projet.

L’objectif est de passer d’un prototype visuel à une application utilisable, avec données réelles et parcours utilisateur cohérents.

---

## 3. Plan de progression par étapes

### Étape 1 — Stabiliser l’architecture

- Vérifier la structure projet et les fichiers essentiels.
- S’assurer que le backend démarre proprement.
- Définir un flux standard pour les données :
  - frontend -> API -> base SQLite -> réponse JSON -> interface.

### Étape 2 — Connecter le frontend au backend

- Ajouter des appels JavaScript depuis les pages HTML.
- Utiliser fetch pour appeler les routes API.
- Gérer les réponses JSON et les erreurs réseau.

### Étape 3 — Dynamiser le dashboard commerçant

- Remplacer les données statiques du dashboard par des données chargées depuis l’API.
- Afficher les offres réelles depuis la table offres.
- Afficher les réservations et les métriques associées.
- Ajouter un état de chargement et un état vide.

### Étape 4 — Ajouter la création d’offres

- Créer un formulaire de publication d’offre dans l’interface.
- Envoyer les données vers POST /offres.
- Actualiser automatiquement la liste après création.

### Étape 5 — Ajouter la gestion des réservations

- Permettre aux commerçants de visualiser les réservations liées à leurs offres.
- Afficher le statut des réservations.
- Ajouter une logique de mise à jour possible si besoin.

### Étape 6 — Améliorer l’expérience utilisateur

- Ajouter des messages de succès / erreur.
- Gérer les cas où aucune donnée n’est disponible.
- Améliorer la navigation entre les pages.
- Ajouter des états de chargement plus propres.

### Étape 7 — Sécuriser et préparer la suite

- Ajouter de la validation côté backend.
- Préparer la base pour la suite du projet :
  - profils utilisateurs,
  - authentification,
  - notifications,
  - géolocalisation,
  - dashboard particulier.

---

## 4. Tâches techniques détaillées

### Backend

- [ ] Ajouter des validations sur les entrées API.
- [ ] Ajouter des routes supplémentaires si nécessaire :
  - GET /offres/:id
  - PUT /offres/:id
  - DELETE /offres/:id
- [ ] Ajouter un support de base de données persistante sur fichier.
- [ ] Prévoir un retour plus riche pour les métriques métier.

### Frontend

- [ ] Créer un script JavaScript dédié au dashboard.
- [ ] Charger les offres depuis l’API au chargement de la page.
- [ ] Remplacer les contenus fixes par des données dynamiques.
- [ ] Ajouter un formulaire modal ou inline pour créer une offre.
- [ ] Ajouter un système d’affichage des erreurs et des succès.
- [ ] Rendre l’interface plus fluide et plus “app-like”.

### Base de données

- [ ] Définir clairement les relations entre :
  - users,
  - offres,
  - reservations,
  - recettes_anti_gaspi.
- [ ] Prévoir les champs utiles pour les métriques.
- [ ] Ajouter des données de démonstration pour tester l’interface.

---

## 5. Priorités recommandées

### Priorité 1 — MVP dynamique

- Charger les offres depuis l’API.
- Ajouter la création d’offre.
- Afficher les réservations.

### Priorité 2 — Expérience utilisateur

- Messages de succès / erreur.
- Chargement et état vide.
- Navigation fluide.

### Priorité 3 — Évolution du produit

- Authentification.
- Gestion multi-rôles.
- Dashboard particulier.
- Notifications et géolocalisation.

---

## 6. Prochaine action recommandée

Commencer par la phase suivante :

1. connecter le dashboard au backend,
2. charger les offres depuis GET /offres,
3. ajouter un formulaire de création d’offre via POST /offres.

C’est la plus courte voie pour rendre l’interface réellement vivante et visible.
