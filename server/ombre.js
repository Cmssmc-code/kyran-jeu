/**
 * Mode ombre : le serveur tourne en double (Cloudflare à côté de Railway) sans effet pour les clients.
 * Activé par SHADOW_MAIL_TO (une seule adresse) :
 * - tous les mails, clients et admin, partent à cette adresse, objet préfixé « [OMBRE] » ;
 * - aucune écriture externe (Brevo, Stripe en écriture) : on journalise ce qui aurait été fait.
 * Sans la variable : comportement inchangé.
 */
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

/** Adresse de l'ombre, ou '' si le mode est coupé (variable absente ou invalide). */
export function adresseOmbre(env = process.env) {
  const v = String(env.SHADOW_MAIL_TO || '').trim();
  return EMAIL.test(v) ? v : '';
}

/** Journalise une écriture externe évitée. `details` ne doit contenir aucun secret. */
export function journalOmbre(action, details = {}) {
  console.log(`[OMBRE] aurait fait : ${action} ${JSON.stringify(details)}`);
}
