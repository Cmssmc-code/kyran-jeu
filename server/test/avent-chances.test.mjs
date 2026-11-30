// Concours de Noël de l'Avent : 1 chance par case réussie (réponse vérifiée par le serveur, 2 essais),
// rattrapage des cases passées, partage 1 fois par jour, export et effacement admin, réponses identiques
// à celles de la page (dojo/avent-defis.js).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createAventStore, REPONSES, AVENT_CONCOURS, derniereCaseOuverte, dateParis } from '../avent-chances.js';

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
});

test('fichier : 1 chance par case, 2 essais, rattrapage, partage par jour, relecture, purge', async () => {
  const file = path.join(tmp, 'unit.json');
  const s = createAventStore({ file });
  const now = Date.parse(HORLOGE);
  assert.equal(s.chance('x@example.fr', 1, REPONSES[1], now), 'inconnu');
  assert.equal(s.participer('x@example.fr', now), 'created');
  assert.equal(s.participer('x@example.fr', now), 'deja');
  assert.equal(s.chance('x@example.fr', 4, REPONSES[4], now), 'ferme');
  assert.equal(s.chance('x@example.fr', 1, REPONSES[1] + 1, now), 'faux');
  assert.equal(s.chance('x@example.fr', 1, REPONSES[1], now), 'ok');
  assert.equal(s.chance('x@example.fr', 1, REPONSES[1], now), 'deja');
  assert.equal(s.chance('x@example.fr', 2, 9, now), 'faux');
  assert.equal(s.chance('x@example.fr', 2, 9, now), 'faux');
  assert.equal(s.chance('x@example.fr', 2, REPONSES[2], now), 'epuise');
  assert.equal(s.partage('x@example.fr', now), 'ok');
  assert.equal(s.partage('x@example.fr', now + 3600e3), 'deja');
  assert.equal(s.partage('x@example.fr', now + 86400e3), 'ok');
  await s.flush();
  const again = createAventStore({ file });
  assert.deepEqual(again.bilan('x@example.fr', now), { inscrit: true, chances: 3, cases: [1], partageAujourdhui: true });
  assert.equal(again.purge(AVENT_CONCOURS.effacement - 1), 0);
  assert.equal(again.purge(AVENT_CONCOURS.effacement), 1);
  assert.equal(again.list().length, 0);
});

before(async () => {
  await new Promise((resolve, reject) => {
    child = spawn(process.execPath, [SERVER], {
      env: {
        PATH: process.env.PATH, PORT, ADMIN_SECRET: ADMIN, AVENT_CHANCES_FILE: FILE, AVENT_HORLOGE: HORLOGE,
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
  let c = await (await post('/api/avent/chance', { email: 'a@example.fr', jour: 1, choix: REPONSES[1] })).json();
  assert.equal(c.resultat, 'ok');
  c = await (await post('/api/avent/chance', { email: 'a@example.fr', jour: 1, choix: REPONSES[1] })).json();
  assert.equal(c.resultat, 'deja');
  c = await (await post('/api/avent/chance', { email: 'a@example.fr', jour: 3, choix: REPONSES[3] })).json();
  assert.deepEqual([c.resultat, c.chances, c.cases], ['ok', 2, [1, 3]]);
  c = await (await post('/api/avent/partage', { email: 'a@example.fr' })).json();
  assert.deepEqual([c.resultat, c.chances, c.partageAujourdhui], ['ok', 3, true]);
  c = await (await post('/api/avent/partage', { email: 'a@example.fr' })).json();
  assert.deepEqual([c.resultat, c.chances], ['deja', 3]);

  assert.equal((await fetch(BASE + '/api/avent/chances')).status, 401);
  const liste = await (await fetch(BASE + '/api/avent/chances', { headers: { Authorization: `Bearer ${ADMIN}` } })).json();
  assert.deepEqual([liste.participants, liste.chances, liste.liste[0].email], [1, 3, 'a@example.fr']);
  const saved = JSON.parse(fs.readFileSync(FILE, 'utf8')).participants['a@example.fr'];
  assert.match(saved.consentement, /règlement/);
  assert.equal(saved.cases.length, 2);

  const eff = await post('/api/avent/effacer', { email: 'a@example.fr' }, { Authorization: `Bearer ${ADMIN}` });
  assert.deepEqual(await eff.json(), { efface: true });
  assert.equal(JSON.parse(fs.readFileSync(FILE, 'utf8')).participants['a@example.fr'], undefined);
});
