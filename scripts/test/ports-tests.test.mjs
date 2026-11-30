// Les fichiers de server/test et worker/test tournent en parallèle (« npm run test:security ») :
// deux fichiers qui écoutent sur le même port local se gênent et l'un échoue au hasard
// (inscription contre salle-routes le 22/11 ; commande contre salle-routes, « démarrage trop long »
// sur main le 29/11). Chaque port fixe 39xxx ne doit apparaître que dans un seul fichier.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dossiers = ['server/test', 'worker/test'];

test('ports locaux des tests serveur : un port fixe par fichier, jamais partagé', () => {
  const parPort = new Map();
  for (const d of dossiers) {
    const abs = path.join(racine, d);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs).filter(n => n.endsWith('.mjs'))) {
      const texte = fs.readFileSync(path.join(abs, f), 'utf8');
      for (const m of texte.matchAll(/\b(39\d{3})\b/g)) {
        const fichiers = parPort.get(m[1]) || new Set();
        fichiers.add(`${d}/${f}`);
        parPort.set(m[1], fichiers);
      }
    }
  }
  assert.ok(parPort.size > 5, `ports trouvés (${parPort.size})`);
  const partages = [...parPort].filter(([, f]) => f.size > 1).map(([p, f]) => `${p} : ${[...f].join(', ')}`);
  assert.deepEqual(partages, [], 'port partagé entre fichiers de test lancés en parallèle');
});
