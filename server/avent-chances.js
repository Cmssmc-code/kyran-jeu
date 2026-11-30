/**
 * Concours de Noël du calendrier de l'Avent (kyran-jeu.fr/avent, règlement : /concours-noel.html).
 *
 *   page /avent ──POST /api/avent/participer──▶ participant (email + preuve de l'accord)
 *               ──POST /api/avent/chance─────▶ +1 chance si la réponse de la case est juste
 *                                               (1 par case et par adresse, 2 essais par case)
 *               ──POST /api/avent/partage────▶ +1 chance, une fois par jour (heure de Paris)
 *   admin ──GET /api/avent/chances / POST /api/avent/effacer──▶ export pour le tirage, effacement
 *
 * Les cases passées se rattrapent jusqu'à la fin ; une case future est refusée. Toutes les
 * participations sont effacées après AVENT_CONCOURS.effacement (règlement, données).
 * Fichier : AVENT_CHANCES_FILE, sinon /data/avent-chances.json (volume Railway), sinon ./data/.
 * Écriture atomique (fichier temporaire + rename), sérialisée, comme inscriptions.js.
 */
import fs from 'fs';
import path from 'path';

// Dates en UTC : 01/12/2026 0h, 24/12/2026 12h et 31/01/2027 0h à Paris (UTC+1).
export const AVENT_CONCOURS = Object.freeze({
  debut: Date.parse('2026-11-30T23:00:00Z'),
  fin: Date.parse('2026-12-24T11:00:00Z'),
  effacement: Date.parse('2027-01-30T23:00:00Z')
});

export const AVENT_CONSENT_TEXT = 'J’accepte le règlement du concours de Noël et que KYRAN garde mon adresse mail pour le tirage, puis l’efface après.';

/** Bonne réponse (nombre de tours) de chaque case, 1 à 24 : doit rester égale à dojo/avent-defis.js (test). */
export const REPONSES = Object.freeze({
  1: 2, 2: 0, 3: 2, 4: 2, 5: 0, 6: 2, 7: 2, 8: 1, 9: 4, 10: 2, 11: 2, 12: 1,
  13: 0, 14: 0, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 2, 22: 0, 23: 1, 24: 0
});

const MAX_PARTICIPANTS = 20000;
const ESSAIS_PAR_CASE = 2;

/** Date de Paris « AAAA-MM-JJ ». */
export function dateParis(now = Date.now()) {
  return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date(now));
}

/** Dernière case ouverte à cette date (0 avant le 1er décembre 2026, 24 ensuite). */
export function derniereCaseOuverte(now = Date.now()) {
  const d = dateParis(now);
  if (d < '2026-12-01') return 0;
  if (d > '2026-12-24') return 24;
  return Number(d.slice(8, 10));
}

export function defaultAventFile() {
  if (process.env.AVENT_CHANCES_FILE) return process.env.AVENT_CHANCES_FILE;
  try {
    if (fs.statSync('/data').isDirectory()) return '/data/avent-chances.json';
  } catch { /* pas de volume : dossier local */ }
  return path.resolve('data', 'avent-chances.json');
}

export function createAventStore({ file = null } = {}) {
  let participants = {};
  let writing = Promise.resolve();
  if (file) {
    try {
      const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (raw && raw.participants && typeof raw.participants === 'object') participants = raw.participants;
    } catch (err) {
      if (err.code !== 'ENOENT') console.error('[Avent] Fichier illisible, repart à vide :', err.message);
    }
  }

  function save() {
    if (!file) return writing;
    const snapshot = JSON.stringify({ participants }, null, 1);
    writing = writing.then(async () => {
      try {
        await fs.promises.mkdir(path.dirname(file), { recursive: true });
        const tmp = `${file}.${process.pid}.tmp`;
        await fs.promises.writeFile(tmp, snapshot, 'utf8');
        await fs.promises.rename(tmp, file);
      } catch (err) {
        console.error('[Avent] Écriture du fichier impossible :', err.message);
      }
    });
    return writing;
  }

  const has = email => Object.prototype.hasOwnProperty.call(participants, email);

  function bilan(email, now = Date.now()) {
    const p = participants[email];
    if (!p) return { inscrit: false, chances: 0, cases: [], partageAujourdhui: false };
    return {
      inscrit: true,
      chances: p.cases.length + p.partages.length,
      cases: p.cases.map(c => c.jour).sort((a, b) => a - b),
      partageAujourdhui: p.partages.some(x => x.jour === dateParis(now))
    };
  }

  return {
    /** Inscrit l'adresse (une seule fois). Renvoie 'created' ou 'deja'. */
    participer(email, now = Date.now()) {
      if (has(email)) return 'deja';
      if (Object.keys(participants).length >= MAX_PARTICIPANTS) {
        throw Object.assign(new Error('Fichier des participants plein'), { status: 507 });
      }
      participants[email] = { date: new Date(now).toISOString(), consentement: AVENT_CONSENT_TEXT, cases: [], partages: [], essais: {} };
      save();
      return 'created';
    },

    /** Réponse à une case. Renvoie 'ok', 'deja', 'faux', 'epuise', 'inconnu' ou 'ferme'. */
    chance(email, jour, choix, now = Date.now()) {
      const p = participants[email];
      if (!p) return 'inconnu';
      if (!Number.isInteger(jour) || jour < 1 || jour > 24 || jour > derniereCaseOuverte(now)) return 'ferme';
      if (p.cases.some(c => c.jour === jour)) return 'deja';
      const essais = p.essais[jour] || 0;
      if (essais >= ESSAIS_PAR_CASE) return 'epuise';
      p.essais[jour] = essais + 1;
      if (choix !== REPONSES[jour]) { save(); return 'faux'; }
      p.cases.push({ jour, date: new Date(now).toISOString() });
      save();
      return 'ok';
    },

    /** Partage du calendrier : une chance par jour de Paris. Renvoie 'ok', 'deja' ou 'inconnu'. */
    partage(email, now = Date.now()) {
      const p = participants[email];
      if (!p) return 'inconnu';
      const jour = dateParis(now);
      if (p.partages.some(x => x.jour === jour)) return 'deja';
      p.partages.push({ jour, date: new Date(now).toISOString() });
      save();
      return 'ok';
    },

    bilan,

    /** Efface une adresse (test, demande d'effacement). Renvoie true si elle existait. */
    effacer(email) {
      if (!has(email)) return false;
      delete participants[email];
      save();
      return true;
    },

    /** Efface tout après la date d'effacement du règlement. */
    purge(now = Date.now()) {
      if (now < AVENT_CONCOURS.effacement || !Object.keys(participants).length) return 0;
      const n = Object.keys(participants).length;
      participants = {};
      save();
      return n;
    },

    /** Export pour le tirage : une ligne par adresse, avec son nombre de chances. */
    list() {
      return Object.entries(participants).map(([email, p]) => ({
        email, date: p.date, chances: p.cases.length + p.partages.length,
        cases: p.cases.map(c => c.jour), partages: p.partages.length
      }));
    },

    flush() {
      return writing;
    }
  };
}
