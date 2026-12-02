# Machines à états du site

Toutes les machines à états de kyran-jeu.fr, explicites ou portées par des drapeaux. Chaque
machine a **une seule source de vérité** et un diagramme en tête du fichier qui la porte :
modifier une transition, c'est modifier ce fichier et son test.

| Machine | Source de vérité | Test |
| --- | --- | --- |
| Partie (règles) | `dojo/engine.js` : `state.phase` + `state.pending`, transitions par `act()` | `scripts/test/dojo.test.mjs` |
| Interface de l'Initiation | `dojo/ui-state.js` : `uiStateOf()`, publié sur `#dojo[data-state]` | `scripts/test/dojo.test.mjs` |
| Événement Stripe (webhook Railway) | `server/stripeEvents.js` : `new → processing → done` | `server/test/stripe-events.test.mjs` |
| Suivi après achat (5 mails) | `server/reviewRequests.js` : `pending (étapes 0-4) → done \| failed`, attente, désinscription | `server/test/review.test.mjs` |
| Incident Auto-Heal | `server/incidents.js` : `INCIDENT_STATUS`, transitions depuis `pending` seulement | `server/test/auto-heal.test.mjs` |

## Partie (`dojo/engine.js`)

`phase` : `idle → bet → play → roundEnd → (bet …) → gameOver`. La décision attendue est
`pending.type` (`bet`, `play`, `mysticValue`, `target`, `reveal`, `next`) ; `act()` refuse toute
action qui ne correspond pas à `pending` (type et joueur). C'est la machine de référence.

## Interface de l'Initiation (`dojo/ui-state.js`)

`app.js` garde ses drapeaux (`S`, `resolveHuman`, `coachHold`, `pause`, `crashed`, fenêtre
ouverte) mais chaque changement appelle `syncState()`, qui publie un état unique :

`lobby`, `auto` (adversaires, animations), `turn:<pending.type>` (au joueur), `coach` (le
Bokonon attend « Continuer »), `dialog` (bilan, fin de partie), `paused` (« Quitter ? »), `crash`.

- Tests navigateur et agents : attendre `#dojo[data-state="turn:play"]` plutôt qu'un délai.
- CSS : cibler `.dj[data-state^="turn:"]` plutôt que recalculer l'état.
- Nouveau drapeau dans `app.js` : l'ajouter à `uiStateOf()` et appeler `syncState()` quand il change.
- Test de fumée navigateur : `node scripts/smoke-initiation.mjs [url]` joue une manche complète
  en suivant `data-state` (lancement par `[data-action="free-game"]`). Variables
  `PLAYWRIGHT_CORE` (chemin du module) et `CHROMIUM_PATH`. Sortie 1 en cas d'erreur JS, de 404
  sur `/dojo/`, d'état `crash` ou de manche non terminée en 2 min.

## Événement Stripe (`server/stripeEvents.js`)

Un doublon reçu pendant `processing` reçoit **409** (Stripe relance plus tard) au lieu d'être
retraité : avant, deux livraisons simultanées envoyaient deux fois l'e-mail de commande. Un échec
oublie l'événement pour que la relance Stripe le retraite. Les `done` (24 h) sont gardés sur le
volume Railway (`/data/stripe-events.json`, écriture atomique, ou `STRIPE_EVENTS_FILE`) : un
redémarrage n'oublie plus les commandes déjà traitées. `processing` reste en mémoire, pour qu'un
traitement coupé par un redémarrage soit relancé par Stripe.

Commande (`handleOrderCompleted`) : une session non payée (`payment_status` autre que `paid`,
paiement différé) n'envoie rien ; la confirmation part sur `checkout.session.async_payment_succeeded`.
Si la confirmation client échoue (ou si la session n'a pas d'e-mail), l'alerte admin part quand
même, avec l'objet « ⚠️ MAIL CLIENT NON ENVOYÉ », et un incident `CLIENT_ORDER_CONFIRMATION` est
consigné. L'événement n'échoue (relance Stripe) que si ni le client ni l'admin n'ont été prévenus.
Tests : `server/test/checkout.test.mjs` (événements simulés, aucun paiement réel).

La variante `worker/` (Cloudflare) n'a pas d'idempotence : elle ne doit pas être branchée en
même temps que Railway (voir l'en-tête de `worker/index.js`).

## Suivi après achat, 5 mails (`server/reviewRequests.js`)

Une commande payée sur le site (Stripe, main propre comprise ; jamais Amazon) programme une série
(`pending`, étape 0). Point de départ : date de livraison ou de retrait donnée par la logistique
(`POST /api/suivi`, Bearer `ADMIN_SECRET`, `{ session | email, date: "AAAA-MM-JJ" }`), sinon paiement
+ 3 jours. `{ ..., attente: true }` bloque tout envoi jusqu'à ce que la date soit donnée. Mails à J+7,
J+30, J+90, J+180, J+365 : succès → étape suivante, puis `done` au 5e (e-mail et prénom effacés, seul
l'identifiant de session reste 90 jours) ; échec → nouvel essai une heure plus tard, `failed`
(incident `REVIEW_REQUEST`) au 3e. `GET /api/suivi` (admin) donne les mails partis par étape, les
désinscriptions et les commandes en cours, sans adresse. Les demandes J+10 de l'ancienne version
deviennent l'étape 0 au chargement. Désinscription : `GET /avis/desinscription?t=…` affiche un
formulaire, seul le `POST` désinscrit et arrête toute la série. Le jeton est un HMAC de l'adresse :
aucune adresse dans le lien ni dans la liste des désinscrits. Fichier : `/data/review-requests.json`.

## Incident Auto-Heal (`server/incidents.js`)

`pending → auto_fixed | ignored` ; `pending → pending` (tentative + 1) puis `failed` à
`MAX_ATTEMPTS`. Les états terminaux rattachent les rechutes du même incident (6 h pour
`auto_fixed`, 7 j pour `ignored` et `failed`). Utiliser `INCIDENT_STATUS`, jamais les chaînes.
