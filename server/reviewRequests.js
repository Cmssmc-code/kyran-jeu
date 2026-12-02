/**
 * Suivi après achat : série de 5 mails par commande payée sur le site (Stripe), main propre comprise.
 * Les commandes Amazon n'arrivent jamais ici (seul le webhook Stripe alimente la file).
 *
 *   commande payée ──schedule──▶ pending (étape 0)
 *        │  J+7, J+30, J+90, J+180, J+365 après le point de départ
 *        ├──(envoi ok, étape < 4)──▶ pending (étape + 1)
 *        ├──(envoi ok, étape 4)────▶ done          (e-mail et prénom effacés)
 *        ├──(envoi en échec)──▶ pending (tentative + 1) ─▶ failed à MAX_ATTEMPTS
 *        ├──(hold)────────────▶ pending, en attente : rien ne part tant que la date n'est pas donnée
 *        └──(désinscription)──▶ supprimé (toute la série)
 *
 * Point de départ : date de livraison ou de retrait donnée par la logistique (setStart), sinon
 * paiement + 3 jours. L'e-mail et le prénom sont gardés jusqu'au dernier mail (un an), puis effacés ;
 * seul l'identifiant de session reste 90 jours pour qu'une relance Stripe ne reprogramme rien.
 * Les désinscriptions sont gardées sous forme de jeton HMAC de l'adresse, jamais en clair.
 *
 * Reprise : une demande d'avis J+10 de l'ancienne version (sans champ `step`) devient l'étape 0
 * de la série, avec paiement = échéance - 10 jours.
 *
 * Fichier : REVIEW_REQUESTS_FILE, sinon /data/review-requests.json (volume Railway), sinon mémoire.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export const DAY_MS = 24 * 60 * 60 * 1000;
/** Jours après le point de départ pour chaque mail de la série. */
export const FOLLOW_UP_DAYS = Object.freeze([7, 30, 90, 180, 365]);
/** Point de départ par défaut : paiement + 3 jours (livraison probable). */
export const DEFAULT_START_DAYS = 3;
const LEGACY_DELAY_DAYS = 10;
const KEEP_DONE_DAYS = 90;
export const MAX_ATTEMPTS = 3;

export function defaultReviewFile() {
  if (process.env.REVIEW_REQUESTS_FILE) return process.env.REVIEW_REQUESTS_FILE;
  try {
    if (fs.statSync('/data').isDirectory()) return '/data/review-requests.json';
  } catch { /* pas de volume */ }
  return null;
}

/** Jeton de désinscription : HMAC de l'adresse normalisée (aucune adresse dans le lien). */
export function unsubscribeToken(secret, email) {
  return crypto.createHmac('sha256', `review-unsub:${secret}`)
    .update(String(email || '').trim().toLowerCase())
    .digest('base64url')
    .slice(0, 32);
}

/** « AAAA-MM-JJ » → minuit à Paris (approximation UTC+1, suffisante pour un envoi au jour près). */
export function parseDay(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]) - 60 * 60 * 1000;
  return Number.isFinite(t) && new Date(t + 60 * 60 * 1000).getUTCDate() === +m[3] ? t : null;
}

export function createReviewQueue({ file = null, secret = '', dayMs = DAY_MS } = {}) {
  let state = { orders: {}, unsubscribed: {}, stats: {} };
  if (file) {
    try {
      const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
      state = { orders: raw.orders || {}, unsubscribed: raw.unsubscribed || {}, stats: raw.stats || {} };
    } catch (err) {
      if (err.code !== 'ENOENT') console.error('[Suivi] Fichier des demandes illisible, repart à vide :', err.message);
    }
  }
  state.stats = { sent: [0, 0, 0, 0, 0], unsubscribed: 0, failed: 0, ...state.stats };

  const startOf = o => o.startAt ?? (o.paidAt + DEFAULT_START_DAYS * dayMs);
  const dueOf = o => startOf(o) + FOLLOW_UP_DAYS[o.step] * dayMs;

  // Reprise des demandes J+10 de l'ancienne version.
  let migrated = 0;
  for (const o of Object.values(state.orders)) {
    if (o.status === 'pending' && o.step === undefined) {
      o.step = 0;
      o.paidAt = o.dueAt - LEGACY_DELAY_DAYS * dayMs;
      o.startAt = null;
      o.quantity = o.quantity || 1;
      o.dueAt = dueOf(o);
      migrated++;
    }
  }

  function persist() {
    if (!file) return;
    try {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      const tmp = `${file}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(state), 'utf8');
      fs.renameSync(tmp, file);
    } catch (err) {
      console.error('[Suivi] Écriture du fichier des demandes impossible :', err.message);
    }
  }
  if (migrated) {
    persist();
    console.log(`[Suivi] ${migrated} demande(s) d'avis J+10 basculée(s) sur la série de 5 mails.`);
  }

  const tokenOf = email => unsubscribeToken(secret, email);
  const normalize = email => String(email || '').trim().toLowerCase();

  return {
    migrated,

    /** Programme la série. Renvoie false si déjà connue, adresse désinscrite ou manquante. */
    schedule(orderId, { email, name = '', quantity = 1 }, now = Date.now()) {
      if (!orderId || !email || state.orders[orderId]) return false;
      if (state.unsubscribed[tokenOf(email)]) return false;
      const q = Number.isInteger(quantity) && quantity > 0 ? quantity : 1;
      const o = { status: 'pending', email, name, quantity: q, paidAt: now, startAt: null, step: 0, attempts: 0 };
      o.dueAt = dueOf(o);
      state.orders[orderId] = o;
      persist();
      return true;
    },

    /** Mails arrivés à échéance (les commandes en attente de date sont exclues). */
    due(now = Date.now()) {
      return Object.entries(state.orders)
        .filter(([, o]) => o.status === 'pending' && !o.hold && o.dueAt <= now)
        .map(([id, o]) => ({ id, email: o.email, name: o.name, quantity: o.quantity || 1, step: o.step, token: tokenOf(o.email) }));
    },

    /** Mail envoyé : étape suivante, ou fin de série (données personnelles effacées). */
    markSent(orderId, now = Date.now()) {
      const o = state.orders[orderId];
      if (!o || o.status !== 'pending') return;
      state.stats.sent[o.step] = (state.stats.sent[o.step] || 0) + 1;
      if (o.step >= FOLLOW_UP_DAYS.length - 1) {
        state.orders[orderId] = { status: 'done', at: now };
      } else {
        o.step += 1;
        o.attempts = 0;
        o.dueAt = dueOf(o);
      }
      persist();
    },

    /** Échec d'envoi : nouvelle tentative une heure plus tard, abandon à MAX_ATTEMPTS. */
    markFailed(orderId, now = Date.now()) {
      const o = state.orders[orderId];
      if (!o || o.status !== 'pending') return 'unknown';
      o.attempts += 1;
      if (o.attempts >= MAX_ATTEMPTS) {
        state.orders[orderId] = { status: 'failed', at: now };
        state.stats.failed += 1;
        persist();
        return 'failed';
      }
      o.dueAt = now + 60 * 60 * 1000;
      persist();
      return 'retry';
    },

    /**
     * Logistique : donne la date de livraison ou de retrait (startAt, ms), ou met en attente (hold).
     * Cible : identifiant de session, sinon toutes les commandes en cours de cette adresse.
     * Renvoie le nombre de commandes touchées.
     */
    setStart({ orderId = '', email = '', startAt = null, hold = false }) {
      const ids = orderId
        ? (state.orders[orderId]?.status === 'pending' ? [orderId] : [])
        : Object.keys(state.orders).filter(id => state.orders[id].status === 'pending' && email && normalize(state.orders[id].email) === normalize(email));
      for (const id of ids) {
        const o = state.orders[id];
        if (hold) {
          o.hold = true;
        } else {
          o.hold = false;
          o.startAt = startAt;
          o.dueAt = dueOf(o);
        }
      }
      if (ids.length) persist();
      return ids.length;
    },

    /** Désinscrit le jeton et arrête toute la série pour cette adresse. */
    unsubscribe(token, now = Date.now()) {
      if (!/^[A-Za-z0-9_-]{32}$/.test(String(token || ''))) return false;
      if (!state.unsubscribed[token]) state.stats.unsubscribed += 1;
      state.unsubscribed[token] = now;
      for (const [id, o] of Object.entries(state.orders)) {
        if (o.status === 'pending' && tokenOf(o.email) === token) delete state.orders[id];
      }
      persist();
      return true;
    },

    isUnsubscribed(email) {
      return Boolean(state.unsubscribed[tokenOf(email)]);
    },

    /** Oublie les commandes terminées depuis plus de 90 jours. */
    purge(now = Date.now()) {
      let changed = false;
      for (const [id, o] of Object.entries(state.orders)) {
        if (o.status !== 'pending' && now - o.at > KEEP_DONE_DAYS * dayMs) { delete state.orders[id]; changed = true; }
      }
      if (changed) persist();
    },

    statusOf(orderId) {
      return state.orders[orderId]?.status || null;
    },

    /** Vue d'administration, sans adresse : compteurs et commandes en cours. */
    summary() {
      const pending = Object.entries(state.orders)
        .filter(([, o]) => o.status === 'pending')
        .map(([id, o]) => ({
          id, step: o.step + 1, prochainMail: new Date(o.dueAt).toISOString(), enAttente: Boolean(o.hold),
          depart: o.startAt != null ? 'livraison ou retrait' : 'paiement + 3 jours', jeux: o.quantity || 1,
          prenom: String(o.name || '').trim().split(/\s+/)[0] || ''
        }));
      return {
        envoyes: { j7: state.stats.sent[0], mois1: state.stats.sent[1], mois3: state.stats.sent[2], mois6: state.stats.sent[3], an1: state.stats.sent[4] },
        desinscriptions: state.stats.unsubscribed,
        abandons: state.stats.failed,
        enCours: pending.length,
        commandes: pending
      };
    }
  };
}
