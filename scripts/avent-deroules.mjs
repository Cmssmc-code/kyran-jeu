#!/usr/bin/env node
/**
 * Calendrier de l'Avent : régénère dojo/avent-deroules.js (partie jouée au mieux pour chaque défi,
 * rejouée en animation par avent.html) et dojo/avent-indices.js (depuis _notes/avent/indices.md).
 *
 * Le solveur (scripts/lib/avent-solver.mjs) prend plusieurs secondes sur certains défis : trop
 * lent pour un téléphone, d'où ce calcul d'avance. Contrôle : scripts/test/avent.test.mjs.
 *
 * Usage : node scripts/avent-deroules.mjs   (après node scripts/avent-import.mjs)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFIS, DEFI_ESSAI } from '../dojo/avent-defis.js';
import { resoudre } from './lib/avent-solver.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function lireIndices(texte) {
  const indices = {};
  for (const ligne of texte.split(/\r?\n/)) {
    const m = ligne.match(/^(\d+):\s*(.+)$/);
    if (m) indices[Number(m[1])] = m[2].trim();
  }
  return indices;
}

export function genererDeroules() {
  const out = {};
  for (const defi of [DEFI_ESSAI, ...DEFIS]) out[defi.jour] = resoudre(defi).ligne;
  return '/* Généré par scripts/avent-deroules.mjs : ne pas modifier à la main. */\n'
    + '/** Partie jouée au mieux par tous, pour chaque jour (0 = essai) : liste de { action, tirage? }. */\n'
    + 'export const DEROULES = ' + JSON.stringify(out) + ';\n';
}

export function genererIndices() {
  const indices = lireIndices(fs.readFileSync(path.join(ROOT, '_notes', 'avent', 'indices.md'), 'utf8'));
  return '/* Généré par scripts/avent-deroules.mjs depuis _notes/avent/indices.md : ne pas modifier à la main. */\n'
    + '/** Indice de chaque jour (0 = essai), sans donner la réponse. */\n'
    + 'export const INDICES = ' + JSON.stringify(indices, null, 2) + ';\n';
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.writeFileSync(path.join(ROOT, 'dojo', 'avent-deroules.js'), genererDeroules());
  fs.writeFileSync(path.join(ROOT, 'dojo', 'avent-indices.js'), genererIndices());
  console.log('dojo/avent-deroules.js et dojo/avent-indices.js écrits.');
}
