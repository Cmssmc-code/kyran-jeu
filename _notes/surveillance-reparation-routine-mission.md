# Mission : routine « Surveillance & réparation KYRAN » (quotidienne)

- **Quand :** tous les jours à **05:07 (Europe/Paris)**, routine Claude Code `trig_01Dw3TeebMHnAaihXuQnjntu`
  (l'ancienne routine « Santé », renommée et déplacée à 05:07 le 2026-10-21).
- **Où :** elle réveille la **session dédiée** `session_01T9bSGDeknHi8e94Rgo2ufR`, dépôt `Cmssmc-code/kyran-jeu`
  attaché. Sa consigne renvoie directement à ce fichier (mise à jour le 2026-10-21) : ce fichier fait foi, et
  ses livrables remplacent ceux de la consigne (plus de `suivi-sante.md`).
- **Connecteurs : aucun garanti.** La routine n'a aucun connecteur attaché (`mcp_connections` vide) : Railway,
  Resend, Gmail et Stripe peuvent tous manquer. Chercher chaque outil avec `ToolSearch` au début du passage et
  noter dans le rapport ce qui est présent. Replis prévus partout (voir « Sans connecteur » ci-dessous). Le
  connecteur Stripe de claude.ai pointe sur un autre compte : ne jamais l'utiliser ici.
- **Fait foi :** ce fichier, relu sur `origin/main` à chaque passage. Le modifier modifie le passage suivant.

### Sans connecteur : replis

| Besoin | Avec connecteur | Sans connecteur |
|---|---|---|
| Journal d'incidents, clôtures | — (toujours par le workflow) | workflow `auto-heal-incidents.yml` via `gh api` (jeton OIDC, aucun secret) |
| Serveur Railway | `list-deployments`, `get-logs`, métriques | `curl …/health` + temps de réponse ; dernier commit `server/` comparé à la `version` de `/health` ; journaux, 5xx, CPU/mémoire « non vérifiés : connecteur Railway absent » |
| Rapport e-mail | — (Resend et Gmail demandent une validation, C.11) | voie serveur : `auto-heal-incidents.yml` action `report` (`contact@kyran-jeu.fr` → kyran.jeu@gmail.com, destinataire codé en dur, testé) |
| Stripe | lecture `acct_1UBHzpPe2ed8eDFC` | page du Payment Link ouverte avec Playwright sans payer ; « Stripe non vérifié » pour le reste |
| GitHub | `gh api` (REST) marche dans la session (constaté le 2026-10-21, même si `gh auth status` dit le jeton invalide) | `mcp__github__*` si présent |

Remplace depuis le 2026-10-21 la routine « Santé quotidienne » (`_notes/sante-routine-mission.md`, minuit) et la
passe horaire GitHub Actions « Hourly Auto-Heal » (`.github/workflows/auto-heal-hourly.yml`, désormais manuelle :
elle échouait à chaque passage faute d'auth Anthropic). Une routine Claude n'a pas besoin de clé Anthropic :
c'est elle qui répare désormais les incidents de production.

Lire avant tout, dans l'ordre : `CLAUDE.md`, `AGENTS.md`, `_notes/lecon.md` (en entier), `_notes/memoire.md`
(§ 2 architecture, § 3 serveur, § 7 workflows, § 8 Auto-Heal, § 14 routines), `docs/AUTO-HEAL.md`, les deux
dernières entrées de [`suivi-surveillance.md`](suivi-surveillance.md) (points ouverts à suivre en priorité).

---

## Règles d'or (non négociables)

1. **Aucun constat inventé.** Chaque ligne du rapport a sa preuve : commande et sortie, code HTTP, ligne de log,
   run de workflow, capture Playwright. Jamais « tout va bien » sans le contrôle qui le montre. Un contrôle
   impossible (connecteur absent, hôte bloqué) s'écrit « non vérifié » avec la raison.
2. **Paiement intouchable.** Prix (9,99 €), port (2,99 €), pays de livraison, Payment Link
   (`STRIPE_CHECKOUT_URL` de `components.js`, `plink_1UBIC0Pe2ed8eDFCuudRl3Nq`), produit Stripe
   (`prod_VBfXBJYQzElac4`), redirection vers `merci.html`, remboursements, avis Amazon : jamais modifiés. Stripe en
   lecture seule, compte `acct_1UBHzpPe2ed8eDFC` seulement. Un écart site / page Stripe → « Décision du
   propriétaire » (`lecon.md`, 12/10).
3. **Le dépôt reste public** (GitHub Pages gratuit, `lecon.md`, 08/10) : visibilité et réglages Pages en lecture
   seule ; seule réparation permise sur Pages : relancer `pages.yml`.
4. **Routines sœurs.** Blog : routine lun/mer/ven 06:50 (`docs/BLOG-PASSES.md`) ; ne jamais créer d'article ni
   toucher une PR `claude/blog-*` vivante ; un défaut d'article publié se corrige dans sa source
   (`scripts/content/README.md`). SEO : routine de minuit (`_notes/seo-routine-mission.md`) ; ne pas toucher
   `_notes/seo/`, titres, descriptions, `seo-keywords.json` ; un défaut SEO non bloquant va dans « Pour la routine
   SEO » du rapport. Ventes : routine du mardi 06:47 (`docs/VENTES-PASSES.md`). Une page en erreur, un sitemap
   invalide ou un site désindexé reste une panne à réparer ici.
5. **PR fusionnées avant 06:30** (blog à 06:50, ventes le mardi à 06:47). `git fetch origin main` et fusion de
   `main` avant chaque push ; conflit sur `_notes/lecon.md` ou `_notes/memoire.md` résolu en gardant les deux
   entrées.
6. **Un seul passage à la fois :** si `suivi-surveillance.md` porte une entrée d'aujourd'hui « en cours » vieille de
   moins de 4 h, s'arrêter et le dire.
7. **Décisions du propriétaire** : prix, offre, pages légales, suppression de page ou de fonction, design, mesure
   d'audience, envois d'e-mails à des tiers, secrets et comptes externes (Anthropic, Resend, Instagram) → ne pas
   trancher ; les écrire dans « Décision du propriétaire » avec les étapes exactes.

---

## A. Recherche poussée, chaque jour, tout couvrir (≈ 1 h 30)

Préparation :

```bash
git fetch origin --prune && git checkout -B claude/surveillance-$(TZ=Europe/Paris date +%F) origin/main
date -u; git log -1 --oneline origin/main
npm ci --no-audit --no-fund   # en arrière-plan ; Node 26 (version de server/package.json)
```

`npm test` se lance avec le même Node que la CI (26, version de `server/package.json`). Le Node 22 de la session a un
défaut du lanceur `node:test` : `server/test/mailer.test.mjs` y échoue au hasard (« Unable to deserialize cloned data
due to invalid or unsupported version », 07/11, 15/11, 17/11), jamais en Node 26. Si `node --version` n'est pas en
26, télécharger le binaire officiel dans le dossier temporaire (`nodejs.org/dist/v<version>/node-v<version>-linux-x64.tar.xz`,
somme vérifiée avec `SHASUMS256.txt`) et le mettre en tête du `PATH`.

Outils : `ToolSearch` (`select:<nom>`) pour Railway (`list-deployments`, `get-logs`, `get-service-config`,
`http-error-rate`, `http-response-time`, `get-service-metrics`, `list-variables`), Resend, Gmail, `WebSearch`,
`WebFetch`, `PushNotification` (s'il existe). Les outils d'un connecteur peuvent apparaître sous un préfixe
technique (`mcp__<uuid>__get-logs`) : chercher par nom d'outil. GitHub : `gh api` (REST ; **GraphQL interdit**).

Chaque problème trouvé s'écrit avec : **preuve**, **gravité** (bloquant / gênant / mineur / bruit), **cause
probable**.

### A1. Journal d'incidents du serveur (en premier)

- **Lecture :** lancer le workflow `auto-heal-incidents.yml` (action `list`), puis lire le journal du job.
  **Un appel à la fois** : attendre la fin du run (`status` `completed`) avant d'en lancer un autre (le
  2026-10-21, trois clôtures lancées en rafale ont été annulées par la file d'attente ; corrigé, mais vérifier
  toujours la conclusion de chaque run) :

  ```bash
  gh api -X POST repos/Cmssmc-code/kyran-jeu/actions/workflows/auto-heal-incidents.yml/dispatches \
    -f ref=main -f 'inputs[action]=list'
  sleep 20; RUN=$(gh api "repos/Cmssmc-code/kyran-jeu/actions/workflows/auto-heal-incidents.yml/runs?per_page=1" --jq '.workflow_runs[0].id')
  JOB=$(gh api repos/Cmssmc-code/kyran-jeu/actions/runs/$RUN/jobs --jq '.jobs[0].id')
  gh api repos/Cmssmc-code/kyran-jeu/actions/jobs/$JOB/logs | sed 's/^[0-9TZ:.-]* //' > /tmp/incidents.log
  ```

  **C'est la seule voie** : le workflow s'authentifie auprès du serveur par son jeton OIDC GitHub (aucun secret).
  `X-Cron-Secret` n'est **pas** utilisable par la routine : le connecteur Railway rend les variables avec
  `valuesRedacted: true` (noms seulement, OAuth), et `CRON_SECRET` n'existe d'ailleurs pas sur Railway (constaté le
  2026-10-21). Ne jamais créer ni changer cette variable.
- La route ne rend que les incidents **en attente** (`pending`, moins de 3 tentatives), triés par nombre
  d'occurrences. Pour les nouveaux et les récurrents : journaux Railway 7 jours filtrés sur `[AutoHeal]`
  (`Nouvel incident JS-…/SRV-…`), comparés au rapport de la veille.
- Workflow en échec ou serveur injoignable : journaux Railway `[AutoHeal]` seulement, « journal non lu » dans le
  rapport, et c'est un problème gênant à traiter.
- Champs utiles : `id` (UUID, pour la clôture), `display_code`, `message`, `stack`, `file`/`line`, `pages`,
  `assetVersion` (version du site chez le visiteur : une version ancienne = onglet resté ouvert), `browser` /
  `platform` (version courte, pour les vieux navigateurs).

### A2. Serveur Railway `kyran-webhook`

Projet `365539aa-a674-49b3-845f-b0793b952dbd`, environnement `production`
(`2346a967-c9f6-4920-bbc9-9d0955e62922`), service `kyran-webhook` (`8cb1b665-67fd-4592-950f-7ba78fff4d8d`),
URL `https://kyran-webhook-production.up.railway.app`.

- Panne Railway possible : `https://status.railway.com/` (`WebFetch`) ; le 2026-10-21, « builds paused » : aucun
  déploiement créé pour 4 pushs sur `main`, serveur resté en ligne sur l'ancienne version. Dans ce cas : noter,
  ne pas clôturer les incidents dont le correctif est dans `server/`, revérifier en fin de passage.
- `list-deployments` : un push qui ne touche pas `server/` donne `SKIPPED` (normal). Le dernier `SUCCESS` doit
  porter le dernier commit qui touche `server/` (`git log -1 --format=%H origin/main -- server/`, ou le commit de
  fusion qui le contient). `CRASHED` / `FAILED` / `SUCCESS` trop ancien → `get-deployment-diagnosis`, réparation.
- `get-service-config` : racine `/server`, `watchPatterns` `/server/**`, `node server.js`, healthcheck `/health`,
  1 réplique `us-east4`, volume `kyran-incidents` sur `/data`. Toute dérive se signale.
- `get-logs` 24 h, filtres `error`, `warn`, `unhandled`, `uncaught`, `timeout`, `ECONN`, `5\d\d` : regrouper par
  message. **Un avertissement à chaque démarrage = bug** (à corriger, pas à ignorer).
- `http-error-rate` (5xx > 1 % → enquête), `http-response-time` (p95 en nette hausse sur la veille → enquête),
  `get-service-metrics` CPU / mémoire 24 h (mémoire qui monte sans redescendre = fuite).
- `curl -s -w '%{http_code} %{time_total}' …/health` : `status` `ok`, `hasWebhookSecret` `true`, `adminEnabled`
  `true`, `emailTransport` `resend` ; temps de réponse noté.
- Redéployer ou redémarrer un service `CRASHED` / `FAILED` est permis. Jamais supprimer un service, un volume, un
  domaine ou une variable ; une variable ne change que si la cause est prouvée, nom seulement dans les écrits.
- Avis de sécurité Railway du 2026-10-21 : le propriétaire a décidé le 2026-11-01 de ne pas changer les secrets de
  ce projet (`SMTP_PASSWORD`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ADMIN_SECRET`). Ne plus le proposer dans
  le rapport ; le reposer seulement si une fuite est prouvée (journaux, alerte Railway, usage anormal d'une clé).

### A3. Workflows GitHub

`gh api "repos/Cmssmc-code/kyran-jeu/actions/runs?created=>$(date -u -d '24 hours ago' +%FT%TZ)&per_page=100"` :

- `ci.yml` (« Contrôles du site ») vert sur la tête de `main` ;
- `pages.yml` vert et son journal **sans** « publication ignorée » ; `seo-config.js` en ligne porte le même
  `ASSET_VERSION` que `main` ;
- `indexnow.yml` vert ; `instagram.yml` (planifié `17 5 * * *`, GitHub le lance souvent vers 9-10 h UTC) vert la
  veille ; issue ouverte « Synchronisation Instagram : action requise » → la signaler ;
- **tout schedule mort à signaler** : un workflow à `schedule:` sans run depuis plus de 48 h, ou rouge deux jours de
  suite. `auto-heal-hourly.yml` et `update-reviews.yml` sont manuels : ne pas les lancer (sauf `smoke_test` si le
  propriétaire annonce avoir réparé l'auth Anthropic).

### A4. Site en ligne (Playwright)

`playwright-core` + Chromium préinstallé (`executablePath: '/opt/pw-browsers/chromium'`, module dans
`/opt/node-tools/node_modules/playwright-core`) ; **jamais `playwright install`**.
Scripts de la routine, dans le dépôt (le dossier temporaire de la session peut être vidé à tout moment), tous lancés
avec `PLAYWRIGHT_CORE=/opt/node-tools/node_modules/playwright-core CHROMIUM_PATH=/opt/pw-browsers/chromium` :
`scripts/surveillance/crawl.mjs` (toutes les pages du sitemap, 1280 et 390 px, JSON des problèmes et des liens),
`scripts/surveillance/achat.mjs` (vrai parcours d'achat jusqu'à Stripe, sans payer),
`scripts/surveillance/stripe-eur.mjs` (Payment Link de repli en EUR, sans payer), `scripts/surveillance/ga-consent.mjs`
(bandeau GA4 : rien avant le clic, console vide après « Accepter »), `scripts/smoke-initiation.mjs`.
`/insta.html` (`noindex`) n'est pas dans le sitemap : la contrôler à part.

- **Toutes les pages du sitemap**, en desktop 1280 px et mobile 390 px, avec ouverture des menus, des `details` et
  des accordéons, défilement jusqu'en bas : erreurs console (CSP comprises), `pageerror`, requêtes en échec, réponses
  4xx/5xx, images cassées, **débordement horizontal**. Liens de toutes les pages : internes en GET, externes en
  HEAD puis GET (un 403 d'un site qui bloque les robots, BGG par exemple, est du bruit, à noter comme tel).
  `www.myludo.fr` coupe la connexion TLS depuis les sessions cloud (`ws_closed_mid_exchange`, 39 octets reçus) mais
  s'ouvre dans un navigateur (vérifié par le propriétaire le 2026-10-30) : bruit, comme Okkazeo (Cloudflare).
  `www.play-in.com` : délai dépassé en `curl`, 403 « Just a moment… » (défi anti-robot Cloudflare) dans Chromium
  (2026-11-03) : bruit, comme Okkazeo.
  `www.auchan.fr` : 403 en `curl` comme dans Chromium, en-tête `x-datadome: protected` (anti-robot DataDome,
  2026-11-05) : bruit.
  `boardgamesflix.com` (lien `sameAs` de `/commander.html`) : 403 « Just a moment… » (Cloudflare, 2026-11-06) : bruit.
  `curia.europa.eu` : 403 dans Chromium sans écran, même sur l'accueil (`server: Secure_Server`) ; `curl` reçoit le PDF
  en 200 (2026-11-11) : bruit si `curl` passe.
  `web.archive.org` coupe la connexion depuis les sessions cloud (« Connection reset by peer », 2026-11-15 et 17) ; vérifier
  une copie par l'API `https://archive.org/wayback/available?url=…` (`"status":"200"`) : bruit si l'API répond.
  `www.agorajeux.com` : 403 « Accès refusé » par intermittence, même dans Chromium (18/11 et 21/11 ; 200 le 19/11) :
  anti-robot, bruit.
  `www.magilano.com` : 429 (limite de requêtes) par moments (2026-11-24), 403 pour `curl` (2026-11-27) : bruit.
  Boutiques Shopify (`magilano.com`, `www.64ouncegames.com`, `www.grandpabecksgames.com`) : 403 pour `curl`, 200 dans
  Chromium (2026-11-27) : bruit si Chromium passe.
  `www.philibertnet.com` : la fiche redirige (302) vers `/fr/19034-kyran`, qui se redirige sur elle-même sans cookie, et
  Chromium sans écran reçoit « Access Denied » (403) (2026-12-09) : anti-robot, `liens-achat.mjs` sort `illisible` ;
  bruit tant que la règle de 2e lecture Trio ne dit pas le contraire.
  Encart YouTube de `/video-regles.html` : 429 et `ReferenceError: solveSimpleChallenge` (défi anti-robot de YouTube
  vu depuis la session cloud, 2026-12-09) : bruit si la page elle-même répond 200.
  `www.nouvelobs.com` : 402 pour `curl` (anti-robot ou abonnement, 2026-12-05) : bruit.
  `www.legifrance.gouv.fr` : 403 « Just a moment… » (Cloudflare) pour `curl` (2026-12-02) ; pages L112-1-1 et L132-2
  vérifiées par une lecture web (WebFetch) : bruit. Le PDF de la DDPP des Hauts-de-Seine (404 le 02/12) a été remplacé.
  `www.facebook.com/profile.php?id=…` : 400 pour `curl`, 200 « KYRAN | Facebook » dans Chromium (2026-11-26) : bruit si
  Chromium passe. `www.leboncoin.fr` : 403 avec captcha DataDome (2026-11-26) : bruit. `gusandco.net` : 429 (2026-11-26) :
  bruit.
- Codes HTTP : une URL inconnue répond 404 avec `404.html` ; `https://www.kyran-jeu.fr/` et `http://kyran-jeu.fr/`
  redirigent vers `https://kyran-jeu.fr/` ; `robots.txt`, `sitemap.xml`, `llms.txt`, `blog/feed.xml` en 200 ;
  `_notes/`, `docs/`, `.claude/`, `.mcp.json` en 404 (`lecon.md`, 19/10).
- **Parcours critiques, lecture seule, aucun formulaire rempli :**
  - accueil, `/regle.html` : chargés sans erreur, éventail de cartes et menu mobile fonctionnels ;
  - `/commander.html` → bouton d'achat → panneau « Votre commande KYRAN » → **page Stripe ouverte SANS payer** :
    `node scripts/surveillance/achat.mjs` (avec `PLAYWRIGHT_CORE` et `CHROMIUM_PATH`). Depuis le 20/11, le bouton
    appelle `POST /api/commande` du serveur, qui crée la session Stripe à partir de `js/tarifs.js` (copie
    `server/tarifs.js`) ; le Payment Link ne sert plus que de repli. Le script choisit l'euro dans le sélecteur de
    devise de Stripe (un iframe) ; prix unitaire 9,99 € et port 2,99 € pour une boîte, lus sur la page Stripe et
    comparés au récapitulatif du panneau (écart → décision du propriétaire). Chaque essai crée une session Stripe
    non payée, qui expire seule : un ou deux essais par passage. `scripts/surveillance/stripe-eur.mjs` lit encore le
    Payment Link de repli ;
  - initiation `/minijeu.html` : `PLAYWRIGHT_CORE=/opt/node-tools/node_modules/playwright-core
    CHROMIUM_PATH=/opt/pw-browsers/chromium node scripts/smoke-initiation.mjs` joue une manche complète en
    suivant `#dojo[data-state]` (aucun 404 sur `/dojo/`, aucune erreur JS, jamais `crash`). Sortie 1 → lire
    les états affichés (`États : …`) pour savoir où la partie s'est bloquée ;
  - blog : `/blog/`, l'article le plus récent (200, dans `sitemap.xml` et `blog/feed.xml`) ;
  - **liens d'achat** (ordre du PDG du 27/11/2026, après la fiche Philibert passée en brouillon sans qu'on le voie) :
    `node scripts/surveillance/liens-achat.mjs` (avec `PLAYWRIGHT_CORE` et `CHROMIUM_PATH`) relève chaque lien visible
    vers une boutique sur l'accueil, `/ou-acheter.html` et `/commander.html` (Amazon de chaque pays, Philibert, Etsy,
    leboncoin, Payment Link Stripe) et vérifie bon produit, prix affiché et bouton d'achat. `casse` (fiche absente,
    redirigée, indisponible, sans bouton) : message « Urgent : » au PDG (`ceo`) et au responsable des ventes externes
    (`responsable-amazon`) par `mcp__mondes__monde_message` (de `gardien`), puis, **seulement après une 2e lecture
    dans Chromium de Trio, profil `kyran`** (`mcp__navigateur__browser_navigate(url, profil='kyran')` : mention
    « En stock » ou équivalent, bouton « Ajouter au panier », bon vendeur, prix), **retrait du lien du site dans
    l'heure** par PR. Sans cette 2e lecture (navigateur absent, session cloud), aucun retrait : le noter au bilan et
    laisser la routine Trio « Kyran · Liens d'achat » (sur le PC) faire la 2e lecture. Le 28/11/2026, Amazon.fr et
    Amazon.es ont été retirés à tort sur la seule lecture du script (PR 376 et 377) alors que les deux fiches étaient
    en stock. Retrait (mettre le `<li>` en commentaire HTML avec la date, comme Philibert le 27/11 ; ne toucher à aucun
    titre). Sur le Payment Link Stripe, ne rien retirer : réparer. `prix` : corriger le prix affiché sur le site.
    `illisible` (Etsy et leboncoin bloquent souvent les robots, DataDome) : bruit, rien à faire. Une fiche à remettre
    se teste d'abord avec `node scripts/surveillance/liens-achat.mjs <url> <prix>` (sortie 0). La routine Trio
    « Kyran · Liens d'achat » refait ce contrôle toutes les 3 heures de 8 h à 20 h.
- TLS : **pas `openssl s_client`** (le proxy de la session présente son propre certificat, échéance = J+30) ;
  lire les journaux Certificate Transparency :
  `curl -s "https://api.certspotter.com/v1/issuances?domain=kyran-jeu.fr&include_subdomains=true&expand=dns_names"`
  et `…?domain=up.railway.app&expand=dns_names` (dernier `not_after`) ; alerte sous 21 jours. Réponse en objet
  (limite de débit) : attendre 5 s et relancer.

### A5. Stripe, e-mails, dépendances

- Stripe (`acct_1UBHzpPe2ed8eDFC` seulement ; vérifier `account_id` avant toute lecture) : erreurs et webhooks en
  échec en lecture seule si un outil le permet ; sinon journaux Railway filtrés sur `stripe`, `webhook`,
  `signature`, `checkout.session.completed`, `charge.refunded`, et « Stripe non vérifié : connecteur absent ».
- E-mails : erreurs d'envoi dans les journaux Railway (`resend`, `smtp`, `mailer`, `Email`) ; une vente sans e-mail
  client ou sans alerte admin est bloquante.
- `npm audit --omit=dev --audit-level=high` puis `npm audit` (racine), et `npm audit` dans `worker/` (`server/` n'a
  pas de dépendance npm).
- Sur `origin/main` : `npm run build` puis `git status --porcelain` (aucun diff hors `scripts/lastmod-manifest.json`),
  puis `npm test` vert.
- Branches et PR ouvertes avec des commits absents de `main` : les signaler (règle C7).

### A6. Veille (15 min)

`WebSearch` / `WebFetch`, changelogs et dépréciations des 7 derniers jours : GitHub Pages et Actions
(github.blog/changelog), Railway (railway.com/changelog), Node.js (versions de sécurité, nodejs.org/en/blog/vulnerability ; fin de vie des lignes), Resend, API
Stripe (versions, dépréciations Payment Links / webhooks), Instagram Graph API (jetons, versions), Cloudflare
Workers. Pour chacun : ce qui change, si KYRAN est touché, **la source (URL)**. Rien de neuf → « rien de neuf »
avec la source consultée.

### A7. Mises à jour de versions, en autonomie (accord du propriétaire du 2026-10-21)

Le propriétaire délègue **toutes** les mises à jour de versions : pas besoin de son accord, même pour un
composant qu'il ne connaît pas. Chaque jour, relever et mettre à jour vers la **dernière version stable** :

- **Node.js du serveur Railway** : `engines.node` exact dans `server/package.json`, sur la **dernière version
  publiée** de la ligne la plus récente (choix du propriétaire, 2026-10-21 : toujours la plus récente). Une version de
  sécurité Node publiée → bump le jour même (bloquant). Nouvelle ligne majeure (ex. 26 → 27) : la prendre aussi,
  après les tests ci-dessous.
- **Workflows** : `node-version` sur la même ligne que le serveur ; actions GitHub (`actions/checkout`, `setup-node`,
  `upload-pages-artifact`, `deploy-pages`) sur leur dernière version, **épinglées par SHA** avec la version en
  commentaire (`git ls-remote --tags https://github.com/actions/<nom>.git`), après lecture de leurs notes de
  version (changements cassants : `pull_request_target`, `registry-url`, cache).
- **Dépendances npm** : racine (`npm outdated`, `npm update`, majeures comprises après lecture du changelog) et
  `worker/` (`wrangler`, lockfile commité) ; `npm audit` à 0 faille haute.
- **Intégrations externes** : serveur MCP Stripe (`@stripe/mcp@<version>` épinglé dans `.mcp.json`), version de
  l'API Graph Meta (`API_VERSION` de `scripts/fetch-instagram.mjs`, dernière version du tableau
  developers.facebook.com/docs/graph-api/changelog/versions), API Stripe et Resend (dépréciations annoncées),
  `compatibility_date` de `worker/wrangler.toml` (à la date du jour, testée avec `wrangler dev` : `/health`,
  webhook signé, signature fausse, `/api/shipping` sans jeton).
- **Bibliothèques copiées** dans `vendor/` (canvas-confetti…) : dernière version, fichier renommé avec sa version,
  références mises à jour (`minijeu.html`, `pages.yml`).

Méthode, sans exception : tests en local **sur la nouvelle version** (télécharger le Node visé depuis nodejs.org si
besoin), `npm run build` + `npm test` verts, page concernée rejouée dans Chromium (Playwright) sans erreur console ;
PR fusionnée selon B ; puis **vérification en ligne** : déploiement Railway `SUCCESS`, ligne `(Node vX)` du log de
démarrage égale à la version visée, `/health` en `ok`, `pages.yml` vert, pages clés en 200. Régression → revert
immédiat. Chaque mise à jour figure dans le rapport (avant → après, source de la version).

---

## B. Réparation (≈ 1 h 30)

- Ordre : **bloquant > gênant > mineur**. Mieux vaut 3 réparations finies et vérifiées que 8 commencées ; le
  reste va dans « Points ouverts ».
- **La cause, pas le symptôme.** Une fausse alerte (bruit : robot, extension, script tiers, coupure réseau du
  visiteur, vieux navigateur non pris en charge, onglet resté ouvert sur une ancienne version) se corrige par un
  **filtre précis** dans `isBenignClientError` (`server/incidents.js`) ou dans `error-reporter.js`, avec un test
  dans `server/test/auto-heal.test.mjs` (ou `scripts/test/error-reporter.test.mjs`) ; jamais en masquant une vraie
  panne.
- Correctif dans la **source** (`scripts/content/`, générateurs, `components.js`, `server/`, `dojo/`…), jamais dans
  un HTML généré ; jamais d'édition à la main de `scripts/lastmod-manifest.json` ni des `?v=`.
- `npm run build` puis `npm test` verts, fichiers générés commités.
- Branche `claude/surveillance-<AAAA-MM-JJ>`, un commit par réparation (`fix(<zone>): <quoi>`) terminé par les
  lignes d'attribution de la session. PR `Surveillance : <résumé> (passage du AAAA-MM-JJ)`, corps : constat
  (preuve), cause, correctif, test, vérification prévue. **Fusion dès « Contrôles du site » vert** sur le dernier
  commit, sans conflit ni commentaire ouvert (règle `CLAUDE.md`) :
  `gh api -X PUT repos/Cmssmc-code/kyran-jeu/pulls/<n>/merge -f merge_method=merge`. Jamais `--force`, jamais
  `--no-verify`.
- **Vérification en ligne** après fusion : `pages.yml` vert sans « publication ignorée », la page corrigée rejouée
  (Playwright ou `curl` + texte) ; pour `server/`, déploiement Railway `SUCCESS` sur le nouveau SHA et `/health` en
  `ok`. Échec → correctif ou **revert immédiat** (PR de revert, même règle de fusion).
- **Clôture des incidents** (après vérification en ligne seulement), par le workflow `auto-heal-incidents.yml` :

  ```bash
  W=repos/Cmssmc-code/kyran-jeu/actions/workflows/auto-heal-incidents.yml/dispatches
  gh api -X POST $W -f ref=main -f 'inputs[action]=resolve' -f 'inputs[incident_id]=<uuid>' \
    -f 'inputs[commit_sha]=<sha de fusion>' -f 'inputs[reason]=<résumé, 300 car.>'
  gh api -X POST $W -f ref=main -f 'inputs[action]=ignore' -f 'inputs[incident_id]=<uuid>' -f 'inputs[reason]=<pourquoi>'
  gh api -X POST $W -f ref=main -f 'inputs[action]=fail'   -f 'inputs[incident_id]=<uuid>' -f 'inputs[reason]=<pourquoi>'
  ```

  Contrat serveur (`server/server.js`, `routeAutoHeal`) : `POST /api/auto-heal/incidents/resolve`
  `{incidentId, commitSha, resolutionSummary, report}`, `…/fail` et `…/ignore` `{incidentId, reason, report}` ;
  transitions seulement depuis `pending` (404 sinon) ; correctif dans `server/` → clôture seulement après
  déploiement Railway `SUCCESS` du SHA (sinon l'incident reste `pending` jusqu'au passage suivant) ; `fail` compte une tentative, l'incident passe `failed` à la
  3ᵉ. Un run de workflow rouge = clôture non faite : lire son journal.
- **3 tentatives au plus par problème** (un `fail` par tentative ratée) ; ensuite « Décision du propriétaire ».
- Chaque correctif notable → entrée en tête de `_notes/lecon.md`, titre `### AAAA-MM-JJ — [Auto-Heal] <code ou
  sujet> — <résumé>`, puces **Symptôme**, **Cause**, **Correctif** ; une règle devenue fausse se corrige dans le même
  commit.

---

## C. Garde-fous

1. **Aucun e-mail ni message à des tiers** (clients, joueurs, prospects, presse). Ne jamais appeler
   `POST /api/shipping`, `/api/send-custom-email`, `/api/auto-heal/test-email`, `/api/auto-heal/daily-report`, ni un
   script `send-*` / `pitch:presse` ; aucun webhook Stripe de test. **Seul destinataire du rapport :
   kyran.jeu@gmail.com.**
2. Jamais toucher prix, port, Payment Link, produit Stripe, redirection `merci.html`, remboursements.
3. **Aucune donnée inventée** (règle d'or 1).
4. **Aucun secret** commité, écrit dans un rapport, un journal, une PR ou un prompt (noms de variables seulement).
   Rapport sans donnée personnelle (ni e-mail, nom, adresse de client, ni numéro de suivi).
5. Le dépôt reste public.
6. **Jamais d'adresse ni de mention Majordia** dans un écrit KYRAN (rapport, PR, commit, e-mail, page).
7. **Ne pas toucher à une branche dont le dernier commit a moins de 3 h** (une session y travaille peut-être) ; au-
   delà, chercher sa session (`Claude-Session:` du commit, `mcp__claude-code-remote__get_session`) : vivante → la
   signaler ; terminée et travail fini → relecture adverse, CI, fusion ; inachevé → le signaler. Aucune branche ne
   se supprime depuis le cloud.
8. **Budget : 4 h.** Au-delà, rapport avec ce qui reste.
9. Limite d'utilisation Claude atteinte : commit « wip » sur la branche poussée, entrée « interrompu » dans
   `suivi-surveillance.md`, puis s'arrêter : le passage du lendemain reprend.
10. Ne crée ni ne supprime aucune routine.
11. **Aucun outil soumis à validation** : personne ne répond aux demandes de permission dans la session dédiée, une
    seule demande bloque tout le passage (constaté le 2026-10-22 : passage arrêté à 03:23 UTC sur un `send-email`
    Resend). Jamais d'outil d'envoi Resend ou Gmail, jamais `send_later` ni autre outil `claude-code-remote`. Le
    rapport passe **toujours** par la voie serveur (D, envoi 3).
12. **Disque C: (règle du propriétaire, 2026-11-22) : 100 Go libres en permanence.** Avant un gros travail
    (clone, `npm install`, build, crawl Playwright), vérifier la place
    (`powershell -NoProfile -c "(Get-PSDrive C).Free/1GB"`) ; sous 100 Go, faire d'abord le ménage. **Ménage en fin
    de passage** : effacer ce que le passage a créé et qui se refait (copies de travail finies après fusion,
    `node_modules` et builds de ces copies, captures temporaires). Chemins écrits en entier et relus avant
    l'effacement, jamais `rm -rf` ou `rmdir` avec une variable qui peut être vide ; `git status` et branches non
    poussées vérifiés avant d'effacer une copie de travail. Ne jamais toucher à ce qui n'est pas à KYRAN.

---

## D. Rapport e-mail **seulement en cas de gros problème** (décision du propriétaire, 2026-11-09)

**Par défaut, aucun e-mail.** Le propriétaire ne veut plus de rapport quotidien quand tout va bien ou quand les
problèmes sont mineurs ou déjà réparés. Le rapport complet et le journal (ci-dessous) restent écrits dans le dépôt
à chaque passage.

**Envoyer l'e-mail uniquement si au moins une de ces conditions est vraie à la fin du passage :**

- une pastille 🔴 rouge dans l'état global ;
- un problème **bloquant** encore ouvert (site ou page clé hors ligne, paiement ou commande cassé, serveur en panne,
  ventes ou e-mails de commande perdus, faille de sécurité ou secret exposé) ;
- une décision **urgente** du propriétaire est nécessaire (action à faire par lui avant le prochain passage).

Sinon (tout 🟢, ou seulement 🟠 / gênant / mineur / bruit, ou tout réparé) : **ne pas envoyer**, et écrire
« Rapport e-mail non envoyé : pas de gros problème » dans le journal.

Quand il est envoyé : **un seul e-mail HTML par jour**, à **kyran.jeu@gmail.com**, objet exact
**« KYRAN — surveillance & réparation du JJ/MM »**. Sobre, lisible sur mobile (une colonne, 600 px max, styles en
ligne, pas d'image, tableaux simples), sans secret ni donnée personnelle. Contenu :

1. **État global en 3 lignes**, chacune avec une pastille 🟢 vert / 🟠 orange / 🔴 rouge : site et paiement ;
   serveur et incidents ; workflows, code et veille.
2. **Ce qui a été cherché et la couverture** (pages × tailles d'écran, liens, journaux, incidents lus, contrôles non
   faits et pourquoi).
3. **Problèmes par gravité** (bloquant, gênant, mineur, bruit) avec preuve et cause probable.
4. **Réparations** : PR (lien), SHA fusionné, vérification en ligne, incidents clôturés (codes).
5. **Échecs et décisions du propriétaire** (étapes exactes).
6. **Veille** avec sources (liens).
7. **Comparaison avec la veille** (nouveau, résolu, toujours ouvert).

**Liens (2026-12-12)** : toute adresse web du rapport (e-mail et `.md`) est écrite en entier avec `https://`, en lien
`<a href="https://…">`. Jamais un nom de site nu (`www.instagram.com`, `instagram.com`), y compris dans une erreur
recopiée : Gmail le transforme en lien `http://` (rapport du 12/12 : `http://www.instagram.com` et
`http://instagram.com`). Avant l'envoi, chercher `http://` et les domaines nus dans le HTML et les corriger.

**Envoi** (seulement si une condition ci-dessus est vraie ; dans cet ordre ; la voie utilisée est **dite dans le rapport et le journal**) :

1. **Serveur KYRAN** (seule voie, garde-fou C.11 ; Resend et Gmail demandent une validation que personne ne donne) : route
   `POST /api/auto-heal/routine-report` (`contact@kyran-jeu.fr` par le Resend du serveur, destinataire
   kyran.jeu@gmail.com **codé en dur**, objet imposé, un seul rapport par jour ; test
   `server/test/auto-heal.test.mjs`), appelée par le workflow OIDC :

   ```bash
   gh api -X POST repos/Cmssmc-code/kyran-jeu/actions/workflows/auto-heal-incidents.yml/dispatches \
     -f ref=main -f 'inputs[action]=report' -f "inputs[report_subject]=KYRAN — surveillance & réparation du $(TZ=Europe/Paris date +%d/%m)" \
     -F 'inputs[report_html]=@/tmp/rapport.html'
   ```

   (corps HTML ≤ 60 000 caractères ; run vert avec `"sent":true` = envoyé ; `already_sent_today` = ne pas renvoyer).
2. Voie serveur impossible (panne Railway, serveur pas à jour) : **ne jamais envoyer depuis une adresse d'un autre produit**. Écrire **« Rapport email non
   envoyé : <raison exacte> »** en tête de l'entrée du journal, notification `PushNotification` si l'outil existe,
   et le mettre dans « Décision du propriétaire ».

Un seul envoi par jour, toutes voies confondues.

**Écrits dans le dépôt** (dans la PR du passage, ou PR `docs(surveillance): journal du AAAA-MM-JJ` si aucune
réparation ; fusion avant 06:30) :

- **Rapport complet** : `docs/rapports/surveillance/AAAA-MM-JJ.md` (mêmes rubriques que l'e-mail, preuves en
  détail, SHA de `main` contrôlé, heure de début et durée). Les `.md` ne sont pas publiés (`pages.yml`).
- **Journal** : entrée en tête de [`suivi-surveillance.md`](suivi-surveillance.md) : date, état global, tableau
  court, réparations (PR), incidents clôturés, rapport envoyé ou non (et par quelle voie), points ouverts, lien
  vers le rapport complet.

Message final de la session : style caveman (`CLAUDE.md`) : vérifié, cassé, réparé (PR), reste.
