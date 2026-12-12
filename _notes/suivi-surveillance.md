# Journal de la routine « Surveillance & réparation KYRAN »

Consigne : [`surveillance-reparation-routine-mission.md`](surveillance-reparation-routine-mission.md). Une entrée par
jour, la plus récente en haut. Rapport complet de chaque passage : `docs/rapports/surveillance/AAAA-MM-JJ.md`.
Historique de l'ancienne routine santé (jusqu'au 2026-10-21) : [`suivi-sante.md`](suivi-sante.md).

---

## 2026-12-12 — passage planifié (04:10 UTC)

État : 🟠 synchronisation Instagram · 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille.
Pas de passage les 10 et 11/12 (consignes arrivées avec celle du 12/12) : 72 h couvertes. Rapport e-mail **envoyé**
(Instagram, rappel du tirage). Rapport complet : [`docs/rapports/surveillance/2026-12-12.md`](../docs/rapports/surveillance/2026-12-12.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Instagram | bloqué | checkpoint du compte demandé par Instagram, en échec depuis le 10/12 |
| Serveur | réparé | texte des mails modifié sans `VERSION` → 1.18.1 (PR #478), en ligne |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 577 liens |
| Serveur | OK | 615 requêtes en 73 h, 1 × 503 `/salle/statut` (voulu) ; aucune vente |
| Incidents | 0 | aucun en attente |
| Versions | 2 mises à jour | `@anthropic-ai/sdk` 1.20.0, wrangler 4.173.1, `compatibility_date` 2026-12-12 |

Points ouverts : checkpoint Instagram ; avant le 14/12, export du concours sans joueur marqué `equipe` à tort.

## 2026-12-09 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Pas de passage le 08/12 (consigne
lue, session arrêtée avant le travail) : 48 h couvertes. Rapport e-mail non envoyé : pas de gros problème. Rapport
complet : [`docs/rapports/surveillance/2026-12-09.md`](../docs/rapports/surveillance/2026-12-09.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Serveur | réparé | provenance utm du concours (#459) sans `VERSION` → 1.18.0 (PR #463), en ligne |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px ; encart YouTube 429 sur `/video-regles.html` : bruit |
| Liens d'achat | OK | Philibert illisible (anti-robot, boucle de redirection) : bruit, rien retiré ; Payment Link ok au 2e essai |
| Trafic | OK | 1 320 requêtes en 49 h (concours), 0 × 5xx ; aucune vente |
| Incidents | 0 | aucun en attente |
| Versions | 2 mises à jour | `@anthropic-ai/sdk` 1.18.0, wrangler 4.172.1, `compatibility_date` 2026-12-09 |

Rappel au propriétaire avant le 14/12 : export du concours sans joueur marqué `equipe` à tort.

## 2026-12-07 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet : [`docs/rapports/surveillance/2026-12-07.md`](../docs/rapports/surveillance/2026-12-07.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 553 liens |
| Serveur | OK | v1.17.1 ; 1 046 requêtes (concours), 0 × 5xx ; aucune vente |
| Incidents | 0 | aucun en attente |
| Workflows, code | OK | `main` vert ; 0 faille ; pas de changement serveur |
| Versions | à jour | `compatibility_date` 2026-12-07 |

Point toujours ouvert pour le propriétaire avant le 14/12 : export du concours sans joueur marqué `equipe` à tort.

## 2026-12-06 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet : [`docs/rapports/surveillance/2026-12-06.md`](../docs/rapports/surveillance/2026-12-06.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Concours de l'Avent | réparé | route publique pouvait marquer « équipe » (hors tirage) un joueur déjà inscrit → bloqué, v1.17.1 (PR #440) |
| Trafic | OK | 1 128 requêtes en 25 h (vrais joueurs du concours), 0 × 5xx |
| Ventes | 1 | 05/12 15:48 UTC, livraison |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 553 liens |
| Incidents | 0 | aucun en attente |
| Versions | à jour | `compatibility_date` 2026-12-06 ; 1.17.0 montée par le propriétaire |

Point à vérifier par le propriétaire avant le 14/12 : aucun joueur marqué `equipe` à tort dans l'export.

## 2026-12-05 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Pas de passage les 03 et 04/12
(consignes arrivées avec celle du 05/12) : 72 h couvertes. Rapport e-mail non envoyé : pas de gros problème. Rapport
complet : [`docs/rapports/surveillance/2026-12-05.md`](../docs/rapports/surveillance/2026-12-05.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Serveur | réparé | suivi en 5 mails, compteur de l'Avent, salles : relus ; `VERSION` restée 1.15.0 → 1.16.0 (PR #430), en ligne |
| Ventes | 1 | 04/12 18:14 UTC, livraison ; suivi après achat programmé |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 551 liens ; nouvelobs.com (402) ajouté au bruit |
| Incidents | 0 | aucun en attente ; routes admin sondées le 03/12 : toutes refusées |
| Instagram | réglé | jeton refait par le propriétaire, vert depuis le 04/12 |
| Versions | 2 mises à jour | `@anthropic-ai/sdk` 1.17.0, wrangler 4.171.0, `compatibility_date` 2026-12-05 |

Aucun point ouvert.

## 2026-12-02 — passage planifié (04:08 UTC)

État : 🟠 synchronisation Instagram · 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille.
Rapport e-mail **envoyé** (jeton Instagram). Rapport complet :
[`docs/rapports/surveillance/2026-12-02.md`](../docs/rapports/surveillance/2026-12-02.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Faille | réparé | `ws` 8.21.0 (haute, via wrangler → miniflare) → `overrides` 8.23.0, 0 faille (PR #408) |
| Lien mort | réparé | PDF de la DDPP 92 (404, sans archive) → Légifrance L112-1-1 et L132-2 (PR du rapport) |
| Concours de l'Avent | OK | v1.15.0 (stories vérifiées) relue ; version montée par le propriétaire ; admin protégé |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € ; liens d'achat : Payment Link ok |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 551 liens |
| Serveur | OK | 0 × 5xx ; aucune vente |
| Instagram | bloqué | jeton toujours invalide |
| Versions | 3 mises à jour | wrangler 4.170.0, `@anthropic-ai/sdk` 1.16.0, `compatibility_date` 2026-12-02 |

Point ouvert : jeton Instagram.

## 2026-12-01 — passage planifié (04:07 UTC)

État : 🟠 synchronisation Instagram · 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows et code. Rapport
e-mail **envoyé** (jeton Instagram toujours à refaire). Rapport complet :
[`docs/rapports/surveillance/2026-12-01.md`](../docs/rapports/surveillance/2026-12-01.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Concours de l'Avent | OK | ouvert depuis minuit ; code relu ; `VERSION` non montée → 1.14.0 (PR #400), en ligne |
| CI | réparé | « démarrage trop long » : port fixe pris par une connexion sortante (EADDRINUSE), reproduit ; test réessaie et montre les logs (PR #400) |
| Liens d'achat | réparé | faux « prix » du Payment Link (Stripe en dollars vu du cloud) → le script choisit l'euro ; Amazon.fr/.es : rien retiré (règle Trio) |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 551 liens |
| Serveur | OK | 0 × 5xx ; aucune vente |
| Instagram | bloqué | jeton toujours invalide |
| Versions | 1 mise à jour | `@anthropic-ai/sdk` 1.15.0, `compatibility_date` 2026-12-01 |

Point ouvert : jeton Instagram.

## 2026-11-30 — passage planifié (04:07 UTC)

État : 🟠 synchronisation Instagram · 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows et code. Pas de
passage le 29/11 (consigne arrivée avec celle du 30/11) : 48 h couvertes. Rapport e-mail **envoyé** (jeton Instagram).
Rapport complet : [`docs/rapports/surveillance/2026-11-30.md`](../docs/rapports/surveillance/2026-11-30.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| CI `main` | réparé | rouge le 29/11 : port 39894 partagé par deux fichiers de test → 39896 et garde-fou (PR #386) |
| Instagram | bloqué | jeton invalidé (OAuthException 190) depuis le 29/11 ; à renouveler par le propriétaire |
| Liens d'achat | OK | Amazon.fr/.es `casse` vus du cloud : faux signal (retrait à tort du 28/11, remis par #379) → rien retiré |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 549 liens |
| Serveur | OK | v1.13.0 ; 0 × 5xx en 48 h ; aucune vente |
| Incidents | 0 | aucun en attente |
| Versions | 1 mise à jour | wrangler 4.169.1, `compatibility_date` 2026-11-30 |

Point ouvert : jeton Instagram.

## 2026-11-28 — passage planifié (04:07 UTC)

État : 🟠 ventes externes · 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport
e-mail **envoyé** (stock Amazon à refaire). Rapport complet :
[`docs/rapports/surveillance/2026-11-28.md`](../docs/rapports/surveillance/2026-11-28.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Liens d'achat | réparé | Amazon.fr « Actuellement indisponible », Amazon.es « No disponible » → liens retirés (PR #376, #377) |
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € ; `achat.mjs` adapté au panneau sans choix de livraison (PR #378) |
| Ventes | 1 | 27/11 15:09 UTC, 1 jeu, livraison |
| Site | OK | 76 URL × 1280/390 px sans erreur ; 548 liens |
| Serveur | OK | v1.13.0 ; 2 × 503 `/salle/statut` (voulu) |
| Incidents | 1 classé | JS-D9AB2B `<img> /undefined` : robot (Firefox 59), non reproductible → ignore |
| Versions | 1 mise à jour | wrangler 4.169.0, `compatibility_date` 2026-11-28 |

Point ouvert : réapprovisionner Amazon.fr et Amazon.es, puis remettre les liens (procédure dans le rapport).

## 2026-11-27 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-27.md`](../docs/rapports/surveillance/2026-11-27.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | Stripe : 9,99 € + 2,99 € = 12,98 € (panneau : port ajouté chez Stripe, choix du 26/11) |
| Site | OK | 76 URL × 1280/390 px ; 1 × 503 passager pendant une publication Pages |
| Serveur | réparé | concours de Noël relu ; export CSV ouvert aux formules et `VERSION` non montée → 1.13.0 (PR #360), en ligne |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Liens | OK | 539 ; boutiques Shopify 403 pour `curl`, 200 en navigateur : bruit |
| Workflows, code | OK | `main` vert ; 0 faille |
| Versions | à jour | `compatibility_date` 2026-11-27 |

Réparation : PR #360. À surveiller : ouverture du concours le 04/12 à 18 h 30.

## 2026-11-26 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-26.md`](../docs/rapports/surveillance/2026-11-26.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | parcours réel jusqu'à Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 69 URL × 1280/390 px sans erreur ; bandeau de Noël juste du 10/12 au 26/12 |
| Liens | réparé | 506 liens ; règle d'Odin (Helvetiq) 404 → copie Wayback (PR #347) ; Facebook, leboncoin, gusandco.net : bruit |
| Serveur | OK | v1.12.0 ; 1 × 503 `/salle/statut` (voulu) |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert ; 0 faille ; test de charge des salles vert |
| Versions | à jour | `compatibility_date` 2026-11-26 |

Réparation : PR #347. Aucun point ouvert.

## 2026-11-25 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-25.md`](../docs/rapports/surveillance/2026-11-25.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | parcours réel jusqu'à Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 62 URL × 1280/390 px sans erreur ; 485 liens, 0 interne cassé |
| Serveur | OK | v1.12.0 ; « main propre » retiré puis remis le 24/11 (diff net nul) ; 0 × 5xx |
| Tests | réparé | `salles-charge.test.mjs` : 198 × 429 ; les joueurs du test respectent la limite (PR #332), 35 passes sans échec |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert ; 0 faille ; aucun secret |
| Versions | 2 mises à jour | `@anthropic-ai/sdk` 1.14.0, wrangler 4.168.0, `compatibility_date` 2026-11-25 |

Réparation : PR #332. Aucun point ouvert.

## 2026-11-24 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-24.md`](../docs/rapports/surveillance/2026-11-24.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | parcours réel jusqu'à Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 62 URL × 1280/390 px sans erreur ; 484 liens, 0 interne cassé ; magilano.com (429) ajouté au bruit |
| Serveur | réparé | source des commandes ajoutée sans monter la version → 1.12.0 (PR #322), en ligne, 0 × 5xx |
| Tests | à surveiller | `salles-charge.test.mjs` : 1 échec (429) sur 10 passages locaux ; CI verte |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert ; 0 faille ; aucun secret |
| Versions | 2 mises à jour | wrangler 4.167.0, `compatibility_date` 2026-11-24, `@anthropic-ai/sdk` 1.13.0 |

Réparation : PR #322. Point à surveiller : test de charge des salles.

## 2026-11-23 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-23.md`](../docs/rapports/surveillance/2026-11-23.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | parcours réel jusqu'à Stripe : 9,99 € + 2,99 € = 12,98 € |
| Site | OK | 62 URL × 1280/390 px sans erreur (Avent, Secret Santa) ; 484 liens, 0 interne cassé |
| Inscription par mail | OK | v1.11.0 ; export 401 sans jeton, envois sans origine 403, corps vide 400 |
| Serveur | OK | v1.11.0, Node v26.13.1 ; 1 × 5xx à la bascule du redéploiement |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert ; CI rouges de branche avant le build distant (circuit voulu) ; 0 faille |
| Versions | à jour | `compatibility_date` 2026-11-23 |

Mise à jour : PR #316. Règle 12 (ménage) appliquée ; pas de disque C: dans la session cloud. Aucun point ouvert.

## 2026-11-22 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-22.md`](../docs/rapports/surveillance/2026-11-22.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | parcours réel jusqu'à Stripe : 9,99 € + 2,99 € = 12,98 € ; deux ventes le 21/11 traitées de bout en bout |
| Site | OK | 61 URL × 1280/390 px sans erreur ; 476 liens, 0 interne cassé ; JSON-LD de l'offre (port 2,99 €, retours) correct |
| Initiation, GA4 | OK | manche complète ; GA4 sans erreur |
| Serveur | OK | v1.10.0, Node v26.13.1, 0 × 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert ; 0 faille ; aucun secret |
| Versions | à jour | `compatibility_date` 2026-11-22 |

Mise à jour : PR #305. Aucun point ouvert.

## 2026-11-21 — passage planifié (04:08 UTC), couvre 48 h

**Pas de passage le 20/11** : la consigne du 20/11 n'a été remise à la session que le 21/11, avec celle du jour.
État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-21.md`](../docs/rapports/surveillance/2026-11-21.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Achat | OK | nouveau parcours (`/api/commande`) vérifié jusqu'à Stripe : 9,99 € + 2,99 € = 12,98 € ; une vente le 20/11 traitée de bout en bout |
| Site | OK | 61 URL × 1280/390 px + 4 pages hors sitemap sans erreur ; 476 liens, 0 interne cassé ; agorajeux.com ajouté au bruit |
| Initiation, GA4 | OK | manche complète ; GA4 sans erreur |
| Serveur | réparé | `/api/commande` ajoutée sans monter la version → 1.10.0 (PR #302), en ligne ; 3 × 5xx aux bascules de déploiement |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert ; `build-commit.yml` sûr ; 0 faille ; aucun secret |
| Outils | ajouté | `scripts/surveillance/achat.mjs` (vrai parcours d'achat, sans payer) |
| Versions | 2 mises à jour | wrangler 4.166.0, `compatibility_date` 2026-11-21, `@anthropic-ai/sdk` 1.12.0 |

Réparation : PR #302. Aucun point ouvert.

## 2026-11-19 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-19.md`](../docs/rapports/surveillance/2026-11-19.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 61 URL × 1280/390 px + `/insta.html`, `/merci.html`, `/salle.html` sans erreur ; 476 liens, 0 interne cassé |
| Liens externes | levé | agorajeux.com, doc BGA, préfecture : de nouveau joignables |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; initiation : manche complète ; GA4 sans erreur |
| Serveur | réparé | salles (`/salle/*`) déployées et coupées ; `VERSION` restée 1.8.0 → 1.9.0 (PR #274), en ligne ; 5xx = 503 voulus de `/salle/*` |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` vert (1 CI rouge le 18/11 à 13:00 UTC, réparée) ; PR #272 du propriétaire en brouillon ; 0 faille |
| Versions | 1 mise à jour | wrangler 4.165.0, `compatibility_date` 2026-11-19 |

Réparation : PR #274. Aucun point ouvert.

## 2026-11-18 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-18.md`](../docs/rapports/surveillance/2026-11-18.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 61 URL × 1280/390 px, plus `/insta.html` et `/merci.html` ; 2 × 503 passagers de GitHub Pages (relances en 200) |
| Liens externes | à revoir | agorajeux.com (7 fiches, 403 même en navigateur), doc BGA (délai), préfecture des Hauts-de-Seine |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; initiation 3/3 ; GA4 sans erreur |
| Serveur | OK | v1.8.0 (avis J+10) déployé le 17/11, démarrage propre ; 2 × 5xx aux bascules de redéploiement ; pas de vente |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | 2 mises à jour | wrangler 4.164.0, `compatibility_date` 2026-11-18, `@anthropic-ai/sdk` 1.10.0 |

Mise à jour : PR #258. Points ouverts : trois liens externes à revérifier.

## 2026-11-17 — passage planifié (04:07 UTC), couvre 48 h

**Pas de passage le 16/11** : la consigne du 16/11 n'a été remise à la session que le 17/11, avec celle du jour.
État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-17.md`](../docs/rapports/surveillance/2026-11-17.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 60 URL × 1280/390 px sans erreur, plus `/insta.html` ; 462 liens, 0 interne cassé ; lien de la préfecture revenu |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; initiation : manche complète ; GA4 sans erreur |
| Serveur | OK | v1.7.0, Node v26.13.1, 0 5xx en 48 h, pas de vente |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | 2 CI rouges sur `main` le 16/11 (`?v=` de `insta.html`), réparées en 5 min ; 0 faille ; aucun secret |
| Outils | réparé | scripts de contrôle versionnés (`scripts/surveillance/`) ; `npm test` avec Node 26 (défaut `node:test` du Node 22) |
| Versions | 2 mises à jour | wrangler 4.163.0, `compatibility_date` 2026-11-17, `@anthropic-ai/sdk` 1.9.0 |

Mise à jour : PR #244. Aucun point ouvert.

## 2026-11-15 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-15.md`](../docs/rapports/surveillance/2026-11-15.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 59 URL × 1280/390 px sans erreur ; 456 liens, 0 interne cassé |
| Lien externe | réparé | `victorypointlgs.com/products/skull` (404) → copie archivée (PR #227) |
| Lien externe | à revoir | PDF de la préfecture des Hauts-de-Seine : blocage de la session après la vérification en rafale |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète ; GA4 sans erreur CSP |
| Serveur | OK | v1.7.0, Node v26.13.1, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | à jour | `compatibility_date` 2026-11-15 |

Réparations : PR #226, #227. Scripts Playwright de la routine réécrits (dossier temporaire purgé). Point ouvert : lien
de la préfecture à revérifier. Défaut connu du lanceur `node:test` de Node 22 en local (`mailer.test.mjs`,
2e fois après le 07/11) : 1 essai rouge sur 4, CI verte.

## 2026-11-14 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-14.md`](../docs/rapports/surveillance/2026-11-14.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 59 URL × 1280/390 px sans 4xx/5xx ; 456 liens, 0 interne cassé ; essai Skyjo/Magilano et CSV en 200 |
| CSS (PR #220) | OK | cascades `sibling-index()` avec repli `@supports not` pour les vieux navigateurs |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète ; GA4 sans erreur CSP |
| Serveur | OK | v1.7.0, Node v26.13.1, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | 1 mise à jour | wrangler 4.162.0, `compatibility_date` 2026-11-14 |

Mise à jour : PR #223. Aucun point ouvert.

## 2026-11-13 — passage planifié (04:09 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-13.md`](../docs/rapports/surveillance/2026-11-13.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 58 URL × 1280/390 px sans erreur ; 441 liens, 0 interne cassé |
| Espace presse | OK | PDF (3 pages) et kit ZIP (31 fichiers) intègres, 7 fichiers en 200 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète ; GA4 sans erreur CSP |
| Serveur | OK | v1.7.0, Node v26.13.1, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | 1 mise à jour | wrangler 4.161.0, `compatibility_date` 2026-11-13 |

Mise à jour : PR #218. Aucun point ouvert.

## 2026-11-12 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème (tout réparé). Rapport complet :
[`docs/rapports/surveillance/2026-11-12.md`](../docs/rapports/surveillance/2026-11-12.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 58 URL × 1280/390 px sans erreur ; 421 liens, 0 interne cassé |
| GA4 (ajout du 11/11) | réparé | bandeau conforme (rien avant clic, « Refuser » respecté) ; après « Accepter », CSP bloquait `www.google.com/g/collect` → `connect-src` élargi (PR #213), 0 erreur en ligne |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète |
| Serveur | réparé | Node 26.13.1 (sécurité, failles High http2/tls) en ligne, démarrage propre ; 1 5xx = bascule du redéploiement |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | 2 mises à jour | Node 26.13.1, wrangler 4.160.1, `compatibility_date` 2026-11-12 |

Réparation : PR #213. Leçon ajoutée (tester un script tiers après consentement). Aucun point ouvert.

## 2026-11-11 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème. Rapport complet :
[`docs/rapports/surveillance/2026-11-11.md`](../docs/rapports/surveillance/2026-11-11.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 58 URL × 1280/390 px sans erreur ; 415 liens, 0 interne cassé |
| Lien externe | levé | Curia : 200 en `curl`, 403 seulement dans Chromium sans écran = bruit (ajouté en A4) |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète |
| Serveur | OK | v1.7.0, Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert, aucun CI rouge sur les branches ; 0 faille |
| Versions | 2 mises à jour | wrangler 4.160.0, `compatibility_date` 2026-11-11, `@anthropic-ai/sdk` 1.8.0 |

Mise à jour : PR #209. Aucun point ouvert.

## 2026-11-10 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport e-mail non envoyé : pas
de gros problème (section D, PR #199). Rapport complet :
[`docs/rapports/surveillance/2026-11-10.md`](../docs/rapports/surveillance/2026-11-10.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 58 URL × 1280/390 px sans erreur ; 414 liens, 0 interne cassé ; Curia en 403 (à revérifier) |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète |
| Serveur | OK | v1.7.0, Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | réparé | 3 CI rouges sur des branches (empreintes `?v=` sous Windows) : hachage en LF (PR #203), preuve CRLF 0/82 |
| Versions | 1 mise à jour | wrangler 4.159.0, `compatibility_date` 2026-11-10 |

Réparation : PR #203. Point ouvert : lien Curia à revérifier.

## 2026-11-09 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 42560731686, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-09.md`](../docs/rapports/surveillance/2026-11-09.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 57 URL × 1280/390 px sans erreur ; 387 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; `smoke-initiation.mjs` : manche complète, 4 cartes, 0 erreur |
| Serveur | réparé | code du 08/11 en ligne mais `/health` en 1.6.1 ; `VERSION` 1.7.0 (PR #197), redéployé `32497a6a`, démarrage propre |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | à jour | `compatibility_date` 2026-11-09 |

Réparation : PR #197. Leçon ajoutée (monter `VERSION` à chaque changement de `server/`). Aucun point ouvert.

## 2026-11-08 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 42446088936, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-08.md`](../docs/rapports/surveillance/2026-11-08.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 57 URL × 1280/390 px sans erreur ; 387 liens, 0 interne cassé |
| Lien externe | levé | `trictrac.net` : certificat renouvelé (jusqu'au 05/02/2027), fiche en 200 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; aucun secret |
| Versions | à jour | `compatibility_date` 2026-11-08 |

Mise à jour : PR #192. Aucun point ouvert.

## 2026-11-07 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 42337761038, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-07.md`](../docs/rapports/surveillance/2026-11-07.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 57 URL × 1280/390 px sans 4xx/5xx (essai « prix » et `prix.csv` sains) ; 387 liens, 0 interne cassé |
| Lien externe | à revoir | `trictrac.net` : certificat Let's Encrypt expiré le 07/11 03:29 UTC (côté Tric Trac) |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; 1 échec local du lanceur `node:test` (Node 22 de la session), 4 relances vertes, CI verte |
| Versions | à jour | `compatibility_date` 2026-11-07 |

Mise à jour : PR #189. Point ouvert : revérifier le certificat de trictrac.net au prochain passage.

## 2026-11-06 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 42161411978, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-06.md`](../docs/rapports/surveillance/2026-11-06.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 56 URL × 1280/390 px sans 4xx/5xx ; 374 liens, 0 interne cassé ; favicons (PR #183) en 200 ; `sameAs` Wikidata et Trictrac en 200 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | `main` tout vert (1 CI rouge sur une branche, réparé avant fusion) ; 0 faille ; aucun secret |
| Versions | 2 mises à jour | wrangler 4.158.0, `compatibility_date` 2026-11-06, `@anthropic-ai/sdk` 1.6.0 |

Mise à jour : PR #185. boardgamesflix.com ajouté au bruit (A4). Aucun point ouvert.

## 2026-11-05 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41966722835, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-05.md`](../docs/rapports/surveillance/2026-11-05.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 56 URL × 1280/390 px sans erreur ; 374 liens, 0 interne cassé ; auchan.fr derrière DataDome = bruit (ajouté en A4) |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert (1 Pages annulé puis remplacé) ; 0 faille ; aucun secret dans le diff des accès SEO |
| Versions | 3 mises à jour | `@stripe/mcp` 0.3.4, `@anthropic-ai/sdk` 1.5.0, `compatibility_date` 2026-11-05 |

Mise à jour : PR #181. Leçon ajoutée (`npx` sur un nom deviné). Aucun point ouvert.

## 2026-11-04 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41772134678, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-04.md`](../docs/rapports/surveillance/2026-11-04.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 56 URL × 1280/390 px sans erreur ; 374 liens, 0 interne cassé ; liens Amazon tagués joignables |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | redéployé à l'identique le 03/11 16:47 UTC (`a237f98a`, compte du propriétaire), démarrage propre ; `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille |
| Versions | 1 mise à jour | wrangler 4.157.0, `compatibility_date` 2026-11-04 |

Mise à jour : PR #176. Aucun point ouvert.

## 2026-11-03 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41577216625, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-03.md`](../docs/rapports/surveillance/2026-11-03.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 56 URL × 1280/390 px sans erreur (nouveau guide solo sain) ; 373 liens, 0 interne cassé ; fiche Skyjo de play-in.com derrière l'anti-robot Cloudflare = bruit (ajouté en A4) |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille |
| Versions | 2 mises à jour | wrangler 4.156.2, `compatibility_date` 2026-11-03, `@anthropic-ai/sdk` 1.4.0 |

Mise à jour : PR #170. Aucun point ouvert.

## 2026-11-02 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41387475465, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-02.md`](../docs/rapports/surveillance/2026-11-02.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans erreur (nouvelles images du blog saines) ; 358 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert (2 CI annulés sur une branche blog = remplacés) ; 0 faille |
| Versions | 1 mise à jour | wrangler 4.156.1, `compatibility_date` 2026-11-02 |

Mise à jour : PR #166. Aucun point ouvert.

## 2026-11-01 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41272367909, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-11-01.md`](../docs/rapports/surveillance/2026-11-01.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans 4xx/5xx ; 359 liens, 0 interne cassé ; message CSP des intégrations Instagram sur `/communaute.html` = bruit |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille |
| Versions | à jour | rien à prendre ; `compatibility_date` gardée au 2026-10-30 (`wrangler dev` refuse le 2026-11-01) |

Aucune réparation. Rotation des secrets Railway : **close**, le propriétaire a décidé le 01/11 de ne pas changer
les secrets de ce projet (consigne ajoutée en A2 de la mission). Plus aucun point ouvert.

## 2026-10-31 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41167913929, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-31.md`](../docs/rapports/surveillance/2026-10-31.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans erreur ; 359 liens, 0 interne cassé ; myludo.fr de nouveau joignable |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert (4 runs annulés = remplacés par un push 4 s après) ; 0 faille |
| Versions | à jour | rien à prendre ; `compatibility_date` gardée au 2026-10-30 (`wrangler dev` refuse le 2026-10-31) |

Aucune réparation. Point ouvert : rotation des secrets Railway (décision du propriétaire).

## 2026-10-30 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 41001905120, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-30.md`](../docs/rapports/surveillance/2026-10-30.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans erreur ; 355 liens, 0 interne cassé ; `myludo.fr` non vérifié (TLS coupé depuis la session, 2e jour) |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | Node v26.13.0, `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille |
| Versions | 1 mise à jour | wrangler 4.156.0, `compatibility_date` 2026-10-30 ; Node 27 alpha non retenu |

Mise à jour : PR #143. Points ouverts : rotation des secrets Railway (décision du propriétaire). Lien myludo.fr :
vérifié par le propriétaire dans son navigateur le 30/10, il marche ; compté comme bruit dans la mission (A4).

## 2026-10-29 — passage planifié (04:08 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 40816755525, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-29.md`](../docs/rapports/surveillance/2026-10-29.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans erreur ; 355 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | déployé en Node v26.13.0 (`bc9c544`), `/health` ok, 0 5xx |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille |
| Versions | 2 mises à jour | Node 26.13.0 (ligne 26 en LTS), wrangler 4.155.0, `compatibility_date` 2026-10-29 |

Mise à jour : PR #140, vérifiée en ligne. Points ouverts : rotation des secrets Railway (décision du propriétaire).

## 2026-10-28 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 40631189295, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-28.md`](../docs/rapports/surveillance/2026-10-28.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans erreur ; 354 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | v1.6.1, Node v26.12.1, 0 5xx ; 2 erreurs de visiteurs filtrées (aucun incident) |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert (1 CI annulée remplacée par un push suivant) ; 0 faille |
| Versions | 1 mise à jour | wrangler 4.154.0, `compatibility_date` 2026-10-28 |

Mise à jour : PR #136. Points ouverts : rotation des secrets Railway (décision du propriétaire).

## 2026-10-27 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 40448649058, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-27.md`](../docs/rapports/surveillance/2026-10-27.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 55 URL × 1280/390 px sans erreur ; 352 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe en euros 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | v1.6.1, Node v26.12.1, 0 5xx ; 4xx = robots |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille |
| Versions | 1 mise à jour | wrangler 4.153.0 (`overrides` undici retiré), `compatibility_date` 2026-10-27 |

Mise à jour : PR #132. Points ouverts : rotation des secrets Railway (décision du propriétaire).

## 2026-10-26 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 40268145426, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-26.md`](../docs/rapports/surveillance/2026-10-26.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 54 URL × 1280/390 px sans erreur ; 340 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe en euros 9,99 € + 2,99 € = 12,98 € (affichée d'abord en CHF : devise automatique de Stripe) ; partie jouée |
| Serveur | OK | v1.6.1, Node v26.12.1, 0 5xx, aucun log d'erreur |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; tout à jour |

Mise à jour : PR #127 (`compatibility_date` 2026-10-26). Points ouverts : rotation des secrets Railway (décision du
propriétaire).

## 2026-10-25 — passage planifié (04:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 40161252874, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-25.md`](../docs/rapports/surveillance/2026-10-25.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 54 URL × 1280/390 px sans erreur ; 340 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | v1.6.1, Node v26.12.1, 0 5xx, aucun log d'erreur |
| Incidents | 0 | aucun en attente, aucun nouveau |
| Workflows, code | OK | tout vert ; 0 faille ; tout à jour |

Mise à jour : PR #124 (`compatibility_date` 2026-10-25). Points ouverts : rotation des secrets Railway (décision du
propriétaire).

## 2026-10-24 — passage planifié (03:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (run 40057675840, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-24.md`](../docs/rapports/surveillance/2026-10-24.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 54 URL × 1280/390 px ; 1 × 503 passagère de Pages sur `css/a-propos.css` (200 ensuite) ; 340 liens, 0 interne cassé |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | `9220a04` déployé, `/health` 1.6.1, Node v26.12.1, 0 5xx |
| Incidents | 0 en attente | JS-C914F6 (Safari, transition de page sautée) filtré et clôturé |
| Workflows, code | OK | tout vert ; faille haute `undici` du Worker corrigée (`overrides` 7.30.1) |
| Versions | 2 mises à jour | SDK Anthropic 1.3.0, `compatibility_date` 2026-10-24 ; le reste à jour |

Réparations : PR #121, vérifiée en ligne. Points ouverts : rotation des secrets Railway (décision du propriétaire).

## 2026-10-23 — passage planifié (03:07 UTC)

État : 🟢 site et paiement · 🟢 serveur et incidents · 🟢 workflows, code et veille. Rapport email : **envoyé par la
voie serveur** (`auto-heal-incidents.yml` `report`, run 39894225608, `"sent":true`). Rapport complet :
[`docs/rapports/surveillance/2026-10-23.md`](../docs/rapports/surveillance/2026-10-23.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 53 URL × 1280/390 px sans erreur ; 335 liens, 0 interne cassé ; TLS → 14/12 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | OK | déployé le 22/10 18:46 UTC puis le 23/10 03:16 UTC (`c199957`) : Node v26.12.1, `/health` 1.6.0, 0 5xx |
| Incidents | 0 en attente | JS-29330B et JS-11F231 clôturés (`resolve`, `f687d50`) |
| Workflows, code | OK | CI, Pages, IndexNow, Instagram verts ; 0 faille ; build sans diff, tests verts |
| Versions | 1 mise à jour | wrangler 4.152.0, `compatibility_date` 2026-10-23 ; le reste à jour |

Réparations : PR #117 (`VERSION` 1.6.0, wrangler, date du Worker), vérifiée en ligne.
Points ouverts : rotation des secrets Railway (décision du propriétaire).

## 2026-10-22 — passage planifié (03:08 UTC)

État : 🟢 site et paiement · 🟠 serveur et incidents (panne Railway, builds en pause : serveur toujours sur le build
du 13/10) · 🟢 workflows, code et veille. Rapport email : **envoyé par Resend** (`contact@kyran-jeu.fr` →
kyran.jeu@gmail.com, domaine `kyran-jeu.fr` vérifié). Rapport complet :
[`docs/rapports/surveillance/2026-10-22.md`](../docs/rapports/surveillance/2026-10-22.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 52 URL × 1280/390 px sans erreur ; 326 liens, 0 interne cassé ; TLS → 14/12 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | À surveiller | `/health` ok, 0 5xx sur 43 requêtes ; builds Railway en pause, `server/` non déployé depuis le 13/10 |
| Incidents | 2 en attente | JS-29330B, JS-11F231 (aucun nouveau) : attendent le déploiement |
| Workflows, code | OK | CI, Pages, IndexNow, Instagram verts ; build sans diff, tests verts, 0 faille (racine et Worker) |
| Versions | 2 mises à jour | SDK Anthropic 1.0.0 → 1.1.0, `compatibility_date` du Worker → 2026-10-22 ; le reste est à jour |

Réparations : PR #110 (fusion `2fe9609`), vérifiée en ligne. Incidents clôturés : aucun.
Points ouverts : déployer `server/` dès le retour des builds Railway (Node 26.12.1 et ses correctifs de sécurité),
puis clôturer JS-29330B et JS-11F231, puis rotation des secrets Railway.

## 2026-10-22 — nuit : déploiement Railway tenté, builds toujours en pause

Session de mise à jour du 21/10 (PR #106, #107 : Node 26.12.1, SDK Anthropic 1.0, adresse Stripe
`collected_information`). Le propriétaire a demandé de déployer `server/` la nuit et de réessayer jusqu'au succès.

| Heure (UTC) | Constat |
|---|---|
| 00:30, 01:04, 01:35, 02:07, 02:38 | Builds Railway en pause (incident QH8L8B3E, dernier point 02:19 UTC : « still working to bring builds back online ») ; aucun déploiement pour `450abf6` ni `f90718c` ; `/health` ok sur l'ancienne version 1.5.0 (build du 13/10, Node 22) |

À faire par la routine dès que les builds reviennent :

1. Déployer le dernier commit de `main` sur le service `kyran-webhook`. Railway peut le rattraper seul ; sinon
   commit `server/` (version 1.6.0). Ne pas utiliser `create-deployment` (crée un nouveau service) ni `redeploy`
   (relance l'ancien build du 13/10).
2. Vérifier : log de démarrage `(Node v26.12.1)`, `/health` ok, webhook sans signature refusé (400). Si le serveur
   casse : rollback vers `b5934fae`.
3. Clôturer JS-29330B et JS-11F231 (`resolve`, commit `a7d5a9a`), l'un après l'autre.

Incident de sécurité Railway du 21/10 (blog.railway.com/p/security-disclosure-wednesday-october-21st : des
variables d'environnement ont pu être lues) : les 4 secrets du service (`RESEND_API_KEY`, `SMTP_PASSWORD`,
`STRIPE_WEBHOOK_SECRET`, `ADMIN_SECRET`) sont à changer. **Ne rien révoquer tant que les déploiements sont en pause**
(le serveur garderait l'ancien secret : e-mails de vente cassés). Propriétaire prévenu : il change lui-même le mot
de passe de sa boîte mail et le secret du webhook Stripe ; la clé Resend et `ADMIN_SECRET` attendent son accord.
Contrôle Resend du 22/10 00:32 UTC : aucun appel ni envoi inconnu (seuls l'appli Majordia et les outils MCP).

## 2026-10-21 — passage de test (13:47 UTC, lancé par le propriétaire)

État : 🟢 site et paiement · 🟠 serveur et incidents (panne Railway toujours en cours, correctifs `server/` du
matin non déployés) · 🟢 workflows et code. Rapport email : **non envoyé** (celui du jour est déjà parti par Gmail
le matin ; un seul envoi par jour). Rapport complet :
[`docs/rapports/surveillance/2026-10-21-test.md`](../docs/rapports/surveillance/2026-10-21-test.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 51 URL × 1280/390 px sans erreur ; 313 liens, 0 interne cassé (403/429 externes = robots) ; TLS → 14/12 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée |
| Serveur | À surveiller | `/health` ok, 0 5xx sur 39 requêtes ; aucun déploiement Railway pour #89 à #93 (« builds paused ») |
| Incidents | 2 en attente | JS-29330B, JS-11F231 : non clôturés, attendent le déploiement de `a7d5a9a` |
| Workflows, code | OK | CI, Pages, IndexNow, Instagram verts ; build sans diff, tests verts, 0 faille |

Réparations : aucune. Points ouverts : quand les builds Railway reprennent, vérifier le déploiement de `server/`
(sinon commit de version 1.6.0 pour relancer), puis clôturer JS-29330B et JS-11F231.

Suivi de 19:54 UTC : builds Railway **toujours en pause** (status.railway.com : reprise par étapes, Enterprise
vers 20:30 UTC, puis Pro, Hobby, Free) ; `/health` encore en v1.5.0. Rien poussé, incidents non clôturés ; le
passage du 22/10 à 05:07 reprend ce point.

## 2026-10-21 — premier passage (validation de la mission)

État : 🟢 site et paiement · 🟠 serveur et incidents (panne Railway, 2 incidents en attente de déploiement) ·
🟢 workflows et code. Rapport email : **envoyé par Gmail** (compte du propriétaire, connecteur Resend non connecté).
Rapport complet : [`docs/rapports/surveillance/2026-10-21.md`](../docs/rapports/surveillance/2026-10-21.md).

| Domaine | État | Constat (preuve) |
|---|---|---|
| Site | OK | 51 URL × 1280/390 px sans erreur, 0 débordement ; liens 403 = BGG/Etsy/doi (robots) ; TLS → 14/12 |
| Paiement, initiation | OK | Stripe 9,99 € + 2,99 € = 12,98 € ; partie jouée dans `/minijeu.html` |
| Serveur | À surveiller | `/health` ok, 0 5xx ; panne Railway « builds paused » : `f687d50` non déployé |
| Incidents | 11/13 clôturés | bruit réseau, vidéo, `:is()` ; JS-29330B et JS-11F231 attendent le déploiement |
| Workflows | OK | CI, Pages, IndexNow, Instagram verts ; Auto-Heal horaire retiré du planning |
| Code | OK | build sans diff, tests verts ; `undici` corrigé |

Réparations : PR #91 (mission, workflows, route `routine-report`), PR #92 (filtres fausses alertes), PR du rapport
(`undici`, workflow sans `concurrency`, mission corrigée).
Points ouverts : déploiement Railway de `f687d50` puis clôture de JS-29330B et JS-11F231 ; Node 24 avant avril 2027.
