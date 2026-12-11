// Portage Cloudflare (cloudflare/) testé sous Node, sans wrangler : stockage du Durable Object découpé en
// morceaux, adaptateur Request ↔ (req, res), puis server.js servi de bout en bout par EtatKyran avec un
// faux ctx.storage (export / import protégés par ADMIN_SECRET compris).
import test from 'node:test';
import assert from 'node:assert/strict';
import { stockageMemoire } from '../storage.js';
import { chargerFichiers, creerEnregistreur, decouper, TAILLE_MORCEAU } from '../../cloudflare/stockage-do.js';
import { servir } from '../../cloudflare/adaptateur.js';
import { EtatKyran, preparerEnvironnement, VARIABLES_FICHIERS } from '../../cloudflare/etat.js';

const LIMITE_VALEUR = 128 * 1024;

// Faux ctx.storage (API asynchrone des Durable Objects), qui refuse toute valeur de 128 Ko ou plus.
function fauxStorage() {
  const donnees = new Map();
  let alarme = null;
  const verifier = (cle, valeur) => {
    const taille = Buffer.byteLength(typeof valeur === 'string' ? valeur : JSON.stringify(valeur));
    assert.ok(taille < LIMITE_VALEUR, `valeur trop grosse pour ${cle} : ${taille} octets`);
  };
  return {
    donnees,
    async list({ prefix = '' } = {}) {
      return new Map([...donnees].filter(([k]) => k.startsWith(prefix)).sort(([a], [b]) => (a < b ? -1 : 1)));
    },
    async get(cles) {
      if (Array.isArray(cles)) {
        assert.ok(cles.length <= 128);
        return new Map(cles.filter(k => donnees.has(k)).map(k => [k, donnees.get(k)]));
      }
      return donnees.get(cles);
    },
    async put(cle, valeur) {
      if (typeof cle === 'object') {
        assert.ok(Object.keys(cle).length <= 128);
        for (const [k, v] of Object.entries(cle)) {
          verifier(k, v);
          donnees.set(k, v);
        }
        return;
      }
      verifier(cle, valeur);
      donnees.set(cle, valeur);
    },
    async delete(cles) {
      for (const k of Array.isArray(cles) ? cles : [cles]) donnees.delete(k);
    },
    async getAlarm() {
      return alarme;
    },
    async setAlarm(t) {
      alarme = t;
    }
  };
}

test('stockage du Durable Object : gros fichier découpé sous 128 Ko par clé, relu à l’identique', async () => {
  const storage = fauxStorage();
  const versions = {};
  const enregistrer = creerEnregistreur(storage, versions);
  const memoire = stockageMemoire({ surEcriture: enregistrer });
  // Caractères hors ASCII : jusqu'à 2 octets par caractère une fois sérialisé.
  const gros = JSON.stringify({ incidents: Array.from({ length: 4000 }, (_, i) => ({ i, message: `Erreur « é » n°${i} ` + 'x'.repeat(60) })) });
  assert.ok(gros.length > 3 * TAILLE_MORCEAU);
  memoire.ecrireSync('/kyran-donnees/incidents.json', gros);
  await memoire.ecrire('/kyran-donnees/avent-stats.json', '{"jours":{}}');
  await enregistrer('vide.json', '');
  await new Promise(r => setTimeout(r, 0));
  const relu = await chargerFichiers(storage);
  assert.equal(relu.textes['incidents.json'], gros);
  assert.equal(relu.textes['avent-stats.json'], '{"jours":{}}');
  assert.equal(relu.textes['vide.json'], '');
  assert.equal(relu.versions['incidents.json'].parts, decouper(gros).length);

  // Réécriture plus courte : les morceaux de l'ancienne version disparaissent.
  memoire.ecrireSync('/x/incidents.json', '{"incidents":[]}');
  await new Promise(r => setTimeout(r, 0));
  const morceaux = [...storage.donnees.keys()].filter(k => k.startsWith('morceau:incidents.json:'));
  assert.deepEqual(morceaux, ['morceau:incidents.json:2:0']);
  assert.equal((await chargerFichiers(storage)).textes['incidents.json'], '{"incidents":[]}');
});

test('stockage du Durable Object : un morceau manquant est une erreur, jamais un fichier tronqué', async () => {
  const storage = fauxStorage();
  await creerEnregistreur(storage)('a.json', 'y'.repeat(TAILLE_MORCEAU + 10));
  storage.donnees.delete('morceau:a.json:1:1');
  await assert.rejects(chargerFichiers(storage), /morceau manquant/);
});

test('adaptateur : corps lu par req.on(data/end), en-têtes, statut et IP du client', async () => {
  let vu = null;
  const handler = (req, res) => {
    const morceaux = [];
    req.on('data', c => morceaux.push(c));
    req.on('end', () => {
      vu = { method: req.method, url: req.url, ip: req.headers['x-forwarded-for'], socket: req.socket.remoteAddress, type: req.headers['content-type'] };
      res.setHeader('X-Test', 'oui');
      res.writeHead(201, { 'Content-Type': 'application/json', Connection: 'keep-alive' });
      res.end(JSON.stringify({ recu: Buffer.concat(morceaux).toString('utf8') }));
    });
  };
  const reponse = await servir(handler, new Request('https://exemple.workers.dev/api/x?a=1', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain', 'X-Forwarded-For': '6.6.6.6', 'CF-Connecting-IP': '203.0.113.7' },
    body: 'bonjour é'
  }));
  assert.equal(reponse.status, 201);
  assert.equal(reponse.headers.get('x-test'), 'oui');
  assert.equal(reponse.headers.get('connection'), null);
  assert.deepEqual(await reponse.json(), { recu: 'bonjour é' });
  assert.deepEqual(vu, { method: 'POST', url: '/api/x?a=1', ip: '203.0.113.7', socket: '203.0.113.7', type: 'text/plain' });
});

test('adaptateur : 204 et HEAD sans corps, erreur du gestionnaire → 500', async () => {
  const r204 = await servir((req, res) => { res.writeHead(204); res.end(); }, new Request('https://e.dev/', { method: 'OPTIONS' }));
  assert.equal(r204.status, 204);
  assert.equal(r204.body, null);
  const rHead = await servir((req, res) => res.end('texte'), new Request('https://e.dev/', { method: 'HEAD' }));
  assert.equal(rHead.status, 200);
  assert.equal(await rHead.text(), '');
  const r500 = await servir(() => { throw new Error('boum'); }, new Request('https://e.dev/'));
  assert.equal(r500.status, 500);
  const r500b = await servir(async () => { throw new Error('boum'); }, new Request('https://e.dev/'));
  assert.equal(r500b.status, 500);
});

test('adaptateur : flux SSE envoyé au fil des écritures, close émis à la déconnexion du client', async () => {
  let fermetures = 0;
  let resFlux = null;
  const handler = (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    res.write('retry: 3000\n\n');
    resFlux = res;
    req.on('close', () => { fermetures += 1; });
  };
  const reponse = await servir(handler, new Request('https://e.dev/salle/flux?billet=x'));
  assert.equal(reponse.headers.get('content-type'), 'text/event-stream');
  const lecteur = reponse.body.getReader();
  const decodeur = new TextDecoder();
  assert.equal(decodeur.decode((await lecteur.read()).value), 'retry: 3000\n\n');
  resFlux.write('data: {"n":1}\n\n');
  assert.equal(decodeur.decode((await lecteur.read()).value), 'data: {"n":1}\n\n');
  await lecteur.cancel();
  assert.equal(fermetures, 1);
  assert.equal(resFlux.write('data: perdu\n\n'), false); // écriture après fermeture : ignorée sans erreur
});

test('environnement : variables texte recopiées, chemins des six fichiers sous DATA_DIR', () => {
  const cible = preparerEnvironnement({ ADMIN_SECRET: 's', KYRAN_ETAT: { objet: true }, DATA_DIR: '/virtuel/' }, {});
  assert.equal(cible.ADMIN_SECRET, 's');
  assert.equal(cible.KYRAN_ETAT, undefined);
  assert.equal(cible.KYRAN_RUNTIME, 'cloudflare');
  assert.equal(cible.INCIDENTS_FILE, '/virtuel/incidents.json');
  assert.equal(Object.keys(VARIABLES_FICHIERS).length, 6);
});

test('Durable Object : server.js servi de bout en bout, export / import protégés, écritures recopiées', async () => {
  const ADMIN = 'a'.repeat(40);
  const storage = fauxStorage();
  // Données déjà présentes dans le Durable Object (comme après un import précédent).
  await creerEnregistreur(storage)('avent-stats.json', '{"jours":{"2026-12-10":{"vues":3}}}');
  const etat = new EtatKyran({ storage }, { ADMIN_SECRET: ADMIN, NODE_ENV: 'test', MULTI_ACTIF: '0' });
  await etat.demarrer();
  assert.ok(await storage.getAlarm(), 'alarme de la file des avis posée');
  const appel = (chemin, init = {}) => etat.fetch(new Request(`https://kyran-webhook.exemple.workers.dev${chemin}`, {
    ...init,
    headers: { 'CF-Connecting-IP': '198.51.100.4', ...(init.headers || {}) }
  }));
  const auth = { Authorization: `Bearer ${ADMIN}` };

  const sante = await appel('/health');
  assert.equal(sante.status, 200);
  const corpsSante = await sante.json();
  assert.equal(corpsSante.status, 'ok');
  assert.equal(corpsSante.adminEnabled, true);
  assert.equal(corpsSante.emailTransport, 'none'); // ni RESEND_API_KEY ni SMTP sous Cloudflare

  assert.equal((await appel('/admin/export')).status, 401);
  assert.equal((await appel('/admin/export', { headers: { Authorization: 'Bearer faux' } })).status, 401);
  const salle = await appel('/salle/statut');
  assert.equal(salle.status, 503);

  const exporte = await (await appel('/admin/export', { headers: auth })).json();
  assert.deepEqual(Object.keys(exporte.fichiers).sort(), Object.values(VARIABLES_FICHIERS).sort());
  assert.equal(exporte.fichiers['avent-stats.json'], '{"jours":{"2026-12-10":{"vues":3}}}');
  assert.equal(exporte.fichiers['inscriptions.json'], null);

  // Import : JSON invalide ou nom inconnu refusés sans rien écrire.
  const refus = await appel('/admin/import', { method: 'POST', headers: auth, body: JSON.stringify({ fichiers: { 'incidents.json': '{pas du json' } }) });
  assert.equal(refus.status, 400);
  const inconnu = await appel('/admin/import', { method: 'POST', headers: auth, body: JSON.stringify({ fichiers: { '../secret.json': '{}' } }) });
  assert.equal(inconnu.status, 400);
  assert.equal((await appel('/admin/import', { method: 'POST', body: '{}' })).status, 401);

  const inscriptions = JSON.stringify({ entries: [] });
  const stats = JSON.stringify({ jours: { '2026-12-11': { vues: 9 } } });
  const ok = await appel('/admin/import', { method: 'POST', headers: auth, body: JSON.stringify({ fichiers: { 'inscriptions.json': inscriptions, 'avent-stats.json': stats, 'incidents.json': null } }) });
  assert.equal(ok.status, 200);
  assert.deepEqual((await ok.json()).importe.map(f => f.nom), ['inscriptions.json', 'avent-stats.json']);
  await new Promise(r => setTimeout(r, 0));
  const relu = await chargerFichiers(storage);
  assert.equal(relu.textes['inscriptions.json'], inscriptions);
  assert.equal(relu.textes['avent-stats.json'], stats);
  const apres = await (await appel('/admin/export', { headers: auth })).json();
  assert.equal(apres.fichiers['avent-stats.json'], stats);

  // Alarme : un passage de la file (vide) puis la suivante reprogrammée.
  const avant = await storage.getAlarm();
  await etat.alarm();
  assert.ok((await storage.getAlarm()) >= avant);

  assert.equal((await appel('/inconnu')).status, 404);
});
