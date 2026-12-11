/*
 * Calendrier de l'Avent KYRAN : données des défis (avent.html, dojo/avent.js).
 *
 * Source : _notes/avent/defis.md (game designer). Ne pas modifier DEFIS à la main : corriger le
 * fichier .md puis lancer `node scripts/avent-import.mjs`, qui vérifie chaque défi avec le moteur
 * et réécrit le bloc entre les repères <defis:debut> et <defis:fin>.
 *
 * Format d'un défi (objet) :
 *   jour        1 à 24 (0 pour le défi d'essai montré avant le 1er décembre)
 *   niveau      texte libre (« facile », « difficile : Pouvoirs et Mystique »…)
 *   joueurs     3 à 6 ; le joueur 0 est toujours « toi », puis dans le sens des aiguilles d'une montre
 *   cartes      cartes par main (2 à 5 ; jamais 1 : la manche Mystique se joue à l'aveugle)
 *   donneur     numéro du donneur ; le joueur à sa gauche (donneur + 1) ouvre le premier pli
 *   mains       { "0": [ids], "1": [ids], … } ; ids du moteur (dojo/engine.js, cardById) :
 *               n1 à n36 (cartes Nombre), m (Mystique, 0 ou 37), p<valeur> (Pouvoir : p11, p27, p20,
 *               p3 de 3 à 6 joueurs ; p23, p4, p9, p34 en plus à 5 ou 6 joueurs)
 *   reponse     plis que tu fais en jouant au mieux, même si tous les autres jouent contre toi
 *   explication texte affiché après la réponse (tutoiement)
 * Toutes les mains sont visibles. La question est toujours « Combien de plis fais-tu ? ».
 *
 * Contrôle : scripts/test/avent.test.mjs rejoue chaque donne dans tous les ordres possibles avec
 * dojo/engine.js (scripts/lib/avent-solver.mjs) et vérifie que la réponse est juste.
 */

/** Défi d'essai, jouable avant l'ouverture de la première case. */
export const DEFI_ESSAI = {
  jour: 0,
  niveau: 'essai',
  joueurs: 3,
  cartes: 2,
  donneur: 2,
  mains: {
    '0': ['n36', 'n1'],
    '1': ['n20', 'n2'],
    '2': ['n30', 'n3']
  },
  reponse: 1,
  explication: 'Ton 36 est la carte la plus forte de la table : il gagne son tour, quoi que jouent les autres. Ton 1 est la plus faible : n’importe quelle carte le bat. Tu fais donc exactement 1 tour.'
};

// <defis:debut> (généré par scripts/avent-import.mjs depuis _notes/avent/defis.md)
export const DEFIS = [
  {
    jour: 1,
    niveau: "moyen",
    joueurs: 3,
    cartes: 3,
    donneur: 2,
    mains: {
      '0': ['n36', 'n26', 'n10'],
      '1': ['n30', 'n8', 'n7'],
      '2': ['n25', 'n9', 'n1']
    },
    reponse: 2,
    explication: "Ton 36 gagne toujours. Le 30 de Joueur 1 bat ton 26 ou ton 10, mais une seule fois, et le 25 de Joueur 2 ne bat que ton 10. Quoi qu'ils fassent, tu gardes de quoi gagner un deuxième tour : 2."
  },
  {
    jour: 2,
    niveau: "facile",
    joueurs: 3,
    cartes: 2,
    donneur: 0,
    mains: {
      '0': ['n2', 'n1'],
      '1': ['n15', 'n4'],
      '2': ['n27', 'n9']
    },
    reponse: 0,
    explication: "Ton 2 et ton 1 sont les plus petites cartes de la table : toutes les cartes des autres sont plus fortes. Aucun tour pour toi. Si tu as parié 0, c'est parfait !"
  },
  {
    jour: 3,
    niveau: "facile",
    joueurs: 3,
    cartes: 4,
    donneur: 2,
    mains: {
      '0': ['n18', 'n32', 'n26', 'n5'],
      '1': ['n19', 'n24', 'n1', 'n14'],
      '2': ['n27', 'n31', 'n12', 'n22']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5 ou ton 18, c'est 2 tours sûrs ; ouvrir avec ton 26 ou ton 32, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 4,
    niveau: "facile",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['n34', 'n3', 'n12', 'n26'],
      '1': ['n31', 'n11', 'n16', 'n35'],
      '2': ['n17', 'n20', 'n4', 'n18'],
      '3': ['n19', 'n7', 'n27', 'n23']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 3 ou ton 12, c'est 1 tour sûr ; ouvrir avec ton 26 ou ton 34, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 5,
    niveau: "facile",
    joueurs: 3,
    cartes: 5,
    donneur: 2,
    mains: {
      '0': ['n1', 'n33', 'n16', 'n31', 'n13'],
      '1': ['n19', 'n15', 'n17', 'n26', 'n6'],
      '2': ['n10', 'n25', 'n30', 'n35', 'n32']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 1, ton 13 ou ton 16, c'est 2 tours sûrs ; ouvrir avec ton 31 ou ton 33, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 6,
    niveau: "facile",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['n2', 'n20', 'n16', 'n28'],
      '1': ['n1', 'n14', 'n17', 'n27'],
      '2': ['n3', 'n11', 'n7', 'n9'],
      '3': ['n10', 'n22', 'n36', 'n30']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 2, ton 16 ou ton 20, c'est 1 tour sûr ; ouvrir avec ton 28, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 7,
    niveau: "facile",
    joueurs: 3,
    cartes: 5,
    donneur: 2,
    mains: {
      '0': ['n24', 'n18', 'n10', 'n16', 'n35'],
      '1': ['n21', 'n7', 'n2', 'n8', 'n11'],
      '2': ['n15', 'n20', 'n23', 'n29', 'n36']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 10, ton 16 ou ton 18, c'est 2 tours sûrs ; ouvrir avec ton 24 ou ton 35, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 8,
    niveau: "moyen : Mystique",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['m', 'n23', 'n6', 'n28'],
      '1': ['n14', 'n12', 'n1', 'n35'],
      '2': ['n19', 'n8', 'n34', 'n17'],
      '3': ['n2', 'n11', 'n18', 'n24']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 6, ton 23, ton 28 ou ta Mystique à 37, c'est 1 tour sûr ; ouvrir avec ta Mystique à 0, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 9,
    niveau: "moyen : Mystique",
    joueurs: 3,
    cartes: 5,
    donneur: 2,
    mains: {
      '0': ['m', 'n27', 'n7', 'n25', 'n19'],
      '1': ['n14', 'n20', 'n26', 'n28', 'n6'],
      '2': ['n2', 'n15', 'n11', 'n35', 'n24']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 25 ou ton 27, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 0 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 10,
    niveau: "moyen : Mystique",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['n29', 'n7', 'n33', 'n35'],
      '1': ['m', 'n30', 'n2', 'n12'],
      '2': ['n23', 'n6', 'n18', 'n36'],
      '3': ['n10', 'n20', 'n25', 'n16']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 29, ton 33 ou ton 35, c'est 1 tour sûr ; ouvrir avec ton 7, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 11,
    niveau: "moyen : Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['p20', 'n34', 'n17', 'n6'],
      '1': ['n10', 'n33', 'n30', 'n1'],
      '2': ['n12', 'n35', 'n32', 'n18'],
      '3': ['n14', 'n7', 'n11', 'n28']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 17 ou ton Pouvoir 20, c'est 1 tour sûr ; ouvrir avec ton 6 ou ton 34, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 12,
    niveau: "moyen : Pouvoirs",
    joueurs: 3,
    cartes: 5,
    donneur: 2,
    mains: {
      '0': ['n19', 'n33', 'n11', 'n25', 'n15'],
      '1': ['p20', 'n34', 'n7', 'n17', 'n22'],
      '2': ['n10', 'n21', 'n24', 'n6', 'n28']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 11, ton 15, ton 19 ou ton 33, c'est 1 tour sûr ; ouvrir avec ton 25, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 13,
    niveau: "moyen : Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['p3', 'n23', 'n21', 'n32'],
      '1': ['n16', 'n13', 'n10', 'n3'],
      '2': ['n33', 'n24', 'n17', 'n5'],
      '3': ['n1', 'n12', 'n2', 'n6']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 21, ton 23 ou ton 32, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 14,
    niveau: "moyen : Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['n2', 'n33', 'n27', 'n22'],
      '1': ['p3', 'n18', 'n28', 'n5'],
      '2': ['n1', 'n25', 'n9', 'n10'],
      '3': ['n8', 'n6', 'n30', 'n17']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 2, ton 22 ou ton 27, c'est 1 tour sûr ; ouvrir avec ton 33, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 15,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['m', 'p3', 'n25', 'n22'],
      '1': ['n21', 'n13', 'n3', 'n27'],
      '2': ['n16', 'n8', 'n33', 'n1'],
      '3': ['n12', 'n18', 'n2', 'n17']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 22, ton 25 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3 ou ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 16,
    niveau: "difficile : Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['p27', 'n20', 'n30', 'n11'],
      '1': ['n14', 'n34', 'n26', 'n21'],
      '2': ['n5', 'n4', 'n16', 'n7'],
      '3': ['n28', 'n1', 'n6', 'n33']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 11 ou ton 20, c'est 1 tour sûr ; ouvrir avec ton Pouvoir 27 ou ton 30, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 17,
    niveau: "difficile : Pouvoirs",
    joueurs: 5,
    cartes: 4,
    donneur: 4,
    mains: {
      '0': ['p34', 'n22', 'n9', 'n11'],
      '1': ['n32', 'n12', 'n13', 'n8'],
      '2': ['n26', 'n24', 'n20', 'n3'],
      '3': ['n36', 'n21', 'n25', 'n19'],
      '4': ['n4', 'n30', 'n5', 'n6']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 9, ton 11 ou ton 22, c'est 1 tour sûr ; ouvrir avec ton Pouvoir 34, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  },
  {
    jour: 18,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 3,
    cartes: 5,
    donneur: 2,
    mains: {
      '0': ['m', 'p20', 'n27', 'n5', 'n19'],
      '1': ['n11', 'n26', 'n12', 'n33', 'n1'],
      '2': ['n34', 'n4', 'n16', 'n8', 'n2']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5, ton 19, ton Pouvoir 20, ton 27 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 19,
    niveau: "difficile : Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['p20', 'n10', 'n35', 'n36'],
      '1': ['p3', 'n7', 'n3', 'n20'],
      '2': ['n18', 'n30', 'n9', 'n17'],
      '3': ['n31', 'n14', 'n8', 'n5']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 10, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 20, ton 35 ou ton 36, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 20,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['m', 'n30', 'n34', 'n5'],
      '1': ['p3', 'n12', 'n14', 'n16'],
      '2': ['n9', 'n13', 'n10', 'n2'],
      '3': ['n4', 'n7', 'n26', 'n27']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5, ton 30, ton 34 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 21,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['m', 'p3', 'n28', 'n19'],
      '1': ['p27', 'n16', 'n13', 'n36'],
      '2': ['n26', 'n15', 'n11', 'n27'],
      '3': ['n8', 'n22', 'n7', 'n3']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 19 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3, ton 28 ou ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 22,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 3,
    cartes: 5,
    donneur: 2,
    mains: {
      '0': ['p3', 'n18', 'n29', 'n22', 'n32'],
      '1': ['p20', 'n1', 'n36', 'n14', 'n16'],
      '2': ['m', 'n17', 'n2', 'n28', 'n8']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 18, ton 29 ou ton 32, c'est 2 tours sûrs ; ouvrir avec ton Pouvoir 3 ou ton 22, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 23,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['m', 'n28', 'n27', 'n5'],
      '1': ['p3', 'n26', 'n7', 'n4'],
      '2': ['p20', 'n20', 'n25', 'n19'],
      '3': ['n18', 'n17', 'n10', 'n13']
    },
    reponse: 2,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 5, ton 27, ton 28 ou ta Mystique à 37, c'est 2 tours sûrs ; ouvrir avec ta Mystique à 0, seulement 1 tour. Joue au mieux, tous les autres contre toi : 2 tours."
  },
  {
    jour: 24,
    niveau: "difficile : Mystique et Pouvoirs",
    joueurs: 4,
    cartes: 4,
    donneur: 3,
    mains: {
      '0': ['m', 'n34', 'n29', 'n11'],
      '1': ['p3', 'n1', 'n12', 'n3'],
      '2': ['p20', 'n13', 'n21', 'n4'],
      '3': ['p27', 'n17', 'n8', 'n31']
    },
    reponse: 1,
    explication: "Tout se joue sur ta carte d'ouverture : ouvrir avec ton 11, ton 29, ton 34 ou ta Mystique à 37, c'est 1 tour sûr ; ouvrir avec ta Mystique à 0, seulement 0 tour. Joue au mieux, tous les autres contre toi : 1 tour."
  }
];

/** Défis de _notes/avent/defis.md refusés par le moteur (non publiés). */
export const DEFIS_ECARTES = [];
// <defis:fin>

/** Défi d'un jour (0 = essai), ou null s'il n'est pas publié. */
export function defiDuJour(jour) {
  if (jour === 0) return DEFI_ESSAI;
  return DEFIS.find(d => d.jour === jour) || null;
}
