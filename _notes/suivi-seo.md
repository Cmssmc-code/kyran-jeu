# Suivi de la routine SEO & GEO de KYRAN

Journal de la routine nocturne (`_notes/seo-routine-mission.md`), entrée la plus récente en haut. Chaque entrée :
date, verdict (« En progrès », « Stable », « À surveiller », « Incident »), KPI, veille en 5 lignes, actions et
PR, effets mesurés, à décider, hors périmètre signalé, `rev` du doc partagé en fin de run.

Doc partagé : https://claude.ai/code/artifact/5d4cf936-dfeb-4516-bb57-2141b081edee ·
Base : [`seo/base-connaissances.md`](seo/base-connaissances.md) · Backlog : [`seo/backlog.md`](seo/backlog.md) ·
Journal des titres (règle des 28 jours) : [`../docs/SUIVI-BLOG-SEO.md`](../docs/SUIVI-BLOG-SEO.md).

## Entrées

### 2026-12-10 (jeudi) — Stable, en progrès sur Gemini

- **Google, 28 jours** (10/11 au 07/12, dernier jour publié) : 305 clics, seuil de 300 atteint (t108, à confirmer sur données finales ; 287 le 09/12 pour 09/11-06/12).
- **Indexation** : 2 URL envoyées à Bing/IndexNow, 22 + 30 inspectées par Google, 0 hors index, aucune demande Google. Santé 68 URL testées, 0 erreur, PSI mobile accueil 100, LCP p75 1 300 ms ; seule anomalie : titre de 66 caractères de `jeux-cartes-adultes` (accord du PDG requis).
- **GEO réel (20 questions)** : Google mode IA 10/20 (12 la semaine du 03/12), Gemini 11/20 (6), ChatGPT 3/20 (3), claude-websearch 0/20 ; Perplexity et Copilot `bloque` (connexion). Gemini cite KYRAN sur 5 nouvelles questions (2, 6, 14, 15, 17). Questions à 0 partout : 4 (3 joueurs), 19 (Uno adultes), 20 (solo). Concurrents : Philibert, Board Game Arena, Ludum, YouTube.
- **Action** : PR #465 fusionnée (sortie s103 validée, en ligne vérifiée) : paragraphe « Et sans jeu du commerce sous la main ? » et lien vers `jeux-comme-president` dans `jeux-cartes-6-joueurs` (requête « jeu de carte a 5 », position 15,8). Mesurer le 24/12.
- **À mesurer** : « tarot africain règle » le 23/12 ; 7 liens du 07/12 le 21/12 ; « skyjo avec jeu de carte classique » le 20/12.
- Écarté : section « à 6 avec paquet classique » complète (Menteur, Nain jaune : faits à vérifier à la source, absents du site).

### 2026-12-09 : run quotidien n° 46 (mercredi)

**Verdict : En progrès.** PR #457 (description de `tarot-africain`) fusionnée après sortie validée (s83) et CI verte ; texte en ligne vérifié.

- **Mesure Google :** 287 clics sur 28 jours (09/11 au 06/12, dernier jour publié par la Search Console), reste 13 pour 300 (t108 mis à jour).
- **Sortie :** la route `sortie` répond de nouveau. Les demandes s80 à s82 ont été refusées par le contrôle automatique, qui lit « 22 cartes » et « 3 à 5 joueurs » comme des erreurs sur les règles de Kyran alors qu'il s'agit du Tarot Africain (jeu tiers). La description ne cite donc plus ces nombres (139 caractères), qui restent dans le corps de la page. Avant : « Le Tarot Africain (Whist 22) se joue de 3 à 5 avec 22 cartes de tarot : chacun parie ses plis. Règle pas à pas, exemple, feuille PDF et où jouer en ligne. » Après : « Règle du Tarot Africain (Whist 22) : chacun annonce ses plis. Étapes pas à pas, exemple de manche, feuille de score PDF, où jouer en ligne. » Sortie s83 validée puis close.
- **Indexation :** 2 URL envoyées à Bing, 22 inspectées par Google, 0 hors index, 0 demande à faire.
- **Santé :** 1 anomalie (titre de 66 caractères de `jeux-cartes-adultes`, verrouillé, en attente du PDG).
- **Vers le blog :** `sujets-kyran.md` réécrit, aucun nouvel article justifié.
- **À mesurer :** « tarot africain règle » (7 clics → 0 avant la modification) le 23/12.

### 2026-12-08 : run quotidien n° 45 (mardi)

**Verdict : Stable (PR en attente de sortie).**

- **Contexte** : worktree `wt-seo-2026-12-08` créé depuis `kyran-site` ; `reste-a-faire.json` lu (ouvrier sans IA en erreur, consigne : passe normale) puis supprimé. Build par `build-commit.yml` (succès). Route `sortie` du hub : 404 « Route inconnue » (outil `monde.py sortie`), demande de sortie impossible ce soir.
- **Google** (28 j, 10/11 au 07/12, données finales) : 271 clics, 10 870 impressions, CTR 2,49 %, position 9,0 ; au 08/12 provisoire : 267 clics. t108 (300 au 31/12) : reste 29 sur la mesure finale ; la valeur du 07/12 (280) était provisoire.
- **Indexation** : 83 URL au sitemap, 11 pages envoyées à Bing et par IndexNow, 31 inspectées Google, 0 hors index, 0 demande Google à faire.
- **Santé du site** : 83 pages sur 83 en 200, aucun canonical faux, JSON-LD valide, PageSpeed mobile 100, LCP p75 1,31 s. Seule anomalie : titre de `jeux-cartes-adultes` à 66 caractères (accord du PDG requis).
- **Action** : PR #457 ouverte (brouillon, NON fusionnée) : description de `tarot-africain` recentrée sur « règle » (155 caractères, titre inchangé, réévaluation le 05/01/2027). Texte avant/après et preuves dans `C:/Users/coren/.claude-trio/tmp-gsc/sortie-pr457.md`. Sortie demandée, en attente (route 404) : à fusionner seulement après validation, sans changer le texte, puis `M sortie kyran --de specialiste-seo-et-geo fait s<N> --preuve <URL>`.
- **Vers le blog** : `sujets-kyran.md` réécrit (566 requêtes lues, 28 en position 8 à 20 avec 5 impressions ou plus ; aucun nouvel article justifié).
- **À décider** : accord PDG pour retitrer `jeux-cartes-adultes` (proposition 58 caractères) ; valider la sortie de la PR #457.

### 2026-12-07 : run quotidien n° 44 (lundi)

**Verdict : En progrès.**

- **Contexte** : worktree `wt-seo-2026-12-07` créé depuis `kyran-site` (`wt-routine-seo` n'a pas de dépôt). Build par `build-commit.yml` (premier essai en échec : guillemets non échappés dans une chaîne de `prix-jeux-de-cartes-releve.mjs`, corrigé). Le `reste-a-faire.json` (venv introuvable) demandait de refaire le passage complet : fait. Serveur MCP `gsc` absent : relevés par `C:/Users/coren/.claude-trio/tmp-gsc/q.py`.
- **Google** (28 j au 06/12, `dataState: all`) : 280 clics ; au 05/12, 283 clics, 11 524 impressions, CTR 2,46 %, position 8,9 (262 clics en données définitives). Pour t108 (300 au 31/12) : reste 20.
- **Indexation** : 81 URL au sitemap, 15 pages envoyées à Bing et par IndexNow, 35 inspectées Google, 0 hors index, 0 demande Google à faire.
- **Audit du lundi** (Opus) : [`seo/audit-hebdo-2026-12-07.md`](seo/audit-hebdo-2026-12-07.md). Google 283 clics contre 199, Bing 36 contre 24 ; les guides « jeux comme X » portent la hausse ; liens entrants faibles sur 6 qui prend, ados, Codenames, Exploding Kittens.
- **Actions livrées** : 7 liens internes dans les sources du blog : vers `jeux-comme-6-qui-prend` (depuis `jeux-soiree-amis`, `jeux-cartes-reveillon`, `jeux-cartes-seniors`, `jeux-cartes-ados`), `jeux-cartes-ados` (depuis `cadeau-noel` et `meilleurs-jeux-de-cartes-2026`), `jeux-comme-codenames` (depuis `jeux-cartes-reveillon`), `jeux-comme-exploding-kittens` (depuis `prix-jeux-de-cartes-releve`). Mesure à J+14 (21/12) et J+28 (04/01) : clics et position de ces pages.
- **Non fait** : retitrage de `jeux-cartes-adultes` (66 caractères) : la liste de contrôle du PDG (section 6) exige son accord ; à décider. Description de `tarot-africain` : verrouillée jusqu'au 08/12. Aucun titre ni description touché.
- **Vers le blog** : `sujets-kyran.md` réécrit (579 requêtes lues, 25 en position 8 à 20 avec 5 impressions ou plus ; aucun nouvel article justifié).
- **À décider (Corentin / PDG)** : accord pour retitrer `jeux-cartes-adultes` (proposition 58 caractères) ; toujours le désaccord `radar.md` / `pros.html` sur la grille pros ; prix non touchés.

### 2026-12-06 : run quotidien n° 43 (dimanche)

**Verdict : En progrès.**

- **Contexte** : `wt-routine-seo` sans dépôt : worktree `wt-seo-2026-12-06` créé depuis `kyran-site`. Build par `build-commit.yml`. Le `reste-a-faire.json` du 06/12 00:07 (venv introuvable) demandait de refaire le passage complet : fait. Disque C: à 95,9 Go libres (sous les 100 Go), rien d'effaçable chez KYRAN. Serveur MCP `gsc` absent de la session : relevés par `seo-kpi-daily.py` et par la bibliothèque Google (clé du `.secrets/`).
- **Google** (28 j au 05/12, dernier jour provisoire) : 273 clics, 11 165 impressions, CTR 2,45 %, position 8,9. Sur 7 jours (29/11 → 05/12) : 68 clics (-24 %), 3 052 impressions (-3 %). `tarot-africain` : 10 → 3 clics, 463 → 201 impressions, position 5,3 → 6,9 ; la page reste à 5 à 10 selon les jours : baisse de demande. Titre non touché (dernier changement 18/10, réouverture prévue le 08/12). En hausse : `jeux-cartes-10-12-ans` (1 → 111 impressions), `marche-jeux-de-cartes-2026-2027` (position 4,8), `skyjo-magilano-chiffres-reference` (0 → 71 impressions, position 8,7).
- **Bing** (7 j au 02/12) : 9 clics (0 %), 514 impressions (+43 %) ; 76 pages dans l'index (03/12).
- **Santé** (`seo-health.py --inspect 30 --psi`) : 68 pages en 200, 0 noindex, 0 canonical faux, 0 JSON-LD invalide, PageSpeed mobile accueil 95, 30 pages indexées sur 30 inspectées. Seule anomalie : titre de 66 caractères sur `blog/jeux-cartes-adultes`, verrouillé jusqu'au 07/12 (à traiter demain).
- **Indexation** : 81 URL au sitemap, 5 pages envoyées à Bing et par IndexNow (accueil, `avent`, `idee-cadeau`, `alternatives-uno`, `jeux-famille`), 25 inspectées, 0 hors index, 0 demande Google à faire.
- **Action livrée** : un lien interne depuis le dossier `blog/skyjo-magilano-chiffres-reference` (section « Les 150 cartes ») vers la section `#skyjo-cartes-classiques` de `jeux-comme-skyjo`, avec l'ancre « Skyjo avec un jeu de cartes classique ». Cause : « skyjo avec jeu de carte classique » 81 impressions sur 90 jours, position 25,8, 0 clic ; la section et sa FAQ existent déjà, elles n'étaient liées que depuis 3 pages. Aucun titre ni description touché. Mesure : même requête le 20/12 (J+14) et le 03/01 (J+28), si Google réexplore la page.
- **Source** (changement du 29/11) : requêtes en position 14 à 45 sur 28 jours (14 requêtes à 8 impressions ou plus), croisées avec les pages et leurs sections existantes.
- **Vers le blog** : `sujets-kyran.md` réécrit (509 requêtes lues, 29 en position 8 à 20 avec 5 impressions ou plus, aucune sans page qui y répond).
- **À décider (Corentin / PDG)** : toujours le désaccord entre `radar.md` (grille pros de la liste de contrôle) et `pros.html` ; prix non touchés.
- **Non fait** : contrôle KYRAN-01 de Merchant Center (adresse de la console introuvable, consigne du 02/12). Dimanche : ni audit (lundi) ni mesure GEO (jeudi).

### 2026-12-05 : run quotidien n° 42 (samedi)

**Verdict : En progrès.**

- **Contexte** : `wt-routine-seo` sans dépôt : worktree `wt-seo-2026-12-05` créé depuis `kyran-site`. Build par `build-commit.yml`. Le `reste-a-faire.json` du 05/12 00:07 (venv introuvable) demandait de refaire le passage complet : fait. Disque C: à 95 Go libres au départ (sous les 100 Go), rien d'effaçable chez KYRAN.
- **Google** (28 j au 04/12, dernier jour provisoire) : 266 clics, 10 923 impressions, CTR 2,44 %, position 8,9. Sur 7 jours (28/11 → 04/12) : 58 clics (-41 %), 2 962 impressions (-3 %). La baisse vient de `tarot-africain` : impressions par jour passées d'environ 100 début novembre à 25-35 depuis le 29/11 (position entre 5,7 et 7,0 sauf le 01/12), donc une baisse de demande ou d'affichage, pas de classement.
- **Bing** (7 j au 02/12) : 9 clics (0 %), 514 impressions (+43 %) ; 76 pages dans l'index (03/12). `GetUrlInfo` : `ou-acheter`, `pros`, `bon-cadeau`, `kyran-en-10-reponses`, `quel-pli-gagne` et 5 articles récents ne sont pas encore explorés par Bing, tous déjà envoyés par l'API et IndexNow (la plus ancienne soumission date du 26/11) ; rien à renvoyer.
- **Santé** (`seo-health.py --inspect 30 --psi`) : 68 pages en 200, 0 noindex, 0 canonical faux, 0 JSON-LD invalide, PageSpeed mobile accueil 95, 30 pages indexées sur 30 inspectées. Seule anomalie : titre de 66 caractères sur `blog/jeux-cartes-adultes` (verrouillé jusqu'au 07/12).
- **Indexation** : 81 URL au sitemap, 3 pages envoyées à Bing et par IndexNow, 23 inspectées, 0 hors index, 0 demande Google à faire. **Contrôle prévu du 05/12** : les 10 pages demandées les 01 et 02/12 sont toutes réexplorées par Google (dernière exploration du 30/11 au 01/12 ; `jeux-cartes-seniors` 21/10 → 01/12, `jeux-cartes-adultes` 21/10 → 30/11, `jeux-bluff-pari` 06/11 → 30/11), et `video-regles` est enfin « Envoyée et indexée » (exploration du 02/12). Les mesures de #330, #321 et du titre du 09/11 redeviennent lisibles à partir de maintenant.
- **Action livrée** : deux liens internes vers le dossier `blog/skyjo-magilano-chiffres-reference` (3 liens de contenu seulement), depuis `alternatives-uno` (793 impressions, mention « Skyjo (2015) ») et `jeux-famille` (mention de Skyjo dans l'avis tranché). Cause : « magilano wikipédia » 37 impressions en position 9,3, « alexander bernhardt wikipédia » 6, « skyjo wikipedia » 5 arrivent sur `jeux-comme-skyjo` alors que le dossier, qui les couvre, n'est qu'à 8,8 pour « magilano » (12 impressions). Mesure : mêmes requêtes le 19/12 et le 02/01, si Google a réexploré les deux pages.
- **Source** (changement du 29/11) : page découverte par Bing non explorée, états d'indexation de l'indexeur périmés (3 pages vues « non réexplorées » le 24/11 étaient en fait réexplorées), requêtes de marque et d'éditeur à position 8 à 13. Rien de saisonnier : aucune requête « noël » ou « cadeau » avec impressions sur 28 jours (2 impressions en tout).
- **Vers le blog** : `sujets-kyran.md` réécrit (516 requêtes lues, 32 en position 8 à 20 avec 5 impressions ou plus, aucune sans page qui y répond).
- **À décider (Corentin / PDG)** : toujours le désaccord entre `radar.md` (grille pros de la liste de contrôle) et `pros.html` ; prix non touchés.
- **Non fait** : contrôle KYRAN-01 de Merchant Center (adresse de la console introuvable, consigne du 02/12). Samedi : ni audit (lundi) ni mesure GEO (jeudi).

### 2026-12-04 : run quotidien n° 41 (vendredi)

**Verdict : En progrès.**

- **Contexte** : `wt-routine-seo` sans dépôt : worktree `wt-seo-2026-12-04` créé depuis `kyran-site`. Build par `build-commit.yml`. Le `reste-a-faire.json` du 04/12 00:07 (venv introuvable) demandait de refaire le passage complet : fait. Disque C: à 72 Go libres (sous les 100 Go) : cache uv sans rien à purger ; `Windows.old` et les caches Majordia ne sont pas à KYRAN, laissés à Corentin.
- **Google** (28 j au 02/12) : 263 clics, 10 839 impressions, CTR 2,43 %, position 8,8. Sur 7 jours (27/11 → 03/12, dernier jour provisoire) : 66 clics (-32 %), 3 067 impressions (+4 %). `tarot-africain` : 13 → 2 clics sur 7 jours, impressions 534 → 269, position inchangée (6,0) ; requête « tarot africain » en position 2,9 : à rouvrir le 08/12 comme prévu.
- **Bing** (7 j au 01/12) : 9 clics (0 %), 472 impressions (+42 %) ; 76 pages dans l'index (02/12).
- **Santé** (`seo-health.py --inspect 30 --psi`) : 68 pages en 200, 0 noindex, 0 canonical faux, 0 JSON-LD invalide, PageSpeed mobile accueil 96, 30 pages indexées sur 30 inspectées. Seule anomalie : titre de 66 caractères sur `blog/jeux-cartes-adultes` (verrouillé jusqu'au 07/12).
- **Indexation** : 81 URL au sitemap, 4 pages envoyées à Bing et par IndexNow, 25 inspectées, `bon-cadeau.html` nouvellement indexée par Google (demande du 03/12), 0 hors index depuis 7 jours, aucune demande à faire.
- **Action livrée** : deux liens internes à l'ancre « jeux de cartes à deux » vers `blog/jeux-duo-couples` depuis `tarot-africain` (section « à 2 joueurs », 2 190 impressions sur 28 j) et `blog/jeux-comme-skyjo` (fiche Lost Cities, 847 impressions). Cause : « jeux de carte a deux » 59 impressions en position 43,2 et « jeux de cartes à deux » 19 en position 29,9 (90 jours), page à 11 liens entrants, aucun depuis ces deux pages fortes. Aucun titre ni description touché. Mesure : mêmes requêtes le 18/12 (J+14) et le 01/01 (J+28), si Google a réexploré la page.
- **Source** (changement du 29/11) : anomalies seo-health (une seule, verrouillée), requêtes en position 21 à 40 (7 requêtes, 5 déjà traitées le 16/11 et le 30/11), pas de page découverte non indexée. Requêtes 8 à 20 non relues.
- **Vers le blog** : `sujets-kyran.md` réécrit (503 requêtes lues, 32 en position 8 à 20 avec 5 impressions ou plus, aucune sans page qui y répond).
- **À décider (Corentin / PDG)** : toujours le désaccord entre `radar.md` (« Pros : 8 € dès 10, 7 € dès 50 ») et `pros.html` (6 € dès 10, 5,50 € dès 20, 5 € dès 50). Prix non touchés.
- **Non fait** : contrôle KYRAN-01 de Merchant Center (adresse de la console introuvable, consigne du 02/12). Vendredi : ni audit (lundi) ni mesure GEO (jeudi).

### 2026-12-03 : run quotidien n° 40 (jeudi)

**Verdict : En progrès.**

- **Contexte** : `wt-routine-seo` sans dépôt (comme le 28/11 et le 30/11) : worktree `wt-seo-2026-12-03` créé depuis `kyran-site`. Build par `build-commit.yml`. Le `reste-a-faire.json` du 03/12 00:07 (venv introuvable dans `wt-routine-seo`) demandait de refaire le passage complet : fait.
- **Google** (28 j au 02/12, dernier jour provisoire) : 254 clics, 10 659 impressions, CTR 2,38 %, position 8,8. Sur 7 jours (26/11 → 02/12) : 60 clics (-41 %), 3 086 impressions (+8 %).
- **Bing** (7 j au 30/11) : 10 clics (-9 %), 433 impressions (+39 %) ; 76 pages dans l'index (01/12).
- **Santé** (`seo-health.py --inspect 30 --psi`) : 68 pages en 200, 0 noindex, 0 canonical faux, 0 JSON-LD invalide, PageSpeed mobile accueil 96, 29 pages indexées sur 30 inspectées. Anomalies : titre de 66 caractères sur `blog/jeux-cartes-adultes` (changement prévu le 07/12) ; description de 161 caractères sur `blog/calendrier-avent-kyran-concours` (corrigée dans cette passe). L'anomalie `pros.html` du 02/12 n'existe plus : le titre en ligne fait 56 caractères depuis le changement de prix de Corentin du 02/12.
- **Indexation** : 81 URL au sitemap, 21 pages envoyées à Bing et par IndexNow, 41 inspectées, 0 nouvellement indexée, 0 hors index depuis 7 jours ; seule `bon-cadeau.html` (créée le 02/12) est « Détectée, actuellement non indexée » : demande d'indexation faite et confirmée dans la Search Console.
- **Actions livrées** (PR #422) : 1) liens HTML vers `bon-cadeau.html` dans le texte de `cadeau-noel`, `idees-cadeaux-jeu-de-cartes` et `jeux-cartes-noel-en-famille` (la page n'avait que des liens écrits en JavaScript et un lien du plan du site) ; `/bon-cadeau.html` ajouté à `roster.json` (la CI refuse sinon un lien interne inconnu) ; 2) description de `calendrier-avent-kyran-concours` ramenée de 161 à 159 caractères (page de 2 jours, texte de la description sinon identique). Mesure : inspection de `bon-cadeau` le 07/12 et le 14/12.
- **GEO (jeudi, mesure faite par un sous-agent Sonnet, `kpi-geo-kyran.csv`)** : Google mode IA 12/20 (record, contre 7 le 26/11), Gemini 6/20 (7), ChatGPT 3/20 (3), Claude websearch 0/20, Copilot et Perplexity bloqués (connexion). Nouvelles pages citées par Google : `jeux-plis-comparatif`, `jeux-cartes-moins-de-15-euros`, `regles-rikiki`, `jeux-comme-president`, `jeux-cartes-4-joueurs`. Domaines cités à la place : ludum.fr (7), regles-du-jeu.net (6), boardgamearena.com (6).
- **Mesure FAQ Codenames** (prévue le 03/12) : « meilleur jeu de société coopératif comme codenames ? » 5 impressions, position 8,0, 0 clic sur les 28 jours au 01/12 (la fenêtre précédente en comptait 46) : trop peu de données ; mesurer à nouveau le 15/12.
- **Vers le blog** : `sujets-kyran.md` réécrit (481 requêtes lues, 31 en position 8 à 20 avec 5 impressions ou plus, aucune sans page qui y répond).
- **À décider (Corentin / PDG)** : la liste de contrôle `radar.md` (27/11) écrit encore « Pros : 8 € dès 10, 7 € dès 50 », alors que `pros.html` annonce depuis le 02/12 6 € dès 10, 5,50 € dès 20, 5 € dès 50 (commit de Corentin). Prix non touchés par la routine ; la liste est à mettre à jour par son propriétaire.
- **Non fait** : contrôle KYRAN-01 de Merchant Center (adresse de la console introuvable, consigne du 02/12 : ne plus chercher sans l'adresse).

### 2026-12-02 : run quotidien n° 39 (mercredi)

**Verdict : En progrès.**

- **Contexte** : worktree `wt-seo-2026-12-02` (créé depuis `kyran-site`). Build des fichiers générés par le workflow `build-commit.yml`, pas sur le PC. Le `reste-a-faire.json` du 02/12 00:07 (ouvrier sans IA en erreur, venv introuvable) demandait de refaire le passage complet : fait.
- **Google** (28 j au 01/12, dernier jour provisoire) : 253 clics, 10 507 impressions, CTR 2,41 %, position 8,7. Sur 7 jours (25/11 → 01/12) : 65 clics (-38 %), 3 103 impressions (+10 %). Dernières 24 h : 10 clics et 427 impressions contre 10 clics et 343 impressions aux mêmes heures 7 jours plus tôt.
- **Bing** (7 j au 29/11) : 8 clics (-20 %), 400 impressions (+36 %) ; 76 pages dans l'index (30/11).
- **Santé** (`seo-health.py --inspect 30 --psi`) : 68 pages testées, toutes en 200, 0 noindex, 0 canonical faux, 0 JSON-LD invalide, PageSpeed mobile accueil 96, 29 pages indexées sur 30 inspectées. Anomalies : titre de 66 caractères sur `pros.html` (créée le 30/11, titre non touché : moins de 28 jours) et sur `blog/jeux-cartes-adultes` (changement prévu le 07/12, voir le backlog).
- **Indexation** (`indexer.py run --site kyran`) : 79 URL au sitemap, 4 pages envoyées à Bing et par IndexNow (`avent`, `prix-jeux-de-cartes-releve`, `jeux-soiree-amis`, `meilleurs-jeux-apero`), 25 inspectées, `pros.html` nouvellement indexée par Google, 0 hors index, rien à demander à Google. En plus, 6 demandes d'indexation manuelles faites dans Search Console pour les pages restantes du backlog du 30/11 (`jeu-apero`, `jeux-famille`, `cadeau-anniversaire`, `marche-jeux-de-cartes-2026-2027`, `jeux-cartes-seniors`, `regles-rikiki`) : les 10 pages du constat du 30/11 sont maintenant toutes demandées. `regle.html` a été réexplorée le 30/11.
- **Action livrée** (données structurées, audit du 30/11 action 7) : `dateModified` ajouté au nœud WebPage de `index.html` et `regle.html`, les deux seules pages du top 10 qui n'en avaient pas ; le build le remplace par la date réelle du manifeste, aucune date inventée. Mesure : lecture du JSON-LD en ligne le 03/12.
- **Vers le blog** : `sujets-kyran.md` réécrit (468 requêtes lues, aucune ne passe le critère avec certitude, `jeux-trahison-cachee` vérifié : c'est une redirection vers `jeux-bluff-pari`).
- **À surveiller** : `tarot-africain` 13 → 2 clics sur 7 jours (impressions 586 → 325, position 6,4 → 5,2) ; variation sur un seul relevé, pas d'action ; rouvrir le 08/12 comme prévu.
- **GEO** : mercredi, pas de mesure (jeudi). Dernière : 26/11.


### 2026-12-01 : run quotidien n° 38 (mardi)

**Verdict : En progrès.**

- **Contexte** : worktree `wt-seo-2026-12-01` (créé depuis `kyran-site`, `wt-routine-seo` est toujours sans dépôt). Build des fichiers générés par le workflow `build-commit.yml`, pas sur le PC.
- **Google** (28 j au 30/11, dernier jour provisoire) : 252 clics, 10 336 impressions, CTR 2,44 %, position 8,7. Sur 7 jours (24 → 30/11) : 65 clics (-32 %), 3 049 impressions (+12 %). Dernières 24 h : 8 clics contre 22 aux mêmes heures 7 jours plus tôt (jour provisoire, pas d'action).
- **Bing** (7 j au 28/11) : 9 clics (+0 %), 400 impressions (+47 %) ; 77 pages dans l'index (29/11).
- **Santé** (`seo-health.py --inspect 30 --psi`) : 68 pages testées, toutes en 200, 0 noindex, 0 canonical faux, 0 JSON-LD invalide, PageSpeed mobile accueil 96, 29 pages indexées sur 30 inspectées (la 30e est `pros.html`, page du 30/11). Seule anomalie : titre de 66 caractères de `pros.html` ; page créée le 30/11, titre verrouillé 28 jours, non touché.
- **Indexation** (`indexer.py run --site kyran`) : 79 URL au sitemap, 10 nouvelles ou modifiées envoyées à Bing et par IndexNow, 30 inspectées, 1 hors index (`pros.html`). Demandes d'indexation Google faites dans Search Console : `pros`, puis les pages du backlog du 30/11 jamais réexplorées depuis octobre (`jeux-cartes-adultes`, `jeux-cartes-ados`, `jeux-bluff-pari`, `jeux-cartes-moins-de-15-euros`), 5 au total, toutes confirmées « Indexation demandée ». Restent à demander : `jeu-apero`, `jeux-famille`, `cadeau-anniversaire`, `marche-jeux-de-cartes-2026-2027`, `jeux-cartes-seniors`, `regles-rikiki`.
- **Action livrée** (maillage, fin du backlog du 30/11) : lien « jeux comme Dixit » depuis `jeux-soiree-amis` (ligne « soirée calme ») et `prix-jeux-de-cartes-releve` (paragraphe sur l'écart de prix de Dixit) ; lien « jeux comme Exploding Kittens » depuis `meilleurs-jeux-apero` (section Exploding Kittens, qui n'avait aucun lien entrant). Aucun titre ni description touché. Mesure : 14/12 (position et clics de `jeux-comme-dixit`, `jeux-comme-exploding-kittens`).
- **Merchant Center Bing** : contrôle du statut de KYRAN-01 non fait, l'adresse de la console Merchant Center n'a pas été retrouvée depuis le navigateur de Trio (pages « introuvable »). Reporté au 02/12 ; ne rien créer sur la page « Créer un compte ».
- **GEO** : mardi, pas de mesure (jeudi). Dernière : 26/11.

### 2026-11-30 : Microsoft Merchant Center (specialiste-seo-et-geo)

- Boutique « KYRAN » créée dans Microsoft Merchant Center (storeId 50179030), domaine validé par Bing Webmaster, statut « Approuvé ».
- Flux « Flux kyran-jeu.fr » (2141423, France, français, EUR) : téléchargement chaque nuit à minuit depuis `https://kyran-jeu.fr/google-merchant-feed.xml`. Pas encore chargé à 10 h 40 ; fichier chargé à la main dans « Default Catalog » (2141420) : 1 produit traité, 0 rejeté. Avertissement sans effet : colonnes `adwords_grouping`, `adwords_labels` ignorées.
- Fiche KYRAN-01 (9,99 €, `commander.html`) : « En instance » (revue Microsoft). Fiches gratuites seulement : aucune campagne, aucun moyen de paiement.
- À suivre : statut « Actif » les 01 et 02/12 ; puis un seul flux.

### 2026-11-30 : run quotidien n° 37 (lundi)

**Verdict : En progrès.**

- **Contexte** : `wt-routine-seo` est toujours sans dépôt ; le run travaille dans `wt-seo-2026-11-30` (worktree de `kyran-site`, branche `claude/seo-geo-2026-11-30`). Le build des fichiers générés est fait par le workflow `build-commit.yml`, pas sur le PC.
- **Google** (28 j au 29/11, dernier jour provisoire) : 254 clics, 10 048 impressions, CTR 2,53 %, position 8,7. Sur 7 jours (23 → 29/11) : 69 clics (-24 %, dimanche provisoire), 2 911 impressions (+9 %). Audit Opus, 28 j au 28/11 contre les 28 précédents : 257 clics contre 175, 10 019 impressions contre 8 072.
- **Bing** (7 j au 27/11) : 9 clics (+12 %), 375 impressions (+45 %) ; 76 pages dans l'index.
- **Santé** (`seo-health.py --inspect 30 --psi`) : 0 noindex, 0 canonical faux, PageSpeed mobile accueil 96, 30 pages inspectées sur 30 indexées. Seule anomalie : titre de 66 caractères de `blog/jeux-cartes-adultes` (verrouillé jusqu'au 07/12).
- **Indexation** (`indexer.py run --site kyran`) : 78 URL au sitemap, 0 nouvelle ou modifiée, 20 inspectées, 0 hors index, rien à demander ni à envoyer à Bing.
- **GEO** : lundi, pas de mesure (jeudi). Dernière : 26/11.
- **Audit hebdomadaire** (sous-agent Opus) : [`seo/audit-hebdo-2026-11-30.md`](seo/audit-hebdo-2026-11-30.md). Constat principal : 10 pages modifiées en novembre n'ont pas été réexplorées par Google depuis octobre, donc plusieurs mesures en cours (FAQ #330 et #321, titre du 09/11) ne mesurent rien tant qu'elles ne le sont pas.
- **Actions (source de changement : position 21 à 40 et audit, pas les requêtes 8 à 20 déjà couvertes)** : (1) `jeux-cartes-4-joueurs` : section « Jeux de cartes classiques à 4 joueurs » (tableau paquet 32, 52, 54 cartes, source regles-du-jeu.net relue le 30/11, requêtes « jeux de cartes a 4 » position 30 à 33) ; (2) maillage : 3 liens vers `jeux-comme-skull-king`, 1 vers `jeux-comme-dixit`, 2 vers `jeux-comme-skyjo#skyjo-cartes-classiques`. Aucun titre ni description touché.
- **Non fait** : action 1 de l'audit (réexploration des 10 pages) : l'indexeur n'en a demandé aucune (0 hors index) et la mission interdit toute autre soumission ; ajoutée au backlog. Liens Exploding Kittens et Dixit restants : pas de mention naturelle trouvée.
- **Vers le blog** : `sujets-kyran.md` réécrit (2 pistes à priorité basse, chiffres du jour).
- **Doc partagé** : non mis à jour (lecture trop lourde pour une passe sans personne) ; le journal et la base du dépôt font foi.
- **Réévaluation** : `jeux-cartes-4-joueurs` : mesurer les requêtes « jeux de cartes a 4 », « jeu de carte a 4 » le 14/12 (J+14) et le 28/12 (J+28).

### 2026-11-29 : run quotidien n° 36 (dimanche)

**Verdict : Stable.**

- **Contexte** : le passage de 00:33 s'était arrêté après le relevé des KPI (commit « wip » 08fd6e92 sur `claude/seo-geo-2026-11-29`). Ce run le reprend dans le worktree `wt-seo-2026-11-29` : `wt-routine-seo` est de nouveau sans dépôt (il ne contient que `.secrets/` et `reste-a-faire.json`, lu puis supprimé : « ouvrier sans IA en erreur, fais le passage comme d'habitude »).
- **Google** (20 → 26/11, jours complets) : 97 clics (+70 %, contre 57), 2 958 impressions (+18 %). Les 27 et 28/11 sont provisoires (15 clics / 499 impressions et 5 clics / 257 impressions). Pages en baisse : `tarot-africain` (419 impressions contre 642, position 5,3 contre 7,0, 9 clics contre 10). `jeux-cartes-ados` passe de la position 19,5 à 11,0 depuis la FAQ de la PR #330 (mesure prévue le 02/12).
- **Bing** : 76 à 78 pages dans l'index, 0 erreur d'exploration.
- **Santé** (`seo-health.py --inspect 30 --psi`) : 0 noindex, 0 canonical faux, PageSpeed mobile accueil 96, 30 pages inspectées sur 30 indexées. Seule anomalie : `blog/jeux-cartes-adultes` a un titre de 66 caractères.
- **Indexation** (`indexer.py run --site kyran`) : 78 URL au sitemap, 0 nouvelle ou modifiée, 20 inspectées par Google, 0 hors index, 0 page à demander, `a-pousser-kyran.md` vide. Rien à envoyer à Bing ni à Google.
- **GEO** : dimanche, pas de mesure (jeudi). Dernière : 26/11.
- **Action** : aucune page modifiée, et c'est voulu. Pistes de la rotation examinées : (1) positions 8 à 20 : « tarot africain en ligne » (section `#en-ligne` et FAQ en place), « jeu de carte à 4 » et ses 4 variantes, 52 impressions en tout (page avec réponse directe et 6 questions de FAQ, dont « Quel est le meilleur jeu de cartes à 4 joueurs ? »), « magilano wikipédia » (l'article `skyjo-magilano-chiffres-reference` existe et `jeux-comme-skyjo` y renvoie), « le jeu du paquet anniversaire » (8 impressions) ; (4) données structurées : aucune alerte ouverte, le correctif `license` de `/communaute.html` du 27/11 est en ligne. Le titre de `blog/jeux-cartes-adultes` (66 caractères) est verrouillé jusqu'au 07/12 par la règle des 28 jours (changé le 09/11) : réécriture à 60 caractères ou moins inscrite au backlog pour cette date.
- **Vers le blog** : `sujets-kyran.md` réécrit, mêmes trois pistes à priorité basse, chiffres du jour.
- **Doc partagé** : non mis à jour (lecture trop lourde pour une passe sans personne) ; le journal et la base du dépôt font foi.

### 2026-11-28 : run quotidien n° 35 (samedi)

**Verdict : En progrès.**

- **Contexte** : le worktree `wt-routine-seo` était cassé (son dépôt `.git/worktrees/wt-routine-seo` avait disparu, dossier verrouillé) ; le run a travaillé dans un worktree neuf `wt-seo-2026-11-28` (secrets recopiés). À supprimer ou remettre en état par la prochaine passe.
- **Google** (21 → 27/11, 27/11 provisoire) : 92 clics (+35 %), 2 822 impressions (+10 %). 28 jours : 247 clics, 9 546 impressions, CTR 2,59 %, position 8,6. Hausses : `alternatives-uno` (1 → 8 clics), `jeux-comme-6-qui-prend` (3 → 8), `jeux-comme-exploding-kittens` (0 → 5), `jeux-coop-cartes` (0 → 4), requête « kyran » (2 → 6 clics, position 1,4). `tarot-africain` : 12 clics, 489 impressions (631 la semaine d'avant), position 5,7.
- **Bing** (19 → 25/11) : 9 clics (-18 %), 359 impressions (+53 %), 76 pages dans l'index (26/11).
- **Santé** (`seo-health.py --inspect 30 --psi`) : 0 noindex, 0 canonical faux, TTFB médian 157 ms, PageSpeed mobile accueil 96, 30 pages inspectées sur 30 indexées. 1 anomalie : description de `blog/jeux-cartes-originaux` à 162 caractères.
- **Indexation** : indexeur passé (18 pages envoyées à Bing et IndexNow, sitemap renvoyé à Google, 43 inspectées). 6 pages nouvellement indexées par Google : `ou-acheter`, `jeux-cartes-enfants-8-ans`, `nouveaux-jeux-de-cartes-2027`, `jeux-cartes-originaux`, `meilleurs-jeux-de-cartes-2026`, `idees-cadeaux-jeu-de-cartes`. 3 hors index : `jeux-cartes-10-12-ans`, `jeux-cartes-noel-en-famille`, `jeux-de-societe-pas-chers` ; les 3 demandes Google faites, « Indexation demandée » lue, enregistrées par `mark-requested`. Aucune page à pousser (liste `a-pousser-kyran.md` vide).
- **GEO** : samedi, pas de mesure (jeudi). Dernière : 26/11.
- **Action** (piste 4, correctif technique) : description de `blog/jeux-cartes-originaux` ramenée de 162 à 160 caractères (« âge et prix du » devient « âge, prix au »), page créée le 26/11, aucune mesure de position avant ; journal des titres mis à jour (réévaluation 26/12). PR #373.
- **Écarté, avec preuve** : « whist variante » (arrive sur la redirection `whist-moderne` vers `whist-22`, dont la FAQ « Quelles sont les variantes du Whist ? » répond déjà), « skyjo variante » (titre, section et FAQ dédiés), « jeu de carte à 5 » (`jeux-cartes-5-joueurs` redirige vers la page « à 5 ou 6 joueurs »).
- **Vers le blog** : `sujets-kyran.md` réécrit (aucun sujet ne passe le critère ; 3 pistes à priorité basse).
- **Doc partagé** : non mis à jour (lecture trop lourde pour une passe sans personne) ; le journal et la base du dépôt font foi.

### 2026-11-27 (après-midi) : alerte « Métadonnées d'image » (t111) et plan marque (spécialiste SEO et GEO)

- **Alerte Search Console du 27/11** (non critique) : champs `license` et `acquireLicensePage` manquants sur
  2 images, toutes deux sur `/communaute.html` (`kyran-2026-11-24-kev-clz-aimelesjeux-581148-1.jpg` et `-2.jpg`).
- **Correctif** : PR #362 (fusionnée le 27/11, CI verte) : `scripts/generate-community.mjs` pose `license`
  (`/communaute.html#droits`) et `acquireLicensePage` (publication Instagram d'origine) sur chaque ImageObject.
  En ligne vérifié par `curl` ; test des résultats enrichis du 27/11 : « Métadonnées d'image », 2 éléments
  valides, sans avertissement. « Valider la correction » : commencée le 27/11 pour les 2 problèmes.
- **Reste non critique** : « Articles » (9 SocialMediaPosting de la même page) : champ `image` manquant
  (facultatif). Publications intégrées par iframe, aucun fichier hébergé : laissé tel quel.
- **Plan marque** : [`seo/plan-marque-2026-12.md`](seo/plan-marque-2026-12.md). Départ : n°1 sur Google et Bing
  pour les 3 requêtes (relevé direct). Le relevé `curl-neutre` donne Bing « absent » à tort.

### 2026-11-27 : run quotidien n° 34 (vendredi)

**Verdict : En progrès.**

- **Google** (19 → 24/11, 6 jours complets ; 25 et 26/11 provisoires) : 90 clics, 2 474 impressions, contre 52 clics et 2 490 impressions du 12 au 18/11 (7 jours) : environ 15 clics par jour contre 7. Position moyenne autour de 7,5. Hausses nettes : `alternatives-uno` (8 clics, position 6,7), `jeux-comme-6-qui-prend`, `jeux-comme-codenames`, `jeux-coop-cartes` (position 8,3 → 4,5). `kpi-quotidiens.csv` et `mouvements.json` mis à jour.
- **Bing** (25/11) : 1 clic, 65 impressions, 72 pages indexées, 0 erreur de crawl.
- **Santé** (`seo-health.py --inspect 30 --psi`) : 76 URL au sitemap, 68 en 200 sur l'échantillon contrôlé, 0 `noindex`, 0 canonical faux, JSON-LD valide, TTFB médian 141 ms, PageSpeed mobile accueil 96, 27 pages indexées sur 30 inspectées. 3 anomalies de longueur : titre de 66 caractères sur `blog/jeux-cartes-adultes` (verrouillé jusqu'au 07/12), et deux descriptions trop longues, corrigées (voir Action).
- **Indexation** : indexeur passé, rapport du 26/11 lu ; 3 pages nouvellement indexées, 7 encore hors index. Demandes Google faites à la main dans la Search Console (profil kyran) : `ou-acheter`, `blog/meilleurs-jeux-de-cartes-2026`, `blog/nouveaux-jeux-de-cartes-2027`, `blog/idees-cadeaux-jeu-de-cartes` (confirmées et enregistrées par `mark-requested`). `blog/jeux-cartes-enfants-8-ans` : le test d'URL active est resté bloqué plus de six minutes chez Google, demande annulée sans réessai ; `jeux-cartes-originaux` et `jeux-de-societe-pas-chers` non tentées. À refaire demain (l'indexeur les remontera).
- **GEO** : vendredi, pas de mesure (dernière : 26/11). Questions à 0 sur les deux dernières mesures : 1, 3, 13, 15, 16, 17, 19, 20 ; action dédiée à planifier lundi.
- **Action** (piste 4, correctif technique) : deux descriptions de pages créées les 25 et 26/11 dépassaient les 160 caractères (risque de coupure dans les résultats) : `quel-pli-gagne.html` (164 → 160) et `blog/jeux-cartes-enfants-8-ans` (163 → 155). Pages jamais indexées, sans historique de classement : la règle des 28 jours n'a rien à protéger ici, mais elle est notée au journal des titres (réévaluation le 25/12). Aucun titre touché.
- **Écarté, avec preuve** : `regle.html` (section `#annonce-nombre-de-plis` et titre déjà alignés), `jeux-comme-dixit` (FAQ contient déjà « jeu comme Dixit »), `jeux-cartes-solo` et `jeux-cartes-4-joueurs` (réponse directe et FAQ de 6 questions déjà là).
- **À surveiller** : « tarot africain règle » (1 387 impressions, 2 clics, position 6,0), description verrouillée jusqu'au 08/12 ; mesures P2 du backlog aux 01, 02, 03, 14 et 15/12.
- **Search Console, Métadonnées d'image (27/11 matin, directrice marketing)** : 2 avertissements non critiques (`license`, `acquireLicensePage`) sur les 2 photos de `communaute.html`. Corrigé dans `scripts/generate-community.mjs` (PR #362) : `license` → `communaute.html#droits`, `acquireLicensePage` → publication Instagram d'origine. En ligne, validation lancée pour les deux avertissements le 27/11.
- **Doc partagé** : non mis à jour (lecture du document trop lourde pour une passe sans personne, comme le 26/11) ; le journal et la base du dépôt font foi. À reprendre au prochain run par ids.

### 2026-11-26 (nuit) : contrôle technique des 24 pages cibles t101 (directeur technique)

- Contrôlé : vitesse (images, scripts), JSON-LD (BlogPosting, FAQPage, ItemList), liens internes et 98 liens externes, lien vers l'accueil.
- 5 défauts trouvés, 5 corrigés : cible « jeu de plis » vers une redirection ; 3 pages sans lien vers `/` ; image de la boîte en pleine taille (144 Ko) sur 23 pages, passée en 360/740 px. Aucun titre touché. Détail : `_notes/seo/requetes-larges.md`.

### 2026-11-26 : run nocturne n° 33 (jeudi)

**Verdict : En progrès.**

- **Google (7 j, 17 → 23/11)** : 96 clics (+118 %, contre 44), 2 728 impressions (+9,3 %). Les jours du 24 et 25/11 sont provisoires (12 clics / 377 impressions et 5 clics / 191 impressions) ; `kpi-quotidiens.csv` mis à jour (lignes 23 à 25/11).
- **Bing (7 j)** : 11 clics (+57 %), 312 impressions (+70 %), 69 pages indexées.
- **Santé** (`seo-health`, relevé de la routine) : 69 URL au sitemap, 69 en 200, 0 noindex, 0 canonical faux, JSON-LD valide, 73 pages indexées sur 77 inspectées. Un titre au-dessus de la longueur cible, déjà dans les pages verrouillées ou limite : rien touché.
- **Indexation** : l'indexeur du relevé de minuit avait échoué (SSL EOF sur le sitemap) ; relancé à la main, il passe : 12 pages envoyées à Bing et IndexNow, sitemap renvoyé à Google, 12 inspectées, 3 hors index (les trois pages neuves du 25/11). Demandes Google faites et confirmées (« Indexation demandée » lue) pour `blog/apprendre-jeu-cartes-fetes`, `blog/initiation-kyran-fetes` et `quel-pli-gagne`, puis `mark-requested`.
- **GEO (jeudi, 20 questions, mesure par sous-agent)** : Google mode IA 7/20, Gemini 7/20 (5 liens, 2 mentions), ChatGPT 3/20, WebSearch Claude 0/20 ; Copilot et Perplexity bloqués (connexion exigée). Concurrents les plus cités : philibertnet.com, ludum.fr, boardgamearena.com. Gemini compte parfois une puce « KYRAN » sans page précise ; réponses pas stables d'un essai à l'autre. Détail : `kpi-geo-kyran.csv` (dossier routines-trio/geo).
- **Action du jour** : `blog/jeux-comme-codenames` : la question FAQ « Quel est le meilleur jeu coopératif comme Codenames ? » devient « Quel est le meilleur jeu de société coopératif comme Codenames ? », mot pour mot la requête réelle (46 impressions, position 6,5, 0 clic sur 28 j). Une question reformulée, pas ajoutée (la page en a deux). Titre et description non touchés. Build et 111 tests verts. Mesure : 03/12 et 15/12.
- **À surveiller** : `tarot-africain` « tarot africain règle » passe de 234 impressions et 7 clics (12/10 → 08/11) à 1 387 impressions et 2 clics (28/10 → 24/11) à position 6,0 : plus d'affichages, presque plus de clics, signe d'un changement de page de résultats (réponse IA ou extrait) plutôt que d'un problème de la page. Description verrouillée jusqu'au 08/12 ; réexaminer le titre à cette date.
- **Écarté avec preuve** : « tarot africain autre nom » (question déjà dans `faq.html` et sur la page), « tarot africain en ligne » (section `#en-ligne` et FAQ déjà en place), « palmares spiel des jahres » (page dédiée existante). Création d'article : routine blog, qui lit `sujets-kyran.md` (réécrit). Doc partagé : non mis à jour ce run (lecture trop lourde, mis à jour au prochain).

### 2026-11-25 : run nocturne n° 32 (mercredi)

**Verdict : En progrès.**

- **Google (7 j, 16 → 22/11)** : 91 clics (+133 %, contre 39), 2 671 impressions (+8,2 %). Les jours du 23 et 24/11 sont provisoires (11 clics / 364 impressions et 8 clics / 172 impressions). Dernières lignes ajoutées à `kpi-quotidiens.csv`.
- **Bing (7 j)** : 10 clics (+25 %), 295 impressions (+83 %), 68 pages indexées.
- **Technique** : `reste-a-faire.json` lu et suivi (une URL Google à demander, aucun titre ni description verrouillé retouché). `video-regles` reste « inconnue de Google » (suivie depuis le 10/11) : canonical correct, présente au sitemap, hreflang présents, 19 pages y renvoient ; rien d'autre à corriger, on attend l'exploration.
- **Indexation** : demande Google faite pour `kyran-en-10-reponses.html` (« Indexation demandée » lue, `mark-requested` fait). Les « sortie_index » signalés sont des erreurs HTTP 500 de l'API d'inspection Google, pas des désindexations.
- **Action du jour** : PR #330 fusionnée, vérifiée en ligne (texte présent, accueil 200, `_notes/` en 404). Première question de la FAQ de `blog/jeux-cartes-ados` reformulée en « Quel jeu de société (de cartes) pour des ados en soirée ? » : la requête « jeu de société ados » (20 impressions sur 28 jours, position 44,8) et ses variantes arrivent sur cette page sans réponse dédiée. Une question reformulée, pas ajoutée (la page en a toujours cinq, limite du test : six). 111 tests verts.
- **Écarté avec preuve** : `tarot-africain`, `jeux-comme-skyjo`, `jeux-3-joueurs`, `jeux-cartes-4-joueurs`, `whist-22`, `jeux-comme-codenames` (déjà optimisés ; données minces ou position déjà bonne). Titres et descriptions verrouillés, création d'article (routine blog), netlinking sans envoi.
- **À mesurer** : FAQ « jeu de trahison » (24/11) le 01/12 et le 22/12 ; `jeux-3-joueurs` le 14/12 ; reformulation `jeux-cartes-ados` le 02/12 (requêtes « jeu de société ados », « jeux de société ado »).
- **Vers le blog** : `sujets-kyran.md` réécrit, deux sujets seulement (« jeu de plis moderne », « palmarès Spiel des Jahres »), les autres requêtes sont déjà couvertes.
- **Non mesuré** : robots d'IA, ventes, GA4 (absent du site, choix RGPD), rapport « IA générative » de Search Console. Mesure GEO le jeudi (26/11).
- **Leçon du jour** : quand une question de la FAQ couvre déjà l'intention, la reformuler avec les mots de la requête plutôt qu'en ajouter une presque identique ; 1 question reformulée, 0 ajoutée, la limite de six reste libre.
- **Doc partagé** : voir le message de fin de run.

### 2026-11-24 : run nocturne n° 31 (mardi)

**Verdict : En progrès.**

- **Google (7 j, 15 → 21/11)** : 75 clics (+82,9 %), 2 604 impressions (+10,2 %). La hausse vient de l'accueil, `alternatives-uno`, `jeux-comme-6-qui-prend`, `jeux-comme-dixit`. `tarot-africain` recule un peu (553 impressions contre 675). Jours provisoires : 22/11 (25 / 545) et 23/11 (3 / 69).
- **Bing** : 9 clics, 272 impressions, 68 pages indexées.
- **Technique** : 65 URL en 200, 0 noindex, 0 canonical faux, PageSpeed 96. 72 pages sur 73 indexées ; seule `video-regles` reste hors index (demande du 19/11, contenu vérifié, rien d'autre à corriger).
- **Indexation** : 19 URL envoyées à Bing (IndexNow), 4 pages nouvellement indexées par Google (dont `science-jeux-de-cartes-cerveau` et `jeux-debutants-adultes`). Aucune demande Google à faire aujourd'hui.
- **Réévaluations** : `jeux-soiree-amis` position 37,95 → 16,33 ; `jeux-3-joueurs` 26,4 → 25,1 ; `jeux-comme-codenames` et `jeux-cartes-4-joueurs` à suivre (données minces).
- **Action du jour** : FAQ « Quel jeu de trahison choisir entre amis ? » dans `blog/jeux-bluff-pari` (requête « jeu de trahison », position 17,0, 16 impressions ; réponse directe avec Saboteur et Bang!, faits déjà présents sur la page). Une question moins utile fusionnée pour rester dans la limite de 6. Mesurer le 1/12 et le 22/12.
- **Écarté** : titres et descriptions verrouillés (`titres_verrouilles`), création d'article (routine blog), netlinking sans envoi.
- **Vers le blog** : deux sujets écrits dans `sujets-kyran.md` (« jeu de trahison » et « le jeu du paquet anniversaire »).
- **Non mesuré** : robots d'IA, ventes, GA4 (absent du site, choix RGPD), rapport « IA générative » de Search Console. Mesure GEO le jeudi (26/11).
- **Doc partagé** : voir le message de fin de run.

### 2026-11-19 : run nocturne n° 30 (jeudi, mesure GEO)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 12/11 → 18/11, dernier jour provisoire) : 7 j 43 clics (+8 %), 2 267 impressions (+2 %) ; 28 j 188 clics, 8 878 impressions, CTR 2,12 %, position 8,7 ; 24 h (jusqu'au 18/11 14 h) 8 clics, 292 impressions (5 et 263 sept jours plus tôt). Hausse : `jeux-comme-skull-king` 1 → 6 clics, accueil 0 → 5, `jeux-comme-dixit` 0 → 3. Baisse sur de très faibles volumes : `jeux-cartes-6-joueurs` 4 → 0 (position 7,7 → 10,4), `alternatives-uno` 2 → 0. Pas d'action sur une variation de quelques clics.
- **Bing** (10/11 → 16/11) : 7 clics (+17 %), 184 impressions (+37 %) ; 66 pages dans l'index (17/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 63 URL du sitemap, 0 `noindex`, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, verrouillé jusqu'au 07/12), TTFB médian 172 ms, PageSpeed mobile accueil 96, inspection 28/30 indexées. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`, passé à 00:09) : 63 URL, 19 nouvelles ou modifiées envoyées à Bing et par IndexNow, 41 inspectées, 0 nouvellement indexée, 5 hors index. **5 demandes Google faites** (navigateur de Trio, profil `kyran`, enregistrées par `mark-requested`) : les articles neufs `cadeau-moins-de-10-euros` et `jeux-cartes-reveillon`, la page `jouer-en-ligne`, et de nouveau `jeux-debutants-adultes` (explorée le 22/09) et `video-regles` (« Google ne reconnaît pas cette URL »), toujours hors index à J+7 après la demande du 12/11. `video-regles` est correcte (200, canonical, `index, follow`, sitemap, 14 pages la lient) : rien à corriger côté page. Réinspection à J+3 (22/11) puis J+7.
- **Mesure GEO du jeudi** (sous-agent Sonnet, navigateur de Trio profil `kyran`, 20 questions, `kpi-geo-kyran.csv`) : Google mode IA 6/20 (9/20 le 12/11 ; perd les questions 1, 7 et 15), Gemini 3/20 (5/20), ChatGPT 3/20 (2/20 : questions 8, 9, 11), WebSearch 0/20. Copilot (connexion Microsoft) et Perplexity (inscription demandée) : `bloque`. Douze questions à 0 sur tous les moteurs : 1, 3, 4, 6, 7, 13, 14, 15, 16, 17, 19, 20. Concurrents les plus cités : boardgamearena.com (7), ludum.fr (6), espritjeu.com, regles2jeux.fr et wikipedia.org (5). Au 26/11 (trois semaines), les questions encore à 0 recevront une action dédiée.
- **Action** (piste 3, maillage de la question GEO 6) : `blog/jeux-cartes-moins-de-15-euros` (page attendue pour « idée cadeau jeu de cartes moins de 15 euros », à 0 partout) ne liait pas l'article neuf `cadeau-moins-de-10-euros`, qui la lie déjà. Ajout, dans sa conclusion, d'un lien « idées cadeaux à moins de 10 euros » (l'article en retient six jeux). Titres et descriptions inchangés. Mesure : question GEO 6 le 26/11 et le 03/12.
- **Écarté** : « tarot congolais » (18 impressions, position 6,4, 0 clic) : aucune source trouvée qui l'assimile au tarot africain (recherche du 19/11), donc rien d'écrit sur le site (règle « aucun fait inventé ») ; à confirmer par Corentin s'il connaît ce nom. Titres et descriptions : aucun candidat hors règle des 28 jours.
- **Vers le blog** : `sujets-kyran.md` réécrit (mêmes 3 requêtes passent le critère).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : « tarot congolais » est-il bien un autre nom du tarot africain ? (Corentin).

### 2026-11-18 : run nocturne n° 29 (mercredi)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 11/11 → 17/11, dernier jour provisoire) : 7 j 42 clics (+5 %), 2 362 impressions (+14 %) ; 28 j 188 clics, 8 908 impressions, CTR 2,11 %, position 8,7 ; 24 h (jusqu'au 17/11 17 h) 4 clics, 273 impressions (2 et 250 sept jours plus tôt). Hausse : `tarot-africain` 6 → 12 clics, `jeux-comme-skull-king` 1 → 6, `jeux-comme-6-qui-prend` 0 → 3, `jeux-comme-dixit` 0 → 3. Baisse sur de très faibles volumes : `jeux-cartes-6-joueurs` 4 → 0 clic (position 7,6 → 10,8), `jeux-cartes-4-joueurs` 2 → 0, `alternatives-uno` 2 → 0 (position stable 7,4). Pas d'action sur une variation de quelques clics.
- **Bing** (09/11 → 15/11) : 8 clics (+100 %), 161 impressions (+14 %) ; 66 pages dans l'index (15/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 60 URL du sitemap, 60 en 200, 0 `noindex`, 0 canonical faux, 0 JSON-LD invalide, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, changé le 09/11 : règle des 28 jours, réévaluation le 07/12), TTFB médian 172 ms, PageSpeed mobile accueil 96, inspection 30/30 indexées. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`, passé à 00:09) : 60 URL, 8 modifiées envoyées à Bing et par IndexNow (`minijeu`, `tarot-africain`, `jeux-grands-groupes`, `jeux-coop-cartes`, `jeux-comme-codenames`, `jeux-comme-dixit`, `alternatives-uno`, `jeux-soiree-amis`), 30 inspectées, 0 nouvellement indexée, 2 hors index : `jeux-debutants-adultes` (« Explorée, actuellement non indexée ») et `video-regles` (« Google ne reconnaît pas cette URL »), demandées le 12/11, suivies depuis le 10/11. Contrôle en ligne de `video-regles` : 200, canonical correct, `index, follow`, dans le sitemap : rien à corriger côté page. `google_a_demander` vide : aucune demande Google ce soir ; réinspection au J+7 (19/11), puis nouvelle demande si toujours hors index.
- **Actions** (actions 6 à 8 de l'audit du 16/11, maillage seulement ; titres et descriptions inchangés) : (6) trois liens « variantes de Skyjo » vers `jeux-comme-skyjo#variantes-skyjo` depuis `jeux-famille`, `jeux-sans-elimination` et `alternatives-uno` (la page n'avait que l'ancre « jeux comme Skyjo » : 13 liens). (7) `jeux-cartes-6-joueurs` portait déjà le H2 « Jeux de cartes à 5 joueurs : ce qui change entre cinq et six » (`#criteres`) ; ajout de trois liens « jeux de cartes à 5 joueurs » vers cette ancre depuis `jeux-famille`, `alternatives-uno` et `jeux-soiree-amis` (ancienne URL `jeux-cartes-5-joueurs` : 273 impressions, position 5,2). (8) `jeux-comme-6-qui-prend` : trois liens entrants de plus (`jeux-grands-groupes`, `jeux-cartes-6-joueurs`, `jeux-comme-skyjo`, de 4 à 7), `jeux-comme-dixit` : un lien (`jeux-famille`), et définition de « pli » et de « jeu de plis » dans l'intro de `jeux-plis-comparatif`. Question « autre nom » du Tarot Africain : déjà dans `faq.html` (FAQPage). Réévaluation le 25/11 (J+7) et le 16/12 (J+28) : « variante skyjo » (33 impressions, position 10,2), « jeu de plis » (15 impressions, position 37,3), `jeux-cartes-6-joueurs`.
- **Écarté** : titres et descriptions (aucun candidat hors règle des 28 jours) ; test GEO (jeudi seulement).
- **Vers le blog** : `sujets-kyran.md` réécrit (mêmes 3 requêtes passent le critère ; « skyjo avec jeu de carte classique » : 26 impressions mais position 23,9, déjà couverte par `jeux-comme-skyjo`).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-17 : run nocturne n° 28 (mardi)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 10/11 → 16/11, dernier jour provisoire) : 7 j 42 clics (−11 %), 2 327 impressions (+13 %) ; 28 j 187 clics, 8 911 impressions, CTR 2,10 %, position 8,6 ; 24 h (jusqu'au 16/11 15 h) 9 clics, 459 impressions (8 et 371 sept jours plus tôt). Hausse : `tarot-africain` 8 → 12 clics, `jeux-comme-skull-king` 1 → 6, `jeux-comme-6-qui-prend` 0 → 3. Baisse sur de très faibles volumes : `alternatives-uno` 4 → 0 clic (position stable 7,0), `jeux-cartes-6-joueurs` 4 → 0, `jeux-cartes-4-joueurs` 3 → 0 (position 9,7 → 12,4). Pas d'action sur une variation de quelques clics.
- **Bing** (08/11 → 14/11) : 7 clics (+17 %), 154 impressions (+7 %) ; 64 pages dans l'index (14/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 60 URL du sitemap, 60 en 200, 0 `noindex`, 0 canonical faux, 0 JSON-LD invalide, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, changé le 09/11 : règle des 28 jours, réévaluation le 07/12), TTFB médian 172 ms, PageSpeed mobile accueil 96, inspection 30/30 indexées. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`, passé à 00:08) : 60 URL, 7 modifiées envoyées à Bing et par IndexNow (`a-propos`, `communaute`, `blog/`, `jeux-comme-president`, `science-jeux-de-cartes-cerveau`, `alternatives-belote-coinche`, `jeux-3-joueurs`), 30 inspectées, **1 nouvellement indexée : `simulation.html`** (demandée le 16/11). Reste hors index : `jeux-debutants-adultes` (explorée le 22/09, demandée le 12/11) et `video-regles` (« Google ne reconnaît pas cette URL », demandée le 12/11, cinq jours sans effet). `google_a_demander` et `a-pousser-kyran.md` vides : aucune demande Google ce soir.
- **Actions** (actions 3, 4 et 5 de l'audit du 16/11, PR #243) : (3) `jeux-comme-codenames` : la FAQ « meilleur jeu coopératif comme Codenames » et la réponse en intro existaient déjà ; ajout de 3 liens entrants (`jeux-coop-cartes`, `jeux-soiree-amis`, `jeux-grands-groupes`, ancres « jeux comme Codenames », « alternatives à Codenames »). (4) `tarot-africain` : le H3 `#hors-3-5` devient « Tarot Africain à 2 joueurs, à 6 ou 7 : et en dehors de 3 à 5 joueurs ? » et s'ouvre sur une réponse directe (2 joueurs en ligne, 9 cartes chacun, sinon mieux vaut être trois ; faits déjà sur la page, source Board Game Arena) ; l'ancre `#hors-3-5` est inchangée. « À 3 » avait déjà sa section. (5) `jeux-soiree-amis` : 3 liens « jeux entre amis » depuis `alternatives-uno`, `jeux-comme-codenames` et `jeux-comme-dixit` (de 7 à 10 liens avec cette ancre). Titres et descriptions inchangés. Réévaluation le 24/11 (J+7) et le 15/12 (J+28) : « meilleur jeu coopératif comme Codenames » (49 impressions, position 6,7), « tarot africain a 2 » (22, position 6,0), « jeux entre amis » (page `jeux-soiree-amis`).
- **Écarté** : actions 6 à 8 de l'audit, aux prochains runs (budget). Question « autre nom » dans `faq.html` : à faire avec l'action 6.
- **Vers le blog** : `sujets-kyran.md` réécrit (mêmes 3 requêtes passent le critère ; « quel est le meilleur jeu de cartes rapide comme le skyjo ? », 16 impressions, position 8,0, est couverte par `jeux-comme-skyjo`).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-16 : run nocturne n° 27 (lundi, audit approfondi)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 09/11 → 15/11, dernier jour provisoire) : 7 j 36 clics (−35 %), 2 223 impressions (+11 %) ; 28 j 182 clics, 8 813 impressions, CTR 2,07 %, position 8,5 ; 24 h (jusqu'au 15/11 16 h) 15 clics, 496 impressions (11 et 428 sept jours plus tôt). Sur 45 jours (audit) : 280 clics contre 105 sur les 45 jours précédents, impressions 13 049 contre 6 435. Hausse : `tarot-africain` 8 → 11 clics, `jeux-comme-skull-king` 1 → 5, `alternatives-belote-coinche` 0 → 2. Baisse sur de très faibles volumes : `alternatives-uno` 4 → 0 clic (position stable 7,1), `jeux-cartes-6-joueurs` 5 → 0. Pas d'action sur une variation de quelques clics.
- **Bing** (07/11 → 13/11) : 9 clics (+125 %), 150 impressions (+1 %) ; 64 pages dans l'index (12/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 60 URL du sitemap, 60 en 200, 0 `noindex`, 0 canonical faux, 0 JSON-LD invalide, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, changé le 09/11 : règle des 28 jours, réévaluation le 07/12), TTFB médian 172 ms, PageSpeed mobile accueil 96, inspection 29/30 indexées. `check:site` OK. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`, passé à 00:08) : 60 URL, 9 modifiées envoyées à Bing et par IndexNow (accueil, `regle`, `faq`, `dossier-presse`, `simulation`, `jeux-cartes-solo`, `-ados`, `-adultes`, `jeux-strategie-legere`), 32 inspectées, **1 nouvellement indexée : `science-jeux-de-cartes-cerveau`** (explorée le 14/11 après la demande du 15/11). Reste hors index : `jeux-debutants-adultes` (explorée le 22/09, demandée le 12/11), `video-regles` (« Google ne reconnaît pas cette URL », demandée le 12/11, quatre jours sans effet) et la page neuve `simulation` (« Google ne reconnaît pas cette URL », créée le 15/11). `google_a_demander` et `a-pousser-kyran.md` vides.
- **Audit hebdomadaire** (sous-agent Opus) : rapport dans [`seo/audit-hebdo-2026-11-16.md`](seo/audit-hebdo-2026-11-16.md), 8 actions classées, ajoutées en tête du backlog. Constats : hausse portée par `tarot-africain` ; réservoir « jeu de carte à 3 / à 4 » ; `jeux-soiree-amis` seul vrai recul (850 → 252 impressions) ; 0 lien entrant Bing ; JSON-LD du blog sans défaut ; ancres internes trop uniformes.
- **Actions** (les deux premières de l'audit, périmètre SEO) : (1) `blog/jeux-3-joueurs` : section « Jeux de cartes classiques à 3 joueurs : que sortir avec un jeu de 32 ou 52 cartes ? » avec tableau (Belote, Rami, Président, Le 99, Canasta, Oh Hell!, paquet et règle à trois, faits relus sur regles-du-jeu.net le 16/11) et question de FAQ reformulée sur les classiques (6 questions, maximum du modèle). (2) ancres vers `jeux-cartes-4-joueurs` variées avec « jeu de cartes à 4 » depuis `alternatives-belote-coinche` et `jeux-comme-president` ; le titre de `jeux-cartes-4-joueurs` n'a pas été retouché (retouchée trois fois sur le fond du 08 au 13/11 : on laisse mesurer). Titres et descriptions inchangés. Réévaluation `jeux-3-joueurs` le 23/11 (J+7) et le 14/12 (J+28) : « jeu de carte a 3 » (position 34,6 le 18/10 → 14/11).
- **Écarté** : actions 3 à 8 de l'audit, à faire les prochains runs (budget). `tarot-africain` description verrouillée jusqu'au 08/12.
- **Vers le blog** : `sujets-kyran.md` réécrit (3 requêtes passent le critère : « jeu de trahison », « jeu de carte se jouant sur un tableau de 5 cases », « le jeu du paquet anniversaire » dont l'intention est à vérifier).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-15 : page `/simulation.html` (hors routine)

- Nouvelle page « Comment gagner à KYRAN : 10 000 parties simulées par algorithme » (Article, Dataset, FAQPage), ajoutée au sitemap, au plan du site et à `llms*.txt` ; preuves dans `/simulation/`.

### 2026-11-15 : run nocturne n° 26 (dimanche)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 08/11 → 14/11, dernier jour provisoire) : 7 j 31 clics (−40 %), 2 056 impressions (+8 %) ; 28 j 176 clics, 8 601 impressions, CTR 2,05 %, position 8,5 ; 24 h (jusqu'au 14/11 16 h) 2 clics, 311 impressions (6 et 298 sept jours plus tôt). Les clics reculent par très petits nombres (`jeux-comme-skyjo` 5 → 1, `jeux-comme-dixit` 4 → 0, `alternatives-uno` 3 → 1) ; `tarot-africain` stable en clics (6 → 6) avec 503 → 565 impressions, position 6,3 ; Search Console signale « tarot africain » +213 % d'impressions. Pas d'action sur une variation de quelques clics.
- **Bing** (06/11 → 12/11) : 7 clics (+133 %), 137 impressions (−12 %) ; 62 pages dans l'index (09/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 59 URL du sitemap, 59 en 200, 0 `noindex`, 0 canonical faux, 0 JSON-LD invalide, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, changé le 09/11 : règle des 28 jours, réévaluation le 07/12), TTFB médian 157 ms, PageSpeed mobile accueil 97, inspection 28/30 indexées. `check:site` OK. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`, passé à 00:07) : 59 URL, 8 nouvelles ou modifiées (dont les deux nouveaux articles `skyjo-magilano-chiffres-reference` et `marche-jeux-de-cartes-2026-2027`, tous deux déjà « envoyée et indexée » par Google) envoyées à Bing (9) et par IndexNow, 30 inspectées, 0 nouvellement indexée, 3 hors index : `video-regles` (« Google ne reconnaît pas cette URL », demandée le 12/11, trois jours sans effet), `jeux-debutants-adultes` (explorée le 22/09, non indexée, demandée le 12/11) et `science-jeux-de-cartes-cerveau` (explorée le 21/10, non indexée). **Demande Google faite pour `science-jeux-de-cartes-cerveau`** (navigateur de Trio, profil `kyran`, « Indexation demandée », enregistrée par `mark-requested`). `a-pousser-kyran.md` vide.
- **Veille / GEO** : pas de mesure GEO ce soir (jeudi seulement). Bing : « 6 wizard » (19 impressions sur 28 j) arrive sur `alternatives-wizard`, déjà en position 1 à 2 ; rien à faire.
- **Action** (piste 3, page presque orpheline) : `blog/science-jeux-de-cartes-cerveau` n'avait aucune « page d'origine » détectée par Google (sitemaps seulement) et quatre liens entrants de contenu (blog, `ressources-gratuites`, `jeux-cartes-seniors`, `jeux-memoire-concentration`). Ajout de trois liens avec l'ancre « jeux de cartes et cerveau : ce que disent les études » dans la conclusion de `jeux-cartes-solo`, `jeux-cartes-adultes` et `jeux-strategie-legere` (de 4 à 7 pages liantes). Titres et descriptions inchangés. Réinspection le 22/11 (J+7) ; si toujours « explorée, non indexée », la page de 4 586 mots est assez fournie : le levier sera l'autorité externe, pas le contenu.
- **Écarté** : `tarot-africain` (633 impressions, position 9,6, CTR 0,3 %) : description changée le 10/11, intouchable jusqu'au 08/12. `jeu-apero` (question GEO 13) et `jeux-cartes-6-joueurs` (14) ont déjà réponse directe en tête ; le manque est l'autorité externe. « jeux de cartes à deux » (position 33) : déjà six liens avec l'ancre exacte vers `jeux-duo-couples`.
- **Vers le blog** : `sujets-kyran.md` réécrit (deux requêtes passent le critère ; « magilano wikipédia » retirée, l'article du 14/11 y répond).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-14 : run nocturne n° 25 (samedi)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 07/11 → 13/11, dernier jour provisoire) : 7 j 41 clics (−11 %), 2 140 impressions (+17 %) ; 28 j 186 clics, 8 704 impressions, CTR 2,14 %, position 8,4 ; 24 h (jusqu'au 13/11 16 h) 5 clics, 339 impressions (3 et 257 sept jours plus tôt). Hausse : `tarot-africain` 4 → 9 clics, 471 → 623 impressions ; « tarot africain » 0 → 2 clics. Baisse sur de très faibles volumes : `jeux-3-joueurs` 104 → 58 impressions (position 14,4 → 21,2), `jeux-comme-dixit` 4 → 0 clic, `jeux-duo-couples` 30 → 13 impressions. Pas d'action sur une variation de quelques clics.
- **Bing** (04/11 → 10/11) : 5 clics (−17 %), 130 impressions (−16 %) ; 62 pages dans l'index (09/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 58 URL du sitemap, 58 en 200, 0 `noindex`, 0 canonical faux, 0 JSON-LD invalide, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, changé le 09/11 : règle des 28 jours, réévaluation le 07/12), TTFB médian 156 ms, PageSpeed mobile accueil 97, inspection 29/30 indexées. `check:site` et `check:jsonld` OK. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`, passé à 00:07) : 58 URL, 2 modifiées (`jeux-cartes-adultes`, `jeux-cartes-4-joueurs`, le maillage de la PR #217) envoyées à Bing et par IndexNow, 24 inspectées, 0 nouvellement indexée, 2 hors index (`video-regles`, `jeux-debutants-adultes`, demandes Google du 12/11). `google_a_demander` vide : aucune demande ce soir ; `a-pousser-kyran.md` vide (les deux pages n'ont pas encore 7 jours de suivi hors index).
- **Veille / GEO** : pas de mesure GEO ce soir (jeudi seulement). Piste 1 retenue d'après Search Console (groupe de requêtes « jeu de bluff »).
- **Action** (piste 1) : le groupe « jeu de bluff / jeux de bluff / jeu de carte bluff » cumule environ 100 impressions sur 28 j (35, 31, 30, 2…) en positions 30 à 44 et vise `blog/jeux-bluff-pari`, jamais retouchée sur le fond depuis le 25/10. Ajouts : question FAQ visible en tête, « Qu'est-ce qu'un jeu de bluff aux cartes ? » (trois familles de la page, JSON-LD généré), et trois liens avec l'ancre « jeu de bluff » depuis `jeux-soiree-amis`, `jeux-cartes-4-joueurs` et `jeux-cartes-6-joueurs` (de 11 à 14 pages liantes). Titre et description inchangés. Réévaluation le 21/11 (J+7, position de « jeu de bluff ») et le 12/12 (J+28).
- **Écarté** : `jeux-cartes-solo` (question GEO 20) : la page a déjà définition en tête, patience, prix datés du 02/11 et FAQ de six questions ; le manque est l'autorité externe, pas le contenu. `jeux-3-joueurs` et `jeux-cartes-4-joueurs` : retouchées les 08, 10 et 13/11, on laisse mesurer.
- **Vers le blog** : `sujets-kyran.md` réécrit (mêmes 3 requêtes passent le critère).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-13 : run nocturne n° 24 (vendredi)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 05/11 → 11/11, dernier jour provisoire) : 7 j 40 clics (−23 %), 2 166 impressions (+14 %) ; 28 j 193 clics, 8 747 impressions, CTR 2,21 %, position 8,4 ; 24 h (jusqu'au 12/11 6 h) 6 clics, 334 impressions (6 et 215 sept jours plus tôt). Hausse : `tarot-africain` 455 → 595 impressions, `jeux-cartes-6-joueurs` 1 → 4 clics, `jeux-cartes-4-joueurs` 63 → 93 impressions, `jeux-plis-comparatif` 0 → 2 clics. Baisse sur de très faibles volumes : accueil 3 → 0 clic, `jeux-3-joueurs` 104 → 64 impressions (position 14,9 → 18,3), `jeux-comme-dixit` 4 → 0. Pas d'action sur une variation de quelques clics.
- **Bing** (04/11 → 10/11) : 5 clics (−17 %), 130 impressions (−16 %) ; 62 pages dans l'index (05/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 58 URL du sitemap, 58 en 200, 0 `noindex`, 0 canonical faux, 0 JSON-LD invalide, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, changé le 09/11 : règle des 28 jours, réévaluation le 07/12), TTFB médian 156 ms, PageSpeed mobile accueil 96, inspection 29/30 indexées. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`) : 58 URL, 5 nouvelles ou modifiées (`dossier-presse`, `communaute`, `blog/`, `alternatives-belote-coinche`, `jeux-30-minutes`) envoyées à Bing et par IndexNow, 29 inspectées. **4 nouvellement indexées par Google après les demandes du 12/11** : `communaute`, `jeux-30-minutes`, `jeux-memoire-concentration`, `jeux-draft-encheres`. Hors index : `video-regles` (découverte, non indexée) et `jeux-debutants-adultes` (explorée, non indexée), déjà demandées le 12/11. `google_a_demander` vide : aucune demande ce soir ; `a-pousser-kyran.md` vide.
- **Veille / GEO** (piste 5, requête nouvelle « jeu de cartes où l'on annonce le nombre exact de plis qu'on va gagner, alternative au tarot africain et au Oh Hell », WebSearch) : KYRAN absent ; cités Board Game Arena (Whist 22, Oh Hell, Oh Seven), regles2jeux (Tiar, tarot africain), regles-du-jeu.net (Pili Pili), Gus&Co, Wikipédia. `jeux-plis-comparatif` répond déjà en tête : le manque est l'autorité externe, pas le contenu (relevé dans `_notes/geo-tests.md`).
- **Action** (piste 3, pages hors index) : maillage vers `blog/jeux-debutants-adultes` avec l'ancre « jeux de société pour débutants adultes » depuis `jeux-cartes-adultes` et `jeux-cartes-4-joueurs` (conclusions), qui passe de 11 à 13 pages liantes. Titres et descriptions inchangés. Réinspection le 19/11 (J+7) ; `video-regles` (14 liens entrants) : pas de levier de liens, attendre la réponse à la demande du 12/11.
- **Vers le blog** : `sujets-kyran.md` réécrit (mêmes 3 requêtes que le 12/11 ; magilano wikipédia 19 impressions, position 9,9).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-12 : run nocturne n° 23 (jeudi, mesure GEO)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 05/11 → 11/11, dernier jour provisoire) : 7 j 36 clics (−31 %), 1 975 impressions (+4 %) ; 28 j 189 clics, 8 556 impressions, CTR 2,21 %, position 8,4 ; 24 h (jusqu'au 11/11 14 h) 5 clics, 263 impressions (9 et 269 sept jours plus tôt). Hausse : `tarot-africain` 466 → 599 impressions, `jeux-cartes-6-joueurs` 1 → 4 clics, `alternatives-uno` 106 → 145 impressions. Baisse sur de très faibles volumes : accueil 4 → 0 clic, `jeux-comme-6-qui-prend` 4 → 0, `jeux-comme-dixit` 4 → 0, `jeux-3-joueurs` 115 → 70 impressions (position 14 → 18,5). Pas d'action sur une variation de quelques clics.
- **Bing** (02/11 → 08/11) : 4 clics (−33 %), 141 impressions (+1 %) ; 61 pages dans l'index (03/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 58 URL du sitemap, 58 en 200, 0 `noindex`, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, règle des 28 jours), TTFB médian 157 ms, PageSpeed mobile accueil 96, inspection 28/30 indexées. `check:site` OK. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Indexation** (`indexer.py run --site kyran`) : 58 URL, 1 nouvelle (`whist-22`, envoyée à Bing), 27 inspectées, 0 nouvellement indexée, 6 hors index (`jeux-30-minutes`, `jeux-debutants-adultes`, `jeux-draft-encheres`, `jeux-memoire-concentration`, `communaute`, `video-regles`), `a-pousser-kyran.md` vide. **Demandes Google : 6 faites sur 6** par le navigateur de Trio (profil `kyran`, accès à la propriété rétabli ; une première navigation a expiré, la seconde a marché), enregistrées par `mark-requested`. Aucun échec. À contrôler aux inspections des prochains jours.
- **Mesure GEO du jeudi** (20 questions de `routines-trio/geo/questions-kyran.md`, sous-agent Sonnet, première semaine, profil `kyran`, lignes dans `kpi-geo-kyran.csv`) : **Google mode IA 9/20** (C : questions 1, 2, 5, 7, 8, 10, 12, 15, 19), **Gemini 5/20** (2, 3, 5, 8, 10 ; puce « KYRAN » sans lien direct, comptée C), **ChatGPT sans compte 2/20** (11 en C, 8 en M), **WebSearch Claude 0/20** ; **Copilot et Perplexity `bloque`** (connexion obligatoire). À zéro partout : questions 4, 6, 9, 13, 14, 16, 17, 18, 20 (première semaine : pas encore le seuil de trois semaines du backlog). Cités à notre place : ludum.fr (≈ 9 questions), boardgamearena.com (≈ 8, règles), regles-du-jeu.net (≈ 7), espritjeu.com, gusandco.net (≈ 6) ; pour « Wizard », certains moteurs répondent par le logiciel homonyme, pour « KYRAN » par des homonymes.
- **Action** (piste 1, question GEO 18 à zéro) : `blog/alternatives-belote-coinche` : réponse directe en tête de l'intro (« Les meilleures alternatives à la belote et à la coinche sont Wizard, Oh Hell et The Crew », avec ce que chacun garde de la belote) et prix daté de The Crew (15,90 € Ludum et Esprit Jeu, 16,50 € Philibert, relevé du 6/11) dans le verdict, lien vers le relevé de prix. Titre et description inchangés. Intro resserrée sous 200 mots (test du dépôt). Réévaluation le 26/11 (J+14) et le 10/12 (J+28) : requêtes « belote coinche », « alternative belote » ; question GEO 18.
- **Vers le blog** : `sujets-kyran.md` réécrit (3 requêtes passent le critère).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-11 : run nocturne n° 22

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 04/11 → 10/11, dernier jour provisoire) : 7 j 37 clics (−31 %), 1 909 impressions (−2 %) ; 28 j 190 clics, 8 485 impressions, CTR 2,24 %, position 8,4 ; 24 h (jusqu'au 10/11 15 h) 1 clic, 254 impressions (12 et 217 sept jours plus tôt). Les clics baissent par petits nombres (accueil 5 → 0, `jeux-comme-6-qui-prend` 4 → 0, `jeux-3-joueurs` 2 → 0, position 14 → 18) : variation sur de très faibles volumes, pas d'action. Hausse : `spiel-des-jahres-gagnants-1979-2026` (3 clics), `jeux-cartes-6-joueurs` (1 → 4 clics), `jeux-comme-exploding-kittens` (3 clics), « tarot africain » 54 → 161 impressions.
- **Bing** (02/11 → 08/11) : 4 clics (−33 %), 141 impressions (+1 %) ; 61 pages dans l'index (03/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 58 URL du sitemap, 0 `noindex`, PageSpeed mobile accueil 96, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, règle des 28 jours). Inspection 28/30 indexées ; hors index `video-regles` (découverte, non indexée) et `blog/jeux-debutants-adultes` (explorée le 22/09, non indexée). `check:jsonld` 62 blocs OK, `check:site` OK. MCP `gsc` : connexion expirée au démarrage (les scripts ont répondu). Robots d'IA, ventes, rapport « IA générative » : non mesurés.
- **Indexation** (`indexer.py run --site kyran`) : 58 URL, 0 nouvelle ou modifiée, 3 envoyées à Bing (IndexNow 3), 23 inspectées, 0 nouvellement indexée, 6 hors index (`jeux-30-minutes`, `jeux-debutants-adultes`, `jeux-draft-encheres`, `jeux-memoire-concentration`, `communaute`, `video-regles`), `a-pousser-kyran.md` vide. **Demandes Google non faites** : le profil `kyran` du navigateur de Trio est connecté en tant que l'autre compte Google (pas celui de la propriété) et répond « vous n'avez pas accès à cette propriété » ; le profil `corentin` aussi. Pas de nouvel essai. À faire par Corentin : connecter au profil `kyran` le compte propriétaire de `sc-domain:kyran-jeu.fr`.
- **Veille** : GEO (WebSearch, prompts 7 à 9) : 0 sur 3 ; cités Skull Queen, Skull, Oh Hell!, Wizard (prompt 7), homonymes Mage Noir, Wyz, Yu-Gi-Oh! (prompt 8), Gus&Co, Ludum « 40 meilleurs jeux de plis », Chouineurs (prompt 9).
- **Action** (piste 1) : `whist-22.html`, requête « whist variante » (18 impressions, position 8,2, sur l'ancienne URL `whist-moderne`, redirigée) : question FAQ visible et JSON-LD « Quelles sont les variantes du Whist ? » (Boston, Whist à trois, Whist-préférence, Whist cayenne, Whist à la couleur ; naissance du bridge), faits tirés de Wikipédia (Whist) relu ce jour. Titre et description inchangés. `dateModified` 11/11. Réévaluation le 09/12.
- **Vers le blog** : `sujets-kyran.md` réécrit (4 requêtes seulement répondent au critère).
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-10 : page Skyjo, intention « variantes » en tête (session interactive)

- **Mesure** (Google, 28 j) : la requête principale de `/blog/jeux-comme-skyjo.html` est « variante skyjo » (101 impressions, position ~10), loin devant « jeux comme skyjo » (4 impressions, position 22) ; « skyjo avec jeu de carte classique » en position 21,5.
- **Constat** : les sections `#variantes-skyjo` et `#skyjo-cartes-classiques` et la FAQ couvraient déjà ces sujets, mais ni le titre, ni la description, ni l'intro ne les annonçaient.
- **Action** : metaTitle « Skyjo : 5 variantes, règle à 52 cartes et 10 jeux similaires », description réordonnée (variantes, 52 cartes, puis jeux similaires), intro qui annonce les variantes et la règle à 52 cartes. Réévaluation le 2026-12-08 (règle des 28 jours).

### 2026-11-10 : page Tarot africain, intention « jouer en ligne » (session interactive)

- **Mesure** (Google, 12/10 → 08/11 contre les 28 j d'avant) : page 35 clics / 2 600 impressions, CTR 1,3 %, position 6,6 (16 / 1 509, position 7,5). « tarot africain » 695 impressions, position 9,6, 3 clics ; « tarot africain règle » 234, position 4,1, 7 clics ; « tarot africain en ligne » 73, position 9,5 ; « tarot africain a 3 » 41 et « a 2 » 21, 0 clic. Bing (octobre) : « tarot africain » 64 impressions, position 8,5, 0 clic.
- **SERP** (Bing, 10/11 ; Google bloqué dans le navigateur de Trio) : les premiers résultats sur « tarot africain » sont des sites pour jouer (app.tarot-africain.fr, tarot-africain.fr de Becvert Prod, tarot.antoinecairey.com) et des pages de règles (jeutexplique, jejeu, jeutarot.org). La page ne citait que Board Game Arena pour jouer en ligne.
- **Action** : section `#en-ligne`, réponse rapide et FAQ (texte + JSON-LD) : ajout de l'application Tarot-Africain de Becvert Prod (Android, iOS, web ; solo contre l'IA, en ligne entre amis ; variantes « à l'aveugle » et « à la mexicaine », noms locaux cités par l'éditeur). Description : « où jouer en ligne ». `metaTitle` inchangé. `dateModified` 10/11. Réévaluation le 08/12.

### 2026-11-10 : rapport mensuel Bing d'octobre (session interactive)

- **Rapport** (mail Bing Webmaster du 09/11, vérifié par l'API) : octobre 591 impressions (+186 %), 22 clics (+29 %) ; septembre 207 / 17, août 83 / 6. Novembre (1er au 7) : 144 impressions, 6 clics. `GetCrawlIssues` : aucun problème. Les tableaux « mots clés » et « pages » du mail sont vides : limite du mail, les données existent dans l'API.
- **Pages** (octobre) : `tarot-africain` 57 impressions, position 8,4, 0 clic ; `jeux-comme-skyjo` 55 / 1 ; `jeux-cartes-4-joueurs` 53 / 4 ; `jeux-comme-dixit` 36 / 4 ; `jeux-30-minutes` 34, position 2,4, 1 clic ; `jeux-comme-codenames` 33 / 6 ; `alternatives-uno` 24 / 3 ; `ressources-gratuites` 16, position 8, 0 clic.
- **Requêtes** : « tarot africain » 64 impressions, position 8,5, 0 clic (51 sur `tarot-africain`, 12 sur `ressources-gratuites`) ; marque « kyra jeu de carte » 13 (position 4,8) et « kyran » 6 (position 5,3), 0 clic : Bing ne met pas le site en tête sur sa propre marque (homonymes) ; « meilleurs jeux de cartes rapides en moins de 30 minutes » et variantes : 16 impressions, position 2 à 3, 0 clic.
- **Action** : `blog/jeux-30-minutes` (classée 2 sur Bing mais sans clic, hors index Google) : `metaTitle` et description alignés sur la requête « meilleurs jeux de cartes rapides en moins de 30 minutes ». Journal des titres mis à jour, réévaluation le 08/12. URL soumise à Bing après déploiement.
- **Non touché** : `tarot-africain` (page n° 1 de Google, titre stable depuis le 08/10) ; marque sur Bing (levier hors code : liens entrants, fiches externes, déjà au backlog).
### 2026-11-10 : run nocturne n° 21

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée). Google (`dataState: all`, 03/11 → 09/11, dernier jour provisoire) : 7 j 47 clics (−10 %), 1 918 impressions (−2 %) ; 28 j 195 clics, 8 553 impressions, CTR 2,28 %, position 8,7 ; 24 h (jusqu'au 09/11 15 h) 8 clics, 370 impressions (6 et 268 sept jours plus tôt). Hausse : `alternatives-uno` 85 → 160 impressions, `spiel-des-jahres-gagnants-1979-2026` 1 → 25 ; « tarot africain » 70 → 152 impressions.
- **Bing** (31/10 → 06/11) : 4 clics (−33 %), 148 impressions (−1 %) ; 61 pages dans l'index (03/11). Search Console MCP `gsc` : connexion expirée, les scripts ont répondu.
- **Technique** : 57 URL du sitemap en 200, 1 anomalie (titre de 66 caractères sur `blog/jeux-cartes-adultes`, non touché : règle des 28 jours), `robots.txt` et `llms.txt` OK, inspection 29/30 indexées, PageSpeed mobile accueil 96. Robots d'IA, ventes, rapport « IA générative » de Search Console : non mesurés.
- **Veille** : GEO (WebSearch, « meilleur jeu de cartes à 3 joueurs ») : 0 sur 1 ; cités Ludum, Zatu, regles-du-jeu.net, Trio, The Mind. Pas de nouvelle mention de marque examinée ce soir (run court).
- **Action** (piste 1) : `blog/jeux-3-joueurs` (« jeu de carte a 3 », position 20,7) : paragraphe « budget » avec prix datés du relevé du 6/11 dans la conclusion (le verdict dépasse déjà la limite de 170 mots) ; PR #202. Titre et description inchangés. Mesure à J+14 (24/11) et J+28 (08/12).
- **Leçon** : un build Windows sur sources en CRLF fausse les `?v=` (CI rouge) ; corrigé et noté dans `lecon.md`.
- **Doc partagé** : non mis à jour ce soir (budget du run). **À décider** : inchangé.

### 2026-11-09 : run nocturne n° 20 (lundi)

- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google depuis la « September 2026 spam update », terminée vers le 08/10, d'après le Search Status Dashboard). Impressions 7 j −12 %, la baisse se résorbe (−34 % le 07/11, −26 % le 08/11) ; clics stables (−2 %). `tarot-africain` 601 → 499 impressions mais « tarot africain » remonte (114 → 136 impressions, position 9,5).
- **Google** (`dataState: all`, 02/11 → 08/11, dernier jour provisoire) : 7 j 47 clics (−2 %), 1 835 impressions (−12 %) ; 28 j 192 clics, 8 445 impressions, CTR 2,27 %, position 8,7 ; 24 h (jusqu'au 08/11 17 h) 11 clics, 436 impressions (9 et 355 sept jours plus tôt). Hausse : `alternatives-uno` 90 → 152 impressions (prix datés le 07/11), `spiel-des-jahres-gagnants-1979-2026` 0 → 23 impressions (position 4,6, 3 clics), `jeux-cartes-6-joueurs` 1 → 5 clics (position 9,4 → 6,8), `exploding-kittens` 0 → 3 clics. Baisse : `tarot-africain`, `jeux-comme-6-qui-prend` (4 → 0 clics), accueil (4 → 1 clic), `jeux-comme-codenames` (214 → 111 impressions, mais 3 → 5 clics).
- **Bing** (30/10 → 05/11) : 3 clics (−62 %), 155 impressions (+7 %) ; 61 pages dans l'index (03/11) ; `GetCrawlIssues` : aucun problème ; `GetLinkCounts` (lundi) : 0 lien entrant.
- **Technique** (`seo-health.py --inspect 30 --psi`) : 57 URL du sitemap, 57 en 200, 0 anomalie, `robots.txt` et `llms.txt` OK, TTFB médian 172 ms. PageSpeed mobile accueil 96 puis 93 (deux passes), CrUX vide. Inspection (deux passes de 30 URL, la première perdue à la réextraction LF puis refaite) : 29/30 indexées à chaque passe ; `blog/prix-jeux-de-cartes-releve` désormais indexée (explorée le 07/11) ; hors index `communaute` (« URL inconnue de Google », 63 pages la lient) et `blog/jeux-30-minutes` (explorée, non indexée, dernière exploration 27/09, 9 pages la lient). Robots d'IA : non mesurés (GitHub Pages, pas de Cloudflare). Ventes : non mesurées (MCP `stripe-kyran` non connecté). MCP `gsc` non connecté (délai) : mesures Google par les scripts Python ; MCP `bing-webmaster` OK.
- **Veille** : 24-48 h : run n° 19 (PR #191), Surveillance du 08/11 (PR #192, #193), machines à états Stripe/incidents/Initiation (PR #194, #195, hors périmètre SEO) ; aucune page neuve. Marque : aucune page tierce nouvelle (homonymes) ; BGG : site et catégories toujours vides. GEO (WebSearch, 9 prompts du lundi + « jeu de cartes 5 joueurs ») : 0 sur 10. Bonnes pratiques : étude arXiv 2610.15033 (pages qui reprennent la question posée plus citées) ; contrôle « entraînement IA » partagé annoncé pour début 2027. Saison : sélections de Noël (Philibert, Ludum, regles-de-jeux.com) sans KYRAN ; date limite Colissimo de Noël 2026 non publiée.
- **Actions** (rotation, piste 1 : `jeux-cartes-6-joueurs`, cible des requêtes « 5 joueurs » depuis la redirection de `jeux-cartes-5-joueurs` ; « jeu de carte a 5 » position 10,7 sur 28 j ; piste 5 : test GEO sur « jeu de cartes 5 joueurs », où regles-du-jeu.net est cité avec un tableau comparatif) : paragraphe « budget » dans le verdict avec prix datés du relevé du 6/11 (6 qui prend !, Saboteur, Codenames, tirés de `donnees/prix-jeux-de-cartes-releve/prix.csv`, lignes retenues seulement) + lien vers le relevé (désormais indexé). Titre et description inchangés. PR #196. Réévaluation le 07/12. Piste 3 examinée : `communaute` a déjà 63 liens entrants et est dans le sitemap, le levier est la demande d'indexation (backlog). Netlinking : message à regles-du-jeu.net (« Les meilleurs jeux de cartes à 5 », 24/10/2026) prêt dans le doc partagé, non envoyé.
- **Réévaluation** : `faq.html` « Qu'est-ce que le jeu KYRAN ? » (26/10, J+14) : neutre, le prompt 8 renvoie toujours des homonymes ; mesure finale le 23/11.
- **Doc partagé** : tableau de bord, veille condensée, journal des actions et message regles-du-jeu.net mis à jour.
- **À décider** : inchangé.

### 2026-11-08 : run nocturne n° 19

- **Verdict : À surveiller** (pas d'incident ; aucune mise à jour Google confirmée : dernière en date sur le Search Status Dashboard, « September 2026 spam update » du 24/09). Impressions 7 j −26 %, repassées sous le seuil d'alerte de 30 %, clics −12 % ; la baisse reste concentrée sur `tarot-africain` (715 → 405 impressions, 9 → 4 clics), `jeux-comme-codenames` (225 → 101), `jeux-comme-skyjo` (218 → 162) et l'accueil (65 → 41). Aucune cause technique (0 anomalie).
- **Google** (`dataState: all`, 01/11 → 07/11, dernier jour provisoire) : 7 j 44 clics (−12 %), 1 645 impressions (−26 %) ; 28 j 191 clics, 8 254 impressions, CTR 2,31 %, position 8,7 ; 24 h (jusqu'au 07/11 16 h) 6 clics, 298 impressions (3 et 257 sept jours plus tôt). Hausse : `alternatives-uno` 84 → 138 impressions, `jeux-comme-dixit` 1 → 4 clics, `exploding-kittens` 0 → 2 clics, `jeux-coop-cartes`, `jeux-duo-couples`. Baisse : `tarot-africain`, `jeux-comme-codenames`, accueil, `jeux-comme-skyjo`, `jeux-cartes-4-joueurs` (101 → 62 impressions, position 8,9). Requêtes : « tarot africain règle » 80 → 30, « tarot africain » 155 → 89 (position 9,4).
- **Bing** (29/10 → 04/11) : 5 clics (−17 %), 166 impressions (+29 %) ; 61 pages dans l'index (03/11) ; `GetCrawlIssues` : aucun problème.
- **Technique** (`seo-health.py --inspect 30 --psi`) : 57 URL du sitemap, 57 en 200, 0 anomalie, `robots.txt` et `llms.txt` OK, TTFB médian 172 ms. PageSpeed mobile accueil 96, CrUX vide. Inspection : 26/30 indexées ; hors index `jeux-memoire-concentration` (explorée, non indexée, 27/09), `jeux-debutants-adultes` (explorée, non indexée, 22/09), `jeux-draft-encheres` (explorée, non indexée, 24/10), `communaute` (découverte, non indexée). Robots d'IA : non mesurés (GitHub Pages, pas de Cloudflare). Ventes : non mesurées (MCP `stripe-kyran` non connecté). MCP `gsc` et `bing-webmaster` OK.
- **Veille** : 24 h : Surveillance du 07/11 (PR #189 `compatibility_date` du worker, PR #190 rapport) et run n° 18 (PR #188) ; aucune page neuve. Marque : aucune page tierce nouvelle sur KYRAN (homonymes Mystick Domination, Matmamagi, Yu-Gi-Oh!, Kyren MtG). GEO (WebSearch, prompts 4 à 6 + requête « meilleur jeu de cartes à 4 joueurs ») : 0 sur 4 ; cités Tarot à 3, Skat, Trio, Skull, 99, The Last Wizard, Sorcières, Belote, Manille, Gang of Four, The Mind, Kems (regles-du-jeu.net, Ludum « 100 meilleurs jeux 4 joueurs », Topito, Play-in, Esprit Jeu).
- **Actions** (rotation, piste 1 : page en baisse sur une requête en position 8 à 10) : `blog/jeux-cartes-4-joueurs` (« jeu de carte a 4 » 33 impressions, position 10 sur 28 j ; « jeux de carte a 4 » 19 impressions, position 6,3) : `layout.answerFirst` (verdict juste après l'intro) et paragraphe « budget » avec prix datés du relevé du 6/11 (The Crew, Codenames, Skyjo, Love Letter, tirés de `donnees/prix-jeux-de-cartes-releve/prix.csv`) + lien vers le relevé ; verdict ramené à 170 mots (limite du validateur). Titre, meta et description inchangés (règle des 28 jours non sollicitée). PR #191. URL soumise à Bing. Réévaluation le 06/12. Piste netlinking examinée : toutes les cibles ont un message prêt, relance World of Geek possible dès le 13/11, aucun nouveau message.
- **Doc partagé** : tableau de bord, veille condensée et journal des actions mis à jour (rev 50).
- **À décider** : inchangé.

### 2026-11-07 : run nocturne n° 18

- **Verdict : À surveiller** (pas d'incident ; aucune mise à jour Google confirmée : dernière en date sur le Search Status Dashboard, « September 2026 spam update » du 24/09). Impressions 7 j −34 %, seuil d'alerte de 30 % franchi pour le deuxième jour, clics −12 % ; la baisse reste concentrée sur `tarot-africain` (811 → 392 impressions) et la requête « tarot africain » (205 → 75 impressions). Page indexée, 0 anomalie technique : pas de cause côté site trouvée.
- **Google** (`dataState: all`, 31/10 → 06/11, dernier jour provisoire) : 7 j 42 clics (−12 %), 1 590 impressions (−34 %) ; 28 j 187 clics, 8 209 impressions, CTR 2,28 %, position 8,7 ; 24 h (jusqu'au 06/11 6 h) 1 clic, 220 impressions (6 et 325 sept jours plus tôt). Hausse : `alternatives-uno` 83 → 111 impressions, `jeux-comme-dixit` 1 → 4 clics, `jeux-coop-cartes` position 13,8 → 5,3, `guide-jeux-de-plis`, `jeux-comme-skull-king`. Baisse : `tarot-africain`, `jeux-comme-codenames`, `jeux-comme-skyjo`, accueil, `jeux-cartes-4-joueurs`.
- **Bing** (28/10 → 03/11) : 6 clics (+20 %), 155 impressions (+9 %) ; 62 pages dans l'index (02/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 57 URL du sitemap, 57 en 200, 0 anomalie, `robots.txt` et `llms.txt` OK, TTFB médian 188 ms. PageSpeed mobile accueil 96, CrUX vide. Inspection : 27/30 indexées ; hors index `jeux-memoire-concentration` (explorée, non indexée, dernière exploration 27/09), `video-regles` (inconnue de Google), `blog/prix-jeux-de-cartes-releve` (publiée le 06/11, pas encore connue). `meilleurs-jeux-apero` et `cadeau-anniversaire` sont désormais indexées. Robots d'IA : non mesurés (GitHub Pages, pas de Cloudflare). Ventes : non mesurées. Serveurs MCP `gsc` et `stripe-kyran` non connectés : mesures Google faites par les scripts Python.
- **Veille** : 24 h : article « Relevé des prix des jeux de cartes » publié le 06/11 (PR #187 ; sitemap et `llms.txt` OK, un seul lien contextuel entrant, depuis `jeux-cartes-moins-de-15-euros`), Surveillance (wrangler 4.158, PR #185 et #186), run n° 17 (PR #184). Marque : aucune page tierce nouvelle sur KYRAN (homonymes Mystick Domination, Matmamagi, Yu-Gi-Oh!, Kyren MtG). GEO (WebSearch, prompts 1 à 3 + requête « prix moyen d'un jeu de cartes en 2026 ») : 0 sur 4 ; cités Skull King, Pili Pili, Chouineurs, Luz, Whist 22 (BGA, Esprit Jeu, Ludum, HelloAsso), regles2jeux et BGA, Skyjo Action, Papayoo, Skull, Time Bomb (World of Geek, Play-in, Ludum) ; la requête sur le prix moyen ne renvoie que des cartes à collectionner : place libre pour le relevé une fois indexé.
- **Actions** (rotation, piste 5 : requêtes en position 8 à 20 et maillage d'une page neuve) : `jeux-comme-skyjo` : prix daté de Skyjo (relevé du 6/11) dans « Skyjo en bref » + lien vers le relevé ; FAQ « Quel est le meilleur jeu de cartes rapide comme Skyjo ? » (requête de 26 impressions sur 90 j, position 7,8), la FAQ « plus de huit joueurs » y est fusionnée pour rester à six questions. `alternatives-uno` et `jeux-comme-dixit` : paragraphe « budget » avec prix datés tirés de `donnees/prix-jeux-de-cartes-releve/prix.csv` + lien vers le relevé. Titres et descriptions inchangés (règle des 28 jours non sollicitée). PR #188. Piste 6 (netlinking) examinée : toutes les cibles ont déjà un message prêt, aucun envoi noté ; relance World of Geek possible dès le 13/11. Soumission Bing : le relevé et les trois pages. Réévaluation le 05/12.
- **Doc partagé** : tableau de bord, veille condensée et journal des actions mis à jour (rev 48).
- **À décider** : inchangé.

### 2026-11-06 : run nocturne n° 17

- **Verdict : À surveiller** (pas d'incident ; aucune mise à jour Google confirmée : rien de neuf sur le Search Status Dashboard, Search Engine Roundtable signale une volatilité non confirmée les 4 et 5/11). Impressions 7 j −33 %, au-delà du seuil d'alerte de 30 %, mais clics stables (−4 %) et baisse concentrée sur `tarot-africain` et ses ancres (839 → 414 impressions, position 6,7 → 6,2 ; « tarot africain » 240 → 62 impressions, position 10,1 → 9,0), plus Skyjo, Codenames et « 4 joueurs ». Aucune cause technique (0 anomalie, page indexée, réexplorée par Google le 03/11). Pas d'action (règle 12) ; titre de `tarot-africain` réévaluable le 15/11. Baisse < 50 % : pas d'alerte push.
- **Google** (`dataState: all`, 30/10 → 05/11, dernier jour provisoire) : 7 j 47 clics (−4 %), 1 675 impressions (−33 %) ; 28 j 189 clics, 8 236 impressions, CTR 2,29 %, position 8,7 ; 24 h (jusqu'au 05/11 16 h) 3 clics, 202 impressions (7 et 264 sept jours plus tôt). Hausse : `jeux-3-joueurs` position 19,2 → 14,9 (99 impressions), `jeux-comme-skull-king` 27 → 59 impressions, `jeux-coop-cartes` 12,4 → 5,6.
- **Bing** (28/10 → 03/11) : 6 clics (+20 %), 155 impressions (+9 %) ; 62 pages dans l'index.
- **Technique** (`seo-health.py --inspect 30 --psi`) : 56 URL du sitemap, 56 en 200, 0 anomalie, `robots.txt` et `llms.txt` OK, TTFB médian 141 ms. PageSpeed mobile accueil 96, CrUX vide. Inspection : 29/30 indexées ; hors index `jeux-debutants-adultes` (explorée, non indexée, dernière exploration 22/09). Robots d'IA : non mesurés (GitHub Pages, pas de Cloudflare). Ventes : non mesurées.
- **Veille** : 24-48 h : favicon PNG 96 × 96 lisible par Bing (PR #183), Surveillance (dépendances, PR #181 et #182), run n° 16 (PR #180). Marque : aucune page tierce nouvelle sur KYRAN (homonymes Mystick Domination, Matmamagi, Yu-Gi-Oh!). GEO (WebSearch, prompts 7 à 9 + requête « par quel jeu de société commencer adulte débutant ») : 0 sur 4 ; cités Skull King seul (Esprit Jeu, Play-in, Ludum), Chouineurs, Pili Pili, Picanté, Kings Tricktakers, Gus&Co, Zatu, meilleurtest. Nouvelle cible : Ludum, « Les 40 meilleurs jeux de plis » (Fabien Lelion, 11/10/2026), sans KYRAN.
- **Actions** (rotation, piste 4 : données structurées) : pistes 1 à 3 examinées et écartées (Skyjo et `tarot-africain` déjà couverts, aucune page de plus de 90 jours, `jeux-debutants-adultes` a déjà 11 pages liantes et une réponse directe : le levier est une demande d'indexation manuelle). `commander.html` : `sameAs` de l'entité `#boardgame` complété avec Wikidata Q141623753, Trictrac, MyLudo et Okkazeo, pour la cohérence avec `#game` de l'accueil (backlog P2) ; URL vérifiées (Wikidata et Okkazeo 200, Trictrac 307 vers sa connexion silencieuse, déjà dans `#game`). Texte et meta inchangés. PR #184. Réévaluation : 2026-12-04. Netlinking : message Ludum (modèle 1, exemplaire offert) préparé dans le doc partagé, non envoyé ; `cibles.md` à jour.
- **Doc partagé** : tableau de bord, veille condensée, journal des actions et message Ludum mis à jour (rev 47).
- **À décider** : inchangé.

### 2026-11-05 : run nocturne n° 16

- **Verdict : À surveiller** (pas d'incident ; aucune mise à jour Google confirmée : Search Status Dashboard, dernière « September 2026 spam update » du 24/09 ; Search Engine Roundtable signale une volatilité non confirmée les 4 et 5/11). `tarot-africain` continue de baisser : 899 → 443 impressions sur 7 j, position 6,9 → 5,9 ; la requête « tarot africain » 268 → 53 impressions, position 10,0 → 8,9. Même tendance que le 03/11, sans cause technique (0 anomalie, page indexée). Titre réévaluable le 15/11.
- **Google** (`dataState: all`, 29/10 → 04/11, dernier jour provisoire) : 7 j 50 clics (−6 %), 1 798 impressions (−28 %) ; 28 j 191 clics, 8 220 impressions, CTR 2,32 %, position 8,7 ; 24 h (jusqu'au 04/11 16 h) 10 clics, 266 impressions (9 et 273 sept jours plus tôt). Hausse : `jeux-3-joueurs` position 23,2 → 13,7 (108 impressions), `jeux-coop-cartes` 14,1 → 5,7. Baisse : `jeux-cartes-ados` 7,5 → 12,5.
- **Bing** (27/10 → 02/11) : 6 clics (+20 %), 150 impressions (+10 %) ; 62 pages dans l'index (01/11).
- **Technique** (`seo-health.py --inspect 30 --psi`) : 56 URL du sitemap, 56 en 200, 0 anomalie, `robots.txt` et `llms.txt` OK, TTFB médian 156 ms. PageSpeed mobile accueil 96, CrUX vide. Inspection : 27/30 indexées ; hors index `video-regles` et `communaute` (inconnues de Google), `jeux-debutants-adultes` (explorée, non indexée, dernière exploration 22/09). `jeux-memoire-concentration` et `jeux-draft-encheres` hors de l'échantillon du jour. Robots d'IA : non mesurés (GitHub Pages, pas de Cloudflare). Ventes : non mesurées.
- **Veille** : 24 h : run n° 15 et branchement des accès Search Console, Bing et PageSpeed (#179). Marque : WebSearch « KYRAN jeu de cartes Maître des Mystiques » ne trouve toujours aucune page sur le jeu (homonymes Mystick Domination, Yu-Gi-Oh!, Magic). GEO (WebSearch, prompts 4 à 6) : 0 sur 3. Requête ajoutée « jeu de cartes moderne inspiré du tarot africain » : KYRAN absent, cités African Tarot (tarot.nl), collection NDOP (Afrikrea), regles2jeux. Nouvelle cible : article Gus&Co « jeux de cartes traditionnels d'Afrique » (05/10/2025).
- **Actions** (piste 4 : requêtes en position 8 à 20) : « jeu de carte a 3 » (61 impressions, position 41) et « jeu de carte a 4 » (37 impressions, position 10,7) : liens contextuels à ancre exacte « jeux de cartes à 3 joueurs » et « jeux de cartes à 4 joueurs » depuis `jeux-comme-skyjo` (paragraphe « Oublier l'effectif ») et `jeux-comme-codenames` (paragraphe « L'effectif »), sans toucher titres ni descriptions (règle des 28 jours). Réévaluation : 2026-12-03. `tzdata` ajouté à `scripts/requirements-seo.txt` (fuseau Europe/Paris introuvable sous Windows, `seo-kpi-daily.py` plantait). Netlinking : cible Gus&Co (Afrique) ajoutée à `cibles.md`, complément du message Gus&Co du 30/10 (même contact, pas de second message).
- **Doc partagé** : tableau de bord, veille condensée, journal des actions et complément du message Gus&Co mis à jour (rev 43).
- **À décider** : inchangé.

### 2026-11-04 : run nocturne n° 15 (premier run dans Claude Trio, PC Windows)

- **Doc partagé non mis à jour : connecteur Claude Docs présent mais run sans `rev` de référence ni mesures Google/Bing à reporter** ; tableau de bord à compléter au prochain run mesuré.
- **Verdict : Stable** (pas d'incident ; aucune mise à jour Google confirmée, recherche du 04/11 : dernière en date, mai 2026).
- **Google et Bing : non mesurés.** Les serveurs MCP `gsc` et `bing-webmaster` ne démarrent pas : aucun identifiant sur le PC (`.secrets/` absent du worktree et du dépôt principal, ni `GSC_SERVICE_ACCOUNT_JSON` ni `BING_WEBMASTER_API_KEY`). Inspection d'URL : non mesurée pour la même raison. Ventes : non mesurées.
- **Technique** (`seo-health.py --sample 0`, site en direct) : 56 URL du sitemap, 56 en 200, 0 anomalie (canonical, titres, descriptions, H1, JSON-LD, `og:image`), `robots.txt` et `llms.txt` OK, TTFB médian 156 ms.
- **Veille** : 24 h : prix Amazon affiché passé à 14,90 € (PR #172, déjà dans la base) ; les 11 liens « Acheter sur Amazon » du site passent par Amazon Attribution (PR #174, JSON-LD sans paramètre) ; mission de la routine adaptée à Trio (#173). Marque : WebSearch « KYRAN jeu de cartes Maître des Mystiques » ne trouve toujours aucune page sur le jeu (homonymes Yu-Gi-Oh!, Magic). GEO (WebSearch, prompts 1 à 3) : 0 sur 3, cités : Skull King, Pili Pili, Chouineurs, Luz (espritjeu, ludum, BGA) ; regles2jeux et BGA (inchangé) ; World of Geek, Skyjo Action.
- **Actions** (rotation, piste 3 : pages hors index) : pistes 1 et 2 examinées et écartées (réponse directe déjà en tête de `tarot-africain`, `whist-22`, `regles-rikiki`, `jeux-3-joueurs` ; aucune page du sitemap avec un `lastmod` de plus de 90 jours, la plus ancienne date du 14/10). `jeux-memoire-concentration` et `jeux-draft-encheres` (« explorées, non indexées », 6 pages liantes chacune) : liens contextuels à ancre descriptive depuis `jeux-comme-skyjo` (fiches Cabo et No Thanks!), `jeux-cartes-seniors` (FAQ sur la mémoire) et `jeux-cartes-6-joueurs` (For Sale) ; 8 pages liantes chacune. Réévaluation : inspection d'URL au prochain run mesuré, puis 2026-12-02.
- **À décider / à faire par Corentin** : copier `.secrets/gsc-service-account.json` et `.secrets/bing-webmaster-api-key.txt` dans le worktree `wt-routine-seo` (ou définir les variables d'environnement), sans quoi chaque run Trio reste sans mesure Google ni Bing.

- **Complément du 04/11 (session de Corentin, accès branchés)** : clés Search Console, Bing et PageSpeed copiées dans `.secrets/` du worktree, lues par `scripts/seo_secrets.py` ; lanceur MCP Bing réparé sous Windows ; `gsc` et `bing-webmaster` démarrent. Mesures du jour : **Google** (`dataState: all`, 29/10 → 04/11, dernier jour provisoire) 7 j 46 clics (−13 %), 1 705 impressions (−31 %) ; 28 j 187 clics, 8 127 impressions, CTR 2,30 %, position 8,7 ; 24 h 11 clics, 256 impressions (9 et 259 sept jours plus tôt). **Bing** (26/10 → 01/11) : 6 clics (−14 %), 140 impressions ; 62 pages dans l'index. **Inspection** : 26/30 indexées ; hors index `video-regles` et `communaute` (inconnues de Google), `jeux-draft-encheres` et `jeux-memoire-concentration` (explorées, non indexées). **PageSpeed** mobile accueil 95 ; CrUX vide (trafic trop faible). Robots d'IA : non mesurables (GitHub Pages, pas de Cloudflare). Le point « à faire par Corentin » ci-dessus est réglé.

### 2026-11-03 : run nocturne n° 14

- **Verdict : À surveiller** (pas d'incident ; aucune mise à jour Google confirmée). La requête « tarot africain » passe de 25 à 60 impressions par jour (6 → 26/10) à 2 à 14 depuis le 27/10, position moyenne inchangée (8 à 10) ; la page `tarot-africain` perd moins (910 → 618 impressions sur 7 j). Ni cause technique (page indexée, canonical correct, JSON-LD valide, 0 anomalie) ni effet de nos changements : Google n'a pas réexploré la page depuis le 21/10, avant la FAQ « en ligne » du 24/10. Pas d'action sur le titre (règle 12, réévaluable le 15/11) ; demande de réexploration ajoutée en tête du bloc 1 du prompt Chrome.
- **Google** (`dataState: all`, 27/10 → 02/11, dernier jour provisoire) : 7 j 45 clics (−2 %), 1 847 impressions (−28 %) ; 28 j 173 clics, 8 100 impressions, CTR 2,14 %, position 8,7. Hausse : `jeux-3-joueurs` position 22,1 → 15,3 (103 impressions), accueil 1 → 4 clics, `regle` 2 → 4 clics.
- **Bing** (25 → 31/10) : 4 clics (−50 %), 146 impressions (+12 %) ; 63 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 292 ms. Inspection : 26/30 ; hors index `communaute` (désormais « URL inconnue de Google »), `video-regles`, `jeux-memoire-concentration`, `jeux-draft-encheres`.
- **Veille** : 24 h : article de la routine blog « jeux de cartes à jouer seul » (`jeux-cartes-solo`, sitemap et `llms.txt` à jour, 62 pages le lient), Surveillance (wrangler). GEO (WebSearch, prompts 7 à 9) : 0 sur 3.
- **Actions** : aucune modification de page. Prompt Chrome : réexploration de `tarot-africain` et `faq` (priorité 2), `jeux-cartes-solo` ajouté (priorité 1).
- **À décider** : inchangé.

### 2026-11-02 : run nocturne n° 13 (lundi)

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google confirmée, recherche du 02/11 : dernière en date, mai 2026).
- **Google** (`dataState: all`, 26/10 → 01/11, dernier jour provisoire) : 7 j 44 clics (+2 %), 1 930 impressions (−23 %) ; 28 j 173 clics, 7 975 impressions, CTR 2,17 %, position 8,6. La baisse d'impressions vient de la semaine de comparaison (24 et 25/10 : 520 et 428 impressions) et du 01/11 provisoire (131) ; « tarot africain » 236 → 158 impressions, position stable (10,0). Hausse : `jeux-comme-skyjo` 0 → 6 clics (FAQ variantes du 29/10), `jeux-3-joueurs` position 22,5 → 16,7, `jeux-comme-skull-king` 19 → 54 impressions. Semaines complètes : 19/10 43 clics, 26/10 44 (graphique du doc mis à jour).
- **Bing** (24 → 30/10) : 6 clics, 150 impressions (+25 %) ; 64 pages dans l'index ; `GetCrawlIssues` vide ; `GetLinkCounts` : aucun lien entrant remonté.
- **Technique** : sitemap 100 % en 200, 0 anomalie, `og:image` partout malgré la refonte des images d'en-tête du blog (37 articles, 01/11), TTFB médian 266 ms. Inspection : 29/30 ; hors index `jeux-debutants-adultes`. Lighthouse local (3 passes, médiane) : accueil performance 95, SEO 100, LCP 2,4 s, CLS 0, TBT 90 ms ; `tarot-africain` performance 98, SEO 100, LCP 2,2 s, CLS 0.
- **Veille** : 24-48 h : routine blog (images d'en-tête recomposées avec les visuels officiels des jeux, vue mobile de la liste des articles), Surveillance (rotation des secrets Railway close). Moteurs : rien de neuf sur Search Central ni sur le blog Bing (AI Performance : citations, intents, citation share depuis juin). GEO (lundi, 9 prompts) : 0 sur 9.
- **Actions** : aucune modification de page (pistes du jour bloquées par la règle des 28 jours : `jeux-3-joueurs` réévaluable le 11/11, `tarot-africain` le 15/11).
- **À décider** : inchangé.

### 2026-11-01 : run nocturne n° 12

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 25 → 31/10, dernier jour provisoire) : 7 j 44 clics (+2 %), 1 987 impressions (−18 %) ; 28 j 169 clics, 7 832 impressions, CTR 2,16 %, position 8,7. La baisse d'impressions vient surtout des ancres de `tarot-africain` (#joueurs, #regle-or, #exemple, #erreurs : 103 → 1), pas de la page elle-même. Hausse : `whist-22` position 13,2 → 5,6 (28 impressions), `jeux-comme-skull-king` 13 → 40 impressions ; la requête « … coopératif comme codenames ? » reste à 38 impressions, position 6,5 (FAQ en ligne depuis le 31/10, trop tôt).
- **Bing** (23 → 29/10) : 8 clics (+33 %), 145 impressions (+15 %) ; 64 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 246 ms. Inspection : 27/30 ; hors index : `video-regles` (détectée), `jeux-memoire-concentration`, `jeux-debutants-adultes` (explorées en septembre) ; toutes au bloc 1 du prompt Chrome.
- **Veille** : 24 h : routine Surveillance (rapport du 31/10), rien sur la surface SEO. GEO (WebSearch, prompts 4 à 6) : 0 sur 3.
- **Actions** : aucune modification de page. Pistes examinées et écartées : requêtes Whist (moins de 5 impressions chacune ; `whist-moderne` est une redirection vers `whist-22` qui garde des impressions résiduelles), titre `tarot-africain` réévaluable le 15/11 seulement.
- **À décider** : inchangé.

### 2026-10-31 : run nocturne n° 11

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 24 → 30/10, dernier jour provisoire) : 7 j 45 clics (−12 %), 2 250 impressions (−3 %) ; 28 j 168 clics, 7 875 impressions, CTR 2,13 %, position 8,7. Dernières 24 h (jusqu'au 30/10 15 h) : 8 clics, 310 impressions (J-7 : 9 / 316). Hausse : `jeux-comme-codenames` 239 impressions, `alternatives-belote-coinche` position 12,2 → 8,4. Nouvelle requête conversationnelle « quel est le meilleur jeu de société coopératif comme codenames ? » : 1 → 37 impressions, position 6,6.
- **Bing** (22 → 28/10) : 6 clics, 129 impressions ; 64 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 274 ms. Inspection : 28/30 ; hors index `communaute` (détectée) et `jeux-draft-encheres` (explorée le 24/10).
- **Veille** : 24 h : routine blog (dossier marché : section Essen, marché allemand), horaires des routines revus le 30/10 (blog lun/mer/ven 13:50, ventes mardi 15:47), Surveillance (myludo.fr compté comme bruit), prompt Chrome « proposer KYRAN » (PR #150) et contact World of Geek (PR #148) à la demande de Corentin. GEO (WebSearch, prompts 1 à 3) : 0 sur 3.
- **Actions** (PR du run) : `jeux-comme-codenames` : FAQ « Quel est le meilleur jeu coopératif comme Codenames ? » (Just One, Letter Jam, The Mind, Codenames Duet, faits de l'article). Réévaluation : 2026-11-28. Mission : horaires des autres routines mis à jour, PR du run fusionnées avant 05:00 (Surveillance à 05:07).
- **À décider** : inchangé.

### 2026-10-30 : run nocturne n° 10

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 23 → 29/10, dernier jour provisoire) : 7 j 45 clics (−10 %), 2 236 impressions (−2 %) ; 28 j 165 clics, 7 703 impressions, CTR 2,14 %, position 8,7. Hausse : `jeux-cartes-4-joueurs` 1 → 4 clics, `jeux-cartes-5-joueurs` 1 → 4, `regle` 1 → 3.
- **Bing** (21 → 27/10) : 5 clics, 142 impressions (+13 %) ; 64 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 279 ms. Inspection : 27/30 ; « explorées, non indexées » : `jeux-memoire-concentration` (exploration du 27/09) et `jeux-debutants-adultes` (22/09), relevées par la rotation, plus `jeux-draft-encheres` (24/10). Toutes ont moins de 10 impressions en 90 jours et 2 à 5 liens depuis d'autres articles : signal de faible demande plutôt que défaut technique ; ajoutées au bloc 1 du prompt Chrome (demande manuelle).
- **Veille** : 24 h : routine Surveillance (wrangler, Node 26.13 sur Railway), rien sur la surface SEO. GEO (WebSearch, prompts 7 à 9) : 0 sur 3.
- **Actions** : pas de modification de page (les pistes du jour sont déjà traitées : « annonce nombre de plis » sur `regle`, « tarot congolais » sur `tarot-africain`, titre Tarot Africain bloqué jusqu'au 15/11). Netlinking : 2 messages prêts dans le doc partagé (Gus&Co, World of Geek), journalisés dans `_notes/outreach/cibles.md`. Prompt Chrome : 2 pages ajoutées au bloc 1.
- **À décider** : inchangé.

### 2026-10-29 : run nocturne n° 9 (pas de run le 28/10)

- **Run du 28/10 non exécuté** : le réveil programmé du 27/10 à 23:10 UTC n'a atteint la session que le 28/10 à 23:08 UTC, en même temps que celui du 29/10 ; un seul run, celui-ci.
- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours). Les clics repartent : 7 j 50 clics (+4 %).
- **Google** (`dataState: all`, 22 → 28/10, dernier jour provisoire) : 50 clics (+4 %), 2 356 impressions (+8 %) ; 28 j 161 clics, 7 616 impressions, CTR 2,11 %, position 8,8. Hausse : `jeux-cartes-4-joueurs` 0 → 5 clics, `jeux-comme-codenames` 2 → 6, `jeux-cartes-5-joueurs` 1 → 4, `regle` 1 → 3. « tarot africain » : 286 impressions, position 10,0, 0 clic (titre modifié le 18/10 : réévaluable le 15/11).
- **Bing** (19 → 25/10) : 7 clics, 140 impressions ; 63 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 288 ms. Inspection : 29/30 ; `jeux-draft-encheres` toujours « explorée, non indexée » (pas réexplorée depuis le 24/10 : demande manuelle dans le prompt Chrome).
- **Veille** : 48 h : routine blog (Spiel des Jahres étendu aux 770 nominés et recommandés, second fichier de données), routine ventes (date limite de Noël concrète sur `idee-cadeau`, `js/livraison.js` ; audit commercial du 27/10), routine Surveillance (wrangler). GEO (WebSearch, prompts 4 à 6) : 0 sur 3.
- **Actions** (PR du run) : `jeux-comme-skyjo` : question de FAQ reformulée en « Quelles variantes de Skyjo essayer pour ne pas s'en lasser ? », réponse qui nomme les cinq variantes de l'article (requêtes « variante skyjo » 66 impressions, position 10,6 ; « skyjo variante » 28, position 9,9, sur octobre). Réévaluation : 2026-11-26.
- **À décider** : inchangé.

### 2026-10-27 : run nocturne n° 8

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 20 → 26/10, dernier jour provisoire) : 7 j 41 clics (−18 %), 2 369 impressions (+12 %) ; 28 j 150 clics, 7 300 impressions, CTR 2,05 %, position 8,8. Requête « kyran » 6 → 0 clic (20 impressions, position 2,5) et accueil 10 → 1 clic : les 6 clics de marque des 21 derniers jours tombent tous entre le 13 et le 18/10 (1 à 2 par jour) ; position stable, pas de défaut SEO, pic de notoriété passé. Hausse : `jeux-comme-codenames` 3 → 6 clics, `jeux-cartes-4-joueurs` 1 → 4 clics.
- **Bing** (18 → 24/10) : 8 clics (+33 %), 130 impressions ; 63 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 287 ms. Inspection : 30/30 indexées ; nouvel article `spiel-des-jahres-gagnants-1979-2026` (26/10) détecté, pas encore exploré ; toujours hors index : `jeux-draft-encheres` (explorée le 24/10, avant les liens du 25/10), `communaute` (détectée).
- **Veille** : 24 h : article de la routine blog « Spiel des Jahres 1979-2026 » (essai et données ouvertes) : sitemap et `llms.txt` à jour, soumis à Bing. GEO (WebSearch, prompts 1 à 3) : 0 sur 3.
- **Actions** (PR du run) : `jeux-cartes-4-joueurs` : FAQ « jeux de cartes à 4 avec 52 cartes » enrichie (Whist, Dame de pique, Président, Oh Hell!, belote à 32 cartes) ; requête « jeu de carte à 4 » : 35 impressions, position 10,8 (90 j). Réévaluation : 2026-11-24. Note : le contrôle de longueur des réponses FAQ (20 à 90 mots) fait partie de `npm test`, vérifier son code de sortie et pas seulement les lignes TAP.
- **À décider** : inchangé.

### 2026-10-26 : run nocturne n° 7 (lundi)

- **Verdict : À surveiller** (pas d'incident ; aucune mise à jour Google en cours). Clics 7 j −30 % mais impressions +15 % et position stable : le recul vient du week-end (24-25/10 : 4 et 5 clics, le 25 provisoire, contre 12 et 10 le week-end précédent) ; requêtes des pages en baisse masquées par Google (`jeux-comme-dixit` 9 → 3 clics). Pas d'action sur titre (règle 12) ; à revoir avec la semaine complète.
- **Google** (`dataState: all`, 19 → 25/10) : 7 j 38 clics (−30 %), 2 318 impressions (+15 %) ; 28 j 148 clics, 7 076 impressions, CTR 2,09 %, position 8,8. Hausse : `tarot-africain` 934 impressions, `jeux-cartes-4-joueurs` 2 → 4 clics (position 10,2 → 7,9).
- **Bing** (17 → 23/10) : 6 clics, 120 impressions (−15 %) ; 62 pages dans l'index (+3) ; 0 problème d'exploration ; `GetLinkCounts` : aucun lien entrant remonté.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 286 ms. Inspection : 28/30 ; hors index `communaute` (détectée, jamais explorée) et `meilleurs-jeux-apero` (explorée le 21/07).
- **Veille** : 24 h : routine Surveillance (compatibility_date du Worker), rien sur la surface SEO. GEO (lundi, 9 prompts) : 0 sur 9.
- **Actions** (PR du run) : `faq.html` : question « Qu'est-ce que le jeu KYRAN ? » en tête (FAQ visible et JSON-LD `FAQPage`) : nom complet, genre, auteur, date de sortie, filiation Tarot Africain. Réévaluation : test GEO n° 8 chaque lundi, puis 2026-11-23.
- **À décider** : inchangé.

### 2026-10-25 : run nocturne n° 6

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours). Le −28 % de clics sur 7 j vient du 24/10, jour provisoire (0 clic, 212 impressions à 17 h) : pas d'action (règle 12).
- **Google** (`dataState: all`, 18 → 24/10) : 7 j 39 clics (−28 %, dernier jour provisoire), 2 104 impressions (+7 %) ; 28 j 141 clics, 6 663 impressions, CTR 2,12 %, position 8,9. `tarot-africain` 9 → 12 clics, 826 impressions.
- **Bing** (16 → 22/10) : 6 clics (+50 %), 126 impressions ; 59 pages dans l'index (+2).
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 274 ms. Inspection : 29/30 ; `blog/jeux-draft-encheres` « explorée, non indexée » (exploration du 24/10 ; 0 impression sur 90 j ; un seul lien depuis un article).
- **Veille** : 24 h : routine Surveillance (undici du Worker, SDK, filtre Safari de l'Auto-Heal), rien sur la surface SEO. GEO (WebSearch, prompts 7 à 9) : 0 sur 3 ; « c'est quoi le jeu KYRAN » toujours sur des homonymes (nom complet ajouté le 23/10 : trop tôt). Gus & Co publie une « sélection des meilleurs jeux de plis récents » (11/01/2026) : cible de netlinking possible.
- **Actions** (PR du run) : liens contextuels vers `jeux-draft-encheres` depuis `jeux-bluff-pari` (section enchères) et `jeux-comme-6-qui-prend` (For Sale). Réévaluation : inspection au prochain passage de Googlebot, puis 2026-11-22.
- **À décider** : inchangé.

### 2026-10-24 : run nocturne n° 5

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 17 → 23/10, dernier jour provisoire) : 7 j 45 clics (−2 %), 2 075 impressions (+10 %) ; 28 j 135 clics, 6 375 impressions, CTR 2,12 %, position 8,9. Dernières 24 h (jusqu'au 23/10 13 h) : 9 clics, 316 impressions (J-7 : 10 / 244). `tarot-africain` 9 → 11 clics, 761 impressions ; `jeux-comme-codenames` 1 → 5 clics.
- **Bing** (13 → 19/10, pas de jour neuf) : 6 clics, 129 impressions ; 57 pages dans l'index.
- **Technique** : sitemap 100 % en 200, 0 anomalie, TTFB médian 282 ms. Inspection : 30/30 indexées ; nouvel article `jeux-cartes-moins-de-15-euros` indexé le jour même (23/10) ; `/blog/` désormais indexé ; toujours hors index : `meilleurs-jeux-apero` (explorée le 21/07), `video-regles` (détectée).
- **Veille** : 24 h : article de la routine blog `jeux-cartes-moins-de-15-euros` (sitemap, `llms.txt`, 60 pages le lient), routine Surveillance (wrangler, `/health` 1.6.0). GEO (WebSearch, prompts 4 à 6) : 0 sur 3.
- **Actions** (PR du run) : `tarot-africain.html` : question « Où jouer au Tarot Africain en ligne ? » dans la FAQ visible et le JSON-LD `FAQPage` (requête « tarot africain en ligne » : 29 impressions, position 10,5 sur 28 j). Réévaluation : 2026-11-21.
- **À décider** : inchangé.

### 2026-10-23 : run nocturne n° 4

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 7 j glissants) : 42 clics (−2 %), 2 071 impressions (+15 %) ; 28 j CTR 2,09 %, position 9,0.
- **Bing** : 6 clics (+100 %), 129 impressions (−2 %) ; 57 pages dans l'index ; 0 erreur.
- **Technique** : sitemap 100 % en 200, 0 anomalie (`seo-health.py`, inspection de 30 URL).
- **Veille** : GEO (WebSearch, prompts 1 à 3) : 0 sur 3, mêmes sources que le 20/10 (Skull King, Chouineurs, Pili Pili ; regles2jeux et Board Game Arena pour le tarot africain ; World of Geek pour Skyjo). Les homonymes de « KYRAN » (22/10) motivent l'action du run.
- **Actions** (PR du run) : nom complet « KYRAN, Maître des Mystiques » ajouté en `alternateName` du nœud `#game` (JSON-LD de l'accueil) et en tête de `llms.txt` / `llms-full.txt`, pour lier la marque au jeu dans les moteurs et les IA.
- **À décider** : inchangé.

### 2026-10-22 : run nocturne n° 3 (lancé à 09:12, réveil arrivé avec 9 h de retard)

- **Verdict : En progrès** (pas d'alerte ; aucune mise à jour Google en cours). Run de jour : pas de conflit avec la routine blog (jeudi).
- **Google** (`dataState: all`, 15 → 21/10, dernier jour provisoire) : 7 j 46 clics (+15 %), 2 112 impressions (+21 %) ; 28 j 128 clics, 6 170 impressions, CTR 2,07 %, position 9,1. Dernières 24 h (jusqu'au 21/10 19 h) : 7 clics, 283 impressions (J-7 : 2 / 228). `jeux-bluff-pari` remonte (position 35,1 → 16,6) ; `tarot-africain` 7 → 10 clics, position 6,5.
- **Bing** (13 → 19/10) : 6 clics, 129 impressions ; 57 pages dans l'index (+1) ; 0 erreur.
- **Technique** : 52/52 URL du sitemap en 200, 0 anomalie, TTFB médian 280 ms. Inspection (30 URL) : 29 indexées ; hors index `meilleurs-jeux-apero` (explorée le 21/07, non indexée).
- **Veille** : 48 h : deux articles neufs du blog (`jeux-cartes-week-end-gite`, `marche-jeux-de-cartes-2026-2027`, ancien slug 2025 redirigé) : title, description, canonical, sitemap, `llms.txt` et liens internes vérifiés ; PDF des règles et fiches Tric Trac, Myludo, Okkazeo liés (21/10) ; routine Surveillance à 05:07 remplace la routine Santé. GEO (WebSearch, prompts 7 à 9) : 0 sur 3 ; « c'est quoi le jeu KYRAN » ne trouve pas le site (homonymes).
- **Actions** (PR du run) : `seo-keywords.json` : 12 requêtes partagées entre plusieurs pages ramenées à une page chacune, d'après la page que Google montre (Search Console, 90 j) ; « jeu de cartes apéro » confié à `meilleurs-jeux-apero` seul (seule page qui ait eu des impressions sur ces requêtes). Hors PR : 7 URL soumises à Bing (2 articles neufs, 5 pages modifiées le 21/10).
- **À décider** : inchangé.
- **Doc partagé** : tableau de bord, veille, journal (2 lignes) ; `rev` 28.

### 2026-10-21 : run nocturne n° 2

- **Verdict : Stable** (pas d'alerte ; aucune mise à jour Google en cours).
- **Google** (`dataState: all`, 14 → 20/10, dernier jour provisoire) : 7 j 44 clics (+19 %), 1 889 impressions (+10 %) ; 28 j 122 clics, 5 832 impressions, CTR 2,09 %, position 9,2. Dernières 24 h (jusqu'au 20/10 11 h) : 2 clics, 288 impressions (J-7 : 6 / 184), variation d'un jour, pas d'action. « kyran » : 0 → 6 clics sur 7 j, position 2,2.
- **Bing** (12 → 18/10) : 7 clics, 137 impressions ; 56 pages dans l'index ; 0 erreur. Les pages soumises le 20/10 sont maintenant découvertes et explorées (`GetUrlInfo` : idee-cadeau, jeux-comme-skull-king).
- **Technique** : 50/50 en 200, 0 anomalie, TTFB médian 282 ms. Inspection (30 URL) : 27 indexées ; hors index `/blog/` et `/video-regles.html` (détectées). `jeux-comme-skull-king` et `regles-rikiki` sont indexées (inconnues le 18/10).
- **Veille** : 24 h : routine ventes (refs d'origine sur le blog) et santé (Auto-Heal : règle WIF de Majordia) ; GEO (WebSearch, prompts 4 à 6) : 0 sur 3 (Trio, 13 Feuilles, The Last Wizard cités) ; « Kyran Corentin Sence » introuvable dans WebSearch : la marque n'a pas de mentions externes indexées.
- **Actions** (PR du run) : section « Jouer au Tarot Africain en ligne » (`#en-ligne`, requête « tarot africain en ligne » : 24 impressions, position 10,6 sur 28 j ; réponse rapide reliée) ; cibles de requête pour les 11 pages du sitemap qui n'en avaient pas (`seo-keywords.json`). Aucun title ni description : aucun n'a 28 jours (journal des titres, réévaluation à partir du 05/11).
- **Netlinking** : rien de neuf noté par Corentin ; pas de nouveau message (les 2 du 20/10 attendent).
- **À décider** : inchangé.
- **Doc partagé** : tableau de bord, veille, journal (2 lignes) ; `rev` 27.

### 2026-10-20 : premier run nocturne

- **Verdict : En progrès** (pas d'alerte ; aucune mise à jour Google en cours : spam de septembre finie vers le 08/10).
- **Google** (`dataState: all`, 13 → 19/10, dernier jour provisoire) : 7 j 48 clics (+50 %), 1 912 impressions (+22 %) ; 28 j 123 clics, 5 652 impressions, CTR 2,18 %, position 9,3. Dernières 24 h (jusqu'au 19/10 12 h) : 8 clics, 339 impressions (J-7 : 11 / 280). Marque « kyran » : 1 → 6 clics sur 7 j, position 4,2 → 2,4.
- **Bing** (11 → 17/10) : 6 clics (+100 %), 146 impressions (+23 %) ; 56 pages dans l'index ; 0 erreur d'exploration ; sitemap et flux RSS déjà déclarés (lus le 19/10).
- **Technique** : 50/50 URL du sitemap en 200, 0 anomalie, TTFB médian 306 ms. Inspection Google (30 URL) : 26 indexées ; hors index `/blog/`, `/a-propos.html`, `/video-regles.html` (détectées), `/blog/cadeau-anniversaire.html` (explorée le 29/08, non indexée). Accueil réexploré le 19/10 (après la refonte).
- **Veille** : BGG 480678 a maintenant une description (vide le 19/10), toujours 0 note et pas de site ; WebSearch ne trouve ni « KYRAN Maître des Mystiques » ni « kyran-jeu.fr » (homonymes footballeurs) ; GEO (WebSearch, prompts 1 à 3) : 0 sur 3, cités à la place Skull King, Chouineurs, Pili Pili, regles2jeux, BGA, World of Geek.
- **Actions** (PR du run) : images de partage 1200 × 630 (`og-kyran.jpg`) au lieu du logo carré sur 10 pages ; réponse directe « jeu de carte où l'on annonce le nombre de plis » sur `/regle.html` (requête : 37 impressions, position 10 sur 28 j) + cible dans `seo-keywords.json` ; réponse rapide « version moderne du Tarot Africain » qui nomme KYRAN (`/tarot-africain.html`, GEO) ; pays de livraison exacts dans `docs/SEO-GEO.md`. Hors PR : 8 URL soumises à Bing (`SubmitUrlBatch`) : idee-cadeau, video-regles, ressources-gratuites, regles-rikiki, jeux-comme-skull-king, `/blog/`, whist-22, a-propos. Aucun title ni description changé.
- **Netlinking** : connecteur Gmail absent de la session : 2 messages prêts dans le doc (Ludovox, formulaire ; Règles2jeux, adresse à trouver, site en 503 cette nuit).
- **À décider** : inchangé (Merchant Center, `priceValidUntil` 2027, pages légales, domaine GitHub, fiches externes) . Gmail : non, décision de Corentin du 20/10 (messages seulement préparés dans le doc).
- **Effet** : changement d'image de partage = `lastmod` du 19/10 sur 4 pages (le build compte la méta comme contenu) ; réévaluation de `/regle.html` et `/tarot-africain.html` le 17/11/2026.
- **Doc partagé** : tableau de bord, veille, journal (4 lignes) et messages de netlinking prêts ; `rev` 26.

### 2026-10-19 (soir) : chantier « SEO intense » (session interactive, audit A à K)

- **Verdict : En progrès.** Base de référence et audit complet dans `docs/rapports/seo-intense-2026-10-19.md` et le Google Doc « Audit et plan SEO de kyran-jeu.fr (19 octobre 2026) ».
- **Google** (API, données au 17/10) : 28 j 118 clics, 5 492 impressions, CTR 2,15 %, position 9,4 (28 j précédents : 51 / 3 705) ; 90 j 307 / 17 083. Inspection des 74 URL connues : 44/50 du sitemap indexées ; 10 anciennes URL `meta refresh` encore indexées ; `/blog/index.html` indexée à la place de `/blog/`.
- **Bing** : 28 j 17 clics / 425 impressions, 56 pages en index, 0 lien entrant ; 5 pages d'octobre inconnues.
- **Lighthouse mobile local** (médiane de 3) : accueil 98, commander 99, règle 99, Skyjo 97, Tarot 99.
- **Audit** : 101 constats retenus après vérification contradictoire (P1 4, tous hors code ; P2 20 ; P3 77), 5 écartés. Analyses K1 (chute du blog depuis la mise à jour anti-spam du 18-21/08) et K2 (demande de recherche) non menées faute de quota : au backlog.
- **PR #78** : `pages.yml` ne publie plus `_notes/` ni `.claude/` (KPI internes servis en 200), IndexNow sans pages noindex, préchargement de l'élément LCP de l'accueil, comparatif Amazon et nombre de cartes Pouvoir corrigés, `llms*.txt` exacts, Wikidata dans `sameAs`, encart KYRAN rétabli sur `/tarot-africain.html`, lien ODR mort retiré des CGV. Aucun title ni description touché.
- **À décider** : Merchant Center, `priceValidUntil` 2027, pages légales, vérification du domaine sur GitHub, fiches externes (BGG, Tric Trac, Lokidia).
- **Piège de mesure** : le rapport du 18/10 additionnait les lignes requête × page (ancres comprises) ; « tarot africain » 9-17/10 = 221 impressions, CTR 0,9 % au niveau requête, pas 1 134 et 0,2 %.

### 2026-10-19 : état initial (mise en place, session interactive)

- **Verdict : En progrès.**
- **Google** (Search Console, `dataState: all`) : 7 j du 12 au 18/10 : 54 clics (+69 %), 2 003 impressions
  (+32 %) ; 28 j : 125 clics, 5 662 impressions, CTR 2,21 %, position 9,3. Dernières 24 h : 8 clics, 355
  impressions (303 une semaine plus tôt). Marque « kyran » : 1 → 6 clics sur 7 j.
- **Bing** : 7 j au 17/10 : 6 clics, 146 impressions (+23 %) ; 56 pages dans l'index.
- **Technique** (`seo-health.py`, 50 URL du sitemap) : 0 anomalie ; inspection Google : 17 puis 18 URL sur 20
  indexées, `/blog/` « Découverte, non indexée », `meilleurs-jeux-apero` « Explorée, non indexée »,
  `/a-propos.html` inconnue.
- **Veille** : règles du blog durcies le 19/10 ; refonte des 13-14/10 suivie de la meilleure semaine depuis
  juillet ; 0 lien entrant ; Wikidata Q141623753 existe mais n'est pas dans les `sameAs`.
- **Mis en place** : `_notes/seo/` (base, backlog, historique KPI sur 90 jours), `scripts/seo-kpi-daily.py`,
  `scripts/seo-health.py`, mission de la routine, doc partagé (rev 20), session dédiée
  `session_01VsKUWwrZ4NnxRCubDJY5sX`.
- **À décider** : mesure d'audience sans cookie ; `priceValidUntil` 2027 ; clé `PAGESPEED_API_KEY`.
- **Premier run** : 2026-10-20 à 00:00 ; priorité aux pages hors index et aux `sameAs` Wikidata.
- 18/11/2026 : itch.io publié (kyranjeu.itch.io/kyran-initiation, public, embed=1). Ajouté à llms.txt et llms-full.txt (PR 251, en ligne).
- 18/11/2026 : page vitrine `/jouer-en-ligne.html` en ligne (t22, PR 255). Titre « Jouer à KYRAN en ligne : jeu de cartes contre l'ordinateur », bouton vers `/minijeu.html#jouer`, menu Découvrir, sitemap, llms.txt, liens depuis jeu-apero, regle, tarot-africain. Titre verrouillé jusqu'au 16/12/2026. Mesure : impressions Search Console à J+28, `dojo_direct_link` dans GA.
- 28/11/2026 : `priceValidUntil` prolongé au 2027-12-31 (index, commander, secret-santa) : le prix 9,99 € reste valide (specialiste-seo-et-geo). Contrôle Rich Results après fusion.
- 28/11/2026 : `sameAs` : compte TikTok @kyran.jeu ajouté à l'Organisation (index, a-propos), page itch.io de l'Initiation ajoutée au Product (index). Philibert non ajouté : fiche invisible, à revalider (specialiste-seo-et-geo).
- 28/11/2026 : `sameAs` du Product (index) : fiche Philibert 186794 ajoutée après relecture de la fiche publique par la directrice marketing (en ligne, 9,99 €, vendu et expédié par Kyran). Aucun titre touché (specialiste-seo-et-geo).

## 30/11/2026 — Modèles de mails netlinking
- `_notes/outreach/modeles-mails.md` : première personne, plus de « petit éditeur », plus d offre d exemplaire, de « gratuit » ni de démo (règles permanentes de Corentin). L URL ressources-gratuites.html reste telle quelle.

## 02/12/2026 — Article calendrier de l'Avent en ligne et envois d'indexation
- PR 396 fusionnée (conflits feed.xml et prix-jeux-de-cartes-releve.html résolus en prenant main, fichiers régénérés par build-commit, CI verte). Pages déployé : `/blog/calendrier-avent-kyran-concours.html` (200, titre « Calendrier de l'Avent KYRAN : un défi de cartes par jour »), `/avent` (200), `/blog/cadeau-noel.html` (200, plus de « petit éditeur »).
- Bing : `submit_url` accepté pour l'article et pour `/avent`. IndexNow : workflow `indexnow.yml` (push de fusion, HTTP 200, ~70 URLs) puis envoi ciblé article + `/avent` + cadeau-noel (HTTP 200).
- Google : « Indexation demandée » confirmée dans Search Console pour l'article et pour `/avent` (profil kyran). Avant : « Google ne reconnaît pas cette URL » pour les deux. À recontrôler avec `index_inspect` dans 2-3 jours.
- Microsoft Merchant Center (boutique 50179030) : 2 lignes KYRAN-01 (9,99 €) dans Produits (doublon Default Catalog + flux 2141423) ; diagnostic « L'offre était en attente conformément à l'analyse d'images » (2 produits, France), 0 problème de flux, 1 problème de magasin non détaillé. Captures dans `espaces/kyran/documents/preuves/`.
