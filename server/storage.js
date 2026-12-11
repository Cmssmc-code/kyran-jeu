/**
 * Stockage des fichiers JSON du serveur (journal Stripe, incidents, inscriptions, suivi après achat,
 * concours de l'Avent), injectable.
 *
 * - Sous Node (Railway ou tout serveur) : fichiers sur disque, écriture atomique (fichier temporaire
 *   + rename), comme avant. C'est le stockage par défaut : rien à configurer.
 * - Sous Cloudflare (cloudflare/worker.js) : le Durable Object installe, avant de charger server.js,
 *   un stockage en mémoire (`stockageMemoire`) rempli depuis ctx.storage et qui y recopie chaque écriture.
 *
 * Contrat d'un stockage :
 *   lire(file)              → texte (synchrone) ; erreur de code 'ENOENT' si le fichier n'existe pas ;
 *   ecrire(file, texte)     → Promise, écriture atomique ;
 *   ecrireSync(file, texte) → écriture atomique synchrone.
 */
import fs from 'fs';
import path from 'path';

export const stockageFichiers = Object.freeze({
  nom: 'fichiers',
  lire(file) {
    return fs.readFileSync(file, 'utf8');
  },
  async ecrire(file, texte) {
    await fs.promises.mkdir(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await fs.promises.writeFile(tmp, texte, 'utf8');
    await fs.promises.rename(tmp, file);
  },
  ecrireSync(file, texte) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, texte, 'utf8');
    fs.renameSync(tmp, file);
  }
});

let actuel = stockageFichiers;

/** Remplace le stockage (à faire avant le chargement de server.js). */
export function utiliserStockage(stockage) {
  for (const m of ['lire', 'ecrire', 'ecrireSync']) {
    if (typeof stockage?.[m] !== 'function') throw new TypeError(`Stockage invalide : méthode ${m} absente`);
  }
  actuel = stockage;
}

export function stockageActuel() {
  return actuel;
}

export const lireFichier = file => actuel.lire(file);
export const ecrireFichier = (file, texte) => actuel.ecrire(file, texte);
export const ecrireFichierSync = (file, texte) => actuel.ecrireSync(file, texte);

/** Nom du fichier sans dossier : clé du stockage en mémoire (« /data/incidents.json » → « incidents.json »). */
export function nomFichier(file) {
  return String(file).split(/[\\/]/).pop();
}

function introuvable(file) {
  return Object.assign(new Error(`ENOENT: fichier absent, ${file}`), { code: 'ENOENT' });
}

/**
 * Stockage en mémoire, indexé par nom de fichier. `initial` : { nom: texte } ; `surEcriture(nom, texte)` est
 * appelé à chaque écriture (le Durable Object y recopie le texte dans ctx.storage).
 */
export function stockageMemoire({ initial = {}, surEcriture = null } = {}) {
  const textes = new Map(Object.entries(initial));
  function poser(file, texte) {
    const nom = nomFichier(file);
    textes.set(nom, String(texte));
    if (surEcriture) surEcriture(nom, String(texte));
  }
  return {
    nom: 'memoire',
    lire(file) {
      const nom = nomFichier(file);
      if (!textes.has(nom)) throw introuvable(file);
      return textes.get(nom);
    },
    async ecrire(file, texte) {
      poser(file, texte);
    },
    ecrireSync(file, texte) {
      poser(file, texte);
    },
    /** Copie de tous les fichiers { nom: texte }. */
    contenu() {
      return Object.fromEntries(textes);
    }
  };
}
