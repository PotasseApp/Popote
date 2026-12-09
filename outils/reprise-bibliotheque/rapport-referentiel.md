# Rapport — référentiel ingrédients (reprise Bibliothèque de recettes → Popote)

Sources : onglet « _Référentiel ingrédients » (175 entrées, lignes 6 à 180) et 77 recettes (colonne C, toutes les lignes de `brut` relues). Contrôle exact (caractère par caractère) des noms et unités.

Prix et Zone : vides pour les 175 entrées, laissés vides. Fournisseur vide pour 68 entrées (laissé vide).

## 1. Ingrédients utilisés dans les recettes mais absents du référentiel

Aucun : les 175 noms distincts de la colonne C existent à l'identique dans le référentiel.

## 2. Entrées du référentiel jamais utilisées

Aucune : les 175 entrées sont utilisées par au moins une recette.

## 3. Doublons ou synonymes à fusionner

Aucun doublon exact ni variante pluriel/accent (normalisation testée, ex. Pomme de terre / Pommes de terre : absent). Champ `synonymes` vide partout (aucune autre graphie rencontrée dans les recettes). Rapprochements à arbitrer :

| Entrées | Proposition |
|---|---|
| Persil / Persil surgelé | Garder séparés (bottes vs kg, format différent) ; sinon nom canonique « Persil » avec conversion. |
| Menthe / Menthe surgelée | Idem : garder séparés ; sinon « Menthe ». |
| Ciboulette / Ciboulette surgelée | Idem : garder séparés ; sinon « Ciboulette ». |
| Nouilles de riz / Vermicelles de riz | Produits proches ; garder séparés si calibres différents, sinon « Nouilles de riz ». |
| Amandes / Amandes effilées | Garder séparés (formes différentes à l'achat). |
| Huile de sésame / Vinaigrette à l'huile de sésame de riz | Produits différents ; renommer la vinaigrette (nom ambigu) après vérification du produit. |

Non fusionnables (produits distincts) : Sauce soja / Tamari, Mayonnaise / Mayonnaise vegan, Pâte de curry / Pâte de curry vert, Champignons surgelés / Champignons de Paris frais, Pois chiches en conserve / secs, Riz / Riz arborio, Paprika / Paprika fumé, versions « sans gluten » des pains, pâtes, semoules, tortillas, lasagnes.

## 4. Unités

Aucune incohérence : pour chaque ligne de recette, l'unité (colonne E) est identique à l'« Unité (totaux) » du référentiel. Points de conversion pour Popote :

- « bottes » (Basilic, Ciboulette, Coriandre fraîche, Menthe, Persil) et « cubes » (Bouillon de légumes) → `pièce` ; « pièces » → `pièce`.
- Dans les recettes, la colonne Portion est en g pour kg, en **cl** (pas en ml) pour L, et en pièce/botte/cube pour les autres (vérifié : portion × repas ≈ quantité sur toutes les lignes non nulles, aux arrondis près).
- Conditionnement « g ou cl » : Tahin = « 0,75 », incohérent (probablement 750 g, à confirmer).
- Herbes de Provence en kg mais « En surgelé » dans Haricots blancs mijotés : vérifier le produit.

## 5. « Nb de recettes » et « Utilisé dans »

Aucune erreur : pour les 175 entrées, le nombre et la liste (titres B7) correspondent au recalcul depuis les recettes ; aucun titre inconnu ni doublon. Le champ `recettes` du JSON est recalculé.

## 6. Lignes qui ne sont pas des aliments

Référentiel : aucune (pas d'Eau, de Sel ni de consigne). Lignes de la zone ingrédients des recettes :

| Recette | Ligne | Contenu |
|---|---|---|
| Burritos végétariens | 28 | PREPARATION 1. Préparer le tofu   Égoutter le tofu et le sécher avec du papier a… |
| Burritos végétariens | 29 | DÉRIVATION VSG — pour l'étape 5, assembler les burritos VSG EN PREMIER : poêle (… |
| Burritos végétariens | 30 | Conseils  * Pour des burritos bien garnis, prévoir 12 tortillas et un peu plus … |
| Gratin végan pommes de terre, poireaux, protéines de soja | 15 | Béchamel végane à l'huile d'olive : |
| Nouilles sautées aux légumes | 10 | Pour la sauce : |
| Nouilles sautées aux légumes | 23 | Garniture : |
| Rouleaux de printemps | 18 | Pour la sauce : |
| Tofu fumé grillé et potatoes | 20 | PREPARATION : |
| Tofu fumé grillé et potatoes | 21 | Potatoes au four Disposer les potatoes dans les plats à four Mettre un filet d’h… |

Eau : absente de la colonne C ; seulement citée dans les précisions/phases (ex. Frittata, Tortilla : eau de la pâte VSG). Sel et poivre : uniquement en courses permanentes.

## 7. Fournisseurs

Téléphones de particuliers remplacés par "" (Mme Ledru). Lignes « # » (mode d'emploi) non reprises.

| Nom | Email commande | Téléphone WhatsApp | Note |
|---|---|---|---|
| Drive - Hyper U |  |  | Commande passée par nous sur le drive Hyper U. Bouton 5 du fichier semaine : liste PDF à cocher. Pas d'email. |
| Mme Ledru |  |  | Commande par SMS / WhatsApp (bouton 6). |
| Cadencier - Hyper U | hyperu.ecommoy.services@cooperative-u.fr |  | Bon de commande PDF du magasin : bouton 7 le remplit, bouton 7b prépare le mail (brouillon Gmail à relire, PDF joint). |
| Promocash |  |  |  |
| Biocoop |  |  |  |

Tous les fournisseurs cités dans le référentiel existent dans ce tableau.

## 8. Courses permanentes

| Article | Qté fixe | Unité | Fournisseur | Par repas de | Qté / personne |
|---|---|---|---|---|---|
| Sel fin |  | kg | Promocash | Tous repas | 0,001 |
| Poivre noir |  | kg | Promocash | Tous repas | 0,0001 |

Sel fin et Poivre noir ne sont ni au référentiel ni dans les recettes (gérés à part, 1 g et 0,1 g par personne).

## Annexe — points VSG bloquants relevés

- **Béchamel** : BLOQUANT : aucun remplaçant VSG dans Lasagnes végétariennes d'été (fiche sans phases ni dérivation VSG).
- **Farine de blé** : BLOQUANT : aucun remplaçant dans Gratin végan pommes de terre, poireaux, protéines de soja (recette « Vegan » servie à tous, roux à la farine de blé). Piste : la Farine de riz sert déjà au roux de Lasagnes d'aubergines et Velouté de champignons végan.
- **Œufs** : Remplaçant VSG : Remplaçant variable selon la recette : Tofu soyeux (Flan de semoule et courgettes, Flan de semoule et potimarron, Gratin de sarrasin aux poireaux), Farine de pois chiche + eau (Frittata de haricots verts, Tortilla de pommes de terre), Tofu fumé (Velouté de courgettes), Pois chiches en conserve (Salade complète de printemps) ; supprimés sans remplaçant (Gaspacho, Lasagnes aux épinards et à la ricotta, Pâtes gratinées aux légumes du soleil) ; AUCUNE dérivation VSG dans Riz cantonnais (bloquant pour les VSG).
- **Sauce soja** : Aucun remplaçant VSG dans Nouilles sautées aux légumes, Rouleaux de printemps, Riz cantonnais. Piste : Tamari (déjà au référentiel ; Houmous indique « Tamari — ou sauce soja »).
