/**
 * Concours de Noël du calendrier de l'Avent (kyran-jeu.fr/avent, règlement : /concours-noel.html).
 *
 *   page /avent ──POST /api/avent/participer──▶ participant (email + preuve de l'accord)
 *               ──POST /api/avent/chance─────▶ +1 chance si la réponse de la case est juste
 *                                               (1 par case et par adresse, 2 essais par case)
 *               ──POST /api/avent/partage────▶ story déclarée (réseau + pseudo), une fois par jour
 *                                               (heure de Paris), statut 'a_verifier'
 *   admin ──GET /api/avent/a-verifier / POST /api/avent/verifier──▶ story trouvée : 'validee' (+1 chance),
 *                                               introuvable : 'refusee' (aucune chance)
 *   admin ──GET /api/avent/chances / POST /api/avent/effacer──▶ export pour le tirage (chances et % de
 *                                               gagner), effacement
 *
 * Source (t152) : 'equipe' pour nos essais (adresse +kyran… ou +test…, ou marque `source: 'equipe'` posée par
 * nos scripts, ou POST /api/avent/marquer), sinon 'public'. Les essais de l'équipe restent dans le fichier
 * (rien n'est effacé) mais sont sortis du total `hors_equipe` de l'export et ne peuvent pas gagner.
 *
 * Partages d'avant la vérification (sans statut) : comptés comme 'validee', rien n'est retiré aux joueurs.
 *
 * Chaque case se joue le jour même (heure de Paris) et se ferme à minuit : case passée ou future refusée.
 * Toutes les participations sont effacées après AVENT_CONCOURS.effacement (règlement, données).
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
  1: 2, 2: 0, 3: 2, 4: 1, 5: 2, 6: 1, 7: 2, 8: 1, 9: 2, 10: 1, 11: 1, 12: 1,
  13: 2, 14: 1, 15: 2, 16: 1, 17: 1, 18: 2, 19: 2, 20: 2, 21: 2, 22: 2, 23: 2, 24: 1
});

const MAX_PARTICIPANTS = 20000;
const ESSAIS_PAR_CASE = 2;
export const RESEAUX = Object.freeze(['instagram', 'tiktok']);
const PSEUDO_RE = /^@?[A-Za-z0-9._]{1,30}$/;

/** Pseudo Instagram ou TikTok : sans @, en minuscules ; null s'il est invalide. */
export function normaliserPseudo(valeur) {
  if (typeof valeur !== 'string') return null;
  const v = valeur.trim();
  return PSEUDO_RE.test(v) ? v.replace(/^@/, '').toLowerCase() : null;
}

export const SOURCES = Object.freeze(['equipe', 'public']);
const EQUIPE_RE = /\+(kyran|test)[^@]*@/i;

/** Adresse d'essai de l'équipe : partie locale avec +kyran… ou +test… */
export const estAdresseEquipe = (email) => EQUIPE_RE.test(email);

/** Source d'un participant : marque enregistrée, sinon déduite de l'adresse (anciennes inscriptions). */
const sourceDe = (email, p) => (SOURCES.includes(p.source) ? p.source : estAdresseEquipe(email) ? 'equipe' : 'public');

/** Statut d'un partage : les anciens partages (sans statut) restent comptés. */
const statutDe = (x) => x.statut || 'validee';
const compter = (p, statut) => p.partages.filter(x => statutDe(x) === statut).length;

/** Chances d'un participant : cases réussies + stories vérifiées. */
const chancesDe = (p) => p.cases.length + compter(p, 'validee');

/** Lots (règlement, article 6) : 1 KYRAN par tranche de 20 participants, au moins 1, au plus 5. */
export function nombreDeLots(participants) {
  return Math.min(5, Math.max(1, Math.floor(participants / 20)));
}

/**
 * Probabilité de chaque joueur de gagner au moins un jeu (0 à 1), pour un tirage pondéré sans remise
 * de `lots` gagnants distincts (chaque chance est un ticket ; un gagnant tiré sort de l'urne).
 *
 * Calcul exact (à l'intégration numérique près, < 0,01 point) : ce tirage équivaut à donner à chaque
 * joueur de poids c une horloge exponentielle de taux c ; les `lots` premières horloges gagnent. Donc
 *   P(i gagne) = ∫₀^∞ c_i·e^(−c_i·t) · P(moins de `lots` autres joueurs ont sonné avant t) dt,
 * où le nombre d'autres joueurs déjà sonnés suit une loi binomiale de Poisson (p_j = 1 − e^(−c_j·t)).
 * Les joueurs de même poids ont la même probabilité : on calcule une fois par poids distinct (≤ ~50),
 * avec la loi tronquée à `lots` termes (produits préfixe/suffixe), puis Simpson sur t = e^s.
 * Contrôlé par simulation (server/test/avent-chances.test.mjs) ; pour 1 lot on retrouve c/T.
 * Calcul sur l'état du moment, pour le total de lots de l'article 6 (sans séparer les deux tirages).
 */
export function probabilitesDeGain(poids, lots) {
  const actifs = poids.filter(c => c > 0).length;
  if (!actifs || lots <= 0) return poids.map(() => 0);
  if (lots >= actifs) return poids.map(c => (c > 0 ? 1 : 0));
  const groupes = new Map();
  for (const c of poids) if (c > 0) groupes.set(c, (groupes.get(c) || 0) + 1);
  const ws = [...groupes.keys()], D = ws.length, k = lots;
  const binom = (m, j) => { let r = 1; for (let a = 0; a < j; a++) r = r * (m - a) / (a + 1); return r; };
  // Loi (tronquée à k termes) du nombre de joueurs sonnés parmi m joueurs de poids w, à l'instant t.
  const loi = (w, m, t) => {
    const p = -Math.expm1(-w * t), out = new Array(k).fill(0);
    for (let j = 0; j < k && j <= m; j++) out[j] = binom(m, j) * Math.pow(p, j) * Math.exp(-w * t * (m - j));
    return out;
  };
  const conv = (a, b) => {
    const out = new Array(k).fill(0);
    for (let i = 0; i < k; i++) if (a[i]) for (let j = 0; i + j < k; j++) out[i + j] += a[i] * b[j];
    return out;
  };
  const un = () => { const u = new Array(k).fill(0); u[0] = 1; return u; };
  // Intégrande pour chaque poids distinct, à l'instant t.
  const integrandes = (t) => {
    const lois = ws.map(w => loi(w, groupes.get(w), t));
    const pre = [un()], suf = new Array(D + 1);
    for (let d = 0; d < D; d++) pre.push(conv(pre[d], lois[d]));
    suf[D] = un();
    for (let d = D - 1; d >= 0; d--) suf[d] = conv(lois[d], suf[d + 1]);
    return ws.map((w, d) => {
      const autres = conv(conv(pre[d], suf[d + 1]), loi(w, groupes.get(w) - 1, t));
      return w * Math.exp(-w * t) * autres.reduce((n, x) => n + x, 0);
    });
  };
  // Simpson sur s = ln t, de t = 1e-9 à t = 60 / plus petit poids (reste < e^-60).
  const s0 = Math.log(1e-9), s1 = Math.log(60 / Math.min(...ws)), N = 3000, h = (s1 - s0) / N;
  const acc = new Array(D).fill(0);
  for (let n = 0; n <= N; n++) {
    const t = Math.exp(s0 + n * h), coef = (n === 0 || n === N ? 1 : n % 2 ? 4 : 2) * t;
    integrandes(t).forEach((v, d) => { acc[d] += coef * v; });
  }
  const parPoids = new Map(ws.map((w, d) => [w, Math.min(1, Math.max(0, acc[d] * h / 3))]));
  return poids.map(c => (c > 0 ? parPoids.get(c) : 0));
}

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

/** Case jouable à cette date : celle du jour, du 1er au 24 décembre 2026 (0 sinon). */
export function caseDuJour(now = Date.now()) {
  const d = dateParis(now);
  return d >= '2026-12-01' && d <= '2026-12-24' ? Number(d.slice(8, 10)) : 0;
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
    if (!p) return { inscrit: false, chances: 0, cases: [], partageAujourdhui: false, enVerification: 0 };
    return {
      inscrit: true,
      chances: chancesDe(p),
      cases: p.cases.map(c => c.jour).sort((a, b) => a - b),
      partageAujourdhui: p.partages.some(x => x.jour === dateParis(now)),
      enVerification: compter(p, 'a_verifier')
    };
  }

  return {
    /** Inscrit l'adresse (une seule fois). `equipe` : marque d'essai de l'équipe ; `utm` : provenance ; à l'inscription seulement. Renvoie 'created' ou 'deja'. */
    participer(email, now = Date.now(), { equipe = false, utm = {} } = {}) {
      // Une adresse déjà inscrite garde sa source : sinon n'importe qui connaissant l'adresse d'un joueur
      // pourrait la marquer « équipe » par la route publique et l'écarter du tirage. Marque d'une adresse
      // existante : POST /api/avent/marquer (admin) seulement.
      if (has(email)) return 'deja';
      if (Object.keys(participants).length >= MAX_PARTICIPANTS) {
        throw Object.assign(new Error('Fichier des participants plein'), { status: 507 });
      }
      participants[email] = { date: new Date(now).toISOString(), consentement: AVENT_CONSENT_TEXT, cases: [], partages: [], essais: {},
        source: equipe || estAdresseEquipe(email) ? 'equipe' : 'public' };
      // Provenance de la visite (utm_*, déjà nettoyés par l'appelant), gardée à l'inscription seulement (p45).
      if (utm && typeof utm === 'object' && Object.keys(utm).length) participants[email].utm = { ...utm };
      save();
      return 'created';
    },

    /** Réponse à une case. Renvoie 'ok', 'deja', 'faux', 'epuise', 'inconnu' ou 'ferme'. */
    chance(email, jour, choix, now = Date.now()) {
      const p = participants[email];
      if (!p) return 'inconnu';
      if (!Number.isInteger(jour) || jour < 1 || jour > 24 || jour !== caseDuJour(now)) return 'ferme';
      if (p.cases.some(c => c.jour === jour)) return 'deja';
      const essais = p.essais[jour] || 0;
      if (essais >= ESSAIS_PAR_CASE) return 'epuise';
      p.essais[jour] = essais + 1;
      if (choix !== REPONSES[jour]) { save(); return 'faux'; }
      p.cases.push({ jour, date: new Date(now).toISOString() });
      save();
      return 'ok';
    },

    /**
     * Story déclarée (une par jour de Paris), à vérifier : la chance ne compte qu'une fois 'validee'.
     * `reseau` ∈ RESEAUX, `pseudo` déjà normalisé (gardé sur le participant). Renvoie 'ok', 'deja' ou 'inconnu'.
     */
    partage(email, reseau, pseudo, now = Date.now()) {
      const p = participants[email];
      if (!p) return 'inconnu';
      const jour = dateParis(now);
      p.pseudos = { ...(p.pseudos || {}), [reseau]: pseudo };
      if (p.partages.some(x => x.jour === jour)) { save(); return 'deja'; }
      p.partages.push({ jour, date: new Date(now).toISOString(), reseau, pseudo, statut: 'a_verifier' });
      save();
      return 'ok';
    },

    /** Stories en attente de vérification, de la plus ancienne à la plus récente. */
    aVerifier() {
      const out = [];
      for (const [email, p] of Object.entries(participants)) {
        for (const x of p.partages) {
          if (statutDe(x) === 'a_verifier') out.push({ email, pseudo: x.pseudo, reseau: x.reseau, jour: x.jour, date: x.date });
        }
      }
      return out.sort((a, b) => a.date.localeCompare(b.date));
    },

    /** Résultat de la vérification d'une story (jour « AAAA-MM-JJ »). Renvoie 'validee', 'refusee', 'inconnu' ou 'absent'. */
    verifier(email, jour, ok, now = Date.now()) {
      const p = participants[email];
      if (!p) return 'inconnu';
      const x = p.partages.find(y => y.jour === jour);
      if (!x) return 'absent';
      x.statut = ok ? 'validee' : 'refusee';
      x.verifie = new Date(now).toISOString();
      save();
      return x.statut;
    },

    bilan,

    /** Pose la source ('equipe' ou 'public') d'une adresse, sans rien effacer. Renvoie false si elle est inconnue. */
    marquer(email, source) {
      if (!has(email) || !SOURCES.includes(source)) return false;
      participants[email].source = source;
      save();
      return true;
    },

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
        email, date: p.date, source: sourceDe(email, p), chances: chancesDe(p),
        cases: p.cases.map(c => c.jour),
        partages: compter(p, 'validee'), enVerification: compter(p, 'a_verifier'), refusees: compter(p, 'refusee'),
        pseudos: p.pseudos || {}, utm: { ...(p.utm || {}) }
      }));
    },

    /**
     * Export pour le tirage avec la probabilité de gagner : `participants` (règlement : au moins une
     * chance), `lots`, `totalChances` (tout compris), `equipe` (inscrits marqués équipe), `hors_equipe`
     * (mêmes totaux sans l'équipe, base du tirage), et par joueur `source`, `chances` et `pct` (au moins un
     * jeu, en %, 1 décimale, calculé hors équipe : 0 pour l'équipe).
     */
    exporter() {
      const liste = this.list();
      const actifs = liste.filter(l => l.chances > 0).length;
      const publics = liste.filter(l => l.source !== 'equipe');
      const actifsPublics = publics.filter(l => l.chances > 0).length;
      const lotsPublics = nombreDeLots(actifsPublics);
      const probas = probabilitesDeGain(liste.map(l => (l.source === 'equipe' ? 0 : l.chances)), lotsPublics);
      return {
        totalChances: liste.reduce((n, l) => n + l.chances, 0),
        participants: actifs,
        inscrits: liste.length,
        lots: nombreDeLots(actifs),
        equipe: liste.length - publics.length,
        hors_equipe: {
          inscrits: publics.length,
          participants: actifsPublics,
          totalChances: publics.reduce((n, l) => n + l.chances, 0),
          lots: lotsPublics
        },
        liste: liste.map((l, i) => ({ ...l, pct: Math.round(probas[i] * 1000) / 10 }))
          .sort((a, b) => b.chances - a.chances)
      };
    },

    flush() {
      return writing;
    }
  };
}
