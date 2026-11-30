/*
 * Calendrier de l'Avent KYRAN (avent.html) : 24 défis de plis, un par jour du 1er au 24 décembre.
 *
 * - Date de Paris (Intl, Europe/Paris) : une case s'ouvre le jour J et reste ouverte ensuite ;
 *   les jours futurs restent verrouillés, même demandés par ?jour=.
 * - Avant le 1er décembre : défi d'essai jouable et compte à rebours.
 * - Ouverture animée au clic (porte, neige). Une consigne courte, ta main en grand, les autres en petit.
 * - Réponse en nombre de plis, avec une 2e chance (l'indice s'affiche après la 1re erreur), puis le
 *   verdict tout de suite ; la partie rejouée pli par pli vient sur demande (« Voir la partie » :
 *   avent-jeu.js, avent-deroules.js).
 * - Résultats gardés sur l'appareil (localStorage) ; « Défier un ami » partage le lien nu du jour
 *   kyran-jeu.fr/avent?jour=N (Web Share API ou presse-papiers).
 * - prefers-reduced-motion : ni porte, ni neige, ni déroulé animé.
 * - Lien d’achat suivi (/commander.html?ref=avent, transmis à Stripe en client_reference_id).
 *
 * Les fonctions de date sont pures et exportées (scripts/test/avent.test.mjs) ; l'interface ne
 * démarre que dans une page qui contient #avent.
 */
import { cardById, POWERS } from './engine.js?v=617bc536b5';
import { defiDuJour } from './avent-defis.js?v=4c874cc975';
import { rejouer } from './avent-jeu.js?v=489fd67021';
import { DEROULES } from './avent-deroules.js?v=731d43e6d6';
import { INDICES } from './avent-indices.js?v=f470edf694';

export const ANNEE = 2026;
export const DERNIER_JOUR = 24;
export const URL_PAGE = 'https://kyran-jeu.fr/avent.html';
const CLE_STOCKAGE = 'kyran-avent-' + ANNEE;
const UN_JOUR = 86400000;

// ── Date de Paris et ouverture des cases (fonctions pures) ────────────────

/** Date du jour à Paris : { annee, mois, jour } (mois de 1 à 12). */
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
const CONSIGNES = {
  0: 'Le plus fort gagne chaque tour. Tu commences. Combien de tours es-tu sûr de gagner ?',
  1: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  2: 'Joueur 1 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  3: 'Joueur 2 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  4: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  5: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  6: 'Joueur 1 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  7: 'Joueur 2 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  8: 'Joueur 5 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  9: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  10: 'Joueur 1 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  11: 'Joueur 3 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  12: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  13: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  14: 'Joueur 1 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  15: 'Joueur 1 commence. Combien de tours es-tu sûr de gagner, même contre tous ?',
  16: 'Tu commences. Combien de tours es-tu sûr de gagner, même contre tous ?',
  17: 'Ta carte spéciale vaut 0 ou 37, au choix. Combien de tours sûrs ?',
  18: 'Ta carte à pouvoir 27 bat une carte 27 ordinaire. Combien de tours sûrs ?',
  19: 'Ta carte 20 oblige un rival à jouer sa plus faible carte. Tours sûrs ?',
  20: 'Ta carte 3 échange sa valeur avec la plus forte carte posée. Tours sûrs ?',
  21: 'Ta carte 3 échange sa valeur, ta carte spéciale vaut 0 ou 37. Tours sûrs ?',
  22: 'Ta carte 34 échange avec une carte déjà posée, pas avant. Combien de tours sûrs ?',
  23: 'Un rival a une carte qui vole ta première grosse carte. Combien de tours ?',
  24: 'Ta carte spéciale vaut 0 ou 37, un rival peut l’échanger. Combien de tours ?'
};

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
}

// Même numérotation que les explications : joueur 1 à ta gauche, puis dans le sens des aiguilles d'une montre.
const nomJoueur = (pid) => (pid === 0 ? 'Toi' : 'Joueur ' + pid);
const calme = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const dateDuJour = (jour) => (jour === 1 ? '1er décembre' : jour + ' décembre');

/** Quelques flocons ou étincelles dans un conteneur, retirés après l'animation. */
function flocons(parent, n, classe) {
  if (calme()) return;
  const nuee = h('div', { class: 'av-flocons ' + classe, 'aria-hidden': 'true' });
  for (let k = 0; k < n; k++) {
    const f = h('span', { class: 'av-flocon' });
    f.style.setProperty('--x', Math.round(Math.random() * 100) + '%');
    f.style.setProperty('--d', (Math.random() * 0.5).toFixed(2) + 's');
    f.style.setProperty('--t', (1.2 + Math.random() * 0.9).toFixed(2) + 's');
    f.style.setProperty('--s', (4 + Math.random() * 6).toFixed(0) + 'px');
    nuee.appendChild(f);
  }
  parent.appendChild(nuee);
  setTimeout(() => nuee.remove(), 2600);
}

function init(root) {
  const params = new URLSearchParams(location.search);
  const demande = Number(params.get('jour'));
  let today = dateParis();
  let actif = caseAuDepart(demande, today);
  let jeton = 0; // change à chaque nouveau panneau : arrête l'animation en cours

  const statut = h('p', { class: 'av-statut', 'aria-live': 'polite' });
  const bilan = h('p', { class: 'av-bilan' });
  const grille = h('ol', { class: 'av-grille', 'aria-label': 'Les 24 cases du calendrier' });
  const panneau = h('section', { class: 'av-defi', id: 'avent-defi', 'aria-live': 'polite' });
  const concours = creerConcours();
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
      statut.textContent = 'Case du jour : ' + n + '. La suivante dans ' + duree(m.heures, m.minutes) + '.';
    } else {
      statut.textContent = 'Les 24 cases sont ouvertes. Joyeux Noël !';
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
    for (let j = 1; j <= DERNIER_JOUR; j++) {
      const li = h('li', { class: 'av-case-li' });
      li.appendChild(caseBouton(j, caseOuverte(j, today), res[j]));
      grille.appendChild(li);
    }
  }

  function caseBouton(jour, ouverte, resultat) {
    const etat = !ouverte ? 'pas encore ouverte' : resultat ? (resultat.ok ? 'réussie' : 'ratée') : 'à jouer';
    const label = (jour === 0 ? 'Défi d’entraînement' : dateDuJour(jour)) + ', ' + etat;
    const duJour = ouverte && jour === joursOuverts(today);
    const btn = h('button', {
      type: 'button',
      class: 'av-case' + (ouverte ? ' est-ouverte' : ' est-verrouillee') + (resultat ? (resultat.ok ? ' est-reussie' : ' est-ratee') : ouverte ? ' est-neuve' : '')
        + (duJour ? ' est-du-jour' : '') + (jour === actif ? ' est-active' : ''),
      'aria-label': label,
      'aria-pressed': jour === actif ? 'true' : 'false',
      disabled: !ouverte
    }, [
      h('span', { class: 'av-case-num', text: jour === 0 ? 'Entraînement' : String(jour) }),
      h('span', { class: 'av-case-marque', 'aria-hidden': 'true', text: !ouverte ? '🔒' : resultat ? (resultat.ok ? '⭐' : '✗') : '' })
    ]);
    if (ouverte) btn.addEventListener('click', () => choisir(jour, true, !resultat));
    return btn;
  }

  function choisir(jour, defiler, porte) {
    actif = jour;
    const url = new URL(location.href);
    if (jour === 0) url.searchParams.delete('jour'); else url.searchParams.set('jour', String(jour));
    try { history.replaceState(null, '', url.pathname + url.search + url.hash); } catch (e) { /* sans historique */ }
    rendreGrille();
    rendrePanneau();
    if (porte) ouvrirPorte(jour);
    if (defiler && panneau.scrollIntoView) panneau.scrollIntoView({ behavior: calme() ? 'auto' : 'smooth', block: 'start' });
  }

  /** Porte qui s'ouvre sur le défi, avec un peu de neige (seulement au clic, jamais au chargement). */
  function ouvrirPorte(jour) {
    if (calme()) return;
    const porte = h('div', { class: 'av-porte', 'aria-hidden': 'true' }, [
      h('div', { class: 'av-porte-battant av-porte-g' }),
      h('div', { class: 'av-porte-battant av-porte-d' }),
      h('span', { class: 'av-porte-num', text: jour === 0 ? '★' : String(jour) })
    ]);
    panneau.appendChild(porte);
    requestAnimationFrame(() => requestAnimationFrame(() => porte.classList.add('est-ouverte')));
    setTimeout(() => porte.remove(), 1400);
    flocons(panneau, 16, 'est-neige');
  }

  function rendrePanneau() {
    const monJeton = ++jeton;
    const enCours = () => monJeton === jeton;
    panneau.textContent = '';
    const jour = actif;
    if (demande && !caseOuverte(demande, today) && demande >= 1 && demande <= DERNIER_JOUR && jour !== demande) {
      panneau.appendChild(h('p', { class: 'av-note', text: 'La case ' + demande + ' s’ouvre le ' + dateDuJour(demande) + '.' }));
    }
    const defi = defiDuJour(jour);
    panneau.appendChild(h('h2', { class: 'av-titre', text: jour === 0 ? 'Défi d’entraînement' : 'Case du ' + dateDuJour(jour) }));
    if (!defi) {
      panneau.appendChild(h('p', { class: 'av-bientot', text: 'Bientôt prêt. Reviens un peu plus tard !' }));
      return;
    }
    const ouvreur = (defi.donneur + 1) % defi.joueurs;
    const consigne = CONSIGNES[jour] || ((ouvreur === 0 ? 'Tu commences. ' : nomJoueur(ouvreur) + ' commence. ') + QUESTION);
    panneau.appendChild(h('p', { class: 'av-consigne', text: consigne }));

    // Ta main en grand, les autres en petit.
    const cartesEnMain = {};
    const main = (pid) => {
      const bloc = h('div', { class: 'av-main' + (pid === 0 ? ' av-main--toi' : '') });
      bloc.appendChild(h('p', { class: 'av-main-nom', text: pid === 0 ? 'Tes cartes' : nomJoueur(pid) }));
      const cartes = h('div', { class: 'av-cartes' });
      const ids = defi.mains[pid] || [];
      for (let k = 0; k < defi.cartes; k++) {
        const el = cardEl(ids[k], !ids[k]);
        if (ids[k]) cartesEnMain[ids[k]] = el;
        cartes.appendChild(el);
      }
      bloc.appendChild(cartes);
      return bloc;
    };
    const autres = h('div', { class: 'av-autres' });
    for (let pid = 1; pid < defi.joueurs; pid++) autres.appendChild(main(pid));
    panneau.append(main(0), autres);

    // Réponse : une 2e chance avec l'indice.
    const choix = h('div', { class: 'av-choix', role: 'group', 'aria-label': 'Ta réponse, en nombre de tours' });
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
    const defier = h('button', { type: 'button', class: 'btn btn-secondary', text: '📤 Défier un ami' });
    const info = h('p', { class: 'av-info', 'aria-live': 'polite' });
    defier.addEventListener('click', () => concours.partager() || partagerTexte(
      'Calendrier de l’Avent KYRAN, ' + (jour === 0 ? 'défi d’entraînement' : 'case du ' + dateDuJour(jour)) + ' : combien de tours vas-tu gagner ? ',
      LIEN_NU + (jour ? '?jour=' + jour : ''), info));
    apres.append(
      h('div', { class: 'av-actions' }, [voir, defier]),
      info,
      h('a', { class: 'btn btn-primary av-gros-btn', href: LIEN_ACHAT, text: 'Le jeu en vrai : 9,99 €' })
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
      const plis = defi.reponse + (defi.reponse > 1 ? ' tours' : ' tour');
      verdict.appendChild(h('p', { class: 'av-resultat ' + (ok ? 'est-ok' : 'est-ko') }, [
        h('span', { class: 'av-resultat-emoji', 'aria-hidden': 'true', text: ok ? '⭐' : '🎄' }),
        h('span', { text: ok ? 'Bravo, ' + plis + ' !' : 'Raté : c’était ' + plis + '.' })
      ]));
      if (ok && !ancien) flocons(verdict, 18, 'est-etincelles');
      verdict.appendChild(h('p', { class: 'av-explication', text: defi.explication }));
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
// serveur, qui vérifie la bonne réponse : 1 chance par case réussie, 2 essais par case. À
// l'inscription, les cases déjà réussies sur l'appareil sont envoyées (rattrapage). Le bouton
// « Partager » donne +1 chance par jour.
const API_CONCOURS = 'https://kyran-webhook-production.up.railway.app/api/avent/';
const CLE_MAIL = 'kyran-avent-mail';

async function appelConcours(route, corps) {
  const rep = await fetch(API_CONCOURS + route, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps)
  });
  const data = await rep.json().catch(() => ({}));
  if (!rep.ok) throw Object.assign(new Error(data.error || 'Concours indisponible pour le moment.'), { status: rep.status });
  return data;
}

function creerConcours() {
  const el = h('section', { class: 'av-concours', 'aria-labelledby': 'av-concours-titre' });
  let mail = '';
  try { mail = localStorage.getItem(CLE_MAIL) || ''; } catch (e) { /* stockage indisponible */ }
  let chances = null;
  const titre = h('h2', { class: 'av-concours-titre', id: 'av-concours-titre', text: '🎁 Concours de Noël : des KYRAN à gagner' });
  const regle = h('p', { class: 'av-concours-regle', text: '1 KYRAN à gagner par tranche de 20 participants, jusqu’à 5 (au moins 1). Chaque case réussie = 1 chance. Partager le calendrier = 1 chance de plus par jour. Tirages le 14 et le 24 décembre.' });
  const compteur = h('p', { class: 'av-concours-compteur', 'aria-live': 'polite' });
  const info = h('p', { class: 'av-concours-info', 'aria-live': 'polite' });
  const partagerBtn = h('button', { type: 'button', class: 'btn btn-secondary', text: '📤 Partager (+1 chance par jour)' });
  const lienRegle = h('a', { href: '/concours-noel.html', text: 'Règlement' });

  const champ = h('input', { type: 'email', name: 'email', required: 'required', autocomplete: 'email', placeholder: 'ton@mail.fr', 'aria-label': 'Ton adresse mail' });
  const piege = h('input', { type: 'text', name: 'site_web', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true', class: 'av-piege' });
  const accord = h('input', { type: 'checkbox', name: 'accord', required: 'required', id: 'av-accord' });
  const envoyer = h('button', { type: 'submit', class: 'btn btn-primary', text: 'Je participe' });
  const form = h('form', { class: 'av-concours-form', novalidate: 'novalidate' }, [
    h('div', { class: 'av-concours-ligne' }, [champ, envoyer]),
    piege,
    h('label', { class: 'av-concours-accord', for: 'av-accord' }, [accord,
      h('span', { text: ' J’accepte le règlement et que KYRAN garde mon mail pour le tirage, puis l’efface après. Moins de 18 ans : avec l’accord d’un parent.' })])
  ]);

  function rendre() {
    form.hidden = Boolean(mail);
    compteur.hidden = partagerBtn.hidden = !mail;
    if (mail) compteur.textContent = 'Tes chances : ' + (chances === null ? '…' : chances);
  }
  const garder = (d) => { if (d && typeof d.chances === 'number') chances = d.chances; rendre(); };

  // Cases réussies sur l'appareil mais pas encore comptées par le serveur.
  async function rattraper(casesServeur) {
    const res = lireResultats();
    for (const j of Object.keys(res).map(Number)) {
      if (j >= 1 && res[j].ok && !casesServeur.includes(j)) {
        try { garder(await appelConcours('chance', { email: mail, jour: j, choix: res[j].choix })); } catch (e) { /* case suivante */ }
      }
    }
  }

  async function participer(adresse, avecAccord) {
    const d = await appelConcours('participer', { email: adresse, consentement: avecAccord, site_web: piege.value });
    mail = adresse;
    try { localStorage.setItem(CLE_MAIL, mail); } catch (e) { /* stockage indisponible */ }
    garder(d);
    await rattraper(d.cases || []);
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    info.textContent = '';
    const adresse = champ.value.trim();
    if (!champ.checkValidity() || !adresse) { info.textContent = 'Écris une adresse mail valide.'; return; }
    if (!accord.checked) { info.textContent = 'Coche la case d’accord pour participer.'; return; }
    envoyer.disabled = true;
    try {
      await participer(adresse, true);
      info.textContent = 'C’est noté ! Chaque case réussie compte maintenant.';
    } catch (e) {
      info.textContent = e.message;
    } finally {
      envoyer.disabled = false;
    }
  });

  partagerBtn.addEventListener('click', () => {
    partagerTexte('Calendrier de l’Avent KYRAN : une case par jour, et des jeux à gagner. ', LIEN_NU, info);
    partager();
  });

  // +1 chance par jour : renvoie false pour que l'appelant fasse aussi son partage.
  function partager() {
    if (mail) appelConcours('partage', { email: mail }).then(garder).catch(() => {});
    return false;
  }

  el.append(titre, regle, form, compteur, h('div', { class: 'av-concours-actions' }, [partagerBtn, lienRegle]), info);
  rendre();
  // Déjà inscrit sur cet appareil : relit le compteur et rattrape les cases réussies hors ligne.
  if (mail) participer(mail, true).catch(() => { compteur.textContent = 'Tes chances : à revoir plus tard (serveur injoignable).'; });

  return {
    el,
    partager,
    repondre(jour, choix) {
      if (mail) appelConcours('chance', { email: mail, jour, choix }).then(garder).catch(() => {});
    }
  };
}

async function copierTexte(texte, info) {
  try {
    await navigator.clipboard.writeText(texte);
    info.textContent = 'Lien copié : colle-le à qui tu veux.';
  } catch (e) {
    info.textContent = texte;
  }
}

async function partagerTexte(phrase, lien, info) {
  info.textContent = '';
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Calendrier de l’Avent KYRAN', text: phrase + lien });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  copierTexte(phrase + lien, info);
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('avent');
  if (root) init(root);
}
