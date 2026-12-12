/**
 * Cœur du Durable Object « kyran-etat » (sans dépendance à cloudflare:workers, donc testable sous Node).
 *
 * Au démarrage :
 *  1. process.env est rempli depuis `env` (variables et secrets du Worker), avec KYRAN_RUNTIME=cloudflare
 *     et les chemins des six fichiers de données sous un dossier virtuel (DATA_DIR, défaut /kyran-donnees) ;
 *  2. les fichiers sont lus dans ctx.storage et installés dans un stockage en mémoire (server/storage.js)
 *     qui recopie chaque écriture dans ctx.storage (stockage-do.js) ;
 *  3. server/server.js est importé seulement à ce moment-là (il lit process.env et ses fichiers au chargement).
 *
 * Les requêtes passent par l'adaptateur (adaptateur.js) vers le même gestionnaire que sous Node.
 * La file des mails de suivi, minuteur sous Node, devient l'alarme du Durable Object.
 */
import { utiliserStockage, stockageMemoire } from '../server/storage.js';
import { chargerFichiers, creerEnregistreur } from './stockage-do.js';
import { servir } from './adaptateur.js';

export const DOSSIER_DONNEES = '/kyran-donnees';

// Variable lue par chaque module de données → nom du fichier (celui de /admin/export).
export const VARIABLES_FICHIERS = {
  STRIPE_EVENTS_FILE: 'stripe-events.json',
  INCIDENTS_FILE: 'incidents.json',
  INSCRIPTIONS_FILE: 'inscriptions.json',
  AVENT_CHANCES_FILE: 'avent-chances.json',
  AVENT_STATS_FILE: 'avent-stats.json',
  REVIEW_REQUESTS_FILE: 'review-requests.json'
};

// Premier passage de la file des avis après un démarrage (comme le setTimeout d'une minute sous Node).
const PREMIER_PASSAGE_MS = 60 * 1000;

/** Recopie les variables texte de `env` dans process.env et pose les réglages propres à Cloudflare. */
export function preparerEnvironnement(env, cible = process.env) {
  for (const [nom, valeur] of Object.entries(env || {})) {
    if (typeof valeur === 'string') cible[nom] = valeur;
  }
  cible.KYRAN_RUNTIME = 'cloudflare';
  const dossier = String(cible.DATA_DIR || DOSSIER_DONNEES).replace(/\/+$/, '') || DOSSIER_DONNEES;
  for (const [variable, nom] of Object.entries(VARIABLES_FICHIERS)) cible[variable] = `${dossier}/${nom}`;
  return cible;
}

// server.js est un module : chargé une fois par isolat. Si le Durable Object est recréé dans le même
// isolat, on réinstalle le stockage puis on recharge les données au lieu de le réimporter.
let serveur = null;

export class EtatKyran {
  constructor(ctx, env, { importerServeur = () => import('../server/server.js') } = {}) {
    this.ctx = ctx;
    this.env = env;
    this.importerServeur = importerServeur;
    this.serveur = null;
  }

  async demarrer() {
    preparerEnvironnement(this.env);
    const { textes, versions } = await chargerFichiers(this.ctx.storage);
    const enregistrer = creerEnregistreur(this.ctx.storage, versions, {
      surErreur: err => console.error('[Stockage] Écriture dans le Durable Object en échec :', err)
    });
    utiliserStockage(stockageMemoire({ initial: textes, surEcriture: enregistrer }));
    if (serveur) serveur.rechargerDonnees();
    else serveur = await this.importerServeur();
    this.serveur = serveur;
    if ((await this.ctx.storage.getAlarm()) == null) {
      await this.ctx.storage.setAlarm(Date.now() + Math.min(PREMIER_PASSAGE_MS, serveur.REVIEW_TICK_MS));
    }
  }

  fetch(request) {
    return servir(this.serveur.handler, request);
  }

  /** Alarme : un passage de la file des mails de suivi, puis la suivante dans REVIEW_TICK_MS. */
  async alarm() {
    try {
      await this.serveur.processReviewQueue();
    } catch (err) {
      console.error('[Avis]', err);
    } finally {
      await this.ctx.storage.setAlarm(Date.now() + this.serveur.REVIEW_TICK_MS);
    }
  }
}
