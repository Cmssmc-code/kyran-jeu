# Leçons anti-récidive — KYRAN

Journal des causes de bugs de production et de leur correctif, pour ne pas les reproduire.
La routine « Surveillance & réparation » (`_notes/surveillance-reparation-routine-mission.md`), comme l'ancien
agent Auto-Heal (`scripts/auto-heal-worker.mjs`), le consulte avant chaque correctif et y ajoute une entrée
à chaque correctif déployé. Fonctionnement du pipeline : [`docs/AUTO-HEAL.md`](../docs/AUTO-HEAL.md).

Format : `### AAAA-MM-JJ — [Auto-Heal] <référence> — <résumé>` puis trois puces
**Symptôme**, **Cause**, **Correctif**. Entrées les plus récentes en haut.

<!-- auto-heal:entries -->

### 2026-11-10 — Routine SEO : build Windows en CRLF = empreintes ?v= fausses, CI rouge

- **Symptôme** : « Les fichiers générés sont à jour » rouge, 70 fichiers avec un autre `?v=` que la CI.
- **Cause** : `npm run build` lancé sur un worktree extrait en CRLF (autocrlf) : le hash des sources change.
- **Correctif** : `git config core.autocrlf false`, `git rm --cached -r -q . && git reset -q --hard` (sources en LF), puis rebuild et commit ; toujours le faire avant le build de la routine.

### 2026-11-09 — Routine SEO : la réextraction LF efface les mesures non commitées

- **Symptôme :** les fichiers écrits par `seo-kpi-daily.py` et `seo-health.py` (`kpi-quotidiens.csv`, `mouvements.json`, `derniere-sante.json`, `kpi-technique.csv`) ont disparu après la réextraction en LF prévue par la leçon du 02/11 ; les scripts ont dû être relancés (inspection d'URL refaite, 30 requêtes de quota en plus).
- **Cause :** `git ls-files -z | xargs -0 rm -f && git checkout -- .` remet **tous** les fichiers suivis à l'état du dernier commit, y compris les modifications non commitées hors des sources.
- **Correctif :** relance des deux scripts. Règle : avant la réextraction LF, commiter aussi les fichiers de mesure (`_notes/seo/`) ou lancer les scripts de mesure après le build.

### 2026-12-01 — Tests serveur : port fixe pris par une connexion sortante (EADDRINUSE)

- **Symptôme :** « Contrôles du site » rouge sur `main` le 29/11 puis sur la PR #400 le 01/12 : « server.js sans MULTI_ACTIF » → « démarrage trop long » (6 s), alors que le test voisin démarre en 0,1 s ; jamais en local.
- **Cause :** les ports fixes 39xxx des tests sont dans la plage des ports sortants de Linux (32768-60999). Une connexion d'un autre fichier de test lancé en parallèle peut occuper le port un instant ; `server.listen` échoue (EADDRINUSE), le serveur meurt et le test attendait 6 s sans regarder la sortie. Le 30/11, une vraie collision de port entre deux fichiers (39894) a aussi été corrigée (PR #386), mais ce n'était pas toute l'histoire. Reproduit en occupant 39894 : l'ancien test donne exactement l'erreur de la CI.
- **Correctif :** `lancerServeur` de `server/test/salle-routes.test.mjs` réagit à la sortie du processus, réessaie sur un autre port si EADDRINUSE, et met les logs du serveur dans l'erreur (PR #400).
- **Règle :** un test qui lance un serveur doit échouer vite et avec les logs quand le processus meurt ; un port fixe dans 32768-60999 peut être pris à tout moment. Les autres tests serveur (5 s, ports fixes) ont le même risque : à traiter de la même façon s'ils tombent.

### 2026-11-25 — Test de charge des salles : 429 selon la vitesse de la machine

- **Symptôme :** `server/test/salles-charge.test.mjs` rouge dans `npm test` (198 × `/salle/action → 429 Trop de demandes`), après un échec isolé le 24/11 ; vert en CI.
- **Cause :** les joueurs automatiques du test jouaient aussi vite que la machine ; la limite anti-abus (20 actions / 10 s par jeton, horloge x50 dans le test) était dépassée sur une machine rapide. Le test dépendait de la vitesse du processeur.
- **Correctif :** le client du test respecte la limite par jeton avant d'envoyer un coup (PR #332) ; serveur inchangé.
- **Règle :** un test qui traverse une limite de débit doit faire comme un vrai client (rythme borné), jamais compter sur une machine « pas trop rapide » ; un test instable se répare à la racine, sans relance (`npm test || npm test`).

### 2026-11-12 — GA4 : mesures bloquées par la CSP après « Accepter »

- **Symptôme :** GA4 et son bandeau de consentement ajoutés le 11/11 ; après « Accepter », la console affiche `Refused to connect to 'https://www.google.com/g/collect…'` : une partie des mesures est perdue.
- **Cause :** `connect-src` de `scripts/apply-csp.mjs` listait `*.google-analytics.com`, `*.analytics.google.com` et `*.googletagmanager.com`, pas `https://www.google.com`, où GA4 envoie aussi ses mesures. Le crawl ne clique pas sur le bandeau : rien ne le voyait.
- **Correctif :** `https://www.google.com` ajouté à `connect-src` (PR #213), pages régénérées.
- **Règle :** tout script tiers ajouté au site se teste en ligne APRÈS le consentement (clic sur « Accepter », console sans erreur CSP), pas seulement au chargement.

### 2026-11-10 — Empreintes `?v=` : CRLF de Windows neutralisé dans le build

- **Symptôme :** le 09/11, trois CI rouges sur des branches (`claude/blog-passe-2026-11-09` ×2, `claude/seo-geo-2026-11-10`), chacune réparée par un commit « empreintes ?v= recalculées en LF » ; les contournements manuels des 02/11 et 10/11 n'empêchaient pas la récidive.
- **Cause :** `scripts/lib/asset-version.mjs`, `scripts/stamp-dojo.mjs` et `scripts/apply-csp.mjs` calculaient les empreintes sur les octets bruts ; un checkout Windows (`core.autocrlf=true`) a des CRLF, donc d'autres empreintes que la CI Linux.
- **Correctif :** `scripts/lib/lf.mjs` (`readLf`, `toLf`) : les trois scripts hachent le texte ramené en LF. Pour un fichier en LF, l'empreinte ne change pas (aucun `?v=` modifié sur la CI). Test `scripts/test/lf-hash.test.mjs`.
- **Contrôle :** copie du dépôt passée entièrement en CRLF puis `node scripts/build.mjs` : 0 page avec un `?v=` différent (82 avec l'ancien code). Les étapes manuelles de réextraction en LF des entrées du 02/11 et du 10/11 ne sont plus nécessaires pour les `?v=`.

### 2026-11-09 — Serveur changé sans monter `VERSION` : `/health` muet sur le code en ligne

- **Symptôme :** les PR #194 et #195 (08/11) ont changé `server/` (journal Stripe persistant, doublons en 409, machines à états) ; Railway a bien redéployé, mais `/health` affichait encore `1.6.1`.
- **Cause :** `const VERSION` de `server/server.js` n'est monté par aucun outil ; il faut y penser à la main.
- **Correctif :** `VERSION` 1.7.0 (PR #197), vérifié en ligne (`/health` et ligne de démarrage Railway « v1.7.0 »).
- **Règle :** toute PR qui change le comportement de `server/` monte `VERSION` (correctif : dernier chiffre ; fonction : chiffre du milieu), pour que `/health` et le log de démarrage disent quel code tourne.
- **Récidives :** 19/11, 21/11, 24/11, 26/11 (concours de Noël, PR #352, monté en 1.13.0 le 27/11), 30/11 (concours de l'Avent, PR #395, monté en 1.14.0 le 01/12), 02-04/12 (suivi après achat en 5 mails #414, compteur de l'Avent #418, salles #423 : monté en 1.16.0 le 05/12), 08/12 (provenance utm du concours #459 : monté en 1.18.0 le 09/12). Garde-fou automatique possible : un test qui compare `server/` à `main` et exige une `VERSION` différente.

### 2026-11-05 — Surveillance : `npx stripe-mcp` a lancé un paquet tiers homonyme

- **Symptôme :** pour vérifier `@stripe/mcp` 0.3.4, la routine a tapé `npx stripe-mcp --help` ; npm a installé et lancé `stripe-mcp` 1.1.0, un paquet sans lien avec Stripe (arrêt aussitôt, clé absente ; seule une clé factice était dans l'environnement).
- **Cause :** `npx <nom>` cherche un paquet de ce nom sur le registre quand aucune commande locale ne correspond ; le binaire de `@stripe/mcp` n'est pas `stripe-mcp`.
- **Correctif :** cache npx du paquet tiers supprimé ; test refait avec `node node_modules/@stripe/mcp/dist/index.js --api-key=<factice>` dans un dossier temporaire.
- **Règle :** pour tester un paquet, l'installer par son nom exact puis lancer le chemin de son `bin` (lu dans son `package.json`) ; jamais `npx` sur un nom de commande deviné ; jamais de vraie clé dans ces tests.

### 2026-11-04 — Routine SEO dans Claude Trio : aucune mesure Google/Bing, lanceur MCP Bing cassé sous Windows

- **Symptôme :** premier run SEO dans Trio (PC Windows) : `gsc` et `bing-webmaster` « failed to connect », Google, Bing et PageSpeed « non mesurés ». Après copie des clés, `seo-kpi-daily.py` plantait en `UnicodeEncodeError` (flèche `→` sur la console cp1252) et `uvx` ne démarrait pas le serveur Bing.
- **Cause :** les scripts ne lisaient que les variables d'environnement de la session cloud ; aucune n'existe dans Trio. `uv` n'était pas installé sur le PC, et `spawn(..., {shell: true})` passe par cmd.exe, qui lit `<2` de `mcp[cli]<2` comme une redirection.
- **Correctif :** `scripts/seo_secrets.py` remplit les variables absentes depuis `.secrets/` (ignoré par git) et passe la sortie en UTF-8 ; `seo-kpi-daily.py` et `seo-health.py` l'appellent. `bing.mjs` met l'argument entre guillemets sous Windows. `uv` installé par `python -m pip install --user uv`, puis copié dans un dossier du PATH.
- **Contrôle :** `python scripts/seo-kpi-daily.py` affiche Google et Bing ; un `initialize` JSON-RPC envoyé à `node scripts/mcp/bing.mjs` et `gsc.mjs` renvoie `serverInfo`.

### 2026-11-02 — Build sous Windows : `?v=` faux à cause des fins de ligne CRLF

- **Symptôme :** dans un worktree Windows (`core.autocrlf=true`), `npm run build` réécrit les `?v=` de presque toutes les pages (y compris `error-reporter.js?v=`, fichier non modifié) : les versions sont des empreintes SHA-1 des octets bruts, et les fichiers extraits en CRLF n'ont pas les mêmes octets que sur la CI Linux. La CI (« fichiers générés à jour ») échouerait.
- **Correctif :** commiter les sources, puis réextraire les fichiers suivis en LF (`git ls-files -z | xargs -0 rm -f && git -c core.autocrlf=false checkout -- .`) et relancer `npm run build` : seuls les vrais changements restent. Ne pas modifier `core.autocrlf` dans la configuration partagée du dépôt.
- **Contrôle :** après le build, `git diff` ne doit pas toucher `error-reporter.js?v=` si `error-reporter.js` n'a pas changé.

### 2026-11-01 — Blog mobile : chiffres débordants, carrousel de 38 articles, tableaux illisibles

- **Symptôme :** sur `/blog/` en 375 px, la 3e case des chiffres (« 2300+ mots par guide ») sortait de l'écran ; les 38 articles défilaient dans un carrousel horizontal (une carte et demie visible) ; dans les articles, la 1re colonne des comparatifs disparaissait au glissement, la légende était coupée et un dégradé blanc glissait au milieu du tableau.
- **Cause :** `.blog-index-stats { grid-template-columns: 1fr }` (média 720 px) était écrasé par la règle de base, placée plus bas dans `style.css` ; le carrousel mobile `.blog-grid` (pensé pour les 3 articles de l'accueil) s'appliquait aussi au blog ; le `::after` absolu de `.compare-table-wrap` défile avec le contenu.
- **Correctif :** bloc « Blog (/blog/) : vue mobile » en fin de `style.css` (chiffres sur 3 colonnes serrées, intentions en pastilles, liste verticale ciblée par `kyran-blog-grid:not([limit])`) ; dans `css/blog-article.css`, 1re colonne figée (`position: sticky`), légende à gauche, `::after` retiré. Règle : une règle de média doit venir **après** la règle de base qu'elle corrige ; vérifier en capture 375 px après toute retouche CSS du blog.

### 2026-10-24 — [Auto-Heal] JS-C914F6 — transition de page sautée par Safari, fausse alerte

- **Symptôme :** incident « Skipping view transition because skipTransition() was called. » sur `/blog/jeux-comme-skull-king.html`, iPhone (Safari 26.6), sans fichier ni pile.
- **Cause :** promesse interne de la transition de page (`@view-transition` de `css/motion.css`) rejetée par Safari quand il saute l'animation ; le site n'appelle jamais `skipTransition()`. Même famille que JS-29330B (Chrome), mais formulée autrement.
- **Correctif :** filtre précis dans `isBenignClientError` (message exact), test dans `server/test/auto-heal.test.mjs` ; une vraie erreur de nos scripts reste signalée. Règle : chaque navigateur formule ses rejets de transition à sa façon, filtrer le message exact, jamais tout ce qui contient « transition ».

### 2026-10-22 — Routine de surveillance bloquée sur une demande de permission (Resend)

- **Contexte :** premier passage automatique : la session dédiée attendait depuis 03:23 UTC la validation d'un `send-email` Resend (connecteur connecté la veille au soir). Personne ne répond : passage arrêté, interrompu et relancé par la session de pilotage.
- **Règle :** une routine sans humain n'appelle que des outils qui passent sans validation ; rapport KYRAN toujours par la voie serveur (`auto-heal-incidents.yml` action `report`) ; jamais `send_later` (limite d'utilisation : commit wip puis arrêt). Mission, garde-fou C.11.

### 2026-10-21 — Serveur Railway sur un Node non corrigé (failles du 21/10) ; Wrangler 3 vulnérable

- **Symptôme :** veille sécurité du 21/10 (PHP2Shell côté PHP, sans effet ici ; correctif Node.js 26.12.1 / 24.22.1 / 22.23.4 contre 10 CVE dont CVE-2026-111497, Brotli → exécution de code). Le serveur `kyran-webhook` tournait sur un Node 22 construit le 13/10, donc non corrigé ; deux workflows tournaient encore sur Node 20 (fin de vie, plus aucun correctif) ; `worker/` dépendait de `wrangler@^3` (7 failles `npm audit`, dont 5 hautes : `ws`, etc.).
- **Cause :** aucune version de Node fixée pour Railway (`server/package.json` sans `engines`) : Railpack prend la version du moment de la construction, et rien ne reconstruit le service quand Node publie un correctif. Pas de lockfile dans `worker/`, donc rien à auditer.
- **Correctif :** `engines.node` fixé à `26.12.1` (dernière version corrigée, demande du propriétaire : toujours la plus récente) dans `server/package.json`, version de Node écrite au démarrage dans les logs Railway ; tous les workflows passent à Node 26 ; `compatibility_date` du Worker 2024-04-01 → 2026-10-21 (vérifié avec `wrangler dev` : santé, webhook signé 200, signature fausse 400, `/api/shipping` sans jeton 401) ; `wrangler@^4.151.3` avec `worker/package-lock.json` (0 faille) ; actions GitHub à jour (`checkout` v7.0.1, `setup-node` v7.1.0, épinglées par SHA) ; `vendor/canvas-confetti` 1.6.0 → 1.9.4 ; API Graph Instagram v23.0 → v26.0 ; `.mcp.json` : `@stripe/mcp@0.3.3` épinglé, option `--tools=all` retirée (supprimée par Stripe : les droits viennent désormais de la clé restreinte). Revérification : `@anthropic-ai/sdk` 0.129 → 1.0.0 (API `2026-10-21` : `temperature`/`top_p`/`top_k` refusés, non utilisés par `scripts/auto-heal-worker.mjs`) ; Railpack 0.43 lit bien `engines.node` = 26.12.1. Stripe : depuis l'API 2025-03-31, l'adresse de livraison d'une session Checkout est dans `collected_information.shipping_details` ; serveur (`server/stripeSession.js`, testé) et Worker la lisent en premier, sinon l'ancien `shipping_details`, sinon la facturation. Règle : à chaque version de sécurité de Node, monter `engines.node` dans `server/package.json` (ce qui reconstruit le service) et vérifier la ligne `(Node vX)` du log de démarrage ; jamais de workflow sur une version de Node en fin de vie.

### 2026-10-21 — [Auto-Heal] JS-29AAB2, JS-B632F4 et 6 autres — ressources « introuvables » pourtant en ligne

- **Symptôme :** 8 incidents « Ressource introuvable » (scripts `motion.js`, `components.js`, `seo-config.js`, `logo.png`, images du hero) alors que chaque fichier répond 200 ; chaque rafale venait d'un seul appareil, toutes les ressources en échec à la même milliseconde. Aussi JS-29330B (transition de page interrompue, sans fichier ni pile) et JS-11F231 (`window.ethereum`, portefeuille crypto injecté).
- **Cause :** une coupure réseau du visiteur (ou une page quittée en plein chargement) déclenche `error` sur toutes les ressources ; seul le média passait par un contrôle HEAD (20/10). Les deux autres viennent du navigateur ou d'une extension.
- **Correctif :** `error-reporter.js` vérifie par HEAD toute ressource avant de la signaler ; deux filtres précis dans `isBenignClientError` (tests). Règle : avant de corriger une « ressource introuvable », `curl -I` le fichier et regarder si toute la page a échoué au même instant. Autre piège du même jour : un groupe `concurrency` sur un workflow `workflow_dispatch` ne garde qu'un run en attente et **annule** les autres ; toujours vérifier la conclusion de chaque run de clôture.

### 2026-10-21 — Auto-Heal GitHub sans auth Anthropic : la réparation passe par une routine Claude

- **Symptôme :** « Hourly Auto-Heal » rouge à chaque passage depuis le 13/10 (WIF 401 « Authentication failed », puis clé de repli « invalid x-api-key ») ; 5 incidents en attente sans traitement ; la routine santé de minuit le constatait chaque nuit sans pouvoir le réparer (action du propriétaire dans la console Anthropic).
- **Cause :** le traitement planifié dépendait d'un secret et d'une règle de fédération qui ne marchent pas pour ce dépôt. Deuxième piège trouvé en remplaçant : la routine ne pouvait pas lire le journal d'incidents par `X-Cron-Secret` (variable `CRON_SECRET` absente de Railway, et le connecteur Railway ne rend que les noms des variables).
- **Correctif :** `schedule:` retiré de `auto-heal-hourly.yml` (manuel seulement, étape « Daily report » retirée) ; routine Claude quotidienne « Surveillance & réparation » (05:07) qui cherche, répare et clôture (`_notes/surveillance-reparation-routine-mission.md`) ; workflow `auto-heal-incidents.yml` (jeton OIDC, aucun secret) pour lire et clôturer les incidents et envoyer le rapport ; route `POST /api/auto-heal/routine-report` (destinataire fixé dans le code, un envoi par jour). **Règle :** tout traitement planifié qui dépend d'une clé ou d'un service mort se déplace (routine Claude, ou cron serveur) au lieu de rester rouge ; avant de confier un appel authentifié à une routine, vérifier qu'elle peut vraiment lire le secret (sinon passer par l'OIDC d'un workflow). Workflows encore à `schedule:` au 2026-10-21 : `instagram.yml` (`17 5 * * *`, vert chaque jour, dernier run le 20/10 ; dépend du jeton Instagram renouvelé par `instagram-token.mjs`) ; `update-reviews.yml` a son `schedule:` en commentaire (manuel, captchas Amazon, derniers runs planifiés rouges en septembre) ; `auto-heal-hourly.yml` n'en a plus.

### 2026-10-20 — Auto-Heal : règle de fédération de Majordia réutilisée ; fausses alertes vidéo

- **Symptôme :** échange WIF toujours en 401 « Authentication failed » sur `main` ; incident `JS-894824` (« Ressource introuvable : `<source>` `teaser-kyran.mp4` », 4 fois) alors que la vidéo répond 200.
- **Cause :** le portage depuis Majordia a recopié `fdrl_01YA6haXm2AP2TpbNaE5qwjq`, le compte de service et le workspace de Majordia ; cette règle vient de Majordia (citée dans son `_notes/lecon-archive.md`) et refuse le jeton OIDC de `kyran-jeu`, très probablement parce qu'elle ne vise que le dépôt Majordia (à confirmer dans le journal Workload identity de la console). KYRAN n'a jamais marché en WIF : avant le 13/10, il passait par la clé API. Côté vidéo, le navigateur déclenche `error` sur `<source>` / `<video>` aussi quand le réseau du visiteur coupe le chargement.
- **Correctif :** cause et réparation (sujet à ajouter à la règle, ou règle KYRAN dans la variable `ANTHROPIC_FEDERATION_RULE_ID`) écrites dans `docs/AUTO-HEAL.md` § 5, à faire par le propriétaire dans la console. `error-reporter.js` vérifie par `HEAD` qu'un média manque vraiment avant de le signaler (test `scripts/test/error-reporter.test.mjs`). Règle : en portant un pipeline d'un autre produit, ne jamais réutiliser ses identifiants d'auth sans vérifier qu'ils acceptent ce dépôt.

### 2026-10-20 — Accueil : `js/motion.js` coupé par un sélecteur `:is()` sur les vieux navigateurs

- **Symptôme :** incident `JS-095C84` le 19/10 : « Uncaught SyntaxError: Failed to execute 'querySelectorAll' … `:is(.eyebrow, …)` ». Sur ces navigateurs, la suite du script (inclinaison de l'éventail, retournement des cartes Pouvoir) ne tournait plus.
- **Cause :** `js/motion.js` (13/10) passait `main section:not(.hero) :is(…)` à `querySelectorAll` ; un navigateur sans `:is()` (Safari < 14, Chrome < 88) lève une exception au lieu de ne rien trouver.
- **Correctif :** sélecteur développé sans `:is()` (mêmes 20 éléments sur l'accueil) ; test `scripts/test/client-js.test.mjs` qui refuse `:is(`, `:where(` et `:has(` dans une chaîne des scripts du site. Règle : ces pseudo-classes vont en CSS, jamais dans `querySelector`.

### 2026-10-19 — Notes internes publiées sur le site ; encart de vente perdu dans une fusion

- **Symptôme :** `https://kyran-jeu.fr/_notes/seo/kpi-quotidiens.csv` (KPI Search Console), `mouvements.json`, `.claude/settings.json` et `.mcp.json` répondaient 200. Sur `/tarot-africain.html`, l'encart KYRAN ajouté le 13/10 (#49) avait disparu.
- **Cause :** `pages.yml` publie tout fichier suivi sauf une liste noire (dossiers techniques et `*.md`) : les CSV/JSON de la routine SEO créés le 19/10 passaient. L'encart a été effacé par la résolution de fusion 49ab825 d'une branche plus ancienne.
- **Correctif :** PR #78 : `_notes/`, `docs/`, `.claude/`, `.mcp.json` exclus, contrôle « ne doit pas être publié » étendu ; encart rétabli. Règle : tout nouveau dossier ou type de fichier interne → vérifier par `curl` qu'il répond 404 en ligne ; avant de pousser une fusion, relire `git diff <main avant>..<fusion>` sur les pages de vente.

### 2026-10-19 — Auto-Heal muet depuis le 13 octobre : clé API Anthropic invalide

- **Symptôme :** les 30 derniers runs « Hourly Auto-Heal » (14 au 19 octobre) étaient rouges ; 5 incidents attendaient sans être traités. Personne ne l'a vu : le rapport 24 h ne part que si le système a agi.
- **Cause :** le secret `ANTHROPIC_API_KEY` (invalide : « invalid x-api-key ») passait avant la fédération d'identité (WIF) ; le worker n'essayait donc jamais WIF. Testé sur branche, WIF est aussi refusé (règle de fédération à vérifier, peut-être limitée à `main`).
- **Correctif :** WIF d'abord, clé en repli seulement (`selectAnthropicAuth`, secret passé en `ANTHROPIC_API_KEY_FALLBACK`). Règle : un workflow planifié rouge plusieurs jours est une panne ; la routine santé quotidienne (`_notes/sante-routine-mission.md`) lit chaque nuit les runs Auto-Heal et lance `smoke_test` en cas de doute.

### 2026-10-14 — Accueil : carte touchée de l'éventail coincée derrière la boîte

- **Symptôme :** au toucher d'une carte de l'éventail, la carte montait mais restait derrière la boîte, sous le voile crème, au lieu de venir devant en grand.
- **Cause :** la refonte du 13 octobre a ajouté `.hero-product-stage > * { position: relative; z-index: 1; }` dans `css/home.css`. Placée après les règles de la scène, elle écrasait le `z-index` des calques (voile 20, boîte 5…) et faisait de `.hero-card-fan` un contexte d'empilement : le `z-index: 30` de la carte présentée ne valait plus qu'à l'intérieur de l'éventail.
- **Correctif :** la règle passe en `:where(.hero-product-stage) > *` et `.hero-card-fan` repasse en `z-index: auto`. Règle : sur la scène du hero, ne jamais donner de `z-index` à `.hero-card-fan` ; vérifier au toucher qu'une carte présentée passe devant la boîte.

### 2026-10-14 — Accueil mobile : texte fantôme sous l'en-tête

- **Symptôme :** sur mobile, le texte du hero restait lisible à travers l'en-tête et la barre du bas au défilement.
- **Cause :** `view-transition-name` posé sur `kyran-header` (`css/motion.css`) en fait une racine de flou : les `backdrop-filter` de l'en-tête et de la barre mobile (enfants de `kyran-header`) ne voyaient plus la page, et leurs fonds à 92-97 % laissaient passer le texte.
- **Correctif :** fonds opaques pour l'en-tête et la barre mobile (`style.css`). Règle : ne jamais compter sur `backdrop-filter` sous un élément qui a `view-transition-name`, un filtre ou une opacité.
- **À ne pas « corriger » :** les boutons du hero font 200 px de haut sous 540 px (`flex: 1 1 200px` en colonne). C'est voulu par le propriétaire : réduits par erreur dans #60, rétablis aussitôt.

### 2026-10-12 — Boutique : port affiché 2,99 €, facturé 3,99 € par Stripe ; quantité perdue

- **Symptôme :** `/commander.html` annonçait 12,98 € (9,99 € + 2,99 € de port) ; la page Stripe facturait 13,98 € (port 3,99 €). La quantité choisie sur le site n'arrivait pas à Stripe (« Qté 1 »). La description du produit sur Stripe disait encore « 55 cartes, livret de règles ».
- **Cause :** le site et le Payment Link sont configurés séparément ; `?quantity=` n'est pas un paramètre reconnu des Payment Links (seuls `prefilled_email`, `prefilled_promo_code`, `client_reference_id`, `locale` et les `utm_*` le sont). Personne n'avait ouvert la vraie page de paiement.
- **Correctif :** site aligné sur ce que Stripe facture (3,99 €, port unique), message pour choisir la quantité sur la page Stripe. Règle : à chaque changement de prix ou de port, ouvrir la page Stripe en lecture (Playwright, sans payer) et comparer ; c'est l'étape 2 de `docs/VENTES-PASSES.md`. Un prix de comparaison (Amazon) ne s'affiche jamais barré comme s'il était un ancien prix de la boutique.

### 2026-10-08 — Site entier en 404 : dépôt passé en privé, GitHub Pages désactivé

- **Symptôme :** le 2026-10-07 au soir, toutes les URL de kyran-jeu.fr (accueil, boutique, blog, sitemap) répondaient 404 « Server: GitHub.com ». Search Console a refusé des demandes d'indexation (« Introuvable (404) »). Le workflow `pages.yml` restait vert mais affichait « Pages n'est pas en mode GitHub Actions (build_type=inconnu) : publication ignorée ».
- **Cause :** le dépôt `Cmssmc-code/kyran-jeu` avait été passé en **privé**. Sur un compte GitHub gratuit, Pages n'est pas disponible pour un dépôt privé : la configuration Pages a été supprimée (`GET /repos/.../pages` → 404) et le site dépublié.
- **Correctif :** historique git scanné (aucun secret), dépôt repassé en public, Pages recréé en mode `workflow` avec le domaine `kyran-jeu.fr` et HTTPS forcé, `pages.yml` relancé ; site revenu en 200.
- **Règle pour l'avenir :** ne jamais rendre ce dépôt privé sans avoir d'abord un autre hébergement (ou un forfait GitHub payant). Après tout changement de visibilité ou de réglages du dépôt, vérifier `curl -sI https://kyran-jeu.fr/` (200 attendu). Un `pages.yml` vert avec la notice « publication ignorée » signifie que le site n'est pas publié.

### 2026-10-07 — Routines blog : une session neuve ouverte par une routine n'a pas `add_repo`

- **Contexte :** premiers déclenchements des routines recréées le 2026-10-07 (passes KYRAN et blog Majordia), configurées pour ouvrir une session neuve sans dépôt et rattacher le dépôt avec `add_repo`.
- **Erreur :** aucune passe. L'appel à `mcp__claude-code-remote__add_repo` répond « No such tool available » ; le clone anonyme marche (dépôt public) mais `gh api` répond 403 et rien ne peut être poussé.
- **Cause / leçon :** une session ouverte par une routine (déclenchement en session neuve, ou « Run now » / `fire_trigger`) n'a pas d'outil pour rattacher un dépôt. Le dépôt doit être attaché à la session dès sa création.
- **Règle pour l'avenir :** la routine réveille une session dédiée créée avec le dépôt attaché (`_notes/memoire.md` § 14). Tester avec une exécution unique programmée (`run_once_at`) vers cette session, jamais avec « Run now ».

### 2026-10-05 — Blog : image de Coup sans rapport avec le jeu, As d'Or mal attribué

- **Symptôme :** sur neuf articles, la fiche de Coup montrait une planche ancienne « Loterie aux petites images — À tout coup l'on gagne ! » au lieu du jeu. L'article `jeux-cartes-adultes`, publié le 4 octobre sans relecture humaine, disait Skull « As d'Or 2011 ex aequo avec SOS Octopus » (SOS Octopus avait l'As d'Or Enfant) et Star Realms « conçu exclusivement pour un duel » ; une vérification adversariale y a confirmé 20 erreurs. La description JSON-LD de chaque jeu était coupée au 200ᵉ caractère, en plein mot.
- **Cause :** `scripts/download-blog-images.mjs` prenait, faute de fichier Commons nommé, le premier résultat d'une recherche Commons sur « coup card game box », et personne n'a regardé l'image. La passe automatique a vérifié ses sources mais pas chaque formulation, ni les images et crédits. Le générateur tronquait avec `slice(0, 200)`.
- **Correctif :** image de Coup retirée (la fiche s'affiche sans figure quand l'image manque), plus de repli sur une recherche Commons, crédits du logo Wizard corrigés, 14 phrases corrigées, descriptions JSON-LD coupées sur une fin de phrase (`clipText`). Règle : regarder chaque image de jeu avec l'outil de lecture avant publication, vérifier son crédit sur la page Commons, et faire relire chaque fait par un agent qui cherche à prouver l'erreur.

### 2026-10-04 — Fiches de jeux : liens BoardGameGeek vers d'autres jeux, liens Wikipédia morts

- **Symptôme :** sur les fiches du blog, « BoardGameGeek » ouvrait un autre jeu pour Skull (un numéro de magazine), Wizard (« Operation Ironfist »), Colt Express (« Star Fleet Battles »), Skyjo (« Creature Quest »), Dixit, Oh Hell!, Parade, Schotten Totten (« Fluxx »), Letter Jam et Monopoly Deal ; 22 liens Wikipédia renvoyaient 404 ou une page d'homonymie (dont 4 dans l'article rédigé à la main). La fiche affichait aussi « Auteur Magilano » (l'éditeur de Skyjo) et « Steven Du Vernet » pour Just One. Les mêmes URL alimentent le `sameAs` JSON-LD, qui associait donc ces jeux à d'autres œuvres.
- **Cause :** identifiants BGG et titres Wikipédia saisis de mémoire dans `scripts/lib/game-links.mjs`, jamais vérifiés (BGG choisit la page d'après l'identifiant et ignore le slug ; il renvoie 403 aux robots, ce qui masque l'erreur).
- **Correctif :** tous les liens revérifiés (#18 puis passe dédiée) : identifiant BGG contrôlé par `api.geekdo.com/api/geekitems?objectid=<id>` (nom et auteur), page Wikipédia prise dans les sitelinks Wikidata (français, sinon anglais) et contrôlée par `curl` (200, ni redirection ni homonymie) ; pas de clé `wiki` quand aucun article n'existe. Même correction dans l'article rédigé à la main `jeux-cartes-adultes`. Règle : ne jamais ajouter un lien de jeu sans avoir vérifié qu'il ouvre le bon jeu.

### 2026-10-04 — Search Console : articles non indexés, vidéos hors page de lecture

- **Symptôme :** une vingtaine d'articles « explorés / détectés, actuellement non indexés » ; 3 vidéos refusées (« la vidéo n'est pas sur une page de lecture ») ; `FAQPage` de l'accueil sans questions visibles.
- **Cause :** tous les articles générés partageaient le même gabarit (mêmes H2, 8 jeux, ~33 liens externes), plusieurs sujets se chevauchaient, et les vidéos n'étaient intégrées que dans des pages dont elles ne sont pas l'élément principal.
- **Correctif :** structure propre à chaque article (`layout`, `headings`, voir `scripts/content/README.md`), un seul lien externe par jeu, fusion des doublons (`roster.json` → `redirects`), page de lecture `/video-regles.html`, vidéos chargées au clic ailleurs, `FAQPage` retirée de l'accueil. Règles : ne jamais publier de données structurées pour un contenu invisible ; une vidéo à indexer a sa page dédiée ; un nouvel article ne reprend pas le gabarit par défaut (avertissement du validateur).

### 2026-10-03 — Dojo : cartes 3, 11, 20 et 27 affichées avec l'image d'une carte Pouvoir

- **Symptôme :** l'ancien Dojo montrait la carte Voile du Néant pour un 3, Clairvoyance pour un 11, Bénédiction pour un 20 et Sceau du Destin pour un 27 ; les fenêtres du nouveau Dojo s'ouvraient hors de l'écran sur mobile.
- **Cause :** `card-3/11/20/27.jpg` sont les illustrations des cartes Pouvoir de même valeur, pas des cartes Nombre. Par ailleurs, `style.css` pose `will-change: transform` sur `section > .container`, ce qui fait d'un élément `position: fixed` un enfant de ce conteneur, et `<main>` a `z-index: 1`.
- **Correctif :** ces quatre cartes Nombre sont recomposées à partir des vraies cartes (`dojo/img/nombre-3/11/20/27.jpg` : motif et chiffres d'autres cartes Nombre, recolorés) ; `dojo/dojo.css` annule `will-change` sur le conteneur du Dojo et `<main>` perd son `z-index` quand une fenêtre ou le plein écran est ouvert. Règle : ne jamais utiliser `card-N.jpg` pour N = 3, 11, 20, 27 comme carte Nombre ; tester tout élément fixé dans une section de page.

### 2026-10-03 — Emails KYRAN envoyés depuis une adresse Majordia

- **Symptôme :** emails clients, alertes de vente et rapport Auto-Heal partaient de `contact@majordia.fr` (seul domaine vérifié dans Resend).
- **Cause :** expéditeur par défaut `contact@majordia.fr` dans `server/server.js`, `worker/index.js` et `worker/wrangler.toml`.
- **Correctif :** `server/mailer.js` impose une adresse KYRAN (`@kyran-jeu.fr` ou `kyran.jeu@gmail.com`, sinon `contact@kyran-jeu.fr`) ; transport SMTP de la boîte (OVH / Gmail) via `SMTP_PASSWORD`, sinon Resend avec le domaine `kyran-jeu.fr` vérifié. Règle : **jamais** d'adresse d'un autre produit (Majordia) dans un email KYRAN.

### 2026-10-03 — Mise en place du pipeline Auto-Heal (portage de Majordia)

- **Besoin :** remonter automatiquement les erreurs de production du site et du serveur, et les corriger sans intervention humaine, comme sur Majordia (alertes `support@majordia.fr` → table `production_incidents` → passe horaire Claude).
- **Mise en place :** `error-reporter.js` (inséré dans chaque page par `scripts/apply-csp.mjs`) → `POST /api/client-error` sur le serveur Railway ; erreurs serveur (webhook Stripe, notification de vente, exceptions) consignées par `recordServerIncident` ; journal `server/incidents.js` sur le volume Railway `/data` ; workflow horaire `.github/workflows/auto-heal-hourly.yml` → `scripts/auto-heal-worker.mjs`.
- **Règles :** ne jamais envoyer un email par erreur : toujours passer par le journal d'incidents (agrégation) ; une fausse alerte se corrige par un filtre précis dans `isBenignClientError`, jamais en masquant une vraie panne ; une page générée se corrige dans sa source (`scripts/content/`, générateurs), jamais directement.

## Numéro de téléphone de Corentin (19/11/2026, permanent)

- Jamais dans un message à une personne (mail, message privé, signature, modèle, page de contact nouvelle).
- Demande de numéro ou d'appel : aucune réponse, prévenir le PDG le jour même (nom, mail, demande) ; Corentin seul répond.
- Formulaires d'inscription et codes SMS : permis.
- Les trois pages légales (mentions, CGV, confidentialité) le gardent pour la vente à distance, en attente du choix de Corentin.

- 2026-11-27 — Prix Amazon hors euro (Suède kr, Pologne zł) : le prix suit le taux de change, l'écart est normal (moins de 1 %). Le site écrit « environ 198 kr » (arrondi) et `scripts/surveillance/liens-achat.mjs` tolère 3 % hors euro ; l'euro reste exact au centime. Ne plus corriger ces prix chaque semaine ni lever d'« Urgent » pour un écart de change sous 1 % : le noter au bilan.

- 2026-11-28 — Liens Amazon.fr et Amazon.es retirés à tort (PR 376 et 377) : `scripts/surveillance/liens-achat.mjs` a lu « indisponible » depuis une session cloud alors que les deux fiches étaient en stock (relu à 09 h dans Chromium de Trio, profil kyran : « En stock », bouton panier, 14,90 € et 17,74 €). Liens remis le jour même. Règle : avant tout retrait d'un lien de vente, 2e lecture dans Chromium de Trio, profil `kyran` ; sans elle, aucun retrait.
