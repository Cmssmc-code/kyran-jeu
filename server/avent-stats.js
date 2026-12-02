/**
 * Compteur anonyme du calendrier de l'Avent : vues de /avent et cases jouées, par jour de Paris.
 * Aucun cookie, aucune adresse IP ni identifiant enregistré : seulement des totaux par jour.
 */
import fs from 'fs';
import path from 'path';
import { dateParis } from './avent-chances.js';

export const TYPES_STAT = Object.freeze(['vue', 'reussie', 'ratee']);
const CHAMP = { vue: 'vues', reussie: 'reussies', ratee: 'ratees' };

export function defaultStatsFile() {
  if (process.env.AVENT_STATS_FILE) return process.env.AVENT_STATS_FILE;
  try {
    if (fs.statSync('/data').isDirectory()) return '/data/avent-stats.json';
  } catch { /* pas de volume : dossier local */ }
  return path.resolve('data', 'avent-stats.json');
}

export function createAventStats({ file = null } = {}) {
  let jours = {};
  let writing = Promise.resolve();
  if (file) {
    try {
      const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (raw && raw.jours && typeof raw.jours === 'object') jours = raw.jours;
    } catch (err) {
      if (err.code !== 'ENOENT') console.error('[Avent] Compteur illisible, repart à zéro :', err.message);
    }
  }

  function save() {
    if (!file) return writing;
    const snapshot = JSON.stringify({ jours });
    writing = writing.then(async () => {
      try {
        await fs.promises.mkdir(path.dirname(file), { recursive: true });
        const tmp = `${file}.${process.pid}.tmp`;
        await fs.promises.writeFile(tmp, snapshot, 'utf8');
        await fs.promises.rename(tmp, file);
      } catch (err) {
        console.error('[Avent] Écriture du compteur impossible :', err.message);
      }
    });
    return writing;
  }

  return {
    /** Ajoute 1 au compteur `type` (TYPES_STAT) du jour de Paris. Renvoie false si le type est inconnu. */
    ajouter(type, now = Date.now()) {
      if (!TYPES_STAT.includes(type)) return false;
      const jour = dateParis(now);
      const j = jours[jour] || (jours[jour] = { vues: 0, reussies: 0, ratees: 0 });
      j[CHAMP[type]] += 1;
      save();
      return true;
    },
    /** Totaux par jour, du plus ancien au plus récent. */
    lire() {
      return Object.keys(jours).sort().map(jour => ({ jour, ...jours[jour] }));
    },
    flush() { return writing; }
  };
}
