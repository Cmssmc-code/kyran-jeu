# Calendrier de l'Avent KYRAN : 24 défis de plis

Un défi par jour, du 1er au 24 décembre. Rédaction : Game designer (tâche t49), le 22/11/2026.

## Conventions (pour l'intégration)

- Joueurs numérotés dans le sens des aiguilles d'une montre : joueur 0 = toi, joueur 1 à ta gauche, etc.
- Le joueur à gauche du donneur ouvre le premier pli ; le gagnant d'un pli ouvre le suivant. Pas de couleur à fournir : la plus forte carte gagne.
- Ids du moteur (`dojo/engine.js`) : `n1`..`n36` cartes Nombre, `m` Mystique (0 ou 37 au choix quand on la pose), `p<valeur>` cartes Pouvoir. À égalité de valeur, une carte Pouvoir bat une carte Nombre.
- Toutes les mains sont visibles. Question unique : « Combien de plis fais-tu ? ». La réponse est le nombre de plis que tu fais si tu joues au mieux, même si tous les autres jouent pour t'en faire perdre.
- Contrôle : chaque donne a été jouée dans tous les ordres possibles avec `dojo/engine.js` (règles officielles, `bestPlay` pour le gagnant du pli, tous les choix de Pouvoir et de valeur de la Mystique). La ligne « Contrôle » donne la réponse et la fourchette si tout le monde, toi compris, joue n'importe comment.
- Pouvoirs utilisés selon le nombre de joueurs : à 3 ou 4, seulement 11, 27, 20 et 3 ; à 5 ou 6, aussi 23, 4, 9 et 34. Pas de manche Mystique à 1 carte (tu n'y vois pas ta carte) : les donnes vont de 2 à 5 cartes.

## Jour 1

- Niveau : moyen
- Joueurs : 3
- Cartes : 3
- Donneur : joueur 2 (commence le premier tour : toi)
- Mains :
  - Joueur 0 (toi) : n36, n26, n10
  - Joueur 1 : n30, n8, n7
  - Joueur 2 : n25, n9, n1
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Ton 36 gagne toujours. Le 30 de Joueur 1 bat ton 26 ou ton 10, mais une seule fois, et le 25 de Joueur 2 ne bat que ton 10. Quoi qu'ils fassent, tu gardes de quoi gagner un deuxième tour : 2.
- Contrôle : 2 tours au mieux contre tous (game designer, solveur, 30/11/2026).

## Jour 2

- Niveau : facile
- Joueurs : 3
- Cartes : 2
- Donneur : toi (ouvre le premier pli : joueur 1)
- Mains :
  - Joueur 0 (toi) : n2, n1
  - Joueur 1 : n15, n4
  - Joueur 2 : n27, n9
- Question : Combien de tours fais-tu ?
- Réponse : 0
- Explication : Ton 2 et ton 1 sont les plus petites cartes de la table : toutes les cartes des autres sont plus fortes. Aucun tour pour toi. Si tu as parié 0, c'est parfait !
- Contrôle : 0 pli au mieux contre tous ; toujours le même chiffre, quoi que fasse chacun.

## Jour 3

- Niveau : facile
- Joueurs : 3
- Cartes : 4
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n18, n32, n26, n5
  - Joueur 1 : n19, n24, n1, n14
  - Joueur 2 : n27, n31, n12, n22
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5 ou ton 18, c'est 2 tours sûrs ; ouvrir avec ton 26 ou ton 32, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 1 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 4

- Niveau : facile
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n34, n3, n12, n26
  - Joueur 1 : n31, n11, n16, n35
  - Joueur 2 : n17, n20, n4, n18
  - Joueur 3 : n19, n7, n27, n23
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 3 ou ton 12, c'est 1 tour sûr ; ouvrir avec ton 26 ou ton 34, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 5

- Niveau : facile
- Joueurs : 3
- Cartes : 5
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n1, n33, n16, n31, n13
  - Joueur 1 : n19, n15, n17, n26, n6
  - Joueur 2 : n10, n25, n30, n35, n32
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 1, ton 13 ou ton 16, c'est 2 tours sûrs ; ouvrir avec ton 31 ou ton 33, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 6

- Niveau : facile
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n2, n20, n16, n28
  - Joueur 1 : n1, n14, n17, n27
  - Joueur 2 : n3, n11, n7, n9
  - Joueur 3 : n10, n22, n36, n30
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 2, ton 16 ou ton 20, c'est 1 tour sûr ; ouvrir avec ton 28, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 2 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 7

- Niveau : facile
- Joueurs : 3
- Cartes : 5
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n24, n18, n10, n16, n35
  - Joueur 1 : n21, n7, n2, n8, n11
  - Joueur 2 : n15, n20, n23, n29, n36
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 10, ton 16 ou ton 18, c'est 2 tours sûrs ; ouvrir avec ton 24 ou ton 35, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 8

- Niveau : moyen : Mystique
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, n23, n6, n28
  - Joueur 1 : n14, n12, n1, n35
  - Joueur 2 : n19, n8, n34, n17
  - Joueur 3 : n2, n11, n18, n24
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 6, ton 23, ton 28 ou ta Mystique à 37, c'est 1 tour sûr ; ouvrir avec ta Mystique à 0, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 9

- Niveau : moyen : Mystique
- Joueurs : 3
- Cartes : 5
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, n27, n7, n25, n19
  - Joueur 1 : n14, n20, n26, n28, n6
  - Joueur 2 : n2, n15, n11, n35, n24
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 25 ou ton 27, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 0 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 5 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 10

- Niveau : moyen : Mystique
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n29, n7, n33, n35
  - Joueur 1 : m, n30, n2, n12
  - Joueur 2 : n23, n6, n18, n36
  - Joueur 3 : n10, n20, n25, n16
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 29, ton 33 ou ton 35, c'est 1 tour sûr ; ouvrir avec ton 7, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 11

- Niveau : moyen : Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : p20, n34, n17, n6
  - Joueur 1 : n10, n33, n30, n1
  - Joueur 2 : n12, n35, n32, n18
  - Joueur 3 : n14, n7, n11, n28
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 17 ou ton Pouvoir 20, c'est 1 tour sûr ; ouvrir avec ton 6 ou ton 34, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 12

- Niveau : moyen : Pouvoirs
- Joueurs : 3
- Cartes : 5
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n19, n33, n11, n25, n15
  - Joueur 1 : p20, n34, n7, n17, n22
  - Joueur 2 : n10, n21, n24, n6, n28
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 11, ton 15, ton 19 ou ton 33, c'est 1 tour sûr ; ouvrir avec ton 25, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 4 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 13

- Niveau : moyen : Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : p3, n23, n21, n32
  - Joueur 1 : n16, n13, n10, n3
  - Joueur 2 : n33, n24, n17, n5
  - Joueur 3 : n1, n12, n2, n6
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 21, ton 23 ou ton 32, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 1 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 14

- Niveau : moyen : Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : n2, n33, n27, n22
  - Joueur 1 : p3, n18, n28, n5
  - Joueur 2 : n1, n25, n9, n10
  - Joueur 3 : n8, n6, n30, n17
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 2, ton 22 ou ton 27, c'est 1 tour sûr ; ouvrir avec ton 33, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 15

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, p3, n25, n22
  - Joueur 1 : n21, n13, n3, n27
  - Joueur 2 : n16, n8, n33, n1
  - Joueur 3 : n12, n18, n2, n17
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 22, ton 25 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3 ou ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 4 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 16

- Niveau : difficile : Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : p27, n20, n30, n11
  - Joueur 1 : n14, n34, n26, n21
  - Joueur 2 : n5, n4, n16, n7
  - Joueur 3 : n28, n1, n6, n33
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 11 ou ton 20, c'est 1 tour sûr ; ouvrir avec ton Pouvoir 27 ou ton 30, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 17

- Niveau : difficile : Pouvoirs
- Joueurs : 5
- Cartes : 4
- Donneur : joueur 4 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : p34, n22, n9, n11
  - Joueur 1 : n32, n12, n13, n8
  - Joueur 2 : n26, n24, n20, n3
  - Joueur 3 : n36, n21, n25, n19
  - Joueur 4 : n4, n30, n5, n6
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 9, ton 11 ou ton 22, c'est 1 tour sûr ; ouvrir avec ton Pouvoir 34, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 2 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 18

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 3
- Cartes : 5
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, p20, n27, n5, n19
  - Joueur 1 : n11, n26, n12, n33, n1
  - Joueur 2 : n34, n4, n16, n8, n2
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5, ton 19, ton Pouvoir 20, ton 27 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 5 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 19

- Niveau : difficile : Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : p20, n10, n35, n36
  - Joueur 1 : p3, n7, n3, n20
  - Joueur 2 : n18, n30, n9, n17
  - Joueur 3 : n31, n14, n8, n5
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 10, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 20, ton 35 ou ton 36, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 1 à 4 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 20

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, n30, n34, n5
  - Joueur 1 : p3, n12, n14, n16
  - Joueur 2 : n9, n13, n10, n2
  - Joueur 3 : n4, n7, n26, n27
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5, ton 30, ton 34 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 1 à 4 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 21

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, p3, n28, n19
  - Joueur 1 : p27, n16, n13, n36
  - Joueur 2 : n26, n15, n11, n27
  - Joueur 3 : n8, n22, n7, n3
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 19 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3, ton 28 ou ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 22

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 3
- Cartes : 5
- Donneur : joueur 2 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : p3, n18, n29, n22, n32
  - Joueur 1 : p20, n1, n36, n14, n16
  - Joueur 2 : m, n17, n2, n28, n8
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 18, ton 29 ou ton 32, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3 ou ton 22, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 0 à 4 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 23

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, n28, n27, n5
  - Joueur 1 : p3, n26, n7, n4
  - Joueur 2 : p20, n20, n25, n19
  - Joueur 3 : n18, n17, n10, n13
- Question : Combien de tours fais-tu ?
- Réponse : 2
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5, ton 27, ton 28 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours.
- Contrôle : 2 plis au mieux contre tous ; de 1 à 3 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).

## Jour 24

- Niveau : difficile : Mystique et Pouvoirs
- Joueurs : 4
- Cartes : 4
- Donneur : joueur 3 (ouvre le premier pli : toi)
- Mains :
  - Joueur 0 (toi) : m, n34, n29, n11
  - Joueur 1 : p3, n1, n12, n3
  - Joueur 2 : p20, n13, n21, n4
  - Joueur 3 : p27, n17, n8, n31
- Question : Combien de tours fais-tu ?
- Réponse : 1
- Explication : Tout se joue sur ta carte d'ouverture : ouvrir avec ton 11, ton 29, ton 34 ou ta Mystique à 37, c'est 1 tour sûr ; ouvrir avec ta Mystique à 0, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour.
- Contrôle : 1 pli au mieux contre tous ; de 0 à 4 si tout le monde joue n'importe comment (game designer, solveur, 02/12/2026).
