/*
 * Calendrier de l'Avent KYRAN (avent.html) : 24 défis de plis, un par jour du 1er au 24 décembre.
 *
 * - Date de Paris (Intl, Europe/Paris) : une case se joue le jour J seulement et se ferme à minuit ;
 *   jouée, elle reste consultable ; pas jouée, elle est « manquée ». Les jours futurs restent
 *   verrouillés, même demandés par ?jour=.
 * - Avant le 1er décembre : défi d'essai jouable et compte à rebours.
 * - Ouverture animée au clic (porte, cartes qui arrivent une à une, 0,6 s au plus). En haut : nombre de
 *   joueurs et règles de l'énigme (bloc #av-regles de avent.html), puis les mains nommées (« Toi »,
 *   « Rival 1 »…), la question, une ligne par carte spéciale (ligneCarteSpeciale) et la réponse.
 * - Réponse en nombre de plis, avec une 2e chance (l'indice s'affiche après la 1re erreur), puis le
 *   verdict tout de suite ; la partie rejouée pli par pli vient sur demande (« Voir la partie » :
 *   avent-jeu.js, avent-deroules.js).
 * - Résultats gardés sur l'appareil (localStorage) ; « Défier un ami » partage le lien nu du jour
 *   kyran-jeu.fr/avent?jour=N (Web Share API ou presse-papiers).
 * - prefers-reduced-motion : ni porte, ni cartes animées, ni étincelles, ni déroulé animé.
 * - Lien d’achat suivi (/commander.html?ref=avent, transmis à Stripe en client_reference_id) ;
 *   après une case réussie et jusqu'au 16/12, rappel de Noël avec utm_content=case-reussie.
 *
 * Les fonctions de date sont pures et exportées (scripts/test/avent.test.mjs) ; l'interface ne
 * démarre que dans une page qui contient #avent.
 */
import { cardById, POWERS } from './engine.js?v=617bc536b5';
import { defiDuJour } from './avent-defis.js?v=77fc4add3f';
import { rejouer } from './avent-jeu.js?v=489fd67021';
import { DEROULES } from './avent-deroules.js?v=7ca1814520';
import { INDICES } from './avent-indices.js?v=2fc128f3bc';

export const ANNEE = 2026;
export const DERNIER_JOUR = 24;
export const URL_PAGE = 'https://kyran-jeu.fr/avent.html';
const CLE_STOCKAGE = 'kyran-avent-' + ANNEE;
const UN_JOUR = 86400000;

// ── Date de Paris et ouverture des cases (fonctions pures) ────────────────

/** Date du jour à Paris : { annee, mois, jour } (mois de 1 à 12). */
/** Place des 24 cases dans la grille : mélangées comme un vrai calendrier, toujours au même endroit. */
export const ORDRE_DES_CASES = Object.freeze([17, 5, 22, 9, 1, 14, 20, 3, 11, 24, 7, 16, 2, 19, 13, 8, 23, 6, 10, 21, 4, 15, 12, 18]);

export function dateParis(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date);
  const val = type => Number(parts.find(p => p.type === type).value);
  return { annee: val('year'), mois: val('month'), jour: val('day') };
}

/** Nombre de cases ouvertes à cette date (0 avant le 1er décembre, 24 à partir du 24). */
export function joursOuverts(d) {
  if (d.annee < ANNEE) return 0;
  if (d.annee > ANNEE) return DERNIER_JOUR;
  if (d.mois < 12) return 0;
  return Math.min(d.jour, DERNIER_JOUR);
}

/** Une case (1 à 24) peut-elle être ouverte à cette date ? */
export function caseOuverte(jour, d) {
  return Number.isInteger(jour) && jour >= 1 && jour <= DERNIER_JOUR && jour <= joursOuverts(d);
}

/** La case se joue-t-elle aujourd'hui ? Seulement le jour même (1er au 24 décembre), jusqu'à minuit. */
export function caseJouable(jour, d) {
  return d.annee === ANNEE && d.mois === 12 && d.jour <= DERNIER_JOUR && jour === d.jour;
}

/** Case d'un jour passé jamais jouée : fermée (« manquée »). */
export function caseManquee(jour, d, resultat) {
  return caseOuverte(jour, d) && !resultat && !caseJouable(jour, d);
}

/** Jours restant avant le 1er décembre (0 dès l'ouverture). */
export function joursAvantOuverture(d) {
  const diff = Math.round((Date.UTC(ANNEE, 11, 1) - Date.UTC(d.annee, d.mois - 1, d.jour)) / UN_JOUR);
  return Math.max(0, diff);
}

/** Ouverture de la première case : 1er décembre à minuit, heure de Paris (UTC+1 en hiver). */
export const OUVERTURE_UTC = Date.UTC(ANNEE, 10, 30, 23);

/** Compte à rebours jusqu'à l'ouverture : { jours, heures, minutes } (null une fois ouvert). */
export function compteARebours(maintenant = Date.now()) {
  const reste = OUVERTURE_UTC - maintenant;
  if (reste <= 0) return null;
  const minutesTotal = Math.ceil(reste / 60000);
  return { jours: Math.floor(minutesTotal / 1440), heures: Math.floor((minutesTotal % 1440) / 60), minutes: minutesTotal % 60 };
}

/** Temps avant le prochain minuit de Paris : { heures, minutes }. */
export function avantMinuit(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date);
  const val = type => Number(parts.find(p => p.type === type).value);
  const reste = 1440 - (val('hour') * 60 + val('minute'));
  return { heures: Math.floor(reste / 60), minutes: reste % 60 };
}

/** Case à montrer à l'arrivée : celle demandée par ?jour= si elle est ouverte, sinon la dernière ouverte, sinon l'essai (0). */
export function caseAuDepart(demande, d) {
  const n = joursOuverts(d);
  if (caseOuverte(demande, d)) return demande;
  return n > 0 ? n : 0;
}

/** Lien direct vers le défi d'un jour (l'essai : la page seule). */
export function lienDuDefi(jour) {
  return jour >= 1 && jour <= DERNIER_JOUR ? URL_PAGE + '?jour=' + jour : URL_PAGE;
}

/** Texte à partager (le lien est passé à part). */
export function texteDePartage(jour, resultat) {
  const quoi = jour === 0 ? 'le défi d’essai' : 'le défi du ' + jour + ' décembre';
  const bilan = resultat == null ? '' : resultat ? ' Réussi !' : ' Raté, à toi de faire mieux !';
  return 'Calendrier de l’Avent KYRAN : ' + quoi + '. Combien de tours fais-tu ?' + bilan;
}

/** Repère d'achat transmis à Stripe (client_reference_id). */
export const REF_ACHAT = 'avent';
export const LIEN_ACHAT = '/commander.html?ref=' + REF_ACHAT;

/** Lien d'achat de Noël suivi jusqu'à Stripe (métadonnées source_utm_*), par emplacement (utm_content). */
export function lienNoel(emplacement) {
  return '/commander.html?utm_source=kyran&utm_medium=avent&utm_campaign=noel2026&utm_content=' + emplacement;
}

/** Rappel « Offrez KYRAN à Noël » : affiché jusqu'au 16 décembre 23:59 (heure de Paris), dernier jour de commande. */
export function rappelNoelActif(d) {
  return d.annee < 2026 || (d.annee === 2026 && (d.mois < 12 || d.jour <= 16));
}

// ── Score, série, médailles et partage (fonctions pures) ───────────────────

/** Lien à recopier, sans protocole ni paramètre. */
export const LIEN_NU = 'kyran-jeu.fr/avent';

/** Médaille d'une case : 'or' (réussie sans indice), 'argent' (avec indice) ou null. */
export function medaille(r) {
  return r && r.ok ? (r.indice ? 'argent' : 'or') : null;
}

/** Cases réussies du 1 au jour donné. */
export function score(resultats, jourMax) {
  let n = 0;
  for (let j = 1; j <= jourMax; j++) if (resultats[j] && resultats[j].ok) n++;
  return n;
}

/** Jours réussis d'affilée jusqu'au dernier jour ouvert (la case du jour pas encore jouée ne casse rien). */
export function serie(resultats, jourMax) {
  let j = jourMax;
  if (!resultats[j]) j--;
  let n = 0;
  while (j >= 1 && resultats[j] && resultats[j].ok) { n++; j--; }
  return n;
}

/** Grille d'émojis du 1 au jour donné, 6 cases par ligne. */
export function grilleDePartage(resultats, jourMax) {
  const lignes = [];
  let ligne = '';
  for (let j = 1; j <= jourMax; j++) {
    const r = resultats[j];
    ligne += !r ? '⬜' : !r.ok ? '🟥' : r.indice ? '🟨' : '🟩';
    if (j % 6 === 0 || j === jourMax) { lignes.push(ligne); ligne = ''; }
  }
  return lignes.join('\n');
}

/** Texte complet partagé : résultat du jour, grille, score, série, lien nu. */
export function bilanDePartage(jour, resultats, jourMax) {
  const r = resultats[jour];
  const m = medaille(r);
  const quoi = jour === 0 ? 'défi d’essai' : jour + ' décembre';
  const etat = !r ? 'à toi de jouer' : m === 'or' ? 'réussi 🥇' : m === 'argent' ? 'réussi avec un indice 🥈' : 'raté';
  const lignes = ['Calendrier de l’Avent KYRAN, ' + quoi + ' : ' + etat];
  if (jourMax >= 1) {
    lignes.push(grilleDePartage(resultats, jourMax));
    const s = serie(resultats, jourMax);
    lignes.push('Score ' + score(resultats, jourMax) + '/' + jourMax + (s > 1 ? ' · série de ' + s + ' jours 🔥' : ''));
  }
  lignes.push('Combien de tours fais-tu ? ' + LIEN_NU);
  return lignes.join('\n');
}

// ── Interface ──────────────────────────────────────────────────────────────

/** Consigne courte de chaque case (game designer, 30/11/2026) : qui commence et la question, sans jargon (« tour » pour un pli). */
const QUESTION = 'Combien de tours es-tu sûr de gagner, même contre tous ?';
// Cases 2 à 24 : consigne tirée des données (celui qui commence), pour ne plus diverger du défi.
const CONSIGNES = {
  0: 'Le plus fort gagne chaque tour. Tu commences. Combien de tours es-tu sûr de gagner ?',
  1: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?'
};

// Même numérotation que les explications : joueur 1 à ta gauche, puis dans le sens des aiguilles d'une montre.
const nomJoueur = (pid) => (pid === 0 ? 'Toi' : 'Rival ' + pid);

/** Accroche en haut de chaque case. */
const ACCROCHE = 'Une énigme de cartes, 1 minute pour jouer';
/** Sous le résultat (cases 1 à 24 : le concours compte chaque bonne réponse). */
const LIGNE_CHANCE = 'Case réussie = 1 chance de gagner un KYRAN';

/**
 * Ce que fait chaque carte Pouvoir, en mots simples (pour toi, pour un rival). Le pouvoir, la
 * valeur et le cas « sans effet » viennent des données du moteur (POWERS de engine.js).
 */
const POUVOIR_SIMPLE = {
  clairvoyance: { toi: 'tu regardes en secret la plus forte carte d’un rival.', rival: 'il regarde en secret la plus forte carte d’un rival.' },
  sceau: { toi: 'tu tires au hasard une carte d’un rival, qui doit la jouer tout de suite.', rival: 'il tire au hasard une carte d’un rival, qui doit la jouer tout de suite.' },
  benediction: { toi: 'un rival doit jouer sa plus petite carte.', rival: 'un rival, peut-être toi, doit jouer sa plus petite carte.' },
  voile: { toi: 'tu peux échanger sa valeur avec une carte déjà posée par un rival.', rival: 'il peut échanger sa valeur avec une carte déjà posée par un autre joueur, peut-être toi.' }
};
const SANS_EFFET = { last: ' Sans effet si elle est posée en dernier.', first: ' Sans effet si elle est posée en premier.' };

/** Ligne qui explique une carte spéciale (Pouvoir ou Mystique) d'une main ; null pour une carte Nombre. */
export function ligneCarteSpeciale(id, pid) {
  const card = cardById(id);
  const toi = pid === 0;
  if (card.kind === 'mystique') {
    return (toi ? 'Ta carte Mystique' : nomJoueur(pid) + ' a la carte Mystique') + ' : elle vaut 0 ou ' + card.value + ', au choix.';
  }
  if (card.kind !== 'power') return null;
  const def = POWERS[card.power];
  const simple = POUVOIR_SIMPLE[card.power];
  const effet = simple ? (toi ? simple.toi : simple.rival) : def.text;
  return (toi ? 'Ta carte Pouvoir ' + card.value : nomJoueur(pid) + ' a une carte Pouvoir ' + card.value)
    + ' : ' + effet + (SANS_EFFET[def.cancel] || '');
}

const CARD_DIR = '/dojo/img/cartes/';

function cardImage(card) {
  if (card.kind === 'mystique') return CARD_DIR + 'carte-37.webp';
  if (card.kind === 'power') return `${CARD_DIR}pouvoir-${card.power}-${card.value}.webp`;
  return `${CARD_DIR}carte-${card.value}.webp`;
}

function cardName(card) {
  if (card.kind === 'mystique') return 'carte Mystique';
  if (card.kind === 'power') return `${POWERS[card.power].name}, valeur ${card.value}`;
  return `carte ${card.value}`;
}

function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'text') el.textContent = v;
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of [].concat(children)) if (c) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  return el;
}

function cardEl(id, back) {
  const card = back ? null : cardById(id);
  const el = h('div', { class: 'av-carte' + (back ? ' est-dos' : ' est-' + card.kind), role: 'img', 'aria-label': back ? 'carte face cachée' : cardName(card) });
  const img = h('img', { src: back ? CARD_DIR + 'dos.webp' : cardImage(card), alt: '', width: 200, height: 297, decoding: 'async', draggable: 'false' });
  img.addEventListener('error', () => el.classList.add('sans-image'));
  el.appendChild(img);
  if (!back) el.appendChild(h('span', { class: 'av-carte-repli', 'aria-hidden': 'true', text: card.kind === 'mystique' ? 'M' : String(card.value) }));
  return el;
}

function lireResultats() {
  try { return JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || {}; } catch (e) { return {}; }
}

function garderResultat(jour, choix, ok, indice) {
  const r = lireResultats();
  if (r[jour]) return;
  r[jour] = indice ? { choix, ok, indice: true } : { choix, ok };
  try { localStorage.setItem(CLE_STOCKAGE, JSON.stringify(r)); } catch (e) { /* stockage indisponible : tant pis */ }
  compter(ok ? 'reussie' : 'ratee');
}

/**
 * Essais de l'équipe (t152) : /avent?equipe=1 pose la marque sur cet appareil (?equipe=0 l'enlève).
 * Les vues, cases et inscriptions marquées sont comptées à part côté serveur, hors total public.
 */
const CLE_EQUIPE = 'kyran-equipe';
const estEquipe = (() => {
  try {
    const q = new URLSearchParams(location.search).get('equipe');
    if (q === '1') localStorage.setItem(CLE_EQUIPE, '1');
    if (q === '0') localStorage.removeItem(CLE_EQUIPE);
    return localStorage.getItem(CLE_EQUIPE) === '1';
  } catch (e) { return false; }
})();
const avecSource = (corps) => (estEquipe ? { ...corps, source: 'equipe' } : corps);

/** Provenance de la visite (utm_* de l'adresse d'arrivée), gardée pour l'onglet : envoyée à l'inscription (p45). */
const CLE_UTM = 'kyran-utm';
const utmVisite = (() => {
  try {
    const q = new URLSearchParams(location.search);
    const utm = {};
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) if (q.get(k)) utm[k] = q.get(k);
    if (Object.keys(utm).length) sessionStorage.setItem(CLE_UTM, JSON.stringify(utm));
    return JSON.parse(sessionStorage.getItem(CLE_UTM) || '{}');
  } catch (e) { return {}; }
})();

/** Compteur anonyme (totaux par jour côté serveur, sans cookie ni identifiant). Ne bloque jamais la page. */
function compter(type) {
  try {
    fetch('https://kyran-webhook.claude-trio-relais.workers.dev/api/avent/stat', {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(avecSource({ type }))
    }).catch(() => {});
  } catch (e) { /* fetch indisponible */ }
}

const calme = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const dateDuJour = (jour) => (jour === 1 ? '1er décembre' : jour + ' décembre');

/** Quelques flocons ou étincelles dans un conteneur, retirés après l'animation. */
function flocons(parent, n, classe) {
  if (calme()) return;
  const nuee = h('div', { class: 'av-flocons ' + classe, 'aria-hidden': 'true' });
  for (let k = 0; k < n; k++) {
    const f = h('span', { class: 'av-flocon' });
    f.style.setProperty('--x', Math.round(Math.random() * 100) + '%');
    f.style.setProperty('--d', (Math.random() * 0.1).toFixed(2) + 's');
    f.style.setProperty('--t', (0.4 + Math.random() * 0.1).toFixed(2) + 's');
    f.style.setProperty('--s', (4 + Math.random() * 6).toFixed(0) + 'px');
    nuee.appendChild(f);
  }
  parent.appendChild(nuee);
  setTimeout(() => nuee.remove(), 700);
}

function init(root) {
  const params = new URLSearchParams(location.search);
  const demande = Number(params.get('jour'));
  let today = dateParis();
  let actif = caseAuDepart(demande, today);
  let jeton = 0; // change à chaque nouveau panneau : arrête l'animation en cours

  const statut = h('p', { class: 'av-statut', 'aria-live': 'polite' });
  const bilan = h('p', { class: 'av-bilan' });
  const grille = h('ul', { class: 'av-grille', 'aria-label': 'Les 24 cases du calendrier' });
  const panneau = h('section', { class: 'av-defi', id: 'avent-defi', 'aria-live': 'polite' });
  // Règles de l'énigme : écrites une seule fois dans avent.html (#av-regles), recopiées dans chaque case.
  const reglesModele = document.getElementById('av-regles');
  if (reglesModele) (reglesModele.closest('.av-section') || reglesModele).remove();
  // Inscrit sans chance : le bouton du concours ouvre la case du jour (06/12/2026 : 43 inscrits sur 117 sans case réussie).
  const concours = creerConcours(() => {
    const d = dateParis();
    if (!caseJouable(d.jour, d)) return false;
    choisir(d.jour, true, !lireResultats()[d.jour]);
    return true;
  });
  concours.suivre(actif);
  root.textContent = '';
  root.append(statut, concours.el, h('div', { class: 'av-calendrier' }, [grille, bilan]), panneau);
  root.removeAttribute('aria-busy');

  function rendreStatut() {
    const n = joursOuverts(today);
    const rebours = n === 0 ? compteARebours() : null;
    const duree = (hh, mm) => (hh ? hh + ' h ' + String(mm).padStart(2, '0') : mm + ' min');
    if (rebours) {
      statut.textContent = 'Première case dans ' + (rebours.jours ? rebours.jours + ' j ' : '') + duree(rebours.heures, rebours.minutes)
        + '. En attendant, essaie le défi d’entraînement.';
    } else if (n === 0) {
      statut.textContent = 'La première case s’ouvre dans un instant.';
    } else if (n < DERNIER_JOUR) {
      const m = avantMinuit();
      statut.textContent = 'Case du jour : ' + n + '. Elle se ferme dans ' + duree(m.heures, m.minutes) + '.';
    } else if (caseJouable(n, today)) {
      const m = avantMinuit();
      statut.textContent = 'Dernière case : 24. Elle se ferme dans ' + duree(m.heures, m.minutes) + '.';
    } else {
      statut.textContent = 'Le calendrier est fini. Joyeux Noël !';
    }
  }

  function rendreBilan() {
    const n = joursOuverts(today);
    const res = lireResultats();
    let joues = 0;
    for (let j = 1; j <= n; j++) if (res[j]) joues++;
    bilan.hidden = joues === 0;
    const sc = score(res, n);
    bilan.textContent = '⭐ ' + sc + ' sur ' + n + (n === DERNIER_JOUR && sc === DERNIER_JOUR ? ' : calendrier complet, bravo !' : '');
  }

  function rendreGrille() {
    const res = lireResultats();
    grille.textContent = '';
    if (joursOuverts(today) === 0) {
      const li = h('li', { class: 'av-case-li av-case-li--essai' });
      li.appendChild(caseBouton(0, true, res[0]));
      grille.appendChild(li);
    }
    for (const j of ORDRE_DES_CASES) {
      const li = h('li', { class: 'av-case-li' });
      li.appendChild(caseBouton(j, caseOuverte(j, today), res[j]));
      grille.appendChild(li);
    }
  }

  function caseBouton(jour, ouverte, resultat) {
    const manquee = jour !== 0 && caseManquee(jour, today, resultat);
    const etat = !ouverte ? 'pas encore ouverte' : manquee ? 'manquée' : resultat ? (resultat.ok ? 'réussie' : 'ratée') : 'à jouer';
    const label = (jour === 0 ? 'Défi d’entraînement' : dateDuJour(jour)) + ', ' + etat;
    const duJour = ouverte && caseJouable(jour, today);
    const cliquable = ouverte && !manquee;
    const btn = h('button', {
      type: 'button',
      class: 'av-case' + (manquee ? ' est-verrouillee est-manquee' : ouverte ? ' est-ouverte' : ' est-verrouillee')
        + (resultat ? (resultat.ok ? ' est-reussie' : ' est-ratee') : cliquable ? ' est-neuve' : '')
        + (duJour ? ' est-du-jour' : '') + (jour === actif ? ' est-active' : ''),
      'aria-label': label,
      'aria-pressed': jour === actif ? 'true' : 'false',
      disabled: !cliquable
    }, [
      h('span', { class: 'av-case-num', text: jour === 0 ? 'Entraînement' : String(jour) }),
      h('span', { class: 'av-case-marque', 'aria-hidden': 'true', text: !cliquable ? '🔒' : resultat ? (resultat.ok ? '⭐' : '✗') : '' })
    ]);
    if (cliquable) btn.addEventListener('click', () => choisir(jour, true, !resultat));
    return btn;
  }

  function choisir(jour, defiler, porte) {
    actif = jour;
    concours.suivre(jour);
    const url = new URL(location.href);
    if (jour === 0) url.searchParams.delete('jour'); else url.searchParams.set('jour', String(jour));
    try { history.replaceState(null, '', url.pathname + url.search + url.hash); } catch (e) { /* sans historique */ }
    rendreGrille();
    rendrePanneau();
    if (porte) ouvrirPorte(jour);
    if (porte && !calme()) panneau.classList.add('est-arrivee');
    if (defiler) defilerVersCase();
  }

  /**
   * Amène la case à l'écran : le haut de la case sous l'en-tête, et, si l'écran est trop court
   * (téléphone), assez bas pour que les boutons de réponse ne passent pas sous la barre du bas.
   * Défilement doux, immédiat si prefers-reduced-motion.
   */
  function defilerVersCase() {
    if (typeof window.scrollTo !== 'function' || !panneau.getBoundingClientRect) return;
    const entete = 68;
    const barre = document.querySelector('.mobile-bottom-nav');
    const basLibre = window.innerHeight - (barre && barre.getBoundingClientRect().top < window.innerHeight ? barre.offsetHeight : 0) - 10;
    let cible = panneau.getBoundingClientRect().top - entete;
    const choix = panneau.querySelector('.av-choix');
    if (choix) {
      const bas = choix.getBoundingClientRect().bottom - cible;
      if (bas > basLibre) cible += bas - basLibre;
    }
    window.scrollTo({ top: Math.max(0, window.scrollY + cible), behavior: calme() ? 'auto' : 'smooth' });
  }

  /** Porte qui s'ouvre sur le défi (seulement au clic, jamais au chargement), en 0,5 s. */
  function ouvrirPorte(jour) {
    if (calme()) return;
    const porte = h('div', { class: 'av-porte', 'aria-hidden': 'true' }, [
      h('div', { class: 'av-porte-battant av-porte-g' }),
      h('div', { class: 'av-porte-battant av-porte-d' }),
      h('span', { class: 'av-porte-num', text: jour === 0 ? '★' : String(jour) })
    ]);
    panneau.appendChild(porte);
    requestAnimationFrame(() => requestAnimationFrame(() => porte.classList.add('est-ouverte')));
    setTimeout(() => porte.remove(), 650);
  }

  function rendrePanneau() {
    const monJeton = ++jeton;
    const enCours = () => monJeton === jeton;
    panneau.textContent = '';
    panneau.classList.remove('est-arrivee');
    const jour = actif;
    if (demande && !caseOuverte(demande, today) && demande >= 1 && demande <= DERNIER_JOUR && jour !== demande) {
      panneau.appendChild(h('p', { class: 'av-note', text: 'La case ' + demande + ' s’ouvre le ' + dateDuJour(demande) + '.' }));
    }
    const defi = defiDuJour(jour);
    panneau.appendChild(h('p', { class: 'av-accroche', text: ACCROCHE }));
    panneau.appendChild(h('h2', { class: 'av-titre', text: jour === 0 ? 'Défi d’entraînement' : 'Case du ' + dateDuJour(jour) }));
    if (!defi) {
      panneau.appendChild(h('p', { class: 'av-bientot', text: 'Bientôt prêt. Reviens un peu plus tard !' }));
      return;
    }
    if (jour !== 0 && caseManquee(jour, today, lireResultats()[jour])) {
      panneau.appendChild(h('p', { class: 'av-bientot', text: 'Case manquée : chaque case se joue le jour même, jusqu’à minuit.' }));
      return;
    }
    const ouvreur = (defi.donneur + 1) % defi.joueurs;
    const consigne = CONSIGNES[jour] || ((ouvreur === 0 ? 'Tu commences. ' : nomJoueur(ouvreur) + ' commence. ') + QUESTION);

    // Nombre de joueurs, puis les règles de l'énigme (bloc #av-regles de avent.html), avant les cartes.
    const rivaux = defi.joueurs - 1;
    panneau.appendChild(h('p', { class: 'av-table-info' }, [
      h('span', { class: 'av-pastille', text: defi.joueurs + ' joueurs' }),
      h('span', { text: 'toi et ' + rivaux + (rivaux > 1 ? ' rivaux' : ' rival') + ', ' + defi.cartes + ' cartes chacun' })
    ]));
    if (reglesModele) {
      const regles = reglesModele.cloneNode(true);
      regles.removeAttribute('id');
      panneau.appendChild(regles);
    }

    // Chaque main porte son nom : la tienne en grand, les autres en petit. Les cartes arrivent une à une.
    const cartesEnMain = {};
    const lignesSpeciales = [];
    let rang = 0;
    const main = (pid) => {
      const bloc = h('div', { class: 'av-main' + (pid === 0 ? ' av-main--toi' : '') });
      bloc.appendChild(h('p', { class: 'av-main-nom', text: nomJoueur(pid) }));
      const cartes = h('div', { class: 'av-cartes' });
      const ids = defi.mains[pid] || [];
      for (let k = 0; k < defi.cartes; k++) {
        const el = cardEl(ids[k], !ids[k]);
        el.style.setProperty('--i', String(rang++));
        if (ids[k]) {
          cartesEnMain[ids[k]] = el;
          const ligne = ligneCarteSpeciale(ids[k], pid);
          if (ligne) lignesSpeciales.push(ligne);
        }
        cartes.appendChild(el);
      }
      bloc.appendChild(cartes);
      return bloc;
    };
    const maMain = main(0);
    const autres = h('div', { class: 'av-autres' });
    for (let pid = 1; pid < defi.joueurs; pid++) autres.appendChild(main(pid));
    panneau.append(maMain, autres);

    // La question, ce que font les cartes spéciales, puis la réponse juste dessous.
    panneau.appendChild(h('p', { class: 'av-consigne', text: consigne }));
    if (lignesSpeciales.length) {
      panneau.appendChild(h('ul', { class: 'av-speciales' }, lignesSpeciales.map(t => h('li', { text: t }))));
    }
    panneau.appendChild(h('p', { class: 'av-reponse-titre', id: 'av-reponse-titre', text: 'Ta réponse : combien de tours ?' }));

    // Réponse : une 2e chance avec l'indice.
    const choix = h('div', { class: 'av-choix', role: 'group', 'aria-labelledby': 'av-reponse-titre' });
    for (let b = 0; b <= defi.cartes; b++) {
      const btn = h('button', { type: 'button', class: 'av-rep', text: String(b), 'aria-label': b + (b > 1 ? ' tours' : ' tour') });
      btn.addEventListener('click', () => repondre(b));
      choix.appendChild(btn);
    }
    const indiceTexte = INDICES[jour];
    const indiceBtn = indiceTexte ? h('button', { type: 'button', class: 'av-indice-btn', 'aria-expanded': 'false', text: '💡 Un indice' }) : null;
    const indiceEl = h('p', { class: 'av-indice', hidden: true, text: indiceTexte || '' });
    const retour = h('p', { class: 'av-retour', 'aria-live': 'assertive' });
    const verdict = h('div', { class: 'av-verdict' });
    let indiceVu = false;
    let essais = 0;
    const montrerIndice = () => {
      if (!indiceTexte) return;
      indiceVu = true;
      indiceEl.hidden = false;
      if (indiceBtn) { indiceBtn.hidden = true; indiceBtn.setAttribute('aria-expanded', 'true'); }
    };
    if (indiceBtn) indiceBtn.addEventListener('click', montrerIndice);

    // Tapis : la partie rejouée pli par pli, sur demande.
    const tapis = h('section', { class: 'av-tapis', 'aria-label': 'La partie, tour par tour', hidden: true });
    const tapisTete = h('p', { class: 'av-tapis-tete' });
    const tapisCompte = h('p', { class: 'av-tapis-compte' });
    const tapisPoses = h('div', { class: 'av-tapis-poses' });
    const tapisNote = h('p', { class: 'av-tapis-note' });
    const passer = h('button', { type: 'button', class: 'av-passer', text: 'Passer ⏩', hidden: true });
    tapis.append(h('div', { class: 'av-tapis-haut' }, [tapisTete, tapisCompte]), tapisPoses, tapisNote, passer);

    const apres = h('div', { class: 'av-apres', hidden: true });
    const voir = h('button', { type: 'button', class: 'btn btn-secondary', text: '▶ Voir la partie', hidden: !DEROULES[jour] });
    voir.addEventListener('click', () => { const r = lireResultats()[jour]; if (r) jouerPartie(r); });
    const defier = h('button', { type: 'button', class: 'btn btn-secondary', text: '📸 En story' });
    const info = h('p', { class: 'av-info', 'aria-live': 'polite' });
    defier.addEventListener('click', () => concours.story(jour, 'Instagram ou TikTok'));
    // Case réussie avant le 17/12 : rappel de Noël suivi (utm_content=case-reussie) ; sinon le lien d'achat habituel.
    const noel = h('div', { class: 'av-noel', hidden: true }, [
      h('p', { class: 'av-noel-texte', text: '🎁 Offrez KYRAN à Noël : 9,99 €, commande avant le 16/12.' }),
      h('a', { class: 'btn btn-primary av-gros-btn', href: lienNoel('case-reussie'), text: 'Commander pour Noël' })
    ]);
    const achat = h('a', { class: 'btn btn-primary av-gros-btn', href: LIEN_ACHAT, text: 'Le jeu en vrai : 9,99 €' });
    apres.append(
      h('div', { class: 'av-actions' }, [voir, defier]),
      info,
      noel,
      achat
    );

    panneau.append(choix, retour);
    if (indiceBtn) panneau.append(indiceBtn);
    panneau.append(indiceEl, verdict, tapis, apres);

    const deja = lireResultats()[jour];
    if (deja) {
      marquerChoix(deja.choix);
      if (deja.indice) montrerIndice();
      montrerVerdict(deja, true);
    }

    function marquerChoix(b) {
      choix.querySelectorAll('button').forEach((btn, i) => {
        btn.disabled = true;
        btn.classList.toggle('est-choisi', i === b);
      });
      if (indiceBtn) indiceBtn.hidden = true;
    }

    function repondre(b) {
      if (lireResultats()[jour]) return;
      if (jour !== 0 && !caseJouable(jour, dateParis())) {
        retour.textContent = 'Case fermée à minuit : reviens pour la case du jour.';
        return;
      }
      const ok = b === defi.reponse;
      if (jour) concours.repondre(jour, b);
      if (!ok && essais === 0) {
        essais = 1;
        const btn = choix.children[b];
        btn.disabled = true;
        btn.classList.add('est-faux');
        retour.textContent = 'Pas tout à fait, réessaie' + (indiceTexte ? ' avec l’indice.' : '.');
        montrerIndice();
        return;
      }
      garderResultat(jour, b, ok, indiceVu || essais > 0);
      const r = lireResultats()[jour] || (indiceVu || essais > 0 ? { choix: b, ok, indice: true } : { choix: b, ok });
      retour.textContent = '';
      marquerChoix(r.choix);
      montrerVerdict(r, false);
    }

    const pause = (ms, rapide) => (calme() || rapide.fini ? Promise.resolve() : new Promise(ok => setTimeout(ok, ms)));
    let tour = 0;

    async function jouerPartie(r) {
      const monTour = ++tour;
      const vivant = () => enCours() && monTour === tour;
      const deroule = DEROULES[jour] ? rejouer(defi, DEROULES[jour]) : null;
      if (!deroule) return;
      const rapide = { fini: false };
      passer.hidden = calme();
      passer.onclick = () => { rapide.fini = true; passer.hidden = true; };
      tapis.hidden = false;
      Object.values(cartesEnMain).forEach(el => el.classList.remove('est-jouee'));
      let plisToi = 0;
      tapisCompte.textContent = 'Tours gagnés : 0';
      if (!calme() && tapis.scrollIntoView) tapis.scrollIntoView({ behavior: 'smooth', block: 'center' });
      for (const pli of deroule.plis) {
        if (!vivant()) return;
        tapisTete.textContent = 'Tour ' + pli.no + ' sur ' + deroule.plis.length;
        tapisPoses.textContent = '';
        tapisNote.textContent = '';
        const poses = {};
        for (const e of pli.etapes) {
          if (e.type === 'pose') {
            const valeur = h('span', { class: 'av-pose-valeur', text: e.value == null ? '?' : String(e.value) });
            const pose = h('div', { class: 'av-pose' + (e.pid === 0 ? ' est-toi' : '') }, [cardEl(e.cardId), h('span', { class: 'av-pose-nom', text: nomJoueur(e.pid) }), valeur]);
            poses[e.pid] = { pose, valeur };
            tapisPoses.appendChild(pose);
            if (cartesEnMain[e.cardId]) cartesEnMain[e.cardId].classList.add('est-jouee');
            await pause(550, rapide);
          } else if (e.type === 'valeur' && poses[e.pid]) {
            poses[e.pid].valeur.textContent = String(e.value);
            poses[e.pid].valeur.classList.remove('est-change');
            void poses[e.pid].valeur.offsetWidth;
            poses[e.pid].valeur.classList.add('est-change');
          } else if (e.type === 'note') {
            tapisNote.textContent = e.texte;
            await pause(1300, rapide);
          }
          if (!vivant()) return;
        }
        const g = poses[pli.gagnant];
        if (g) g.pose.classList.add('est-gagnante');
        if (pli.gagnant === 0) plisToi++;
        tapisNote.textContent = (pli.gagnant === 0 ? 'Tu gagnes ce tour' : nomJoueur(pli.gagnant) + ' gagne ce tour') + ' avec ' + pli.valeur + '.';
        tapisCompte.textContent = 'Tours gagnés : ' + plisToi;
        await pause(1200, rapide);
      }
      if (!vivant()) return;
      passer.hidden = true;
      tapisTete.textContent = 'Fin : ' + plisToi + (plisToi > 1 ? ' tours' : ' tour') + ' pour toi';
    }

    function montrerVerdict(r, ancien) {
      const ok = r.ok;
      choix.querySelectorAll('button').forEach((btn, i) => btn.classList.toggle('est-bonne', i === defi.reponse));
      verdict.textContent = '';
      const anime = !ancien && !calme();
      const plis = defi.reponse + (defi.reponse > 1 ? ' tours' : ' tour');
      if (anime && ok) choix.children[r.choix]?.classList.add('est-pop');
      verdict.appendChild(h('p', { class: 'av-resultat ' + (ok ? 'est-ok' : 'est-ko') + (anime ? ' est-anime' : '') }, [
        h('span', { class: 'av-resultat-emoji', 'aria-hidden': 'true', text: ok ? '⭐' : '🎄' }),
        h('span', { text: ok ? 'Bravo, ' + plis + ' !' : 'Raté : c’était ' + plis + '.' })
      ]));
      if (jour !== 0) verdict.appendChild(h('p', { class: 'av-chance', text: LIGNE_CHANCE }));
      if (ok && !ancien) flocons(verdict, 18, 'est-etincelles');
      verdict.appendChild(h('p', { class: 'av-explication', text: defi.explication }));
      noel.hidden = !(ok && rappelNoelActif(dateParis()));
      achat.hidden = !noel.hidden;
      apres.hidden = false;
      rendreGrille();
      rendreBilan();
    }
  }

  rendreStatut();
  rendreBilan();
  rendreGrille();
  rendrePanneau();

  // Chaque minute : compte à rebours ; au passage de minuit, la nouvelle case s'ouvre sans recharger.
  setInterval(() => {
    const d = dateParis();
    if (d.jour !== today.jour || d.mois !== today.mois || d.annee !== today.annee) {
      today = d;
      rendreBilan();
      rendreGrille();
    }
    rendreStatut();
  }, 60000);
}

// ── Concours de Noël (règlement : /concours-noel.html) ────────────────────
// Le mail est donné une fois (case d'accord) puis gardé sur l'appareil. Chaque réponse part au
// serveur, qui vérifie la bonne réponse : 1 chance par case réussie le jour même, 2 essais par case.
// À l'inscription, la case du jour déjà réussie sur l'appareil est envoyée. Une story Instagram ou
// TikTok (image dessinée sur l'appareil, pseudo déclaré) compte +1 chance par jour une fois vérifiée
// (toutes les 12 h environ, routes admin /api/avent/a-verifier et /api/avent/verifier).
const COMPTE_STORY = '@kyran.jeu';
const API_CONCOURS = 'https://kyran-webhook.claude-trio-relais.workers.dev/api/avent/';
const CLE_MAIL = 'kyran-avent-mail';

async function appelConcours(route, corps) {
  const rep = await fetch(API_CONCOURS + route, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps)
  });
  const data = await rep.json().catch(() => ({}));
  if (!rep.ok) throw Object.assign(new Error(data.error || 'Concours indisponible pour le moment.'), { status: rep.status });
  return data;
}

// Nouvelles de KYRAN : inscription séparée du concours, seulement si la case facultative est cochée.
// Ne bloque jamais la participation (échec silencieux).
const API_INSCRIPTION = 'https://kyran-webhook.claude-trio-relais.workers.dev/api/inscription';
function inscrireNouvelles(email, siteWeb) {
  try {
    fetch(API_INSCRIPTION, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source: 'avent', consentement: true, utm: utmVisite, site_web: siteWeb })
    }).catch(() => {});
  } catch (e) { /* fetch indisponible */ }
}

function creerConcours(jouerDuJour = () => false) {
  const el = h('section', { class: 'av-concours', 'aria-labelledby': 'av-concours-titre' });
  let mail = '';
  try { mail = localStorage.getItem(CLE_MAIL) || ''; } catch (e) { /* stockage indisponible */ }
  let chances = null;
  let enVerif = 0;
  const titre = h('h2', { class: 'av-concours-titre', id: 'av-concours-titre', text: '🎁 Des KYRAN à gagner' });
  const regle = h('p', { class: 'av-concours-regle', text: '1 case réussie = 1 chance · 1 story = +1 chance par jour' });
  const info = h('p', { class: 'av-concours-info', 'aria-live': 'polite' });

  // Pas encore inscrit : un champ, un bouton, une case.
  const champ = h('input', { type: 'email', name: 'email', required: 'required', autocomplete: 'email', placeholder: 'ton@mail.fr', 'aria-label': 'Ton adresse mail' });
  const piege = h('input', { type: 'text', name: 'site_web', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true', class: 'av-piege' });
  const accord = h('input', { type: 'checkbox', name: 'accord', required: 'required', id: 'av-accord' });
  // Case facultative, décochée : les nouvelles de KYRAN (liste Brevo, accord=true via /api/inscription).
  const nouvelles = h('input', { type: 'checkbox', name: 'nouvelles', id: 'av-nouvelles' });
  const envoyer = h('button', { type: 'submit', class: 'btn btn-primary', text: 'Je participe' });
  const form = h('form', { class: 'av-concours-form', novalidate: 'novalidate' }, [
    h('div', { class: 'av-concours-ligne' }, [champ, envoyer]),
    piege,
    h('label', { class: 'av-concours-accord', for: 'av-accord' }, [accord,
      h('span', {}, ['J’accepte le ', h('a', { href: '/concours-noel.html', text: 'règlement' })])]),
    h('label', { class: 'av-concours-accord', for: 'av-nouvelles' }, [nouvelles,
      h('span', { text: 'Je veux aussi recevoir les nouvelles de KYRAN (facultatif, un mail par semaine au plus)' })])
  ]);

  // Inscrit : le compteur et le partage en story.
  const nombre = h('strong', { class: 'av-chances-nombre' });
  const unite = h('span', { class: 'av-chances-unite' });
  const verif = h('span', { class: 'av-chances-verif' });
  const compteur = h('p', { class: 'av-chances', 'aria-live': 'polite' }, [h('span', { 'aria-hidden': 'true', text: '🎟️' }), nombre, unite, verif]);
  const bouton = (ou) => h('button', { type: 'button', class: 'av-story av-story--' + ou.toLowerCase() }, [
    h('span', { class: 'av-story-logo', 'aria-hidden': 'true' }), h('span', { text: ou })]);
  const insta = bouton('Instagram');
  const tiktok = bouton('TikTok');
  const storyTitre = h('p', { class: 'av-story-titre', text: '+1 chance : mets le calendrier en story' });
  const fait = h('p', { class: 'av-story-fait', text: '✓ Story du jour envoyée. Reviens demain !' });
  const boutons = h('div', { class: 'av-story-boutons' }, [insta, tiktok]);
  // Pseudo demandé une fois par réseau (gardé sur l'appareil) : la story est vérifiée avec ce @.
  const pseudoChamp = h('input', { type: 'text', class: 'av-pseudo-champ', autocomplete: 'username', autocapitalize: 'none',
    spellcheck: 'false', maxlength: '31', inputmode: 'text' });
  const pseudoOk = h('button', { type: 'submit', class: 'av-pseudo-ok', text: 'OK' });
  const pseudoForm = h('form', { class: 'av-pseudo', novalidate: 'novalidate', hidden: true }, [
    h('span', { class: 'av-pseudo-arobase', 'aria-hidden': 'true', text: '@' }), pseudoChamp, pseudoOk]);
  // 0 chance : dire tout de suite qu'il faut réussir une case, avec un bouton vers celle du jour.
  const jouer = h('button', { type: 'button', class: 'btn btn-primary av-zero-jouer', text: 'Jouer la case du jour' });
  const zero = h('div', { class: 'av-zero', hidden: true }, [
    h('p', { class: 'av-zero-texte', text: 'Pas encore de chance : réussis la case du jour pour entrer au tirage.' }), jouer]);
  jouer.addEventListener('click', () => { if (!jouerDuJour()) jouer.hidden = true; });
  const inscrit = h('div', { class: 'av-concours-inscrit' }, [compteur, zero,
    h('div', { class: 'av-concours-partage' }, [storyTitre, boutons, pseudoForm, fait]),
    h('a', { class: 'av-concours-lien', href: '/concours-noel.html', text: 'Règlement' })]);

  const CLE_STORY = 'kyran-avent-story';
  const CLE_PSEUDO = 'kyran-avent-pseudo-';
  const PSEUDO_RE = /^@?[A-Za-z0-9._]{1,30}$/;
  const lirePseudo = (reseau) => { try { return localStorage.getItem(CLE_PSEUDO + reseau) || ''; } catch (e) { return ''; } };
  const storyDuJour = () => { try { return localStorage.getItem(CLE_STORY) === dateParis(); } catch (e) { return false; } };

  function rendre() {
    form.hidden = regle.hidden = Boolean(mail);
    inscrit.hidden = !mail;
    nombre.textContent = chances === null ? '…' : String(chances);
    unite.textContent = chances === 1 ? ' chance' : ' chances';
    verif.textContent = enVerif ? ' + ' + enVerif + ' en vérification' : '';
    const dj = dateParis();
    zero.hidden = !(mail && chances === 0 && !enVerif && caseJouable(dj.jour, dj));
    const deja = storyDuJour();
    fait.hidden = !deja;
    boutons.hidden = storyTitre.hidden = deja;
    if (deja) pseudoForm.hidden = true;
  }
  const garder = (d) => {
    if (d && typeof d.chances === 'number') chances = d.chances;
    if (d && typeof d.enVerification === 'number') enVerif = d.enVerification;
    rendre();
  };

  // Case du jour réussie sur l'appareil mais pas encore comptée par le serveur (jouée avant l'inscription).
  async function envoyerCaseDuJour(casesServeur) {
    const d = dateParis(), j = d.jour, r = lireResultats()[j];
    if (!caseJouable(j, d) || !r || !r.ok || casesServeur.includes(j)) return;
    try { garder(await appelConcours('chance', { email: mail, jour: j, choix: r.choix })); } catch (e) { /* réessai au prochain passage */ }
  }

  async function participer(adresse, avecAccord) {
    const d = await appelConcours('participer', avecSource({ email: adresse, consentement: avecAccord, utm: utmVisite, site_web: piege.value }));
    mail = adresse;
    try { localStorage.setItem(CLE_MAIL, mail); } catch (e) { /* stockage indisponible */ }
    garder(d);
    await envoyerCaseDuJour(d.cases || []);
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    info.textContent = '';
    const adresse = champ.value.trim();
    if (!champ.checkValidity() || !adresse) { info.textContent = 'Écris une adresse mail valide.'; return; }
    if (!accord.checked) { info.textContent = 'Coche la case pour participer.'; return; }
    envoyer.disabled = true;
    try {
      await participer(adresse, true);
      info.textContent = chances === 0 ? 'C’est noté ! Il te reste à réussir une case.' : 'C’est parti ! Chaque case réussie compte.';
      if (nouvelles.checked && !estEquipe) inscrireNouvelles(adresse, piege.value);
    } catch (e) {
      info.textContent = e.message;
    } finally {
      envoyer.disabled = false;
    }
  });

  // Story : image prête à publier. Avec Instagram ou TikTok et un @ connu, elle est déclarée au
  // serveur (une par jour) et compte +1 chance après vérification. Sans réseau : image seule.
  let jourCourant = 0;
  async function partagerStory(jour, ou, concours = false, reseau = '') {
    info.textContent = '';
    if (!(await envoyerStory(jour, ou, info, concours))) return;
    const pseudo = reseau && lirePseudo(reseau);
    if (!mail || !pseudo) return;
    try { localStorage.setItem(CLE_STORY, dateParis()); } catch (e) { /* stockage indisponible */ }
    rendre();
    info.textContent = 'Image enregistrée dans ta galerie. Ouvre ' + ou + ', crée une story avec cette image et identifie @kyran.jeu. Chance validée sous 12 h.';
    appelConcours('partage', { email: mail, reseau, pseudo }).then(garder).catch((e) => {
      try { localStorage.removeItem(CLE_STORY); } catch (err) { /* stockage indisponible */ }
      info.textContent = e.message;
      rendre();
    });
  }
  let reseauDemande = '';
  function story(ou) {
    const reseau = ou.toLowerCase();
    if (lirePseudo(reseau)) { pseudoForm.hidden = true; partagerStory(jourCourant, ou, false, reseau); return; }
    reseauDemande = ou;
    pseudoChamp.placeholder = 'Ton @ ' + ou;
    pseudoChamp.setAttribute('aria-label', 'Ton pseudo ' + ou);
    pseudoChamp.value = '';
    pseudoForm.hidden = false;
    pseudoChamp.focus();
  }
  pseudoForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = pseudoChamp.value.trim();
    if (!PSEUDO_RE.test(v)) { info.textContent = 'Pseudo : lettres, chiffres, point ou _.'; pseudoChamp.focus(); return; }
    const reseau = reseauDemande.toLowerCase();
    try { localStorage.setItem(CLE_PSEUDO + reseau, v.replace(/^@/, '').toLowerCase()); } catch (e) { /* stockage indisponible */ }
    pseudoForm.hidden = true;
    partagerStory(jourCourant, reseauDemande, false, reseau);
  });
  insta.addEventListener('click', () => story('Instagram'));
  tiktok.addEventListener('click', () => story('TikTok'));

  // Petit bouton pour tous : l'image annonce le concours.
  const mini = h('button', { type: 'button', class: 'av-story-mini', text: '📸 Partager le concours en story' });
  mini.addEventListener('click', () => partagerStory(jourCourant, 'Instagram ou TikTok', true));
  el.append(titre, regle, form, inscrit, mini, info);
  rendre();
  // Déjà inscrit sur cet appareil : relit le compteur et envoie la case du jour réussie hors ligne.
  if (mail) participer(mail, true).catch(() => { unite.textContent = ' chances (à revoir plus tard)'; });

  return {
    el,
    /** Case affichée : son résultat va sur l'image de la story. */
    suivre(jour) { jourCourant = jour; },
    story: (jour, ou) => partagerStory(jour, ou),
    repondre(jour, choix) {
      if (mail) appelConcours('chance', { email: mail, jour, choix }).then(garder).catch(() => {});
    }
  };
}

// ── Image de story (1080 × 1920), dessinée sur l'appareil ─────────────────
function chargerImage(src) {
  return new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
}

function rectArrondi(x, px, py, l, ht, r) {
  x.beginPath();
  if (x.roundRect) x.roundRect(px, py, l, ht, r); else x.rect(px, py, l, ht);
  x.fill();
}

async function imageDeStory(jour, concours = false) {
  const W = 1080, H = 1920;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  const titreF = (px) => '700 ' + px + 'px Fredoka, Poppins, system-ui, sans-serif';
  const texteF = (px, g) => g + ' ' + px + 'px Poppins, system-ui, sans-serif';
  try { await document.fonts.ready; } catch (e) { /* polices système */ }

  const fond = x.createLinearGradient(0, 0, 0, H);
  fond.addColorStop(0, '#2B2328'); fond.addColorStop(1, '#151114');
  x.fillStyle = fond; x.fillRect(0, 0, W, H);
  const halo = x.createRadialGradient(W / 2, 430, 20, W / 2, 430, 520);
  halo.addColorStop(0, 'rgba(232,178,40,0.35)'); halo.addColorStop(1, 'rgba(232,178,40,0)');
  x.fillStyle = halo; x.fillRect(0, 0, W, 1000);
  x.fillStyle = 'rgba(255,240,200,0.5)';
  for (let k = 0; k < 70; k++) {
    x.beginPath(); x.arc(Math.random() * W, Math.random() * H, Math.random() * 3 + 1, 0, Math.PI * 2); x.fill();
  }

  x.textAlign = 'center';
  x.fillStyle = '#E8B228';
  x.font = texteF(44, 700);
  x.fillText('DU 1ER AU 24 DÉCEMBRE', W / 2, 180);

  const logo = await chargerImage('/logo-96.webp');
  if (logo) {
    x.save(); x.beginPath(); x.arc(W / 2, 430, 150, 0, Math.PI * 2); x.clip();
    x.drawImage(logo, W / 2 - 150, 280, 300, 300); x.restore();
    x.strokeStyle = '#E8B228'; x.lineWidth = 8;
    x.beginPath(); x.arc(W / 2, 430, 154, 0, Math.PI * 2); x.stroke();
  }

  x.fillStyle = '#FFFFFF';
  x.font = titreF(104);
  x.fillText(concours ? 'Des jeux' : 'Le calendrier', W / 2, 720);
  x.fillText(concours ? 'à gagner' : 'de l’Avent', W / 2, 840);
  x.fillStyle = '#E8B228';
  x.font = titreF(150);
  x.fillText('KYRAN', W / 2, 990);

  // Les 24 cases : vert réussie, doré avec indice, rouge ratée, gris à venir.
  const res = lireResultats();
  const aujourdhui = dateParis();
  const n = joursOuverts(aujourdhui);
  const cote = 96, ecart = 14, cols = 6;
  const x0 = (W - (cols * cote + (cols - 1) * ecart)) / 2, y0 = 1060;
  for (let j = 1; j <= DERNIER_JOUR; j++) {
    const px = x0 + ((j - 1) % cols) * (cote + ecart), py = y0 + Math.floor((j - 1) / cols) * (cote + ecart);
    const r = res[j];
    x.fillStyle = !r ? (caseJouable(j, aujourdhui) ? '#4A4045' : '#2F282C') : !r.ok ? '#B8433A' : r.indice ? '#E8B228' : '#3E9B5F';
    rectArrondi(x, px, py, cote, cote, 18);
    x.fillStyle = r && r.ok && r.indice ? '#231F22' : '#FFFFFF';
    x.font = texteF(40, 700);
    x.fillText(String(j), px + cote / 2, py + cote / 2 + 14);
  }

  const reussies = score(res, Math.max(n, 0));
  const phrase = concours ? 'Chaque case réussie = 1 chance'
    : jour >= 1 && res[jour] && res[jour].ok
    ? 'J’ai réussi la case du ' + dateDuJour(jour) + ' !'
    : reussies ? reussies + (reussies > 1 ? ' cases réussies !' : ' case réussie !') : 'Une case par jour, à toi de jouer';
  x.fillStyle = '#FFFFFF';
  x.font = texteF(54, 700);
  x.fillText(phrase, W / 2, 1568);
  x.fillStyle = 'rgba(255,255,255,0.85)';
  x.font = texteF(44, 500);
  x.fillText(concours ? 'Calendrier de l’Avent, jusqu’au 24/12 🎁' : 'Des jeux KYRAN à gagner 🎁', W / 2, 1630);
  // Compte à identifier dans la story (la chance est vérifiée avec cette mention).
  x.fillStyle = '#E8B228';
  x.font = texteF(64, 800);
  x.fillText(COMPTE_STORY, W / 2, 1715);

  x.fillStyle = '#E8B228';
  rectArrondi(x, 170, 1760, W - 340, 110, 55);
  x.fillStyle = '#231F22';
  x.font = texteF(56, 800);
  x.fillText(LIEN_NU, W / 2, 1835);

  return new Promise((ok) => c.toBlob(ok, 'image/png'));
}

/**
 * Story : le site ne peut pas ouvrir la création de story d'Instagram ou de TikTok. La feuille de
 * partage du téléphone ne propose que des contacts (message privé, WhatsApp) : on enregistre donc
 * l'image dans la galerie et on explique la suite. Vrai si c'est fait.
 */
async function envoyerStory(jour, ou, info, concours = false) {
  let blob = null;
  try { blob = await imageDeStory(jour, concours); } catch (e) { /* canvas indisponible */ }
  if (!blob) { info.textContent = 'Image impossible à créer sur cet appareil.'; return false; }
  const url = URL.createObjectURL(blob);
  const a = h('a', { href: url, download: 'kyran-avent.png' });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  info.textContent = 'Image enregistrée dans ta galerie. Ouvre ' + ou + ', crée une story et choisis cette image.';
  return true;
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('avent');
  if (root) { init(root); compter('vue'); }
}
