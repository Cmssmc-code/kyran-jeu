# Audit hebdomadaire SEO & GEO : kyran-jeu.fr, lundi 2026-12-07

Audit en lecture seule réalisé par un sous-agent Opus. Sources : Search Console (08/11 → 05/12 contre 11/10 → 07/11, et 90 jours depuis le 07/09), Bing (jusqu'au 04/12), relevés GEO du 03/12, git, pages du dépôt.

## Chiffres clés

| Indicateur | Avant | 28 derniers jours |
|---|---|---|
| Google clics / impressions | 199 / 8 515 | 283 / 11 524 |
| Google CTR / position | 2,34 % / 8,6 | 2,46 % / 8,9 |
| Bing clics / impressions | 24 / 566 | 36 / 1 303 |

Bing ne voit aucun lien entrant (`GetLinkCounts` : 0). Hausse : `jeux-comme-skull-king` 2 → 32 clics, `jeux-comme-6-qui-prend` 9 → 25, `alternatives-uno` 6 → 14, `jeux-coop-cartes` 1 → 6. Baisse : `tarot-africain` 2 583 → 2 005 impressions (demande, pas position), `jeux-cartes-6-joueurs` 9 → 3 clics (position 7,9 → 11,5), `jeux-cartes-ados` (8,1 → 13,0), `jeux-cartes-adultes` (8,0 → 22,2), `jeux-comme-skyjo` (8,4 → 9,6).

Suites de l'audit du 30/11 : actions 1 à 5 et 7 faites (#385, #399, #407, #439) ; action 6 à moitié faite (Exploding Kittens : un lien sur deux) ; action 8 (`tarot-africain`) attend le 08/12.

Données structurées valides sur les 10 pages qui font le plus de clics. Point faible : les liens entrants (6-qui-prend 6, codenames 6, uno 7, dixit 8, skull-king 9, contre 75 pour `regle` et 70 pour l'accueil).

## Actions classées par gain attendu

1. **Liens vers `jeux-comme-6-qui-prend`** depuis 4 articles (soiree-amis, reveillon, seniors, ados). Preuve : 9 → 25 clics, 117 → 397 impressions, 6 pages liantes. **Fait le 07/12 (PR du run).**
2. **Liens vers `jeux-cartes-ados`** depuis `cadeau-noel` et `meilleurs-jeux-de-cartes-2026`. Preuve : position 8,1 → 13,0, 337 impressions, 3 liens entrants. **Fait le 07/12.**
3. **Description de `tarot-africain`** à partir du 08/12 (dernier changement 10/11) : « Règle du Tarot Africain (Whist 22) : 3 à 5 joueurs, 22 cartes, chacun annonce ses plis. Étapes, exemple de manche, feuille de score PDF, jeu en ligne. » Preuve : « tarot africain règle » 7 clics → 0 (225 → 149 impressions). À faire demain, à vérifier contre la page avant.
4. **Titre de `jeux-cartes-adultes`** en 60 caractères ou moins (66 aujourd'hui, dernier changement 09/11, 28 jours atteints le 07/12) : proposition « Jeu de cartes pour adultes : 7 jeux pour parier et bluffer » (58). Position 8,0 → 22,2. **Non fait : la liste de contrôle (section 6) exige l'accord du PDG pour retitrer ; remonté à la directrice marketing.**
5. **Section « Jeux de cartes à 6 avec un paquet classique »** dans `jeux-cartes-6-joueurs` (Président, Menteur, Nain jaune), sur le modèle de la section « à 4 » du 30/11. Preuve : 9 → 3 clics, GEO question 14 non citée. Faits à vérifier à la source avant d'écrire.
6. **FAQ « Quel jeu comme Skyjo pour adultes ? »** dans `jeux-comme-skyjo` : la FAQ a déjà 6 questions, le test en limite à 6 (4 à 6) : il faut en fusionner une.
7. **Second lien vers `jeux-comme-exploding-kittens`** depuis `prix-jeux-de-cartes-releve`. **Fait le 07/12.**
8. **Lien vers `jeux-comme-codenames`** depuis `jeux-cartes-reveillon`. **Fait le 07/12.**

## Constats

- La hausse vient des guides « jeux comme X » ; leurs clics se voient peu requête par requête (anonymisés ou relances du mode IA).
- `tarot-africain` perd de la demande, pas des places : les impressions des sous-sections ont presque disparu.
- GEO au 03/12 : Google IA cite KYRAN sur 12 questions sur 20, Gemini 6, ChatGPT 3 ; non cité par Google IA aux questions 3, 4, 9, 13, 14, 17, 19, 20.
- Concurrents les plus cités : ludum.fr (30), boardgamearena.com (30), espritjeu.com (23) ; notre retard est l'autorité (0 lien entrant), pas le JSON-LD.
- La demande « à 5 / à 6 joueurs » reste faible (13 impressions au plus par requête sur 90 jours) : l'action 5 vaut surtout pour les IA.
