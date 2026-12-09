# Charte graphique — Popote « Terre cuite »

> Décidée le 09/12/2026. Remplace la direction « Ardoise » (menu sombre, accent orange).
> Toutes les couleurs viennent du logo : le fond terre cuite, les lettres crème, le lotus safran.

## Logo

| Fichier | Usage |
|---|---|
| `prototype/img/logo-popote-original.png` | Logo d'origine (1568 × 590), fond terre cuite |
| `prototype/img/logo-popote.png` | Logo recadré pour le menu latéral (affiché à 200 px de large, 150 px sur téléphone) |
| `prototype/img/icone-32.png`, `icone-180.png` | Icône d'onglet et d'écran d'accueil : le bol et le lotus seuls |

Le logo se pose **toujours sur le fond terre cuite** (`#9F4431`), jamais sur le fond clair : le fichier
contient son propre fond. Pas de déformation, pas de changement de couleur des lettres.

## Couleurs

| Rôle | Variable CSS | Valeur | Où |
|---|---|---|---|
| Terre cuite (marque) | `--terre` | `#9F4431` | Menu latéral, bandeaux sombres (dossier de secours, santé), en-tête de l'appli de comptage |
| Terre cuite foncée | `--terre-fonce` | `#7E3424` | Liens, texte d'accent sur fond clair, survol |
| Terre cuite 2 | `--terre-2` | `#8A3A2A` | Survol des liens du menu latéral |
| Crème | `--creme` | `#FCF6ED` | Texte sur terre cuite |
| **Safran (lotus)** | `--safran` | `#F4BE4A` | **Boutons principaux, sélecteurs, choix actif** (lien de menu actif, onglet, pastille, bouton enfoncé) |
| Safran foncé | `--safran-fonce` | `#E0A52C` | Bordure et survol des boutons safran, contour de focus |
| Pétale | `--petale` | `#F8D98F` | Petits titres du menu latéral (sur terre cuite) |
| Safran doux / pâle | `--safran-doux`, `--safran-pale` | `#FBE7B7`, `#FDF3DC` | Fond d'une case sélectionnée, fond des listes déroulantes, bandeau de démo |
| Fond | `--fond` | `#F7F1E8` | Fond des pages |
| Carte | `--carte` | `#FFFDF9` | Cartes, tableaux, champs |
| Encre | `--encre` | `#2B1D17` | Texte courant ; texte sur safran |
| Gris chaud | `--gris` | `#7A6A62` | Texte secondaire |
| Traits | `--trait`, `--trait-fort` | `#EDE3D8`, `#D9CBBE` | Séparateurs, bordures |

**États (inchangés, ils doivent rester lisibles d'un coup d'œil)** : vert `#2E7D4F` = fait / complet,
orange `#A15C00` = à compléter, rouge `#B3261E` = manquant, « inconnu », brouillon.
Le rouge d'alerte n'est jamais utilisé comme couleur de marque, pour ne pas se confondre avec la terre cuite.

Contrastes (WCAG) : encre sur safran 9,5:1 · crème sur terre cuite 5,8:1 · pétale sur terre cuite 4,6:1 · encre sur fond 14,5:1 · terre cuite foncée sur fond 7,8:1 — tous au moins AA.

## Règles d'usage

1. **Un bouton principal par écran ou par bloc** : safran (`.btn-accent`), texte encre. Les autres boutons
   sont clairs (`.btn`). `.btn-sombre` est aussi safran (même rôle, ancien nom gardé).
2. **Ce qui est choisi est safran** : lien actif du menu, sélecteur « Semaine travaillée », boutons de choix
   (`aria-pressed`), onglets, pastilles. Les listes déroulantes ont un fond safran pâle.
3. **La terre cuite est un fond, pas un bouton** : menu latéral et bandeaux d'information.
4. Cases à cocher et boutons radio : terre cuite (`accent-color`).

## Typographie

| Usage | Police | Graisse |
|---|---|---|
| Titres (h1, h2, chiffres clés, titres des fiches imprimées) | **Fraunces** (empattements doux, proche du logo) | 600 |
| Texte, boutons, tableaux | **Inter** | 400 / 600 / 700 |
| Codes, identifiants | JetBrains Mono | 400 |

## Documents imprimés

Les fiches, le menu affiché et le tableau des allergènes restent **sobres pour l'impression** : encre sur blanc,
traits fins, Fraunces pour les titres, une seule touche de couleur (terre cuite foncée pour le service en
tête de fiche, safran pâle pour les cases d'allergènes). Pas de fond plein, pour économiser l'encre.
