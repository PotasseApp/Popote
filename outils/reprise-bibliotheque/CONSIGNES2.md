# Compléter les recettes bloquées (10/12/2026)

Décision de l'utilisateur (Joseph, responsable du projet) :
1. Un ingrédient cité dans les étapes mais absent de la liste → **l'ajouter à la liste**.
2. Une recette sans étapes (ou avec des étapes vides) → **écrire les étapes**, simplement, toutes les étapes,
   sans oublier aucun ingrédient de la liste. **N'invente rien : prends des exemples** (recettes publiées sur
   le web pour le même plat, et les autres recettes de la bibliothèque).
3. Le bouillon sans gluten est acheté d'office : ne plus jamais signaler « bouillon à acheter sans gluten ».

## Fichiers

- Sortie à corriger : `/home/claude/biblio/sortie/<slug>.json` (format décrit dans `/home/claude/biblio/CONSIGNES.md`,
  lis-le). `ing` = [nom, quantité POUR 1 PERSONNE, unité g/ml/pièce, base T/S/G, allergènes, précision].
- Source d'origine : `/home/claude/biblio/recettes/<slug>.json` (champ `brut` = l'onglet Google Sheets, champ `gid`).
- Référentiel : `/home/claude/biblio/sortie_referentiel/ingredients.json` (noms canoniques). Toutes les recettes
  de la bibliothèque : `/home/claude/biblio/sortie/*.json` (pour trouver des exemples de quantités).

## Quantités des ingrédients ajoutés (« prends des exemples »)

- D'abord : la quantité par personne du même ingrédient dans les autres recettes de la bibliothèque
  (prends la valeur la plus courante pour un plat comparable). Écris d'où elle vient dans la précision ou dans
  `problemes` (« corrigé : ajouté, 0,1 g par personne comme dans Lasagnes aux épinards »).
- Sinon : une recette publiée sur le web (WebSearch puis WebFetch), ramenée à 1 personne. Cite le site.
- Nom canonique du référentiel si l'ingrédient y est (ex. « Muscade moulue », « Thym », « Citrons jaunes »).
  S'il n'y est pas, crée le nom le plus simple et liste-le dans ton rapport final (« nouveaux ingrédients »).
- Base T/S/G et allergènes selon CONSIGNES.md (la version VSG reste sans gluten, lait, œufs, poisson).

## Étapes écrites

- 4 à 10 étapes courtes, dans l'ordre réel de cuisine, pour une cuisine collective (gastros, four, grande marmite).
- Chaque ingrédient de la liste apparaît dans au moins une étape ; aucune étape n'utilise un ingrédient absent.
- Si la recette a des lignes VSG (base G), ajoute une étape « DÉRIVATION VSG — … » sur le modèle des autres
  recettes (préparer la part VSG à part, ustensiles dédiés, bac étiqueté).
- Températures et temps : ceux des recettes d'exemple. Cite la source dans `problemes` (« corrigé : étapes
  écrites d'après <site> et <recette de la bibliothèque> »).

## Après correction

- Retire de `problemes` les « bloquant » résolus et toute mention « bouillon … sans gluten ».
  Garde les autres « à vérifier ». Ajoute une entrée « corrigé » par changement.
- Recalcule `allergenes_standard` / `allergenes_vsg`. `valide` = true s'il ne reste aucun bloquant.
- JSON valide (vérifie avec python3).

## Reporter dans le Google Sheets (même travail, dans la vraie bibliothèque)

Classeur `1EgjFFZ3gwNX6BU_CElt7qcIijk2V051ckOEuCBMDFJg`. Charge les outils avec ToolSearch :
`select:mcp__Google_Sheets__get_spreadsheet,mcp__Google_Sheets__update_values,mcp__Google_Sheets__update_spreadsheet`.
L'onglet de la recette = son `gid` (sheetId) dans `/home/claude/biblio/recettes/<slug>.json`.

Pour chaque recette, **relis d'abord l'onglet** (get_spreadsheet, includeGridData, fields
`sheets.properties.title,sheets.data.rowData.values.userEnteredValue`, range = `'<titre de l'onglet>'!A1:J60`).
- Ingrédients ajoutés : insère des lignes (insertDimension, inheritFromBefore true) juste après la dernière ligne
  d'ingrédient (avant les lignes vides qui précèdent « PHASES DE PREPARATION »), puis écris B = portion au format
  du Sheets (g par personne pour kg ; **cl** par personne pour L ; nombre pour pièces), C = nom, D = formule comme
  les lignes voisines (`=($B<n>/1000)*$F$3` pour kg, `=($B<n>/100)*$F$3` pour L, `=$B<n>*$F$3` pour pièces),
  E = unité (kg / L / pièces), F = précision. Attention : insérer des lignes décale le tableau des allergènes
  (colonnes H-I) : vérifie après coup qu'il est intact, ou insère avec insertRange limité aux colonnes B-F
  (shiftDimension ROWS) pour ne pas le déplacer.
- Étapes : sous « PHASES DE PREPARATION », écris dans les lignes numérotées vides (B = « 1. », C = texte) en suivant
  le format des autres onglets ; s'il n'y a pas assez de lignes avant « RESTE(S) À PASSER », insère-en.
- Tableau allergènes (H10:I23, OUI/NON, noms du Sheets : Poisson, Arachide, Fruits à coques) : mets à jour si
  un ingrédient ajouté en apporte un.
- N'écris jamais par-dessus une cellule non vide, sauf une phase vide. Ne touche à aucun autre onglet.
- Relis l'onglet à la fin pour vérifier.

Rapport final (15 lignes max) : par recette, ce qui a été ajouté (ingrédients + quantités + source des exemples),
étapes écrites (source), validée ou non, et la liste des **nouveaux ingrédients** créés.
