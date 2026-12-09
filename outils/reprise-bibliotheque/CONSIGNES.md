# Reprise de la Bibliothèque de recettes (Google Sheets) vers Popote

Source unique : la « Bibliothèque de recettes » du centre, déjà extraite.
- `/home/claude/biblio/recettes/<slug>.json` : une recette par fichier.
  Champs pré-extraits : `titre` (cellule B7), `type` (I2), `regime` (I3), `origine` (I4), `repas_estimes` (F3),
  `ingredients` (ligne, portion, nom, quantite, unite, precision), `allergenes` (tableau OUI/NON de la fiche),
  `phases`, `notes`, `reste`, `retour`.
  **`brut` contient toutes les lignes de l'onglet** : c'est la vérité. L'extraction automatique a pu rater des
  choses : phases dans une autre colonne, phases non numérotées, ingrédients après « PHASES », sections
  « Pour la sauce : »… Relis toujours `brut` en entier.
- `/home/claude/biblio/referentiels.json` : référentiel ingrédients (en-tête ligne 5), fournisseurs, courses
  permanentes, index, alias.

Le Sheets est en français. Tout ce que tu écris est en français.

## Ce qu'il faut produire pour chaque recette

Fichier `/home/claude/biblio/sortie/<slug>.json` (même slug que l'entrée) :

```json
{
  "slug": "chili-sin-carne-riz",
  "titre": "Chili sin Carne, riz",
  "onglet": "...", "gid": 123,
  "type": "Plat",                     // "Entrée" | "Plat" | "Repas complet"
  "regime": "Vegan",                  // "Vegan" | "Végétarien"
  "origine": "Amériques",
  "ing": [
    ["Oignons", 15, "g", "T", "", ""],
    ["Céleri branche", 20, "g", "T", "Céleri", ""],
    ["Piment de Cayenne", 0.2, "g", "T", "", "À ajouter modérément, en goûtant"]
  ],
  "phases": ["...", "..."],
  "conseils": ["texte des recommandations particulières, s'il y en a"],
  "allergenes_standard": ["Soja", "Céleri"],
  "allergenes_vsg": ["Soja", "Céleri"],
  "allergenes_fiche_sheets": {"Gluten": "NON", "...": "..."},
  "valide": true,
  "problemes": [
    {"gravite": "corrigé", "texte": "Quantité D17 = 4,0 kg alors que 80 g × 50 = 4 kg : cohérent."},
    {"gravite": "bloquant", "texte": "..."},
    {"gravite": "à vérifier", "texte": "..."}
  ]
}
```

`ing` : `[nom canonique, quantité POUR 1 PERSONNE, unité, base, allergènes, précision]`
- unité : `"g"` (si le Sheets dit kg), `"ml"` (si L ou cl), `"pièce"` (pièces, unités, gousses comptées…).
  La colonne « Portion » du Sheets est déjà par personne en g / ml / pièce. La colonne « Quantité » est le
  total pour `repas_estimes` personnes en kg / L. **Vérifie portion × repas_estimes ≈ quantité** (arrondi
  à 0,1 près). Si la quantité vaut 0 ou est vide, c'est une formule cassée : la portion fait foi, note-le
  en « corrigé ». Si les deux sont non nuls et incohérents, juge selon la vraisemblance culinaire
  (collectivité, adultes) et note-le en « à vérifier » (ou « bloquant » si on ne peut pas trancher).
- base : `"T"` = servi à tout le monde ; `"S"` = standard seulement (les végétariens non VSG : ingrédient
  animal ou avec gluten, sans équivalent chez les VSG) ; `"G"` = VSG seulement (Vegan Sans Gluten : produit
  de remplacement, ex. « Pour les vegan Sans Gluten »). Une recette Vegan et sans gluten est tout en `T`.
  Un ingrédient avec gluten ou d'origine animale ne peut **jamais** être `T`. S'il n'a pas de remplaçant
  `G` alors que le plat en a besoin, c'est un problème (« bloquant » si les VSG n'ont plus de plat
  cohérent, « à vérifier » sinon).
- allergènes : noms exacts parmi les 14 de l'appli, séparés par « , » :
  Gluten, Crustacés, Œufs, Poissons, Arachides, Soja, Lait, Fruits à coque, Céleri, Moutarde, Sésame,
  Sulfites, Lupin, Mollusques. (Le Sheets écrit « Poisson », « Arachide », « Fruits à coques » : convertis.)
  Pense aux allergènes **cachés** des produits industriels courants en France : bouillon / fond de légumes
  (Céleri, souvent Gluten), sauce soja (Soja + Gluten, sauf tamari sans gluten), pâte de curry (souvent
  Crustacés/Poissons : à signaler), tahini (Sésame), moutarde, vinaigre et vin (Sulfites), tomates séchées,
  fruits secs sulfités (abricots secs, raisins secs : Sulfites), pâtes / semoule / boulgour / chapelure /
  tortillas / pain pita / nouilles de blé (Gluten, parfois Œufs), fromages (Lait), pesto (Lait, Fruits à
  coque), mayonnaise (Œufs, Moutarde), protéines de soja / tofu (Soja), épeautre / orge / seigle / avoine
  (Gluten), lupin, Worcestershire (Poissons)… Quand c'est incertain, mets l'allergène et ajoute un
  « à vérifier » (une fausse alerte est sans danger, un oubli non).
- `allergenes_standard` = union des lignes T + S ; `allergenes_vsg` = union des lignes T + G.
  Compare avec le tableau OUI/NON du Sheets et **liste chaque écart** (en « corrigé » si tu es sûr,
  « à vérifier » sinon). La version VSG ne doit contenir ni Gluten, ni Lait, ni Œufs, ni Poissons, ni
  Crustacés, ni Mollusques : sinon « bloquant ».
- nom canonique : le nom exact du référentiel ingrédients (colonne B dès la ligne 6). S'il n'y est pas,
  cherche un synonyme évident (pluriel, accent, « Pomme de terre » → « Pommes de terre ») et note-le ; s'il
  n'existe vraiment pas, garde le nom du Sheets et note « à vérifier : absent du référentiel ».
- L'eau, le sel et le poivre restent comme dans le Sheets (ne pas inventer ni supprimer).

## Vérifications obligatoires (TOUT, ligne par ligne)

1. Chaque ligne d'ingrédient de `brut` est reprise, aucune n'est inventée.
2. Portions vraisemblables pour une collectivité (ex. 300 g de pâtes crues par personne = erreur ;
   0,1 g de muscade = normal). Signale toute portion suspecte.
3. Chaque ingrédient cité dans les phases est dans la liste, et inversement chaque ingrédient de la liste
   sert dans une phase (ex. « fromage râpé » cité en phase mais absent de la liste = « bloquant »).
4. Les phases sont complètes, dans l'ordre, sans texte coupé ; garde la phase « DÉRIVATION VSG » telle
   quelle (c'est une vraie consigne de cuisine). Corrige seulement les fautes de frappe évidentes, n'invente
   aucune étape. Pas de phases du tout = « bloquant ».
5. Type et régime cohérents avec les ingrédients (« Vegan » mais avec feta = problème). Régime
   « À vérifier » ou mixte = choisis d'après les ingrédients et note-le.
6. Titre : garde la cellule B7 (le nom d'onglet est tronqué).
7. `valide` = true seulement s'il ne reste **aucun** problème « bloquant ». Les « à vérifier » n'empêchent
   pas la validation mais doivent être listés.

Règles :
- Ne corrige que ce qui est sûr ; ne devine jamais une quantité manquante (→ « bloquant »).
- N'invente rien. Chaque correction est tracée dans `problemes` avec la ligne du Sheets.
- Ne modifie aucun fichier hors de `/home/claude/biblio/sortie/`. Pas de réseau.
- À la fin, réponds en 10 lignes maximum : nombre de recettes traitées, validées, bloquantes (avec titre
  et raison en une ligne).

## Règles d'harmonisation décidées après le premier passage (s'appliquent à TOUTES les recettes)

- Colonne Portion des lignes en L : elle est en **cl** (portion × repas_estimes / 100 = quantité en L). En ml : × 10.
- Lignes de section (« Pour la sauce : », « Garniture : ») et lignes de texte égarées dans la colonne C
  (ex. une DÉRIVATION VSG) ne sont pas des ingrédients : la dérivation va dans `phases`, à sa place.
- Bouillon de légumes en cube / poudre : allergène **Céleri** seulement, base T, et un « à vérifier » :
  « acheter un bouillon étiqueté sans gluten (VSG) ». Ce n'est pas bloquant à lui seul.
- Sauce soja (hors tamari sans gluten) : Soja + Gluten, base S ; sans remplaçant G → « à vérifier »
  (ajouter du tamari pour les VSG), bloquant seulement si le plat VSG n'a plus de sens sans elle.
- Pâte de curry du commerce : signaler Crustacés/Poissons possibles en « à vérifier » (acheter une pâte
  étiquetée vegan) ; bloquant seulement si la fiche elle-même dit qu'elle en contient.
