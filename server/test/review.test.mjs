// Suivi après achat : série de 5 mails (J+7, 1 mois, 3 mois, 6 mois, 1 an), file persistante,
// reprise des anciennes demandes J+10, point de départ donné par la logistique, désinscription.
// Événements Stripe simulés, aucun paiement ni envoi réel.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createReviewQueue, unsubscribeToken, parseDay, DAY_MS, FOLLOW_UP_DAYS, MAX_ATTEMPTS } from '../reviewRequests.js';
import { renderFollowUpEmail, REVIEW_LINKS, FOLLOW_UP_LINKS } from '../templates.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SERVER = path.resolve(__dirname, '../server.js');
const WHSEC = 'whsec_test_review';
const ADMIN = 'a'.repeat(40);
const PORT = '39892';
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kyran-avis-'));
const D = DAY_MS;

test('file : 5 mails à J+7, 30, 90, 180, 365 après paiement + 3 jours, puis données effacées', () => {
  const file = path.join(tmp, 'unit.json');
  const q = createReviewQueue({ file, secret: 's' });
  const t0 = 1_000_000;
  assert.equal(q.schedule('cs_1', { email: 'a@example.com', name: 'Ana Lopez', quantity: 3 }, t0), true);
  assert.equal(q.schedule('cs_1', { email: 'a@example.com' }, t0), false, 'pas deux fois');
  for (const [i, days] of FOLLOW_UP_DAYS.entries()) {
    const at = t0 + (3 + days) * D;
    // Redémarrage entre deux étapes : la file est relue depuis le fichier.
    const q2 = createReviewQueue({ file, secret: 's' });
    assert.deepEqual(q2.due(at - 1), [], `étape ${i + 1} pas avant l'heure`);
    const [item] = q2.due(at);
    assert.equal(item.step, i);
    assert.equal(item.quantity, 3);
    assert.equal(item.email, 'a@example.com');
    q2.markSent('cs_1', at);
  }
  const q3 = createReviewQueue({ file, secret: 's' });
  assert.equal(q3.statusOf('cs_1'), 'done');
  assert.doesNotMatch(fs.readFileSync(file, 'utf8'), /a@example\.com|Ana/);
  assert.deepEqual(q3.summary().envoyes, { j7: 1, mois1: 1, mois3: 1, mois6: 1, an1: 1 });
  assert.equal(q3.schedule('cs_1', { email: 'a@example.com' }), false, 'relance Stripe après la série');
});

test('file : reprise des demandes J+10 de l’ancienne version', () => {
  const file = path.join(tmp, 'legacy.json');
  const dueAt = 50 * D;
  fs.writeFileSync(file, JSON.stringify({
    orders: {
      cs_old: { status: 'pending', email: 'old@example.com', name: 'Pierre', dueAt, attempts: 0 },
      cs_sent: { status: 'sent', at: 10 * D }
    },
    unsubscribed: {}
  }));
  const q = createReviewQueue({ file, secret: 's' });
  assert.equal(q.migrated, 1);
  // Paiement = échéance - 10 j ; mail 1 à paiement + 3 + 7 : même jour qu'avant.
  assert.deepEqual(q.due(dueAt - 1), []);
  const [item] = q.due(dueAt);
  assert.equal(item.step, 0);
  assert.equal(item.quantity, 1);
  assert.equal(q.statusOf('cs_sent'), 'sent');
  assert.equal(createReviewQueue({ file, secret: 's' }).migrated, 0, 'une seule fois');
});

test('file : date de livraison ou de retrait, et mise en attente', () => {
  const q = createReviewQueue({ secret: 's' });
  q.schedule('cs_p', { email: 'P@Example.com', name: 'Pierre' }, 0);
  assert.equal(q.setStart({ email: 'p@example.com', hold: true }), 1);
  assert.deepEqual(q.due(1000 * D), [], 'rien en attente');
  assert.equal(q.summary().commandes[0].enAttente, true);
  const retrait = parseDay('2026-12-10');
  assert.equal(q.setStart({ orderId: 'cs_p', startAt: retrait }), 1);
  assert.deepEqual(q.due(retrait + 7 * D - 1), []);
  assert.equal(q.due(retrait + 7 * D).length, 1);
  assert.equal(q.setStart({ orderId: 'cs_inconnu', startAt: retrait }), 0);
  assert.equal(parseDay('2026-02-30'), null);
  assert.equal(parseDay('10/12/2026'), null);
  assert.doesNotMatch(JSON.stringify(q.summary()), /example\.com/);
});

test('file : échecs répétés puis abandon', () => {
  const q = createReviewQueue({ secret: 's', dayMs: 0 });
  q.schedule('cs_f', { email: 'f@example.com' }, 0);
  for (let i = 1; i < MAX_ATTEMPTS; i++) assert.equal(q.markFailed('cs_f', i), 'retry');
  assert.equal(q.markFailed('cs_f', 99), 'failed');
  assert.equal(q.statusOf('cs_f'), 'failed');
});

test('file : la désinscription arrête toute la série de cette adresse', () => {
  const q = createReviewQueue({ secret: 's', dayMs: 0 });
  q.schedule('cs_u', { email: 'U@Example.com' }, 0);
  q.markSent('cs_u', 0);
  assert.equal(q.unsubscribe('court'), false);
  assert.equal(q.unsubscribe(unsubscribeToken('s', 'u@example.com')), true);
  assert.deepEqual(q.due(1), []);
  assert.equal(q.statusOf('cs_u'), null);
  assert.equal(q.schedule('cs_u2', { email: 'u@example.com' }, 0), false);
  assert.equal(q.summary().desinscriptions, 1);
});

test('mails : 5 objets, liens hypertextes, désinscription, données échappées', () => {
  const unsub = 'https://x.test/avis/desinscription?t=abc';
  const subjects = new Set();
  for (let step = 0; step < 5; step++) {
    const { subject, html, text } = renderFollowUpEmail({ step, customerName: '<b>Zoé</b> Martin', quantity: 1, unsubscribeUrl: unsub });
    subjects.add(subject);
    assert.match(subject, /jeu KYRAN/);
    assert.ok(html.includes(unsub) && text.includes(unsub));
    assert.match(html, />Se désinscrire en un clic</);
    assert.match(html, /Corentin, créateur du jeu KYRAN/);
    assert.match(html, /<a href="https:\/\/kyran-jeu\.fr/);
    assert.doesNotMatch(html, /<b>Zoé/);
    assert.doesNotMatch(html + text, /gratuit|promo|prix|déçu|souci|\b0[67](\s?\d\d){4}/i);
    if (step >= 2) assert.match(text, /plis et de paris inspiré du tarot africain/, 'rappel du jeu');
  }
  assert.equal(subjects.size, 5);
  const m2 = renderFollowUpEmail({ step: 1, customerName: 'Léa' }).html;
  assert.ok(m2.includes(REVIEW_LINKS.amazon) && m2.includes(REVIEW_LINKS.bgg));
  const m1 = renderFollowUpEmail({ step: 0, customerName: 'Léa', quantity: 3 });
  assert.match(m1.text, /Bonjour Léa,/);
  assert.match(m1.text, /les 3 boîtes ont fait des heureux/);
  for (const href of [FOLLOW_UP_LINKS.videoRegles, FOLLOW_UP_LINKS.regles, FOLLOW_UP_LINKS.initiation]) assert.ok(m1.html.includes(`href="${href}"`));
  assert.doesNotMatch(renderFollowUpEmail({ step: 0 }).text, /boîtes/);
  assert.doesNotMatch(renderFollowUpEmail({ step: 3, quantity: 1 }).text, /offert/);
  assert.match(renderFollowUpEmail({ step: 3, quantity: 2 }).text, /offert/);
});

// --- Serveur complet : commande payée → 5 mails, une seule fois chacun ---
let child;
let logs = '';
before(() => new Promise((resolve, reject) => {
  child = spawn(process.execPath, [SERVER], {
    env: {
      PATH: process.env.PATH, PORT, STRIPE_WEBHOOK_SECRET: WHSEC, ADMIN_NOTIFICATION_EMAILS: 'admin@kyran-jeu.fr',
      REVIEW_REQUESTS_FILE: path.join(tmp, 'server.json'), REVIEW_DAY_MS: '4', REVIEW_TICK_MS: '40', ADMIN_SECRET: ADMIN
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  const collect = d => { logs += String(d); if (logs.includes('actif sur port')) resolve(); };
  child.stdout.on('data', collect);
  child.stderr.on('data', collect);
  child.on('error', reject);
  setTimeout(() => reject(new Error('timeout démarrage serveur')), 5000);
}));
after(() => { child.kill(); fs.rmSync(tmp, { recursive: true, force: true }); });

function send(event) {
  const body = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000);
  const sig = crypto.createHmac('sha256', WHSEC).update(`${ts}.${body}`).digest('hex');
  return fetch(BASE + '/webhook', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Stripe-Signature': `t=${ts},v1=${sig}` }, body });
}
const count = re => (logs.match(re) || []).length;
const wait = ms => new Promise(r => setTimeout(r, ms));

test('serveur : les 5 mails partent une seule fois chacun', async () => {
  const session = { id: 'cs_test_avis', payment_status: 'paid', amount_total: 1298, amount_subtotal: 999, customer_details: { email: 'avis@example.com', name: 'Léa Test' } };
  assert.equal((await send({ id: 'evt_avis_1', type: 'checkout.session.completed', data: { object: session } })).status, 200);
  // Même commande par un autre événement (paiement différé confirmé) : pas de seconde série.
  assert.equal((await send({ id: 'evt_avis_2', type: 'checkout.session.async_payment_succeeded', data: { object: session } })).status, 200);
  const end = Date.now() + 10000;
  while (!logs.includes('Mail de suivi 5/5 envoyé (commande cs_test_avis)') && Date.now() < end) await wait(50);
  await wait(300);
  assert.equal(count(/Suivi après achat programmé pour la commande cs_test_avis\./g), 1);
  for (let n = 1; n <= 5; n++) {
    assert.equal(logs.split(`Mail de suivi ${n}/5 envoyé (commande cs_test_avis)`).length - 1, 1, `mail ${n}`);
  }
});

test('serveur : route d’administration du suivi (compteurs, attente, date)', async () => {
  assert.equal((await fetch(BASE + '/api/suivi')).status, 401);
  const auth = { Authorization: `Bearer ${ADMIN}`, 'Content-Type': 'application/json' };
  const session = { id: 'cs_test_attente001', payment_status: 'paid', amount_total: 1298, amount_subtotal: 999, customer_details: { email: 'pierre@example.com', name: 'Pierre R' } };
  assert.equal((await send({ id: 'evt_attente', type: 'checkout.session.completed', data: { object: session } })).status, 200);
  const hold = await fetch(BASE + '/api/suivi', { method: 'POST', headers: auth, body: JSON.stringify({ email: 'pierre@example.com', attente: true }) });
  assert.deepEqual(await hold.json(), { ok: true, commandes: 1 });
  const bad = await fetch(BASE + '/api/suivi', { method: 'POST', headers: auth, body: JSON.stringify({ session: 'cs_test_attente001', date: '12/2026' }) });
  assert.equal(bad.status, 400);
  // (Le blocage des envois en attente est vérifié par le test unitaire de la file : ici l'échéance
  // de test, 40 ms, est trop courte pour garantir que la mise en attente arrive avant.)
  const resume = await (await fetch(BASE + '/api/suivi', { headers: auth })).json();
  assert.ok(resume.envoyes.j7 >= 1);
  assert.equal(resume.commandes.find(c => c.id === 'cs_test_attente001').enAttente, true);
  assert.doesNotMatch(JSON.stringify(resume), /@/);
  const date = await fetch(BASE + '/api/suivi', { method: 'POST', headers: auth, body: JSON.stringify({ session: 'cs_test_attente001', date: '2026-12-10' }) });
  assert.equal(date.status, 200);
  const apres = await (await fetch(BASE + '/api/suivi', { headers: auth })).json();
  assert.equal(apres.commandes.find(c => c.id === 'cs_test_attente001').enAttente, false);
});

test('serveur : désinscription par formulaire (GET sans effet, POST effectif)', async () => {
  const bad = await fetch(BASE + '/avis/desinscription?t=xx');
  assert.equal(bad.status, 400);
  const token = 'A'.repeat(32);
  const page = await fetch(`${BASE}/avis/desinscription?t=${token}`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /method="post"/);
  assert.doesNotMatch(logs, /Désinscription du suivi/);
  const r = await fetch(BASE + '/avis/desinscription', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: `t=${token}` });
  assert.equal(r.status, 200);
  assert.match(await r.text(), /plus les mails de suivi/);
});

test('serveur : vente sur place sans adresse acceptée, suivi programmé', async () => {
  const session = {
    id: 'cs_test_a1SurPlace0001', payment_status: 'paid', amount_total: 1998, amount_subtotal: 1998,
    total_details: { amount_shipping: 0 }, metadata: { canal: 'sur-place' },
    customer_details: { email: 'festival@example.com', name: null }
  };
  const avant = await (await fetch(BASE + '/api/sur-place?session=cs_test_a1SurPlace0001')).json();
  assert.deepEqual(avant, { paye: false });
  assert.equal((await fetch(BASE + '/api/sur-place?session=x')).status, 400);
  const r = await send({ id: 'evt_sur_place', type: 'checkout.session.completed', data: { object: session } });
  assert.equal(r.status, 200);
  const end = Date.now() + 3000;
  while (!logs.includes('programmé pour la commande cs_test_a1SurPlace0001') && Date.now() < end) await wait(50);
  assert.equal(count(/Suivi après achat programmé pour la commande cs_test_a1SurPlace0001/g), 1);
  assert.doesNotMatch(logs, /Erreur notification admin commande/);
  const apres = await (await fetch(BASE + '/api/sur-place?session=cs_test_a1SurPlace0001')).json();
  assert.deepEqual(apres, { paye: true, quantite: 2 });
});
