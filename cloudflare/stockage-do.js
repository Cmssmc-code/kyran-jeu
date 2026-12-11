/**
 * Fichiers JSON du serveur dans le stockage du Durable Object (ctx.storage), découpés en morceaux.
 *
 * Chaque valeur reste loin de la limite de 128 Ko par clé : un fichier est coupé en morceaux de
 * TAILLE_MORCEAU caractères (au plus 2 octets par caractère une fois sérialisé, donc ≤ 64 Ko).
 *
 * Clés :
 *   fichier:<nom>                 → { gen, parts, longueur } (description de la version en cours)
 *   morceau:<nom>:<gen>:<i>       → texte du morceau i de la version gen
 *
 * Une écriture pose les morceaux de la nouvelle version, puis la description, puis efface les morceaux
 * de l'ancienne version. Les opérations d'un Durable Object s'appliquent dans l'ordre d'appel : une
 * lecture voit toujours une version complète.
 */
export const TAILLE_MORCEAU = 32 * 1024;
const MAX_CLES_PAR_OPERATION = 128; // limite de put/get/delete groupés
const PREFIXE_FICHIER = 'fichier:';

const cleMorceau = (nom, gen, i) => `morceau:${nom}:${gen}:${i}`;

export function decouper(texte, taille = TAILLE_MORCEAU) {
  const morceaux = [];
  for (let i = 0; i < texte.length; i += taille) morceaux.push(texte.slice(i, i + taille));
  return morceaux;
}

function parLots(liste) {
  const lots = [];
  for (let i = 0; i < liste.length; i += MAX_CLES_PAR_OPERATION) lots.push(liste.slice(i, i + MAX_CLES_PAR_OPERATION));
  return lots;
}

/**
 * Charge tous les fichiers : { textes: { nom: texte }, versions: { nom: { gen, parts } } }.
 * Un morceau manquant est une erreur (jamais de fichier tronqué rendu en silence).
 */
export async function chargerFichiers(storage) {
  const descriptions = await storage.list({ prefix: PREFIXE_FICHIER });
  const textes = {};
  const versions = {};
  for (const [cle, meta] of descriptions) {
    const nom = cle.slice(PREFIXE_FICHIER.length);
    const cles = Array.from({ length: meta.parts }, (_, i) => cleMorceau(nom, meta.gen, i));
    const lus = new Map();
    for (const lot of parLots(cles)) for (const [k, v] of await storage.get(lot)) lus.set(k, v);
    const morceaux = cles.map(k => lus.get(k));
    if (morceaux.some(m => typeof m !== 'string')) throw new Error(`Stockage : morceau manquant pour ${nom} (version ${meta.gen})`);
    const texte = morceaux.join('');
    if (typeof meta.longueur === 'number' && texte.length !== meta.longueur) {
      throw new Error(`Stockage : longueur inattendue pour ${nom} (${texte.length} au lieu de ${meta.longueur})`);
    }
    textes[nom] = texte;
    versions[nom] = { gen: meta.gen, parts: meta.parts };
  }
  return { textes, versions };
}

/**
 * Fonction `(nom, texte) => Promise` qui recopie une écriture dans le stockage (à passer en
 * `surEcriture` à stockageMemoire). Les opérations sont lancées tout de suite, dans l'ordre ; la
 * promesse ne rejette jamais (l'erreur va à `surErreur`).
 */
export function creerEnregistreur(storage, versions = {}, { surErreur = err => console.error('[Stockage]', err) } = {}) {
  return function enregistrer(nom, texte) {
    const ancienne = versions[nom];
    const gen = (ancienne?.gen || 0) + 1;
    const morceaux = decouper(String(texte));
    versions[nom] = { gen, parts: morceaux.length };
    const operations = [];
    const entrees = morceaux.map((m, i) => [cleMorceau(nom, gen, i), m]);
    for (const lot of parLots(entrees)) operations.push(storage.put(Object.fromEntries(lot)));
    operations.push(storage.put(PREFIXE_FICHIER + nom, { gen, parts: morceaux.length, longueur: String(texte).length }));
    if (ancienne) {
      const vieilles = Array.from({ length: ancienne.parts }, (_, i) => cleMorceau(nom, ancienne.gen, i));
      for (const lot of parLots(vieilles)) operations.push(storage.delete(lot));
    }
    return Promise.all(operations).then(() => undefined, surErreur);
  };
}
