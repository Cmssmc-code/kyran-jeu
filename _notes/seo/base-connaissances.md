# Base de connaissances SEO & GEO : KYRAN

> Condensé tenu par la routine SEO nocturne (`_notes/seo-routine-mission.md`). Chaque run corrige ce qui a
> changé (ligne datée), sans empiler : moins de 400 lignes. En cas d'écart, `_notes/memoire.md` § 1 (faits
> canoniques), `_notes/lecon.md`, le code et les API font foi. Version lisible et partagée : doc « KYRAN —
> Pilotage SEO & GEO » (https://claude.ai/code/artifact/5d4cf936-dfeb-4516-bb57-2141b081edee).
>
> État initial : 2026-10-19 (inventaire du dépôt, API Search Console et Bing, relevé web).
> Index de tout le dossier : [`README.md`](README.md).

## 1. Le jeu et l'offre (faits canoniques, `_notes/memoire.md` § 1)

| Sujet | Fait |
|---|---|
| Jeu | KYRAN, « Maître des Mystiques » : jeu de plis avec pari exact obligatoire, bluff ; 3 à 6 joueurs (pas à 2), ~30 min, dès 8 ans ; sorti le 31/01/2026 |
| Règle | Chacun annonce son nombre exact de plis ; la somme des paris ne peut pas égaler le nombre de plis ; un pari raté coûte autant de Vies que l'écart ; manches de 7, 6, 5, 4, 3, 2 cartes puis manche Mystique à 1 carte sur le front ; fin quand un joueur n'a plus de Vies |
| Matériel | 36 cartes Nombre, 1 Mystique (0 ou 37), 8 Pouvoir (Sceau du Destin 27/4, Clairvoyance Antique 11/23, Bénédiction des Ancêtres 20/9, Voile du Néant 3/34), 30 cartes Vie, 4 cartes de règles ; boîte 11,5 × 8,5 × 2,8 cm, 205 g |
| Auteur | Corentin Sence (auteur et éditeur, EI) ; illustrations Crea by Floh |
| Vente | Lien Stripe 9,99 € + port à partir de 2,99 € (grille dégressive depuis le 20/11/2026, voir js/tarifs.js) ; Amazon 14,90 € (ASIN B0G217LD87, 4,7/5 sur 33 avis au 19/10), liens tagués Amazon Attribution depuis le 2026-11-03 (#174) ; Etsy 9,99 € + 2,99 € ; livraison FR, BE, LU, CH, MC ; GTIN 3770040368015 |
| Interdits | « 55 cartes », « février 2026 », « 2024 », « sans élimination », « sans hasard », « jeu primé », chiffres de ventes ; prix barré trompeur ; jamais d'adresse Majordia |

## 2. Le site

- `https://kyran-jeu.fr` (www et http en 301), GitHub Pages + Fastly (`cache-control: max-age=600`) ; dépôt
  **public obligatoire**. Pas de 301 possible : 16 pages en `meta refresh` + canonical.
- Mono-langue (`hreflang` fr-FR + x-default). 74 pages HTML : 50 indexables (17 pages + 33 articles), 8 en
  `noindex` (légal, merci, 404, plan du site, version imprimable), 16 redirections.
- Build `npm run build` (`scripts/build.mjs`, 9 étapes : blog, redirections, infra du blog, communauté, SEO
  (sitemap, `llms*.txt`, plan du site, `dateModified`, `?v=`), flux Merchant, prerender, stamp-dojo, CSP).
- Registres : `scripts/lib/site-urls.mjs` (pages), `scripts/content/roster.json` (articles, redirections),
  `scripts/lastmod-manifest.json` (dates, jamais à la main), `seo-keywords.json` (50 clusters, une cible par page du sitemap depuis le 21/10).
- CI « Contrôles du site » (`ci.yml`) : JSON-LD, validation du blog, `check:site`, doublons, build à jour, tests.
  IndexNow à chaque push (`indexnow.yml`). Workflow `pages.yml` publie ; un push par `GITHUB_TOKEN` ne le
  déclenche pas.
- Aucune mesure d'audience (GA4 vide, choix RGPD).

| Élément | Fichier |
|---|---|
| Titres, méta, JSON-LD des pages racine | les `.html` racine (zones hors `data-ssr`) |
| Articles | `scripts/content/blog/<slug>.mjs` (+ `roster.json`, `games.json`, `handwritten.json`) |
| Sitemap, `llms.txt`, `llms-full.txt`, plan du site | `scripts/generate-seo.mjs` |
| Navigation et pied de page | `components.js` |
| Produit (prix, port) | `scripts/lib/product.mjs`, `commander.html` (hors périmètre) |
| Contrôles | `npm run check:site`, `check:jsonld`, `test:seo` (`scripts/audit-seo.mjs`), `check:duplicates`, `validate:blog` |

## 3. Pages clés et mots-clés (28 jours au 17/10/2026)

| Page | Requête cible | Clics / impr. | Position |
|---|---|---|---|
| `/jouer-en-ligne.html` (créée le 18/11/2026, titre verrouillé au 16/12) | jouer à kyran en ligne, jeu de cartes en ligne contre l'ordinateur | nouvelle | – |
| `/tarot-africain.html` | tarot africain, règle tarot africain | 22 / 1 742 | 7,3 |
| `/blog/jeux-comme-skyjo.html` | alternative skyjo | 12 / 665 | 8,9 |
| `/blog/jeux-comme-dixit.html` | alternative dixit | 17 / 395 | 6,2 |
| `/blog/jeux-comme-codenames.html` | alternative codenames | 7 / 390 | 6,1 |
| `/blog/jeux-soiree-amis.html` | jeu soirée amis | 2 / 385 | 22,7 |
| `/regle.html` | kyran règles, annonce du nombre de plis | 3 / 247 | 7,7 |
| `/` | kyran | 11 / 207 | 4,0 |
| `/blog/jeux-3-joueurs.html` | jeu 3 joueurs | 1 / 44 | 30,5 (page la plus citée par Copilot) |

Requêtes du relevé SERP : tarot africain règles ; jeu de plis ; jeu de cartes apéro ; alternative skyjo ; jeux
comme skull king ; jeu de cartes 3 joueurs ; jeu de cartes où l'on annonce ses plis ; idée cadeau jeu de cartes ;
whist 22 ; rikiki règles.

Pages sans cible dans `seo-keywords.json` : `video-regles`, `commander`, `idee-cadeau`, `regles-rikiki`,
`ressources-gratuites`, `dossier-presse`, `communaute`, Skull King, ados, seniors, science. Requêtes visées par
plusieurs pages : « jeu de plis », « jeu apéro cartes », « tarot africain », « whist 22 », « jeu 30 minutes »,
« alternative wizard », « jeu soirée amis ».

Page `/simulation.html` (15/11/2026) : « Comment gagner à KYRAN : 10 000 parties simulées par algorithme ».
Cibles : « comment gagner à kyran », « stratégie kyran », « kyran hasard ou stratégie », public dev/data/IA.
JSON-LD Article + Dataset + FAQPage ; preuves `/simulation/rapport-10000-parties.txt`,
`/simulation/comparaison-variantes.txt`, `/simulation/kyran-simulation-source.zip` ; 4 captures réelles dans
`images/simulation/`. Chiffres clés : maître 7,6 × plus de victoires que novice, place 0,93–1,08, 0 erreur sur
1 237 401 cartes. Durée de la simulation = modèle (10–20 min de jeu pur), le site garde « environ 30 min ».

## 4. État technique (19/10/2026)

- `scripts/seo-health.py --sample 0` (50 URL) : 100 % en 200, 0 anomalie (canonical, titres, descriptions, H1,
  JSON-LD, `og:image`) ; TTFB médian 270 ms ; HTML médian 61 Ko.
- Inspection Google (2 relevés de 20 URL le 19/10) : 17 puis 18 indexées ; `/blog/` « Découverte, non indexée » ;
  `meilleurs-jeux-apero` « Explorée, non indexée » ; `/a-propos.html` inconnue de Google ; au 18/10 aussi : `video-regles`, `jeux-comme-skull-king` (détectées), `ressources-gratuites`,
  `regles-rikiki` (inconnues). `idee-cadeau` est indexée depuis le 18/10.
- PageSpeed mobile (11/10) : accueil 97, Tarot 98, Skyjo 92, 3 joueurs 99 ; SEO 100 ; CSS bloquant ~700 ms en 4G
  lente, `style.css` 117 Ko. API PageSpeed : accueil mobile 95 (04/11), 96 (05/11) ; pas de données CrUX (trafic trop faible).
- Images de partage : `og-kyran.jpg` 1200 × 630 partout depuis le 20/10, sauf `commander.html` (PNG de 1,96 Mo).
- 21/10 : inspection de 30 URL : 27 indexées ; hors index `/blog/`, `video-regles` ; `jeux-comme-skull-king`, `regles-rikiki` indexées. Le 20/10 : `a-propos` et `cadeau-anniversaire` aussi hors index (non inspectées le 21).
- Bing : les 5 pages d'octobre soumises le 20/10 sont découvertes et explorées le 21/10 ; 57 pages dans l'index au 20/10.
- 22/10 : 52 URL dans le sitemap (2 articles neufs du 21/10) ; inspection : 29/30 indexées, seule `meilleurs-jeux-apero` hors index.
- Bing : 56 pages dans l'index, 0 erreur d'exploration.
- 05/11 : 56 URL dans le sitemap, toutes en 200, 0 anomalie ; inspection 27/30 indexées, hors index `video-regles` et `communaute` (inconnues de Google), `blog/jeux-debutants-adultes` (explorée, non indexée, dernière exploration 22/09). Bing : 62 pages dans l'index (01/11).
- 08/11 : 57 URL dans le sitemap, toutes en 200, 0 anomalie ; inspection 26/30 indexées, hors index `jeux-memoire-concentration` (27/09), `jeux-debutants-adultes` (22/09), `jeux-draft-encheres` (24/10), toutes explorées et non indexées, et `communaute` (découverte, non indexée). Bing : 61 pages dans l'index (03/11), aucun problème d'exploration. Le relevé « Relevé des prix des jeux de cartes » (06/11) reçoit des liens contextuels depuis `jeux-cartes-moins-de-15-euros`, `jeux-comme-skyjo`, `alternatives-uno`, `jeux-comme-dixit` et, depuis le 08/11, `jeux-cartes-4-joueurs` (verdict en tête, prix datés du 6/11).
- 13/11 : 58 URL dans le sitemap, toutes en 200, 0 `noindex`, inspection 29/30 indexées ; indexées depuis le 12/11 après demande d'indexation : `communaute`, `blog/jeux-30-minutes`, `blog/jeux-memoire-concentration`, `blog/jeux-draft-encheres` ; hors index : `video-regles` (découverte, non indexée) et `blog/jeux-debutants-adultes` (explorée, non indexée), toutes deux déjà demandées le 12/11, à réinspecter à J+7 (19/11).
- `priceValidUntil` du Product : 31/12/2027 (prolongé le 28/11/2026 sur index, commander, secret-santa ; à relire fin 2027).
- 27/11 : « Métadonnées d'image » : `license` et `acquireLicensePage` sur les ImageObject de `/communaute.html`
  (PR #362) ; validation Search Console commencée le 27/11. Marque : n°1 sur Google et Bing pour « kyran jeu »,
  « kyran jeu de cartes », « kyran jeu de pli » (relevé direct au navigateur, Bing ne répond pas à `curl`).

## 5. Mesure : sources, fraîcheur, outils

| Source | Accès | Fraîcheur | Script |
|---|---|---|---|
| Search Console (`sc-domain:kyran-jeu.fr`) | `GSC_SERVICE_ACCOUNT_JSON` (compte `claude-gsc@majordia-seo`), lecture seule | `dataState: all` : la veille (provisoire) ; horaire sur 10 jours, ~10 h de retard | `scripts/seo-kpi-daily.py` |
| Inspection d'URL | même compte ; 2 000/jour | temps réel | `scripts/seo-health.py --inspect N` |
| Bing Webmaster (`https://kyran-jeu.fr/`) | `BING_WEBMASTER_API_KEY` | ~J-2 | `seo-kpi-daily.py` ; `GetCrawlIssues`, `GetQueryStats`, `GetPageStats`, `GetLinkCounts`, `GetUrlLinks` |
| Site en ligne | `curl`, Playwright (`/opt/pw-browsers/chromium`) | temps réel | `seo-health.py`, `npm run check:site` |
| PageSpeed / CrUX | `PAGESPEED_API_KEY` (`.secrets/`, depuis le 04/11) ; CrUX vide (trafic trop faible) | 28 j | `seo-health.py --psi` |
| Ventes | journaux Railway `kyran-webhook` (`checkout.session.completed`) ; Stripe (`stripe-kyran`) sans clé dans le cloud | temps réel | — |
| Rapport « IA générative » (GSC), « AI Performance » (Bing, citations Copilot) | interface seulement | — | relevé manuel du propriétaire |

Serveurs MCP (`.mcp.json`, `docs/MCP_SEO.md`) : `gsc` (présent dans la session de routine), `bing-webmaster`
(connexion lente), `stripe-kyran` (sans clé dans le cloud). Claude Docs porte un préfixe `mcp__<uuid>__`.
Depuis le 2026-11-04, la routine tourne dans Claude Trio (PC Windows, worktree `wt-routine-seo`). Les clés sont
dans `.secrets/` (ignoré par git) : les scripts les lisent via `scripts/seo_secrets.py`, les lanceurs MCP aussi.
Search Console, Bing, inspections et PageSpeed sont mesurés dans Trio depuis le 04/11 (`docs/MCP_SEO.md` § 3).
Robots d'IA : pas de mesure possible (GitHub Pages, pas de proxy Cloudflare).

## 6. Indicateurs suivis

| Groupe | Indicateur | Source | Fréquence | Seuil d'alerte |
|---|---|---|---|---|
| Visibilité | Clics, impressions, CTR, position (jour, 7 j, 28 j) | GSC `dataState: all` | quotidien | −25 % sur 7 j |
| | Dernières 24 h vs mêmes heures J-7 | GSC horaire | quotidien | −40 % |
| | Pages et requêtes en hausse / baisse | GSC (`mouvements.json`) | quotidien | page clé en baisse 2 jours de suite |
| | CTR de « tarot africain » | GSC | quotidien | < 1 % après le 01/11 |
| | Clics de marque « kyran » | GSC | hebdo | −20 % sur 28 j |
| | Trafic Bing | Bing | quotidien | −25 % sur 7 j |
| Indexation | Verdict des pages clés + rotation ; pages hors index du backlog | GSC URL Inspection | quotidien | page clé non indexée |
| | Pages dans l'index Bing | Bing `GetCrawlStats` | quotidien | baisse > 10 % |
| Technique | Codes HTTP, canonical, titres, descriptions, H1, JSON-LD, og:image, robots.txt, llms.txt | `seo-health.py`, `check:site` | quotidien | toute anomalie |
| | Site publié | `curl -sI https://kyran-jeu.fr/` | quotidien | ≠ 200 |
| Performance | LCP, INP, CLS p75 ; score mobile | PSI / CrUX (clé requise) ou Lighthouse local | lundi | sortie de « bon » |
| Autorité | Liens entrants, domaines référents | Bing `GetLinkCounts` / `GetUrlLinks` | hebdo | — (0 au 19/10) |
| Marque | Mentions nouvelles ; note et avis Amazon ; fiche BGG (notes, possesseurs) | WebSearch, API geekdo | quotidien / hebdo | mention sans lien = opportunité |
| GEO | Prompts de test (C/M/—) | WebSearch, `_notes/geo-tests.md` | quotidien (3) / lundi (9) | −20 % |
| Conversion | Ventes par jour | Railway `kyran-webhook` | quotidien | 0 vente sur 14 j |

## 7. Concurrents et SERP (relevé du 19/10/2026)

- Sites de contenu qui tiennent les requêtes : regles2jeux.fr, Board Game Arena (doc Whist 22), Wikipédia
  (« Ascenseur (jeu de cartes) ») ; gusandco.net, ludum.fr, play-in.com, espritjeu, journaldugeek, worldofgeek.fr.
- Jeux concurrents : Skull King (pari exact, rival direct), Pili Pili, Wizard, Cat in the Box, Chouineurs ; voisins
  7 Yokai, The Crew, Skyjo, Trio.

## 8. Présence externe et mentions

| Où | État au 19/10/2026 |
|---|---|
| Ludovox, Ludochrono (31/01/2026) | vidéo 5 min, aucun lien vers le site |
| Le Pirate Ludique (YouTube) | vidéo « Kyran maître des mystiques » |
| BoardGameGeek 480678 | site https://kyran-jeu.fr/, catégories Bluffing et Card Game, mécanismes Predictive Bid et Trick-taking (API geekdo et page Credits, 07/12 ; capture preuves/i65-bgg-480678-credits-2026-12-07.jpg) |
| Wikidata Q141623753 | 13 déclarations (dont P2339 BGG, P14915 Tric Trac, P14579 Myludo, P136, P2899, P2047) ; références P854 https://kyran-jeu.fr/ + P813 sur P31, P2093, P577, P1872, P1873, P407, P136, P2899, P2047, P2339 (posées le 17/11 par Kyranjeu, relues le 07/12) ; à sourcer : P856, P14915, P14579 ; dans les `sameAs` de `#game` et `#boardgame` |
| Amazon.fr | 4,7/5 sur 33 évaluations |
| BoardGamesFlix | fiche avec auteur et illustratrice ; réglée par Corentin le 21/10, la routine n'y passe plus |
| YouTube @Kyran-jeu | 1 vidéo, 101 vues |
| Okkazeo 94411 | fiche avec liens vers `regle.html`, `video-regles.html`, `commander.html` (vu le 21/10) ; prix public 16,99 € ; 0 avis |
| Tric Trac `jeu-de-societe/kyran`, Myludo 95533 | fiches existantes ; Tric Trac sans lien vers le site (21/10)  ; Tric Trac, Myludo et Okkazeo liés depuis le site (presse, à propos, `sameAs` de `#game`, `llms.txt`) le 21/10 ; aussi dans les `sameAs` de `#boardgame` (commander) le 06/11 |
| Instagram (publications identifiées @kyran.jeu) | 9 au 12/11 : @o.jeux_de_phoenix (24/02), @kev_clz_aimelesjeux (présentation, règles, avis 13/03), La Luciole (08/03), Le Pirate Ludique (16/03), @marie_et_cie5.8 (24/03), @un_vrai_jeu_d_enfant (07/05), @ariaflore (11/06) ; toutes sur `dossier-presse.html` |
| Philibert, presse, forums, Reddit, TikTok | rien trouvé (recherche du 21/10 : WebSearch, DuckDuckGo, YouTube) |
| Bruit | homonymes « Kyran » (footballeurs) ; PR publiques du dépôt (« audit SEO/GEO ») visibles sur la marque ; 20/10 : WebSearch (moteur de Claude) ne sort pas kyran-jeu.fr sur « KYRAN jeu de cartes Maître des Mystiques » |

Liens entrants : **0** (Search Console et Bing ; Bing `GetLinkCounts` du 09/11 : 0).

## 9. GEO

- Copilot : 600 citations en 3 mois (257 pour `jeux-3-joueurs`), relevé du 14/10. ChatGPT : 8 sur 10 au test du
  11/10 (cite encore `/comparatif-jeux-plis.html`). Google AI Overviews : reprend `tarot-africain.html` sans nommer
  KYRAN.
- `llms.txt` factuel (13 Ko), `llms-full.txt` 40 Ko ; 17 robots IA autorisés dans `robots.txt`.
- Données chiffrées citables : section « Simulation de 10 000 parties » dans `llms.txt` et deux réponses dans
  `llms-full.txt` (hasard ou stratégie, comment gagner), source `/simulation.html` (15/11/2026).
- Prompts : `_notes/geo-tests.md`.
- Première vente attribuée à une IA (dit par Corentin le 11/12/2026) : un acheteur leboncoin (3 jeux, soirée Au
  Dé 12 du 10/12) a connu KYRAN par Gemini en demandant une alternative à Skull King. À creuser au prochain passage
  GEO : quelles formulations « alternative à Skull King » nous citent, sur quelles IA, quelle page est reprise.

## 10. Netlinking

Cibles, ressources offertes et suivi : `_notes/outreach/cibles.md` ; modèles : `_notes/outreach/modeles-mails.md`.
Objectif (14/10) : 10 liens de sites ludiques francophones d'ici mi-décembre 2026.
`NETLINKING_ANNUAIRES.md` contient des faits faux (pouvoirs inventés, « Player Elimination », fiche BGG « à créer ») :
ne pas le réutiliser tel quel.

## 11. Bonnes pratiques (octobre 2026)

- GEO = SEO selon Google ; `llms.txt` ignoré par Google ([guide IA, 10/07/2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).
- AI Overviews en France depuis le 22/07/2026.
- Fiche marchande : `Product` + `Offer` avec `shippingDetails`, `hasMerchantReturnPolicy`, `priceValidUntil` ;
  livraison et retours déclarables dans Search Console ; Merchant Center gratuit (Content API arrêtée le
  18/08/2026 : Merchant API v1).
- Rich results FAQ arrêtés le 07/05/2026 ; HowTo retiré : garder les FAQ visibles, sans en ajouter pour Google.
- Mentions sur des sites tiers : premier facteur de visibilité IA ; YouTube : domaine le plus cité par les AI
  Overviews.
- Pages courtes et ciblées plus citées par ChatGPT que les « guides ultimes » (Kevin Indig, 13/04/2026).
- Titre : une hypothèse, 4 semaines d'écart, rien pendant une core update ; `lastmod` faux pire qu'absent.
- Dernières mises à jour Google : core 21/05/2026 ; spam 24/09 → ~08/10/2026 ; aucune autre au 09/11 ([Search Status Dashboard](https://status.search.google.com/summary)).
- 09/11 : étude arXiv 2610.15033 (préprint, 10/10/2026, 468 037 citations IA) : à l'intérieur d'un site, les pages dont titres et paragraphes reprennent la question posée sont plus citées ; ChatGPT ne cite que ce que trouvent ses sous-requêtes. Google prévoit un contrôle partagé « entraînement IA » dans `robots.txt` (brouillon IETF du 30/10, début 2027) : rien à faire avant, Google-Extended reste le levier. Sources à rouvrir avant de citer un chiffre.

## 12. Ce qui marche sur kyran-jeu.fr

| Date | Constat | Preuve |
|---|---|---|
| 2026-10-19 | Les guides « jeux comme X » au CTR le plus haut ont une promesse chiffrée et un public précis (Dixit 4,3 %, 6 joueurs 5,3 %) | GSC 28 j |
| 2026-10-19 | La refonte des 13-14/10 (titres orientés clic, pages nouvelles, images allégées) précède la meilleure semaine depuis juillet (44 clics en 6 jours) | GSC hebdo |

## 13. À faire par le propriétaire (comptes, décisions)

- ~~Clés Search Console, Bing et PageSpeed pour la routine Trio~~ : fait le 2026-11-04 (`.secrets/` du worktree,
  `docs/MCP_SEO.md` § 3).
- Mesure d'audience sans cookie (à décider) ; Merchant Center (flux prêt ; Microsoft Merchant Center : boutique 50179030 créée le 30/11, fiche en revue) ; livraison et retours dans Search Console.
- BGG (description, mécanique « Trick-taking », site), Trictrac, MyLudo, Philibert, références Wikidata.
- Relevé mensuel « AI Performance » (Bing) et « IA générative » (Search Console).
- Décision : `priceValidUntil` 2027 ; prix et port inchangés sans accord.

## 14. Routines voisines

| Routine | Heure (Paris) | Lien avec le SEO |
|---|---|---|
| SEO & GEO (celle-ci) | 00:00 | PR fusionnées avant 06:30 |
| Instagram (`instagram.yml`) | ~07:17 | régénère `communaute.html` |
| Blog lun/mer/ven | 06:50 | possède les articles neufs, bilan SEO du lundi, journal des titres partagé (`docs/SUIVI-BLOG-SEO.md`) |
| Ventes (mardi) | 06:47 | conversion de `commander.html`, contrôle prix Stripe |
| Auto-Heal | chaque heure à :17 | corrige les erreurs de production |
