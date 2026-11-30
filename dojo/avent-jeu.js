/*
 * Calendrier de l'Avent KYRAN : partie d'un défi jouée par le moteur (dojo/engine.js), sans DOM.
 *
 * - partieDuDefi(defi) : partie prête à jouer la donne (paris posés), utilisée aussi par le
 *   solveur (scripts/lib/avent-solver.mjs).
 * - rejouer(defi, ligne) : rejoue une ligne de jeu (dojo/avent-deroules.js) et renvoie les plis,
 *   étape par étape, pour l'animation de avent.html.
 */
import { createGame, act, legalBets, POWERS } from './engine.js?v=617bc536b5';

/** Partie du moteur prête à jouer la donne (paris posés). */
export function partieDuDefi(defi) {
  const players = Array.from({ length: defi.joueurs }, (_, i) => ({ name: i === 0 ? 'Toi' : 'Joueur ' + i }));
  const state = createGame({
    players,
    rounds: [defi.cartes],
    cycles: 1,
    dealer: defi.donneur,
    noLifeLoss: true,
    noTiebreak: true,
    seed: 1,
    deals: { 0: { dealer: defi.donneur, hands: defi.mains } }
  });
  act(state, { type: 'start' });
  // Les paris ne changent rien au jeu des cartes (hors manche Mystique, exclue) : premier pari permis.
  while (state.pending && state.pending.type === 'bet') {
    const pid = state.pending.pid;
    act(state, { type: 'bet', pid, value: legalBets(state, pid)[0] });
  }
  state.round.undealt = [];
  return state;
}

const nom = pid => (pid === 0 ? 'Toi' : 'Joueur ' + pid);
const nomPouvoir = key => (POWERS[key] ? POWERS[key].name : 'Pouvoir');

/**
 * Rejoue la ligne et renvoie { plis, plisToi } ; chaque pli : { no, etapes, gagnant, valeur }.
 * Étapes : { type: 'pose', pid, cardId, value, forcee } | { type: 'note', texte } |
 * { type: 'valeur', pid, value } (Mystique, échange du Voile).
 */
export function rejouer(defi, ligne) {
  const state = partieDuDefi(defi);
  const plis = [];
  let pli = { no: 1, etapes: [] };
  const sauvegarde = state.rng;
  for (const coup of ligne) {
    if (coup.tirage != null) state.rng = () => coup.tirage;
    const events = act(state, coup.action);
    state.rng = sauvegarde;
    for (const e of events) {
      if (e.type === 'play') pli.etapes.push({ type: 'pose', pid: e.pid, cardId: e.card.id, value: e.value, forcee: e.forced });
      else if (e.type === 'mysticValue') {
        pli.etapes.push({ type: 'valeur', pid: e.pid, value: e.value });
        pli.etapes.push({ type: 'note', texte: (e.pid === 0 ? 'Ta Mystique vaut ' : 'La Mystique de ' + nom(e.pid) + ' vaut ') + e.value + '.' });
      } else if (e.type === 'swap') {
        pli.etapes.push({ type: 'valeur', pid: e.pid, value: e.mine });
        pli.etapes.push({ type: 'valeur', pid: e.target, value: e.theirs });
        pli.etapes.push({ type: 'note', texte: 'Voile du Néant : ' + (e.pid === 0 ? 'tu échanges ta valeur' : nom(e.pid) + ' échange sa valeur') + ' avec ' + (e.target === 0 ? 'toi' : nom(e.target)) + ' : ' + e.mine + ' pour ' + (e.pid === 0 ? 'toi' : nom(e.pid)) + ', ' + e.theirs + ' pour ' + (e.target === 0 ? 'toi' : nom(e.target)) + '.' });
      } else if (e.type === 'force') {
        pli.etapes.push({ type: 'note', texte: nomPouvoir(e.power) + ' : ' + (e.target === 0 ? 'tu dois' : nom(e.target) + ' doit') + ' poser une carte tout de suite.' });
      } else if (e.type === 'powerCancelled' || e.type === 'powerNoTarget') {
        pli.etapes.push({ type: 'note', texte: nomPouvoir(e.power) + ' de ' + nom(e.pid) + ' : sans effet ici.' });
      } else if (e.type === 'powerDeclined') {
        pli.etapes.push({ type: 'note', texte: nom(e.pid) + ' garde la valeur de son Voile du Néant.' });
      } else if (e.type === 'trickWon') {
        pli.gagnant = e.pid;
        pli.valeur = e.value;
        plis.push(pli);
        pli = { no: plis.length + 1, etapes: [] };
      }
    }
  }
  return { plis, plisToi: plis.filter(p => p.gagnant === 0).length };
}
