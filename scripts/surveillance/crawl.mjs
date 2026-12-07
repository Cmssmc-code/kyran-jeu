#!/usr/bin/env node
/**
 * Crawl de la routine « Surveillance & réparation » : chaque page du sitemap en 1280 et 390 px.
 * Ouvre les `details`, défile jusqu'en bas et relève : erreurs console (CSP comprises), `pageerror`,
 * requêtes du site en échec, réponses 4xx/5xx du site, images cassées, débordement horizontal.
 *
 *   node scripts/surveillance/crawl.mjs [sitemap]   (défaut : sitemap.xml du dépôt)
 *
 * Variables : PLAYWRIGHT_CORE, CHROMIUM_PATH (comme scripts/smoke-initiation.mjs).
 * Sortie : JSON { problems: [{ width, u, st, errs, overflow, broken }], links: [...] } sur stdout.
 */
import fs from 'fs';
import path from 'path';
import { pathToFileURL, fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const sitemap = fs.readFileSync(process.argv[2] || path.join(ROOT, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(https:\/\/kyran-jeu\.fr\/[^<]*)<\/loc>/g)]
  .map(m => m[1])
  .filter(u => !/\.(jpg|png|webp)$/.test(u));

const modPath = process.env.PLAYWRIGHT_CORE;
const spec = modPath ? pathToFileURL(path.join(modPath, 'index.mjs')).href : 'playwright-core';
const { chromium } = await import(spec);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });

// Avertissement émis par les intégrations Instagram (communaute.html) quand elles servent une CSP report-only :
// la CSP du site est une balise <meta> appliquée, jamais report-only, donc ce message ne peut pas venir du site.
// Vu au crawl du 23/11/2026 à 1280 px, non reproduit au passage suivant.
const CONSOLE_TIERS = /directive 'upgrade-insecure-requests' is ignored when delivered in a report-only policy/;
// 04/12/2026 : les encarts Instagram de /communaute.html posent un écouteur `unload`, que Chrome refuse
// (« Permissions policy violation: unload is not allowed in this document. »). Le site n'utilise jamais `unload` :
// le message n'est ignoré que s'il vient d'un cadre instagram.com.
// 07/12/2026 : le lecteur YouTube de /video-regles.html demande `compute-pressure`, refusé de la même façon.
const UNLOAD_TIERS = /Permissions policy violation: (unload|compute-pressure) is not allowed/;
const CADRE_TIERS = /^https:\/\/([a-z0-9-]+\.)*(instagram\.com|cdninstagram\.com|youtube\.com|youtube-nocookie\.com)\//;
const bruitTiers = m => CONSOLE_TIERS.test(m.text())
  || (UNLOAD_TIERS.test(m.text()) && CADRE_TIERS.test(m.location()?.url || ''));

const problems = [];
const links = new Set();
for (const width of [1280, 390]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  for (const u of urls) {
    const page = await ctx.newPage();
    const errs = [];
    page.on('console', m => { if (m.type() === 'error' && !bruitTiers(m)) errs.push('console: ' + m.text().slice(0, 200)); });
    page.on('pageerror', e => errs.push('pageerror: ' + String(e).slice(0, 200)));
    page.on('requestfailed', r => {
      if (r.url().includes('kyran-jeu.fr') && r.failure()?.errorText !== 'net::ERR_ABORTED') errs.push('failed: ' + r.url() + ' ' + r.failure()?.errorText);
    });
    // 07/12/2026 : 503 passagers de GitHub Pages sur des images (/dojo/img/perle-orange.webp : 200 sur 8 essais
    // juste après). Un 5xx sur une ressource du site (hors page) est redemandé une fois avant d'être relevé.
    const ressources5xx = new Set();
    page.on('response', r => {
      if (r.status() < 400 || !r.url().includes('kyran-jeu.fr')) return;
      if (r.status() >= 500 && r.request().resourceType() !== 'document') ressources5xx.add(r.url());
      else errs.push(r.status() + ' ' + r.url());
    });
    let st = 0;
    try {
      // 07/12/2026 : /communaute.html à 390 px a dépassé 60 s sur `load` alors que la page répond en 0,6 s.
      // Les encarts Instagram (iframes tierces) retardent l'événement `load` : on attend le HTML du site,
      // puis `load` 30 s au plus sans en faire un défaut. Les requêtes du site en échec restent relevées.
      st = (await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 }))?.status() || 0;
      if (st >= 500) {
        // 07/12/2026 : un 503 passager de GitHub Pages sur une page qui répond 200 juste après.
        // Un seul nouvel essai 5 s plus tard ; une panne réelle reste en défaut.
        await page.waitForTimeout(5000);
        errs.length = 0;
        st = (await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 60000 }))?.status() || 0;
      }
      await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {});
      await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      });
      await page.waitForTimeout(800);
    } catch (e) {
      errs.push('goto: ' + String(e).slice(0, 160));
    }
    const info = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute('src') && i.loading !== 'lazy').map(i => i.currentSrc || i.src),
      links: [...document.querySelectorAll('a[href]')].map(a => a.href).filter(h => /^https?:/.test(h)).map(h => h.split('#')[0]),
    })).catch(() => ({ overflow: 0, broken: [], links: [] }));
    info.links.forEach(l => links.add(l));
    for (const r of ressources5xx) {
      await page.waitForTimeout(3000);
      const st2 = await ctx.request.get(r).then(x => x.status()).catch(() => 0);
      if (st2 === 0 || st2 >= 400) errs.push(`${st2 || 'échec'} ${r} (après un nouvel essai)`);
    }
    if (st >= 400 || errs.length || info.overflow > 1 || info.broken.length) problems.push({ width, u, st, errs, overflow: info.overflow, broken: info.broken });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify({ problems, links: [...links].sort() }));
