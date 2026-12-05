/**
 * Calendrier de l'Avent (avent.html) : chaque défi publié est rejoué par le moteur de l'Initiation
 * (dojo/engine.js) dans tous les ordres possibles, et sa réponse doit être juste. Vérifie aussi que
 * dojo/avent-defis.js est à jour avec _notes/avent/defis.md, l'ouverture des cases à l'heure de
 * Paris et les règles de contenu de la page.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFIS, DEFIS_ECARTES, DEFI_ESSAI, defiDuJour } from '../../dojo/avent-defis.js';
import {
  joursOuverts, caseOuverte, caseJouable, caseManquee, joursAvantOuverture, dateParis, caseAuDepart,
  compteARebours, lienDuDefi, texteDePartage, LIEN_ACHAT, REF_ACHAT,
  medaille, score, serie, grilleDePartage, bilanDePartage, LIEN_NU,
  lienNoel, rappelNoelActif
} from '../../dojo/avent.js';
import { rejouer } from '../../dojo/avent-jeu.js';
import { DEROULES } from '../../dojo/avent-deroules.js';
import { INDICES } from '../../dojo/avent-indices.js';
import { genererDeroules, genererIndices } from '../avent-deroules.mjs';
import { validerDonne, resoudre } from '../lib/avent-solver.mjs';
import { lireDefisMd } from '../lib/avent-md.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const lire = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

for (const defi of [DEFI_ESSAI, ...DEFIS]) {
  test(`Avent : défi du jour ${defi.jour} juste selon le moteur`, () => {
    assert.deepEqual(validerDonne(defi), [], 'donne invalide');
    assert.ok(defi.cartes >= 2, 'jamais de manche à 1 carte (Mystique à l’aveugle)');
    const r = resoudre(defi);
    assert.equal(r.auMieux, defi.reponse, `réponse ${defi.reponse}, moteur ${r.auMieux} (fourchette ${r.min} à ${r.max})`);
    assert.ok(defi.explication && defi.explication.length > 20, 'explication manquante');
  });
}

test('Avent : dojo/avent-defis.js à jour avec _notes/avent/defis.md', () => {
  const md = lireDefisMd(lire('_notes/avent/defis.md'));
  assert.ok(md.length > 0);
  const ecartes = new Set(DEFIS_ECARTES.map(e => e.jour));
  for (const d of md) {
    const { controle, ...attendu } = d;
    if (ecartes.has(d.jour)) {
      assert.ok(!DEFIS.some(p => p.jour === d.jour), `jour ${d.jour} écarté mais publié`);
      continue;
    }
    const publie = DEFIS.find(p => p.jour === d.jour);
    assert.ok(publie, `jour ${d.jour} absent : lancer node scripts/avent-import.mjs`);
    assert.deepEqual(JSON.parse(JSON.stringify(publie)), JSON.parse(JSON.stringify(attendu)),
      `jour ${d.jour} différent du .md : lancer node scripts/avent-import.mjs`);
  }
  assert.equal(DEFIS.length + DEFIS_ECARTES.length, md.length);
});

test('Avent : jours uniques de 1 à 24', () => {
  const jours = DEFIS.map(d => d.jour);
  assert.equal(new Set(jours).size, jours.length);
  for (const j of jours) assert.ok(j >= 1 && j <= 24);
  assert.equal(defiDuJour(0), DEFI_ESSAI);
  for (const d of DEFIS) assert.equal(defiDuJour(d.jour), d);
});

test('Avent : ouverture des cases à l’heure de Paris', () => {
  const d = (annee, mois, jour) => ({ annee, mois, jour });
  assert.equal(joursOuverts(d(2026, 11, 30)), 0);
  assert.equal(joursOuverts(d(2026, 12, 1)), 1);
  assert.equal(joursOuverts(d(2026, 12, 13)), 13);
  assert.equal(joursOuverts(d(2026, 12, 24)), 24);
  assert.equal(joursOuverts(d(2026, 12, 31)), 24);
  assert.equal(joursOuverts(d(2027, 1, 5)), 24);
  assert.equal(caseOuverte(5, d(2026, 12, 4)), false);
  assert.equal(caseOuverte(4, d(2026, 12, 4)), true);
  assert.equal(caseOuverte(1, d(2026, 12, 4)), true, 'les cases passées restent ouvertes');
  assert.equal(caseOuverte(25, d(2026, 12, 31)), false);
  // Plus de rattrapage : seule la case du jour se joue ; une case passée non jouée est manquée.
  assert.equal(caseJouable(4, d(2026, 12, 4)), true);
  assert.equal(caseJouable(3, d(2026, 12, 4)), false);
  assert.equal(caseJouable(5, d(2026, 12, 4)), false);
  assert.equal(caseJouable(24, d(2026, 12, 25)), false);
  assert.equal(caseManquee(3, d(2026, 12, 4), null), true);
  assert.equal(caseManquee(3, d(2026, 12, 4), { ok: true }), false, 'case jouée : consultable');
  assert.equal(caseManquee(4, d(2026, 12, 4), null), false);
  assert.equal(caseManquee(5, d(2026, 12, 4), null), false);
  assert.equal(joursAvantOuverture(d(2026, 11, 22)), 9);
  assert.equal(joursAvantOuverture(d(2026, 12, 2)), 0);
  assert.equal(caseAuDepart(10, d(2026, 12, 5)), 5, 'un jour futur demandé par ?jour= reste fermé');
  assert.equal(caseAuDepart(3, d(2026, 12, 5)), 3);
  assert.equal(caseAuDepart(NaN, d(2026, 11, 25)), 0);
  // Minuit à Paris = 23 h UTC la veille (heure d'hiver).
  assert.deepEqual(dateParis(new Date(Date.UTC(2026, 10, 30, 22, 59))), d(2026, 11, 30));
  assert.deepEqual(dateParis(new Date(Date.UTC(2026, 10, 30, 23, 0))), d(2026, 12, 1));
  assert.deepEqual(compteARebours(Date.UTC(2026, 10, 29, 23, 0)), { jours: 1, heures: 0, minutes: 0 });
  assert.equal(compteARebours(Date.UTC(2026, 10, 30, 23, 0)), null);
});

test('Avent : partage et lien d’achat', () => {
  assert.equal(REF_ACHAT, 'avent');
  assert.equal(LIEN_ACHAT, '/commander.html?ref=avent');
  assert.equal(lienNoel('case-reussie'), '/commander.html?utm_source=kyran&utm_medium=avent&utm_campaign=noel2026&utm_content=case-reussie');
  // Rappel « Offrez KYRAN à Noël » jusqu'au 16/12 inclus (heure de Paris), plus après.
  assert.equal(rappelNoelActif({ annee: 2026, mois: 12, jour: 5 }), true);
  assert.equal(rappelNoelActif({ annee: 2026, mois: 12, jour: 16 }), true);
  assert.equal(rappelNoelActif({ annee: 2026, mois: 12, jour: 17 }), false);
  assert.equal(rappelNoelActif({ annee: 2027, mois: 1, jour: 2 }), false);
  assert.equal(lienDuDefi(7), 'https://kyran-jeu.fr/avent.html?jour=7');
  assert.equal(lienDuDefi(0), 'https://kyran-jeu.fr/avent.html');
  assert.match(texteDePartage(3, true), /3 décembre/);
});

test('Avent : la partie animée redonne la réponse de chaque défi', () => {
  for (const defi of [DEFI_ESSAI, ...DEFIS]) {
    const ligne = DEROULES[defi.jour];
    assert.ok(ligne && ligne.length, `jour ${defi.jour} : déroulé absent (node scripts/avent-deroules.mjs)`);
    const r = rejouer(defi, ligne);
    assert.equal(r.plis.length, defi.cartes, `jour ${defi.jour} : ${r.plis.length} plis joués`);
    assert.equal(r.plisToi, defi.reponse, `jour ${defi.jour} : la partie animée donne ${r.plisToi}`);
  }
});

test('Avent : déroulés et indices à jour (node scripts/avent-deroules.mjs)', () => {
  const lf = t => t.replace(/\r\n/g, '\n');
  assert.equal(lf(lire('dojo/avent-deroules.js')), genererDeroules());
  assert.equal(lf(lire('dojo/avent-indices.js')), genererIndices());
  for (const defi of [DEFI_ESSAI, ...DEFIS]) {
    const t = INDICES[defi.jour];
    assert.ok(t && t.length > 15, `jour ${defi.jour} : indice manquant`);
    assert.doesNotMatch(t, new RegExp('\\b' + defi.reponse + ' plis?\\b'), `jour ${defi.jour} : l’indice donne la réponse`);
  }
});

test('Avent : score, série, médailles et grille de partage', () => {
  const res = { 1: { choix: 1, ok: true }, 2: { choix: 0, ok: false }, 3: { choix: 2, ok: true, indice: true }, 4: { choix: 1, ok: true } };
  assert.equal(medaille(res[1]), 'or');
  assert.equal(medaille(res[3]), 'argent');
  assert.equal(medaille(res[2]), null);
  assert.equal(medaille(undefined), null);
  assert.equal(score(res, 4), 3);
  assert.equal(serie(res, 4), 2);
  assert.equal(serie(res, 5), 2, 'la case du jour pas encore jouée ne casse pas la série');
  assert.equal(serie(res, 6), 0);
  assert.equal(grilleDePartage(res, 7), '🟩🟥🟨🟩⬜⬜\n⬜');
  const texte = bilanDePartage(4, res, 4);
  assert.match(texte, /4 décembre/);
  assert.match(texte, /Score 3\/4 · série de 2 jours/);
  assert.ok(texte.endsWith(LIEN_NU), 'lien nu à la fin');
  assert.equal(LIEN_NU, 'kyran-jeu.fr/avent');
  assert.doesNotMatch(texte, /https?:|utm|avent\?/, 'lien nu, sans paramètre');
  assert.match(bilanDePartage(0, {}, 0), /défi d’essai : à toi de jouer/);
});

test('Avent : règles de contenu (mots interdits, prix, téléphone)', () => {
  const textes = {
    'avent.html': lire('avent.html'),
    'dojo/avent.js': lire('dojo/avent.js'),
    'dojo/avent-jeu.js': lire('dojo/avent-jeu.js'),
    'dojo/avent-indices.js': lire('dojo/avent-indices.js'),
    'défis': JSON.stringify([DEFI_ESSAI, ...DEFIS])
  };
  // L'en-tête et le pied communs (pré-rendus par npm run build) ne sont pas propres à la page.
  textes['avent.html'] = textes['avent.html']
    .replace(/<kyran-(header|footer)\b[\s\S]*?<\/kyran-\1>/g, '')
    .replace(/<script\b(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '');
  for (const [nom, t] of Object.entries(textes)) {
    for (const mot of [/gratuit/i, /offert/i, /d[ée]mo\b/i, /\bbo[iî]te\b/i]) {
      assert.doesNotMatch(t, mot, `${nom} contient ${mot}`);
    }
    assert.doesNotMatch(t, /(?:\+33|\b0[1-9])(?:[ .]?\d{2}){4}\b/, `${nom} contient un numéro de téléphone`);
    for (const prix of t.match(/\d+,\d{2}\s?€/g) || []) assert.equal(prix.replace(/\s/, ' '), '9,99 €', `${nom} : prix ${prix}`);
    assert.doesNotMatch(t, /\b2 joueurs\b/, `${nom} : dire « à partir de 3 »`);
  }
});

test('Avent : compteur anonyme par jour de Paris (server/avent-stats.js)', async () => {
  const { createAventStats } = await import('../../server/avent-stats.js');
  const s = createAventStats();
  const t = Date.parse('2026-12-02T23:30:00Z'); // 00:30 le 03/12 à Paris
  assert.equal(s.ajouter('vue', t), true);
  assert.equal(s.ajouter('vue', t), true);
  assert.equal(s.ajouter('reussie', t), true);
  assert.equal(s.ajouter('email', t), false);
  assert.deepEqual(s.lire(), [{ jour: '2026-12-03', vues: 2, reussies: 1, ratees: 0 }]);
});
