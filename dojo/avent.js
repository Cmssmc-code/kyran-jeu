/*
 * Calendrier de l'Avent KYRAN (avent.html) : 24 défis de plis, un par jour du 1er au 24 décembre.
 *
 * - Date de Paris (Intl, Europe/Paris) : une case s'ouvre le jour J et reste ouverte ensuite ;
 *   les jours futurs restent verrouillés, même demandés par ?jour=.
 * - Avant le 1er décembre : défi d'essai jouable et compte à rebours.
 * - Ouverture animée au clic (porte, neige), puis le défi se joue : choix du nombre de plis, la main
 *   se déroule pli par pli (ligne jouée au mieux : avent-jeu.js, avent-deroules.js), réponse expliquée.
 * - Indice facultatif (avent-indices.js) : médaille d'argent au lieu d'or.
 * - Score, série et médailles gardés sur l'appareil (localStorage) ; partage en grille d'émojis
 *   avec le lien nu kyran-jeu.fr/avent (Web Share API ou presse-papiers).
 * - prefers-reduced-motion : ni porte, ni neige, ni déroulé animé.
 * - Lien d’achat suivi (/commander.html?ref=avent, transmis à Stripe en client_reference_id).
 *
 * Les fonctions de date sont pures et exportées (scripts/test/avent.test.mjs) ; l'interface ne
 * démarre que dans une page qui contient #avent.
 */
import { cardById, POWERS } from './engine.js?v=617bc536b5';
import { defiDuJour } from './avent-defis.js?v=18bbd7f780';
import { rejouer } from './avent-jeu.js?v=489fd67021';
import { DEROULES } from './avent-deroules.js?v=79b1f4eef5';
import { INDICES } from './avent-indices.js?v=21a19e9546';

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
  return 'Calendrier de l’Avent KYRAN : ' + quoi + '. Combien de plis fais-tu ?' + bilan;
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
  lignes.push('Combien de plis fais-tu ? ' + LIEN_NU);
  return lignes.join('\n');
}

// ── Interface ──────────────────────────────────────────────────────────────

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
const EMOJI_MEDAILLE = { or: '🥇', argent: '🥈' };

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
  const bilan = h('div', { class: 'av-bilan' });
  const grille = h('ol', { class: 'av-grille', 'aria-label': 'Les 24 cases du calendrier' });
  const panneau = h('section', { class: 'av-defi', id: 'avent-defi', 'aria-live': 'polite' });
  root.textContent = '';
  root.append(statut, bilan, grille, panneau);
  root.removeAttribute('aria-busy');

  function rendreStatut() {
    const n = joursOuverts(today);
    const rebours = n === 0 ? compteARebours() : null;
    if (rebours) {
      const pl = (v, mot) => v + ' ' + mot + (v > 1 ? 's' : '');
      statut.textContent = 'La première case s’ouvre le 1er décembre à minuit (heure de Paris), dans '
        + (rebours.jours ? pl(rebours.jours, 'jour') + ', ' : '') + pl(rebours.heures, 'heure') + ' et ' + pl(rebours.minutes, 'minute')
        + '. En attendant, fais le défi d’essai.';
    } else if (n === 0) {
      statut.textContent = 'La première case s’ouvre dans un instant.';
    } else if (n < DERNIER_JOUR) {
      statut.textContent = 'Aujourd’hui, la case ' + n + ' est ouverte. Une nouvelle case chaque jour à minuit, heure de Paris.';
    } else {
      statut.textContent = 'Les 24 cases sont ouvertes. Rattrape celles qui te manquent !';
    }
  }

  function rendreBilan() {
    const n = joursOuverts(today);
    const res = lireResultats();
    bilan.textContent = '';
    bilan.hidden = n === 0;
    if (n === 0) return;
    let or = 0;
    let argent = 0;
    for (let j = 1; j <= n; j++) { const m = medaille(res[j]); if (m === 'or') or++; else if (m === 'argent') argent++; }
    const s = serie(res, n);
    const sc = score(res, n);
    const item = (emoji, texte, label) => h('span', { class: 'av-bilan-item', title: label }, [
      h('span', { 'aria-hidden': 'true', text: emoji + ' ' }), h('span', { class: 'av-sr', text: label }), h('span', { 'aria-hidden': 'true', text: texte })
    ]);
    bilan.append(
      item('🎯', sc + '/' + n, 'Score : ' + sc + ' sur ' + n),
      item('🔥', String(s), 'Série : ' + s + ' jour' + (s > 1 ? 's' : '') + ' d’affilée'),
      item('🥇', String(or), 'Médailles d’or : ' + or),
      item('🥈', String(argent), 'Médailles d’argent : ' + argent)
    );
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
    const m = medaille(resultat);
    const etat = !ouverte ? 'verrouillée' : resultat ? (m ? 'réussie, médaille ' + (m === 'or' ? 'd’or' : 'd’argent') : 'ratée') : 'ouverte';
    const label = (jour === 0 ? 'Défi d’essai' : 'Jour ' + jour) + ', case ' + etat;
    const btn = h('button', {
      type: 'button',
      class: 'av-case' + (ouverte ? ' est-ouverte' : ' est-verrouillee') + (resultat ? (resultat.ok ? ' est-reussie' : ' est-ratee') : ouverte ? ' est-neuve' : '') + (jour === actif ? ' est-active' : ''),
      'aria-label': label,
      'aria-pressed': jour === actif ? 'true' : 'false',
      disabled: !ouverte
    }, [
      h('span', { class: 'av-case-num', text: jour === 0 ? 'Essai' : String(jour) }),
      h('span', { class: 'av-case-marque', 'aria-hidden': 'true', text: !ouverte ? '🔒' : resultat ? (m ? EMOJI_MEDAILLE[m] : '✗') : '🎁' })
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
      h('div', { class: 'av-porte-battant av-porte-g' }, [h('span', { class: 'av-porte-num', text: jour === 0 ? '★' : String(jour) })]),
      h('div', { class: 'av-porte-battant av-porte-d' })
    ]);
    panneau.appendChild(porte);
    requestAnimationFrame(() => requestAnimationFrame(() => porte.classList.add('est-ouverte')));
    setTimeout(() => porte.remove(), 1300);
    flocons(panneau, 16, 'est-neige');
  }

  function rendrePanneau() {
    const monJeton = ++jeton;
    const enCours = () => monJeton === jeton;
    panneau.textContent = '';
    const jour = actif;
    if (demande && !caseOuverte(demande, today) && demande >= 1 && demande <= DERNIER_JOUR && jour !== demande) {
      panneau.appendChild(h('p', { class: 'av-note', text: 'Patience : la case ' + demande + ' s’ouvre le ' + demande + ' décembre.' }));
    }
    const defi = defiDuJour(jour);
    panneau.appendChild(h('h2', { class: 'av-titre', text: jour === 0 ? 'Défi d’essai' : 'Jour ' + jour + ' : ' + jour + ' décembre' }));
    if (!defi) {
      panneau.appendChild(h('p', { class: 'av-bientot', text: 'Défi bientôt prêt. Reviens un peu plus tard !' }));
      return;
    }
    const ouvreur = (defi.donneur + 1) % defi.joueurs;
    panneau.appendChild(h('p', { class: 'av-meta', text: defi.joueurs + ' joueurs · ' + defi.cartes + ' cartes chacun · ' + (ouvreur === 0 ? 'tu ouvres le premier pli' : nomJoueur(ouvreur) + ' ouvre le premier pli') }));

    const cartesEnMain = {};
    const table = h('div', { class: 'av-table' });
    for (let pid = 0; pid < defi.joueurs; pid++) {
      const main = h('div', { class: 'av-main' + (pid === 0 ? ' av-main--toi' : '') });
      const roles = [pid === defi.donneur ? 'donneur' : '', pid === ouvreur ? 'ouvre' : ''].filter(Boolean).join(', ');
      main.appendChild(h('p', { class: 'av-main-nom', text: (pid === 0 ? 'Ta main' : nomJoueur(pid)) + (roles ? ' (' + roles + ')' : '') }));
      const cartes = h('div', { class: 'av-cartes' });
      const ids = defi.mains[pid] || [];
      for (let k = 0; k < defi.cartes; k++) {
        const el = cardEl(ids[k], !ids[k]);
        if (ids[k]) cartesEnMain[ids[k]] = el;
        cartes.appendChild(el);
      }
      main.appendChild(cartes);
      table.appendChild(main);
    }
    panneau.appendChild(table);

    // Tapis : la partie se déroule ici, pli par pli.
    const tapis = h('section', { class: 'av-tapis', 'aria-label': 'La partie, pli par pli', hidden: true });
    const tapisTete = h('p', { class: 'av-tapis-tete' });
    const tapisCompte = h('p', { class: 'av-tapis-compte' });
    const tapisPoses = h('div', { class: 'av-tapis-poses' });
    const tapisNote = h('p', { class: 'av-tapis-note' });
    const historique = h('ol', { class: 'av-historique' });
    const passer = h('button', { type: 'button', class: 'btn btn-secondary av-passer', text: 'Voir la fin tout de suite' });
    tapis.append(h('div', { class: 'av-tapis-haut' }, [tapisTete, tapisCompte]), tapisPoses, tapisNote, historique, passer);

    const question = h('p', { class: 'av-question', text: 'Combien de plis fais-tu ?' });
    const aide = h('p', { class: 'av-aide', text: 'Choisis ton nombre de plis : la partie se joue ensuite sous tes yeux, chacun jouant au mieux contre toi.' });
    const choix = h('div', { class: 'av-choix', role: 'group', 'aria-label': 'Ta réponse' });
    const indiceTexte = INDICES[jour];
    const indiceBtn = indiceTexte ? h('button', { type: 'button', class: 'av-indice-btn', 'aria-expanded': 'false', text: '💡 Un indice ? (médaille d’argent au lieu d’or)' }) : null;
    const indiceEl = h('p', { class: 'av-indice', hidden: true, text: indiceTexte ? 'Indice : ' + indiceTexte : '' });
    const verdict = h('div', { class: 'av-verdict' });
    const partage = h('div', { class: 'av-partage', hidden: true });
    const deja = lireResultats()[jour];
    let indiceVu = false;
    for (let b = 0; b <= defi.cartes; b++) {
      const btn = h('button', { type: 'button', class: 'btn btn-secondary av-rep', text: String(b), 'aria-label': b + (b > 1 ? ' plis' : ' pli') });
      btn.addEventListener('click', () => repondre(b));
      choix.appendChild(btn);
    }
    if (indiceBtn) {
      indiceBtn.addEventListener('click', () => {
        indiceVu = true;
        indiceEl.hidden = false;
        indiceBtn.hidden = true;
        indiceBtn.setAttribute('aria-expanded', 'true');
      });
    }
    const actions = h('div', { class: 'av-actions' });
    const revoir = h('button', { type: 'button', class: 'btn btn-secondary', text: 'Revoir la partie', hidden: true });
    revoir.addEventListener('click', () => { const r = lireResultats()[jour]; if (r) jouerPartie(r); });
    actions.append(revoir, h('a', { class: 'btn btn-primary', href: LIEN_ACHAT, text: 'Acheter le jeu KYRAN (9,99 €)' }));
    panneau.append(question, aide, choix);
    if (indiceBtn) panneau.append(indiceBtn);
    panneau.append(indiceEl, tapis, verdict, partage, actions);

    if (deja) {
      marquerChoix(deja.choix);
      if (deja.indice) { indiceEl.hidden = false; if (indiceBtn) indiceBtn.hidden = true; }
      montrerVerdict(deja, true);
    }

    function marquerChoix(b) {
      choix.querySelectorAll('button').forEach((btn, i) => {
        btn.disabled = true;
        btn.classList.toggle('est-choisi', i === b);
      });
      if (indiceBtn) indiceBtn.disabled = true;
    }

    function repondre(b) {
      if (lireResultats()[jour]) return;
      garderResultat(jour, b, b === defi.reponse, indiceVu);
      const r = lireResultats()[jour] || { choix: b, ok: b === defi.reponse, indice: indiceVu };
      marquerChoix(r.choix);
      jouerPartie(r);
    }

    const pause = (ms, rapide) => (calme() || rapide.fini ? Promise.resolve() : new Promise(ok => setTimeout(ok, ms)));

    async function jouerPartie(r) {
      const monTour = ++tour;
      const vivant = () => enCours() && monTour === tour;
      const deroule = DEROULES[jour] ? rejouer(defi, DEROULES[jour]) : null;
      verdict.textContent = '';
      partage.hidden = true;
      revoir.hidden = true;
      if (!deroule) { montrerVerdict(r, false); return; }
      const rapide = { fini: false };
      passer.hidden = calme();
      passer.onclick = () => { rapide.fini = true; passer.hidden = true; };
      tapis.hidden = false;
      historique.textContent = '';
      Object.values(cartesEnMain).forEach(el => el.classList.remove('est-jouee'));
      let plisToi = 0;
      tapisCompte.textContent = 'Tes plis : 0 · tu as dit ' + r.choix;
      if (!calme() && tapis.scrollIntoView) tapis.scrollIntoView({ behavior: 'smooth', block: 'center' });
      for (const pli of deroule.plis) {
        if (!vivant()) return;
        tapisTete.textContent = 'Pli ' + pli.no + ' sur ' + deroule.plis.length;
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
            await pause(650, rapide);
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
        const phrase = (pli.gagnant === 0 ? 'Tu gagnes le pli' : nomJoueur(pli.gagnant) + ' gagne le pli') + ' avec ' + pli.valeur + '.';
        tapisNote.textContent = phrase;
        tapisCompte.textContent = 'Tes plis : ' + plisToi + ' · tu as dit ' + r.choix;
        historique.appendChild(h('li', { class: pli.gagnant === 0 ? 'est-toi' : '', text: 'Pli ' + pli.no + ' : ' + phrase }));
        await pause(1200, rapide);
      }
      if (!vivant()) return;
      passer.hidden = true;
      montrerVerdict(r, false);
    }
    let tour = 0;

    function montrerVerdict(r, ancien) {
      const ok = r.ok;
      choix.querySelectorAll('button').forEach((btn, i) => btn.classList.toggle('est-bonne', i === defi.reponse));
      verdict.textContent = '';
      const m = medaille(r);
      if (m) {
        verdict.appendChild(h('p', { class: 'av-medaille est-' + m }, [
          h('span', { class: 'av-medaille-emoji', 'aria-hidden': 'true', text: EMOJI_MEDAILLE[m] }),
          m === 'or' ? 'Médaille d’or !' : 'Médaille d’argent (avec indice) !'
        ]));
        if (!ancien) flocons(verdict, 18, 'est-etincelles');
      }
      verdict.appendChild(h('p', { class: 'av-resultat ' + (ok ? 'est-ok' : 'est-ko'), text: (ancien ? 'Ta réponse : ' + r.choix + '. ' : '') + (ok ? 'Bonne réponse : ' + defi.reponse + (defi.reponse > 1 ? ' plis.' : ' pli.') : 'Raté ! La bonne réponse est ' + defi.reponse + '.') }));
      verdict.appendChild(h('p', { class: 'av-explication', text: defi.explication }));
      revoir.hidden = !DEROULES[jour];
      rendrePartage();
      rendreGrille();
      rendreBilan();
    }

    function rendrePartage() {
      const texte = bilanDePartage(jour, lireResultats(), joursOuverts(today));
      const info = h('p', { class: 'av-info', 'aria-live': 'polite' });
      const btnPartager = h('button', { type: 'button', class: 'btn btn-primary', text: 'Partager mon résultat' });
      const btnCopier = h('button', { type: 'button', class: 'btn btn-secondary', text: 'Copier' });
      btnPartager.addEventListener('click', () => partagerTexte(texte, info));
      btnCopier.addEventListener('click', () => copierTexte(texte, info));
      partage.textContent = '';
      partage.append(
        h('p', { class: 'av-partage-titre', text: 'Ton résultat à partager' }),
        h('pre', { class: 'av-partage-texte', text: texte }),
        h('div', { class: 'av-actions' }, [btnPartager, btnCopier]),
        info
      );
      partage.hidden = false;
    }
  }

  rendreStatut();
  rendreBilan();
  rendreGrille();
  rendrePanneau();

  // Passage de minuit (page restée ouverte) : la nouvelle case s'ouvre sans recharger.
  setInterval(() => {
    const d = dateParis();
    if (d.jour === today.jour && d.mois === today.mois && d.annee === today.annee) {
      if (joursOuverts(today) === 0) rendreStatut();
      return;
    }
    today = d;
    rendreStatut();
    rendreBilan();
    rendreGrille();
  }, 60000);
}

async function copierTexte(texte, info) {
  try {
    await navigator.clipboard.writeText(texte);
    info.textContent = 'Résultat copié : colle-le où tu veux.';
  } catch (e) {
    info.textContent = 'Sélectionne le texte ci-dessus pour le copier.';
  }
}

async function partagerTexte(texte, info) {
  info.textContent = '';
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Calendrier de l’Avent KYRAN', text: texte });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  copierTexte(texte, info);
}

if (typeof document !== 'undefined') {
  const root = document.getElementById('avent');
  if (root) init(root);
}
