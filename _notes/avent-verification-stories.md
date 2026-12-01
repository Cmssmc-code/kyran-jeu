# Concours de l'Avent : vérification des stories

Depuis le 2026-12-01 (serveur v1.15.0), une story partagée depuis `/avent` ne donne plus de chance
tout de suite. Le joueur déclare son @ Instagram ou TikTok, la story est enregistrée « à vérifier »,
et la chance n'est comptée qu'une fois la story retrouvée (règlement `concours-noel.html`, art. 5 et 10).

Promesse faite au joueur : « Chance validée sous 12 h ». La vérification doit donc passer au moins
toutes les 12 heures, jusqu'au 25 décembre inclus (dernière story possible le 24).

## Accès

- URL de base : `https://kyran-webhook-production.up.railway.app`
- En-tête : `Authorization: Bearer <ADMIN_SECRET>`. La valeur est la variable `ADMIN_SECRET` du service
  Railway (projet `kyran-webhook`) ou du coffre ; ne jamais l'écrire dans le dépôt ni dans un rapport.
- Ces routes admin ne demandent pas d'en-tête `Origin`.

## Routes

| Route | Rôle |
|---|---|
| `GET /api/avent/a-verifier` | Stories en attente : `{ total, liste: [{ email, pseudo, reseau, jour, date }] }`, plus anciennes d'abord. `pseudo` est sans @, en minuscules. `jour` est la date de Paris `AAAA-MM-JJ`. |
| `POST /api/avent/verifier` | Corps JSON `{ "email": "...", "jour": "AAAA-MM-JJ", "ok": true \| false }`. Réponse `{ statut: "validee" \| "refusee", ...bilan }`. 404 si l'adresse ou la story n'existe pas, 400 si le corps est mal formé. |
| `GET /api/avent/chances` | Export pour le tirage : `totalChances`, `participants` (au moins une chance), `lots`, `liste` avec `chances` et `pct` par joueur. |

Exemple (bash, secret lu dans l'environnement) :

```bash
B=https://kyran-webhook-production.up.railway.app
curl -s -H "Authorization: Bearer $ADMIN_SECRET" $B/api/avent/a-verifier
curl -s -X POST -H "Authorization: Bearer $ADMIN_SECRET" -H 'Content-Type: application/json' \
  -d '{"email":"x@example.fr","jour":"2026-12-03","ok":true}' $B/api/avent/verifier
```

## Étapes de la routine (toutes les 12 h)

1. Lire `GET /api/avent/a-verifier`. Si `total` vaut 0 : rien à faire.
2. Pour chaque story, ouvrir le profil `https://www.instagram.com/<pseudo>/` ou
   `https://www.tiktok.com/@<pseudo>` (navigateur de Trio, profil `kyran`, connecté à @kyran.jeu).
   Chercher une story du jour `jour` qui identifie @kyran.jeu. Les mentions reçues sont aussi visibles
   dans les messages / notifications du compte @kyran.jeu, ce qui marche même pour un profil privé.
3. Story trouvée : `ok: true`. Story introuvable (profil inexistant, aucune mention, story expirée
   sans mention reçue) : `ok: false`. En cas de doute (profil privé sans mention reçue), laisser
   en attente au plus une fois, puis refuser au passage suivant.
4. Noter dans le rapport le nombre de stories validées et refusées (jamais les adresses e-mail).

Une story expire après 24 h : vérifier en priorité les plus anciennes.

## Calcul des chances

- Une chance par case réussie le jour même (pas de rattrapage : une case se ferme à minuit, heure de Paris).
- Une chance par story validée (une story par jour). Les partages d'avant la vérification (sans statut) comptent.
- Lots : `floor(participants / 20)`, au moins 1, au plus 5.
- `pct` : probabilité de gagner au moins un jeu dans un tirage pondéré sans remise, calculée de façon
  exacte (`probabilitesDeGain` dans `server/avent-chances.js`).
