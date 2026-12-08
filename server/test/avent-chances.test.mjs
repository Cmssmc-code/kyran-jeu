// Concours de Noël de l'Avent : 1 chance par case réussie le jour même (réponse vérifiée par le serveur,
// 2 essais, pas de rattrapage), story déclarée 1 fois par jour puis vérifiée (admin), export avec la
// probabilité de gagner, effacement admin, réponses identiques à celles de la page (dojo/avent-defis.js).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  createAventStore, REPONSES, AVENT_CONCOURS, derniereCaseOuverte, dateParis, caseDuJour,
  normaliserPseudo, nombreDeLots, probabilitesDeGain
} from '../avent-chances.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER = path.resolve(__dirname, '../server.js');
const PORT = '39951';
const BASE = `http://127.0.0.1:${PORT}`;
const ADMIN = 'b'.repeat(40);
const ORIGIN = 'https://kyran-jeu.fr';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kyran-avent-'));
const FILE = path.join(tmp, 'avent-chances.json');
// 3 décembre 2026, 10h à Paris : cases 1 à 3 ouvertes.
const HORLOGE = '2026-12-03T09:00:00Z';
let child;
let logs = '';

const post = (route, body, headers = {}) => fetch(BASE + route, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: ORIGIN, ...headers }, body: JSON.stringify(body)
});

test('réponses du serveur identiques à celles de la page', async () => {
  const { DEFIS } = await import(pathToFileURL(path.resolve(__dirname, '../../dojo/avent-defis.js')).href);
  assert.equal(DEFIS.length, 24);
  for (const d of DEFIS) assert.equal(REPONSES[d.jour], d.reponse, `case ${d.jour}`);
});

test('cases ouvertes selon la date de Paris', () => {
  assert.equal(derniereCaseOuverte(Date.parse('2026-11-30T22:59:00Z')), 0);
  assert.equal(derniereCaseOuverte(Date.parse('2026-11-30T23:00:00Z')), 1);
  assert.equal(derniereCaseOuverte(Date.parse(HORLOGE)), 3);
  assert.equal(derniereCaseOuverte(Date.parse('2026-12-28T10:00:00Z')), 24);
  assert.equal(dateParis(Date.parse('2026-12-01T23:30:00Z')), '2026-12-02');
  assert.equal(caseDuJour(Date.parse('2026-11-30T22:59:00Z')), 0);
  assert.equal(caseDuJour(Date.parse(HORLOGE)), 3);
  assert.equal(caseDuJour(Date.parse('2026-12-24T10:00:00Z')), 24);
  assert.equal(caseDuJour(Date.parse('2026-12-24T23:00:00Z')), 0, '25 décembre à Paris');
});

test('pseudo, lots et probabilité de gagner', () => {
  assert.equal(normaliserPseudo(' @Kyran.Jeu '), 'kyran.jeu');
  assert.equal(normaliserPseudo('joueur_42'), 'joueur_42');
  for (const v of ['', '@', 'a b', 'x'.repeat(31), 'é', null, 12]) assert.equal(normaliserPseudo(v), null, String(v));
  assert.deepEqual([0, 15, 19, 20, 40, 99, 100, 500].map(nombreDeLots), [1, 1, 1, 1, 2, 4, 5, 5]);
  // 1 lot : exactement c / T.
  const un = probabilitesDeGain([3, 1, 0, 1, 5], 1);
  [0.3, 0.1, 0, 0.1, 0.5].forEach((v, i) => assert.ok(Math.abs(un[i] - v) < 1e-4, `1 lot, joueur ${i}`));
  // Autant de lots que de joueurs avec une chance : 100 %.
  assert.deepEqual(probabilitesDeGain([2, 0, 1], 2), [1, 0, 1]);
  // Plusieurs lots : somme = lots, plus de chances = plus de probabilité, et accord avec une simulation.
  const poids = [10, 1, 1, 1, 1, 1];
  const p = probabilitesDeGain(poids, 3);
  assert.ok(Math.abs(p.reduce((a, b) => a + b, 0) - 3) < 1e-3);
  assert.ok(p[0] > p[1] && p[0] < 1);
  let graine = 7;
  const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
  const N = 40000, gains = poids.map(() => 0);
  for (let n = 0; n < N; n++) {
    const w = poids.slice();
    let T = w.reduce((a, b) => a + b, 0);
    for (let k = 0; k < 3; k++) {
      let r = alea() * T, i = 0;
      while (r >= w[i]) { r -= w[i]; i++; }
      gains[i]++; T -= w[i]; w[i] = 0;
    }
  }
  poids.forEach((_, i) => assert.ok(Math.abs(p[i] - gains[i] / N) < 0.015, `joueur ${i} : ${p[i]} contre ${gains[i] / N}`));
});

test('fichier : case du jour seulement, 2 essais, stories vérifiées, anciens partages, relecture, purge', async () => {
  const file = path.join(tmp, 'unit.json');
  const s = createAventStore({ file });
  const now = Date.parse(HORLOGE);
  const lendemain = now + 86400e3;
  assert.equal(s.chance('x@example.fr', 3, REPONSES[3], now), 'inconnu');
  assert.equal(s.participer('x@example.fr', now), 'created');
  assert.equal(s.participer('x@example.fr', now), 'deja');
  assert.equal(s.chance('x@example.fr', 4, REPONSES[4], now), 'ferme', 'case future');
  assert.equal(s.chance('x@example.fr', 1, REPONSES[1], now), 'ferme', 'case passée : pas de rattrapage');
  assert.equal(s.chance('x@example.fr', 3, REPONSES[3] + 1, now), 'faux');
  assert.equal(s.chance('x@example.fr', 3, REPONSES[3], now), 'ok');
  assert.equal(s.chance('x@example.fr', 3, REPONSES[3], now), 'deja');
  assert.equal(s.chance('x@example.fr', 4, 9, lendemain), 'faux');
  assert.equal(s.chance('x@example.fr', 4, 9, lendemain), 'faux');
  assert.equal(s.chance('x@example.fr', 4, REPONSES[4], lendemain), 'epuise');
  assert.equal(s.partage('x@example.fr', 'instagram', 'joueur.x', now), 'ok');
  assert.equal(s.partage('x@example.fr', 'tiktok', 'joueur.x', now + 3600e3), 'deja');
  assert.deepEqual(s.bilan('x@example.fr', now), { inscrit: true, chances: 1, cases: [3], partageAujourdhui: true, enVerification: 1 });
  assert.deepEqual(s.aVerifier().map(a => [a.email, a.reseau, a.pseudo, a.jour]), [['x@example.fr', 'instagram', 'joueur.x', '2026-12-03']]);
  assert.equal(s.verifier('x@example.fr', '2026-12-03', true, now), 'validee');
  assert.equal(s.verifier('x@example.fr', '2026-12-09', true, now), 'absent');
  assert.equal(s.verifier('y@example.fr', '2026-12-03', true, now), 'inconnu');
  assert.equal(s.partage('x@example.fr', 'tiktok', 'x_tt', lendemain), 'ok');
  assert.equal(s.verifier('x@example.fr', '2026-12-04', false, lendemain), 'refusee');
  assert.equal(s.aVerifier().length, 0);
  await s.flush();
  const again = createAventStore({ file });
  assert.deepEqual(again.bilan('x@example.fr', now), { inscrit: true, chances: 2, cases: [3], partageAujourdhui: true, enVerification: 0 });
  const ligne = again.list()[0];
  assert.deepEqual([ligne.partages, ligne.refusees, ligne.pseudos], [1, 1, { instagram: 'joueur.x', tiktok: 'x_tt' }]);

  // Partages d'avant la vérification (sans statut) : toujours comptés.
  const ancien = path.join(tmp, 'ancien.json');
  fs.writeFileSync(ancien, JSON.stringify({ participants: { 'v@example.fr': {
    date: '2026-12-01T08:00:00.000Z', consentement: 'x', cases: [{ jour: 1, date: '2026-12-01T08:00:00.000Z' }],
    partages: [{ jour: '2026-12-01', date: '2026-12-01T08:01:00.000Z' }], essais: { 1: 1 }
  } } }));
  const vieux = createAventStore({ file: ancien });
  assert.equal(vieux.bilan('v@example.fr', now).chances, 2);
  assert.equal(vieux.aVerifier().length, 0);
  const exp = vieux.exporter();
  assert.deepEqual([exp.totalChances, exp.participants, exp.lots, exp.liste[0].pct], [2, 1, 1, 100]);

  // Source (t152) : adresses +kyran/+test et marque des scripts = équipe, hors total public, sans rien effacer.
  const eq = createAventStore();
  eq.participer('louisvannob1+kyran@gmail.com', now);
  eq.participer('louisvannob1+kyran-calendrier-avent@gmail.com', now);
  eq.participer('script@example.fr', now, { equipe: true });
  eq.participer('joueur@example.fr', now);
  eq.participer('autre@example.fr', now);
  for (const e of ['louisvannob1+kyran@gmail.com', 'script@example.fr', 'joueur@example.fr', 'autre@example.fr']) eq.chance(e, 3, REPONSES[3], now);
  let ex = eq.exporter();
  assert.deepEqual([ex.inscrits, ex.participants, ex.equipe], [5, 4, 3]);
  assert.deepEqual(ex.hors_equipe, { inscrits: 2, participants: 2, totalChances: 2, lots: 1 });
  assert.equal(ex.liste.find(l => l.email === 'script@example.fr').pct, 0);
  assert.equal(ex.liste.find(l => l.email === 'joueur@example.fr').pct, 50);
  assert.equal(eq.marquer('autre@example.fr', 'equipe'), true);
  assert.equal(eq.marquer('inconnu@example.fr', 'equipe'), false);
  assert.equal(eq.marquer('autre@example.fr', 'x'), false);
  ex = eq.exporter();
  assert.deepEqual([ex.inscrits, ex.equipe, ex.hors_equipe.participants], [5, 4, 1]);
  // Une inscription publique « équipe » sur une adresse déjà inscrite ne change rien : sinon n'importe qui
  // connaissant l'adresse d'un joueur pourrait l'écarter du tirage. Seul marquer() (admin) la change.
  assert.equal(eq.participer('joueur@example.fr', now, { equipe: true }), 'deja');
  assert.equal(eq.list().find(l => l.email === 'joueur@example.fr').source, 'public');
  assert.equal(eq.exporter().hors_equipe.inscrits, 1);
  // Ancienne inscription sans champ source : déduite de l'adresse.
  const sans = path.join(tmp, 'sans-source.json');
  fs.writeFileSync(sans, JSON.stringify({ participants: {
    'louisvannob1+kyran@gmail.com': { date: '2026-12-02T08:00:00.000Z', consentement: 'x', cases: [], partages: [], essais: {} },
    'vrai@example.fr': { date: '2026-12-02T08:00:00.000Z', consentement: 'x', cases: [], partages: [], essais: {} }
  } }));
  assert.deepEqual(createAventStore({ file: sans }).list().map(l => [l.email, l.source]),
    [['louisvannob1+kyran@gmail.com', 'equipe'], ['vrai@example.fr', 'public']]);

  assert.equal(again.purge(AVENT_CONCOURS.effacement - 1), 0);
  assert.equal(again.purge(AVENT_CONCOURS.effacement), 1);
  assert.equal(again.list().length, 0);
});

before(async () => {
  await new Promise((resolve, reject) => {
    child = spawn(process.execPath, [SERVER], {
      env: {
        PATH: process.env.PATH, PORT, ADMIN_SECRET: ADMIN, AVENT_CHANCES_FILE: FILE, AVENT_STATS_FILE: path.join(tmp, 'stats.json'), AVENT_HORLOGE: HORLOGE,
        INSCRIPTIONS_FILE: path.join(tmp, 'inscriptions.json'), REVIEW_REQUESTS_FILE: path.join(tmp, 'avis.json'),
        INCIDENTS_FILE: path.join(tmp, 'incidents.json'), STRIPE_EVENTS_FILE: path.join(tmp, 'events.json')
      },
      stdio: ['ignore', 'pipe', 'pipe']
    });
    const collect = d => { logs += String(d); if (logs.includes('actif sur port')) resolve(); };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    child.on('error', reject);
    child.on('exit', code => reject(new Error(`serveur arrêté (${code}) : ${logs}`)));
  });
});

after(() => {
  if (child) child.kill();
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('API : origine, accord, piège, chances, partage, export et effacement admin', async () => {
  assert.equal((await post('/api/avent/participer', { email: 'a@example.fr', consentement: true }, { Origin: 'https://autre.fr' })).status, 403);
  assert.equal((await post('/api/avent/participer', { email: 'a@example.fr' })).status, 400);
  assert.equal((await post('/api/avent/participer', { email: 'pas-une-adresse', consentement: true })).status, 400);
  const piege = await post('/api/avent/participer', { email: 'robot@example.fr', consentement: true, site_web: 'x' });
  assert.equal(piege.status, 200);

  const r1 = await post('/api/avent/participer', { email: ' A@Example.fr ', consentement: true });
  assert.equal(r1.status, 201);
  assert.equal((await r1.json()).chances, 0);
  assert.equal((await post('/api/avent/participer', { email: 'a@example.fr', consentement: true })).status, 200);

  assert.equal((await post('/api/avent/chance', { email: 'inconnu@example.fr', jour: 1, choix: REPONSES[1] })).status, 404);
  assert.equal((await post('/api/avent/chance', { email: 'a@example.fr', jour: 4, choix: REPONSES[4] })).status, 400);
  const passee = await post('/api/avent/chance', { email: 'a@example.fr', jour: 1, choix: REPONSES[1] });
  assert.equal(passee.status, 400, 'case passée fermée');
  assert.match((await passee.json()).error, /jour même/);
  let c = await (await post('/api/avent/chance', { email: 'a@example.fr', jour: 3, choix: REPONSES[3] })).json();
  assert.deepEqual([c.resultat, c.chances, c.cases], ['ok', 1, [3]]);
  c = await (await post('/api/avent/chance', { email: 'a@example.fr', jour: 3, choix: REPONSES[3] })).json();
  assert.equal(c.resultat, 'deja');

  // Story : réseau et pseudo obligatoires, chance après vérification.
  assert.equal((await post('/api/avent/partage', { email: 'a@example.fr' })).status, 400);
  assert.equal((await post('/api/avent/partage', { email: 'a@example.fr', reseau: 'facebook', pseudo: 'abc' })).status, 400);
  assert.equal((await post('/api/avent/partage', { email: 'a@example.fr', reseau: 'instagram', pseudo: 'a b' })).status, 400);
  assert.equal((await post('/api/avent/partage', { email: 'inconnu@example.fr', reseau: 'instagram', pseudo: 'abc' })).status, 404);
  c = await (await post('/api/avent/partage', { email: 'a@example.fr', reseau: 'Instagram', pseudo: '@Joueur.A' })).json();
  assert.deepEqual([c.resultat, c.chances, c.enVerification, c.partageAujourdhui], ['ok', 1, 1, true]);
  c = await (await post('/api/avent/partage', { email: 'a@example.fr', reseau: 'tiktok', pseudo: 'joueur.a' })).json();
  assert.deepEqual([c.resultat, c.chances, c.enVerification], ['deja', 1, 1]);

  const auth = { Authorization: `Bearer ${ADMIN}` };
  assert.equal((await fetch(BASE + '/api/avent/a-verifier')).status, 401);
  const attente = await (await fetch(BASE + '/api/avent/a-verifier', { headers: auth })).json();
  assert.deepEqual(attente.liste.map(a => [a.email, a.pseudo, a.reseau, a.jour]), [['a@example.fr', 'joueur.a', 'instagram', '2026-12-03']]);
  assert.equal((await post('/api/avent/verifier', { email: 'a@example.fr', jour: '2026-12-03', ok: true })).status, 401);
  assert.equal((await post('/api/avent/verifier', { email: 'a@example.fr', jour: '3', ok: true }, auth)).status, 400);
  assert.equal((await post('/api/avent/verifier', { email: 'a@example.fr', jour: '2026-12-03', ok: 'oui' }, auth)).status, 400);
  assert.equal((await post('/api/avent/verifier', { email: 'a@example.fr', jour: '2026-12-02', ok: true }, auth)).status, 404);
  const v = await (await post('/api/avent/verifier', { email: 'a@example.fr', jour: '2026-12-03', ok: true }, auth)).json();
  assert.deepEqual([v.statut, v.chances, v.enVerification], ['validee', 2, 0]);

  assert.equal((await fetch(BASE + '/api/avent/chances')).status, 401);
  const liste = await (await fetch(BASE + '/api/avent/chances', { headers: auth })).json();
  assert.deepEqual([liste.participants, liste.totalChances, liste.chances, liste.lots], [1, 2, 2, 1]);
  assert.deepEqual([liste.liste[0].email, liste.liste[0].chances, liste.liste[0].pct], ['a@example.fr', 2, 100]);
  const saved = JSON.parse(fs.readFileSync(FILE, 'utf8')).participants['a@example.fr'];
  assert.match(saved.consentement, /règlement/);
  assert.equal(saved.cases.length, 1);
  assert.deepEqual(saved.pseudos, { instagram: 'joueur.a', tiktok: 'joueur.a' });

  // Marque admin (t152) : rien n'est effacé, la ligne passe hors du total public.
  const auth2 = { Authorization: `Bearer ${ADMIN}` };
  assert.equal((await post('/api/avent/marquer', { email: 'a@example.fr', source: 'equipe' })).status, 401);
  assert.equal((await post('/api/avent/marquer', { email: 'a@example.fr', source: 'x' }, auth2)).status, 400);
  assert.equal((await post('/api/avent/marquer', { email: 'zz@example.fr', source: 'equipe' }, auth2)).status, 404);
  assert.equal((await post('/api/avent/marquer', { email: 'a@example.fr', source: 'equipe' }, auth2)).status, 200);
  const marque = await (await fetch(BASE + '/api/avent/chances', { headers: auth2 })).json();
  assert.deepEqual([marque.inscrits, marque.equipe, marque.hors_equipe.inscrits, marque.liste[0].source], [1, 1, 0, 'equipe']);
  assert.equal((await post('/api/avent/stat', { type: 'vue', source: 'equipe' })).status, 200);
  assert.equal((await post('/api/avent/stat', { type: 'vue' })).status, 200);
  const st = (await (await fetch(BASE + '/api/avent/stats', { headers: auth2 })).json()).jours.at(-1);
  assert.deepEqual([st.vues, st.vues_equipe], [1, 1]);

  const eff = await post('/api/avent/effacer', { email: 'a@example.fr' }, { Authorization: `Bearer ${ADMIN}` });
  assert.deepEqual(await eff.json(), { efface: true });
  assert.equal(JSON.parse(fs.readFileSync(FILE, 'utf8')).participants['a@example.fr'], undefined);
});

test('provenance (p45) : utm gardés à l\'inscription, jamais écrasés ensuite', () => {
  const s = createAventStore({ file: path.join(tmp, 'utm.json') });
  const now = Date.parse(HORLOGE);
  s.participer('u@example.fr', now, { utm: { utm_source: 'instagram', utm_medium: 'story' } });
  s.participer('u@example.fr', now, { utm: { utm_source: 'autre' } });
  s.participer('v@example.fr', now);
  const lignes = Object.fromEntries(s.list().map(l => [l.email, l.utm]));
  assert.deepEqual(lignes['u@example.fr'], { utm_source: 'instagram', utm_medium: 'story' });
  assert.deepEqual(lignes['v@example.fr'], {});
});
