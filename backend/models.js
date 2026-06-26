/**
 * Représente un utilisateur de la plateforme Zero Gaspi.
 * Un utilisateur peut être un professionnel, un particulier ou un bénéficiaire.
 */
class Utilisateur {
  /**
   * @param {string} nom - Nom de l'utilisateur.
   * @param {string} type - Type de profil : pro, particulier ou bénéficiaire.
   * @param {string} hameau - Hameau ou quartier de résidence.
   * @param {string} contact - Coordonnées de contact.
   */
  constructor(nom, type, hameau = "", contact = "") {
    this.nom = nom;
    this.type = type;
    this.hameau = hameau;
    this.contact = contact;
  }

  /**
   * Retourne une présentation simple de l'utilisateur.
   * @returns {string}
   */
  afficherProfil() {
    return `${this.nom} (${this.type})`;
  }
}

/**
 * Représente une offre de don ou de récupération d'aliments.
 */
class Offre {
  /**
   * @param {number} userId - Identifiant de l'utilisateur qui publie l'offre.
   * @param {string} titre - Titre de l'offre.
   * @param {string} description - Description de l'offre.
   * @param {number} quantite - Quantité disponible.
   * @param {string} typeDenree - Type de denrée.
   * @param {string} dateLimite - Date limite de retrait.
   * @param {string} statut - Statut de l'offre.
   * @param {string} source - Origine de l'offre.
   */
  constructor(userId, titre, description, quantite, typeDenree, dateLimite, statut = "active", source = "") {
    this.userId = userId;
    this.titre = titre;
    this.description = description;
    this.quantite = quantite;
    this.typeDenree = typeDenree;
    this.dateLimite = dateLimite;
    this.statut = statut;
    this.source = source;
  }
}

/**
 * Représente une réservation faite sur une offre.
 */
class Reservation {
  /**
   * @param {number} offreId - Identifiant de l'offre réservée.
   * @param {number} userId - Identifiant de l'utilisateur qui réserve.
   * @param {string} dateReservation - Date de la réservation.
   * @param {string} statut - Statut de la réservation.
   */
  constructor(offreId, userId, dateReservation = new Date().toISOString(), statut = "en_attente") {
    this.offreId = offreId;
    this.userId = userId;
    this.dateReservation = dateReservation;
    this.statut = statut;
  }
}

/**
 * Représente une recette anti-gaspi basée sur un légume disponible.
 */
class RecetteAntiGaspi {
  /**
   * @param {string} legume - Nom du légume concerné.
   * @param {string} recette - Nom ou description de la recette.
   * @param {string} lien - Lien externe optionnel.
   */
  constructor(legume, recette, lien = "") {
    this.legume = legume;
    this.recette = recette;
    this.lien = lien;
  }
}

module.exports = {
  Utilisateur,
  Offre,
  Reservation,
  RecetteAntiGaspi,
};
