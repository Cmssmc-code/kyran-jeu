# Audit hebdomadaire SEO & GEO : kyran-jeu.fr, lundi 2026-11-30

Audit en lecture seule réalisé par un sous-agent Opus. Sources : API Search Console (`dataState: all`, 01/11 → 28/11 comparé au 04/10 → 31/10, et 90 jours depuis le 31/08), inspection d'URL des 78 adresses du sitemap faite le 30/11, API Bing Webmaster (requêtes jusqu'au 27/11, pages jusqu'au 20/11), HTML du dépôt et pages concurrentes ouvertes le 30/11. Données brutes : `C:/Users/coren/.claude-trio/chantier/audit-kyran-1130/` (hors dépôt).

## Constat

1. Google progresse sur 28 jours : 257 clics contre 175, 10 019 impressions contre 8 072. Le CTR passe de 2,17 % à 2,57 %, la position reste vers 8,7. Les hausses viennent des guides « jeux comme X » (Skull King 1 → 25 clics, Uno 3 → 13, Exploding Kittens 5 → 9). `tarot-africain` recule : 2 590 → 2 271 impressions, et la requête « tarot africain » passe de 720 à 436.
2. Sur les 78 URL du sitemap, 77 sont indexées. Seule `video-regles` est encore « URL inconnue de Google ». En revanche, 45 pages ont changé après leur dernier passage de Google, et 10 n'ont pas été explorées depuis le 14 au 24/10. `jeux-cartes-adultes` est dans ce cas (dernière exploration le 21/10) : Google n'a donc jamais vu son titre du 09/11, et la réévaluation prévue au 07/12 ne mesurerait rien tant que la page n'est pas réexplorée.
3. Les sites qui prennent les citations IA sont surtout Ludum (21 citations), Board Game Arena (21) et regles-du-jeu.net. regles-du-jeu.net a mis à jour ses pages « à 3 » et « à 4 » le 26/11 (classiques par paquet de 52, 32 ou 54 cartes). Notre page « à 4 » n'avait pas ces classiques. Nos données structurées sont plus riches que les leurs.

## Chiffres clés

| Indicateur | 04/10 → 31/10 | 01/11 → 28/11 |
|---|---|---|
| Google clics / impressions | 175 / 8 072 | 257 / 10 019 |
| Google CTR / position | 2,17 % / 8,6 | 2,57 % / 8,7 |
| Bing clics / impressions (28 j au 27/11) | 21 / 535 | 30 / 932 |
| Pages dans l'index Bing / liens entrants Bing | — | 76 (28/11) / 0 |
| Pages indexées Google (inspection 30/11) | — | 77 sur 78 |
| « jeux de cartes a 4 » | 13 impr., pos. 23,1 | 37 impr., pos. 32,7 |
| « skyjo avec jeu de carte classique » | 24 impr., pos. 23,8 | 33 impr., pos. 25,2 |
| « jeu comme dixit » | 23 impr., pos. 5,5 | 37 impr., pos. 6,4, 0 clic |

Requêtes en position 21 à 40 (90 jours) : « jeux entre amis » 78 impr. (27,8) ; « skyjo avec jeu de carte classique » 75 (26,1) ; « jeu de carte bluff » 58 (34,4) ; « jeux de cartes a 4 » 50 (30,2) ; « jeux de cartes a 3 » 40 (36,8) ; « jeux de plis » 30 (30,4). Entre amis, bluff, à 3 et plis ont déjà une mesure en cours (14/12 au 22/12).

Bing : « tarot africain » 47 impr. (8,8) ; « meilleurs jeux de cartes rapides en moins de 30 minutes » 11 impr., position 1,4, 0 clic ; pages les plus vues `jeux-comme-skyjo` (62 impr., 4 clics) et `jeux-30-minutes` (54 impr., 0 clic).

Maillage (liens dans `<main>` des 78 pages) : `regle.html` 73 pages, accueil 69, `tarot-africain` 32, `jeux-comme-skyjo` 12 (0 lien vers `#skyjo-cartes-classiques`), `jeux-cartes-4-joueurs` 12, `alternatives-uno` 7, `jeux-comme-skull-king` / `codenames` / `6-qui-prend` 6 chacune, `jeux-comme-dixit` 5, `jeux-comme-exploding-kittens` 2.

Données structurées : les 8 articles du tableau ont BlogPosting, ItemList, FAQPage, Game, Speakable et BreadcrumbList, avec `dateModified` entre le 01/11 et le 28/11. `tarot-africain` : Article, FAQPage, BreadcrumbList. `index.html` et `regle.html` n'ont pas de `dateModified`. `video-regles` : VideoObject complet.

Concurrents : regles-du-jeu.net (un H2 par classique, tableau Jeu / Paquet / Difficulté sur la page « à 3 », pas de FAQ ni d'ItemList) ; Ludum (NewsArticle, « (année) » dans le H1, pas de tableau ni de FAQ) ; Board Game Arena (aucun JSON-LD, partie jouable). Ce qui manque à kyran-jeu.fr : les classiques à 4 joueurs et l'autorité externe (0 lien entrant sur Bing).

## Actions classées par gain attendu

1. **Faire explorer de nouveau 10 pages modifiées** (aucun fichier à changer) : `blog/jeux-cartes-adultes`, `jeux-cartes-ados`, `jeux-bluff-pari`, `jeux-cartes-moins-de-15-euros`, `jeu-apero`, `blog/jeux-famille`, `cadeau-anniversaire`, `marche-jeux-de-cartes-2026-2027`, `jeux-cartes-seniors`, `regles-rikiki`, plus `video-regles` (inconnue). Preuve : inspection du 30/11, dernière exploration entre le 14 et le 24/10 alors que `lastmod` va du 01/11 au 27/11. À traiter par l'indexeur / demande manuelle, pas par modification de fichier.
2. `jeux-cartes-4-joueurs` : section sur les classiques par paquet (32, 52, 54 cartes), source regles-du-jeu.net relue le 30/11. **Fait le 30/11 (PR du run).**
3. `jeux-comme-skull-king` : liens contextuels entrants depuis `meilleurs-jeux-de-cartes-2026`, `jeux-cartes-moins-de-15-euros`, `idees-cadeaux-jeu-de-cartes`, `jeux-cartes-reveillon`. **Fait le 30/11 pour 3 pages (PR du run).**
4. `jeux-comme-skyjo#skyjo-cartes-classiques` : liens depuis `alternatives-uno`, `jeux-30-minutes`, `jeux-cartes-4-joueurs`. **Fait le 30/11 pour `alternatives-uno` et `jeux-cartes-4-joueurs`.**
5. `jeux-comme-dixit` : liens depuis `cadeau-noel`, `prix-jeux-de-cartes-releve`, `jeux-soiree-amis`. **Fait le 30/11 pour `cadeau-noel`.**
6. `jeux-comme-exploding-kittens` : liens depuis `meilleurs-jeux-apero`, `prix-jeux-de-cartes-releve`. À faire (aucune mention naturelle trouvée dans le corps de texte de `meilleurs-jeux-apero`).
7. `index.html` et `regle.html` : ajouter `dateModified` au nœud WebPage. Gain faible. À faire.
8. `tarot-africain.html` : retravailler la description à partir du 08/12 (verrou de 28 jours, description changée le 10/11). Les ancres `#materiel` et `#variantes-joueurs` (97 impressions → 0) n'existent plus.

Écarté : `jeux-3-joueurs`, `jeux-soiree-amis`, `jeux-bluff-pari`, `jeux-plis-comparatif` (mesures en cours du 14 au 22/12) ; titre de `jeux-cartes-adultes` (07/12, après réexploration).
