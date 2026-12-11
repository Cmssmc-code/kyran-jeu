/**
 * Worker Cloudflare « kyran-webhook » : portage du serveur Node (server/) sur Cloudflare.
 *
 * Toutes les requêtes vont au Durable Object unique « kyran-etat » (idFromName('kyran')) : un seul
 * écrivain pour les six fichiers de données, comme le serveur Railway et son volume /data.
 * Voir etat.js (démarrage, stockage, alarme) et adaptateur.js (Request ↔ req/res de Node).
 */
import { DurableObject } from 'cloudflare:workers';
import { EtatKyran } from './etat.js';

export class KyranEtat extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.etat = new EtatKyran(ctx, env);
    // Aucune requête ni alarme n'est servie avant le chargement des données et de server.js.
    ctx.blockConcurrencyWhile(() => this.etat.demarrer());
  }

  fetch(request) {
    return this.etat.fetch(request);
  }

  alarm() {
    return this.etat.alarm();
  }
}

export default {
  fetch(request, env) {
    const stub = env.KYRAN_ETAT.get(env.KYRAN_ETAT.idFromName('kyran'));
    return stub.fetch(request);
  }
};
