// Mode ombre (SHADOW_MAIL_TO) : mails détournés vers une seule adresse, aucune écriture externe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adresseOmbre } from '../ombre.js';
import { createMailer } from '../mailer.js';
import { createBrevoClient } from '../inscriptions.js';
import { VARIABLES_FICHIERS } from '../../cloudflare/etat.js';

function espionFetch() {
  const appels = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    appels.push({ url: String(url), corps: init?.body ? JSON.parse(init.body) : null });
    return new Response(JSON.stringify({ id: 'r1' }), { status: 200 });
  };
  return { appels, rendre: () => { globalThis.fetch = original; } };
}

test('adresseOmbre : vide sans variable ou si elle est invalide', () => {
  assert.equal(adresseOmbre({}), '');
  assert.equal(adresseOmbre({ SHADOW_MAIL_TO: '' }), '');
  assert.equal(adresseOmbre({ SHADOW_MAIL_TO: 'pas une adresse' }), '');
  assert.equal(adresseOmbre({ SHADOW_MAIL_TO: ' kyran.jeu@gmail.com ' }), 'kyran.jeu@gmail.com');
});

test('ombre : tout mail (client ou admin) part à la seule adresse, objet préfixé [OMBRE]', async () => {
  const f = espionFetch();
  try {
    const mailer = createMailer({ RESEND_API_KEY: 're_test', SHADOW_MAIL_TO: 'ombre@example.com' });
    assert.equal(mailer.ombre, 'ombre@example.com');
    await mailer.sendEmail({ to: ['client@example.com', 'admin@example.com'], subject: 'Commande', html: '<p>ok</p>', text: 'ok' });
    assert.equal(f.appels.length, 1);
    const { corps } = f.appels[0];
    assert.deepEqual(corps.to, ['ombre@example.com']);
    assert.equal(corps.subject, '[OMBRE] Commande');
    assert.match(corps.html, /client@example\.com, admin@example\.com/);
    assert.match(corps.html, /<p>ok<\/p>$/);
    assert.match(corps.text, /^Mode ombre : .*\n\nok$/);
  } finally {
    f.rendre();
  }
});

test('sans SHADOW_MAIL_TO : mail inchangé', async () => {
  const f = espionFetch();
  try {
    const mailer = createMailer({ RESEND_API_KEY: 're_test' });
    assert.equal(mailer.ombre, '');
    await mailer.sendEmail({ to: 'client@example.com', subject: 'Commande', html: '<p>ok</p>' });
    assert.deepEqual(f.appels[0].corps.to, ['client@example.com']);
    assert.equal(f.appels[0].corps.subject, 'Commande');
    assert.equal(f.appels[0].corps.html, '<p>ok</p>');
  } finally {
    f.rendre();
  }
});

test('ombre : Brevo ne reçoit aucun appel, le client répond quand même', async () => {
  const appels = [];
  const faux = async url => { appels.push(url); return new Response('{}', { status: 201 }); };
  const env = { BREVO_API_KEY: 'k', BREVO_LIST_ID: '3', SHADOW_MAIL_TO: 'ombre@example.com' };
  const brevo = createBrevoClient(env, faux);
  assert.equal(await brevo.addContact('a@example.com', 'test'), true);
  assert.equal(await brevo.removeContact('a@example.com'), true);
  assert.equal(appels.length, 0);
  const normal = createBrevoClient({ BREVO_API_KEY: 'k', BREVO_LIST_ID: '3' }, faux);
  await normal.addContact('a@example.com', 'test');
  assert.equal(appels.length, 1);
});

test('ombre : /api/commande ne crée aucune session Stripe, /health signale le mode', async () => {
  const { spawn } = await import('node:child_process');
  const http = await import('node:http');
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const serveur = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../server.js');
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'kyran-ombre-'));
  const fichiers = Object.fromEntries(Object.entries(VARIABLES_FICHIERS).map(([v, n]) => [v, path.join(dossier, n)]));
  let appelsStripe = 0;
  const fauxStripe = http.createServer((req, res) => {
    appelsStripe++;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ url: 'https://checkout.stripe.com/x' }));
  });
  await new Promise(r => fauxStripe.listen(39921, '127.0.0.1', r));
  let logs = '';
  const child = spawn(process.execPath, [serveur], {
    env: {
      PATH: process.env.PATH, PORT: '39920', ...fichiers, STRIPE_WEBHOOK_SECRET: 'whsec_ombre',
      STRIPE_SECRET_KEY: 'rk_test_faux', STRIPE_API_BASE: 'http://127.0.0.1:39921', SHADOW_MAIL_TO: 'ombre@example.com'
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  try {
    await new Promise((resolve, reject) => {
      const collect = d => { logs += String(d); if (logs.includes('actif sur port')) resolve(); };
      child.stdout.on('data', collect);
      child.stderr.on('data', collect);
      child.on('error', reject);
      setTimeout(() => reject(new Error('timeout démarrage serveur')), 5000);
    });
    const sante = await (await fetch('http://127.0.0.1:39920/health')).json();
    assert.equal(sante.ombre, true);
    const r = await fetch('http://127.0.0.1:39920/api/commande', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://kyran-jeu.fr' },
      body: JSON.stringify({ mode: 'livraison', quantite: 1 })
    });
    assert.equal(r.status, 503);
    assert.equal(appelsStripe, 0);
    await new Promise(r2 => setTimeout(r2, 100));
    assert.match(logs, /\[OMBRE\] aurait fait : Stripe création de session Checkout/);
  } finally {
    child.kill();
    fauxStripe.close();
    fs.rmSync(dossier, { recursive: true, force: true });
  }
});
