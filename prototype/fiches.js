/* Popote — fiches recettes reprises de la « Bibliothèque de recettes » du centre (Google Sheets),
 * le 09/12/2026, puis vérifiées ligne par ligne. Fichier généré : ne pas modifier à la main.
 *
 * Une fiche par recette (clé = titre, cellule B7 de l'onglet) :
 *   type      : 'Entrée' | 'Plat' | 'Repas complet'
 *   regime    : 'Vegan' | 'Végétarien'
 *   valide    : true = vérifiée sans point bloquant ; false = brouillon
 *   ing       : [nom, quantité POUR 1 PERSONNE, unité ('g' | 'ml' | 'pièce'), base, allergènes, précision]
 *               base : 'T' = tous, 'S' = standard seulement, 'G' = VSG seulement
 *   phases    : étapes de préparation, dans l'ordre
 *   problemes : [gravité ('bloquant' | 'à vérifier'), texte] relevés à la vérification
 *   source    : onglet et gid d'origine dans la bibliothèque
 */
window.POPOTE_FICHES = {
 "Brunch": {
  "type": "Repas complet",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Farine de blé",
    85,
    "g",
    "S",
    "Gluten",
    "Pancakes (T55)"
   ],
   [
    "Œufs",
    0.7,
    "pièce",
    "S",
    "Œufs",
    "Pancakes"
   ],
   [
    "Lait",
    65,
    "ml",
    "S",
    "Lait",
    "Pancakes"
   ],
   [
    "Sucre",
    7,
    "g",
    "S",
    "",
    "Pancakes"
   ],
   [
    "Huile de tournesol",
    7,
    "ml",
    "S",
    "",
    "Pancakes (« beurre fondu / huile »)"
   ],
   [
    "Levure chimique",
    2,
    "g",
    "S",
    "",
    "Pancakes"
   ],
   [
    "Sel fin",
    0.5,
    "g",
    "S",
    "",
    "Pancakes"
   ],
   [
    "Farine de riz",
    25,
    "g",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Farine de sarrasin",
    15,
    "g",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Fécule de maïs",
    5,
    "g",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Graines de lin moulues",
    5.6,
    "g",
    "G",
    "",
    "Remplace les œufs (pâte VSG) : 1 œuf = 7 g de lin moulu + 45 ml d'eau chaude (Loving It Vegan) ; délayer dans 36 ml d'eau chaude par personne"
   ],
   [
    "Lait de soja",
    65,
    "ml",
    "G",
    "Soja",
    "Remplace le lait (pâte VSG), volume pour volume (Loving It Vegan)"
   ],
   [
    "Sucre",
    7,
    "g",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Huile de tournesol",
    7,
    "ml",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Levure chimique",
    2,
    "g",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Sel fin",
    1,
    "g",
    "G",
    "",
    "Pancakes sans gluten"
   ],
   [
    "Pâte à tartiner noisette-cacao",
    16.7,
    "g",
    "S",
    "Lait, Fruits à coque, Soja",
    "Nutella : 1 pot de 1 kg pour 60"
   ],
   [
    "Noix de coco râpée",
    3.3,
    "g",
    "T",
    "",
    "200 pour 60"
   ],
   [
    "Compote de fruits en morceaux",
    33.3,
    "g",
    "T",
    "",
    "2,0 pour 60"
   ],
   [
    "Fromage frais",
    20,
    "g",
    "S",
    "Lait",
    "1,2 pour 60"
   ],
   [
    "Ratatouille",
    38.3,
    "g",
    "T",
    "",
    "2,3 pour 60"
   ],
   [
    "Œufs",
    0.42,
    "pièce",
    "S",
    "Œufs",
    "Œufs brouillés : 25 pour 60"
   ],
   [
    "Fromage râpé",
    11.7,
    "g",
    "S",
    "Lait",
    "700 pour 60"
   ],
   [
    "Crème fraîche épaisse",
    8.3,
    "g",
    "S",
    "Lait",
    "0,5 pour 60"
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — pâte VSG EN PREMIER, avant d'ouvrir la farine de blé : cul-de-poule, fouet, louche et poêle (ou plancha) dédiés, lavés juste avant. Mélanger les graines de lin moulues avec l'eau chaude (3,6 cl par personne) et laisser épaissir 1 minute. Mélanger la farine de riz, la farine de sarrasin, la fécule de maïs, le sucre, la levure chimique et le sel ; ajouter le lait de soja, le lin et l'huile de tournesol ; fouetter jusqu'à une pâte épaisse sans grumeaux. Cuire comme en phase 3 dans la poêle dédiée. Garnitures VSG : compote de fruits en morceaux, noix de coco râpée, ratatouille (jamais pâte à tartiner, fromage frais, œufs, fromage râpé ni crème). Bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche.",
   "Pâte classique : mélanger la farine de blé, le sucre, la levure chimique et le sel. Ajouter les œufs battus, le lait et l'huile de tournesol ; fouetter jusqu'à une pâte épaisse et lisse.",
   "Cuire les pancakes sur une plancha ou une poêle chaude légèrement huilée (huile de tournesol) : une petite louche de pâte par pancake. Retourner quand des bulles se forment et que les bords sont secs, puis dorer l'autre face. Réserver au chaud, couverts, à l'étuve.",
   "Réchauffer la ratatouille dans un gastro couvert au four.",
   "Œufs brouillés : battre les œufs avec la crème fraîche. Les verser dans une sauteuse antiadhésive à feu doux et remuer sans cesse en raclant le fond. À mi-cuisson, ajouter le fromage râpé et continuer jusqu'à une texture crémeuse. Saler et poivrer en fin de cuisson.",
   "Mettre les garnitures en bols pour le service : pâte à tartiner noisette-cacao, noix de coco râpée, compote de fruits en morceaux, fromage frais."
  ],
  "conseils": [
   "Pancakes (pâte classique et pâte sans gluten), garnitures sucrées, fromage frais, ratatouille, œufs brouillés."
  ],
  "problemes": [
   [
    "à vérifier",
    "Le menu calcule les deux pâtes à pancakes pour 60 personnes ; ici la pâte sans gluten est comptée par personne VSG seulement. Levure 129 g et sel 51 g dans le menu (2 g et 1 g par personne)."
   ],
   [
    "à vérifier",
    "Ratatouille : préparée maison (voir la recette Ratatouille) ou restes ? Huile retenue au lieu du beurre fondu."
   ],
   [
    "à vérifier",
    "Graines de lin moulues : absent du référentiel (nouvel ingrédient). Eau chaude du lin (36 ml/pers.) indiquée en précision, pas en ligne."
   ],
   [
    "à vérifier",
    "Note en H25 du Sheets (« Phases à écrire ; pâte sans gluten à rendre vegan ») désormais obsolète : non effacée (cellule non vide)."
   ]
  ],
  "source": {
   "onglet": "Brunch",
   "gid": 457500965
  }
 },
 "Burger végétarien et Frites": {
  "type": "Repas complet",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Tomates",
    35,
    "g",
    "T",
    ""
   ],
   [
    "Steaks végétaux (veggie burger)",
    1,
    "pièce",
    "S",
    "Gluten, Soja, Céleri, Moutarde"
   ],
   [
    "Galette végétale vegan sans gluten",
    1,
    "pièce",
    "G",
    "Soja",
    "Version VSG — remplace le veggie burger (étiquette vegan + sans gluten exigée)"
   ],
   [
    "Frites surgelées",
    200,
    "g",
    "T",
    "",
    "Cuisson au four"
   ],
   [
    "Ketchup",
    10,
    "g",
    "T",
    "Sulfites"
   ],
   [
    "Mayonnaise",
    10,
    "g",
    "S",
    "Œufs, Moutarde, Sulfites"
   ],
   [
    "Mayonnaise vegan",
    10,
    "g",
    "G",
    "Soja, Moutarde, Sulfites",
    "Version VSG — sans œuf ; étiquette « sans gluten » vérifiée"
   ],
   [
    "Fromage en tranches (burger)",
    1,
    "pièce",
    "S",
    "Lait"
   ],
   [
    "Pains burger",
    1,
    "pièce",
    "S",
    "Gluten, Œufs, Lait, Soja, Sésame"
   ],
   [
    "Pains burger sans gluten",
    1,
    "pièce",
    "G",
    ""
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — à faire EN PREMIER, avant d'ouvrir les pains à gluten : plan de travail lavé, plaque de cuisson propre réservée aux VSG. Toaster les pains burger sans gluten seuls, puis cuire les galettes vegan sans gluten sur cette même plaque, à part des veggie burgers. Monter les burgers VSG : pain sans gluten + galette VSG + tomate + ketchup + mayonnaise vegan, SANS fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, préparer les burgers standard. Les frites (étiquette « sans gluten » vérifiée) sont cuites au four, sur des plaques sans pain.",
   "Toaster les pains burger au four. Cuire les steaks. Couper les tomates en rondelles.",
   "Cuire les frites au four selon les instructions indiquées sur le sachet",
   "Monter les burgers au dernier moment pour éviter le ramollissement.",
   "Conserver salade/tomate séparées si service long. Laisser Ketchup / Mayo à disposition."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Steaks végétaux (C11) : composition selon le produit ; mis Gluten, Soja, Céleri, Moutarde par précaution (Œufs/Lait possibles, déjà déclarés). Céleri absent du tableau du Sheets."
   ],
   [
    "à vérifier",
    "Pains burger (C18) : Sésame (graines) et Soja possibles ; mis par précaution, Sésame absent du tableau du Sheets."
   ],
   [
    "à vérifier",
    "Ketchup (C14), mayonnaise (C15) et mayonnaise vegan (C16) : vinaigre → Sulfites possibles ; absent du tableau du Sheets."
   ],
   [
    "à vérifier",
    "Pains burger sans gluten (C19) : beaucoup contiennent des œufs ou du lait ; choisir une référence vegan sans gluten (vérifier aussi Soja, Sésame, Lupin)."
   ],
   [
    "à vérifier",
    "Galette VSG (C12) et mayonnaise vegan (C16) : Soja/Moutarde mis par précaution, à confirmer sur l'étiquette."
   ],
   [
    "à vérifier",
    "Phase 5 cite « salade » : absente de la liste (C10-C19) et absente du montage VSG de la phase 1. Ajouter Salade verte avec une quantité, ou retirer le mot."
   ],
   [
    "à vérifier",
    "Fromage en tranches (C17) : listé mais aucune phase standard ne dit de le mettre dans le burger (seule la phase 1 dit « SANS fromage » pour les VSG)."
   ],
   [
    "à vérifier",
    "Origine vide (I4)."
   ]
  ],
  "source": {
   "onglet": "Burger végétarien Frites",
   "gid": 332123409
  }
 },
 "Burritos végétariens": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Salade verte",
    0.08,
    "pièce",
    "T",
    "",
    "Accompagnement"
   ],
   [
    "Tortillas",
    1,
    "pièce",
    "S",
    "Gluten"
   ],
   [
    "Tortillas sans gluten",
    1,
    "pièce",
    "G",
    ""
   ],
   [
    "Tofu nature",
    50,
    "g",
    "T",
    "Soja"
   ],
   [
    "Riz",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Haricots noirs",
    45,
    "g",
    "T",
    ""
   ],
   [
    "Mozzarella",
    30,
    "g",
    "S",
    "Lait"
   ],
   [
    "Avocats",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Tomates",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Oignons rouges",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Coriandre fraîche",
    0.1,
    "pièce",
    "T",
    ""
   ],
   [
    "Piments verts",
    3,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Concentré de tomate",
    7,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    12,
    "ml",
    "T",
    ""
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Paprika",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Origan",
    0.4,
    "g",
    "T",
    ""
   ],
   [
    "Jus de citron vert",
    5,
    "ml",
    "T",
    "Sulfites",
    "Guacamole (phase 3)"
   ],
   [
    "Piment de Cayenne",
    0.2,
    "g",
    "T",
    "",
    "Tofu (phase 1) — à ajouter modérément, en goûtant"
   ]
  ],
  "phases": [
   "Préparer le tofu : égoutter le tofu et le sécher avec du papier absorbant. L’émietter ou le couper en petits dés. Le mélanger avec le paprika, le cumin, le poivre noir, le sel et le piment de Cayenne. Faire chauffer l’huile dans une grande poêle. Faire dorer le tofu pendant 15 à 20 minutes, en plusieurs fois si nécessaire, jusqu’à ce qu’il soit bien coloré. Ajouter le jus de citron à la fin, si souhaité.",
   "Préparer le riz rouge : mixer les tomates avec le demi-oignon, l’ail et un peu d’eau. Faire revenir le riz cru dans l’huile pendant 3 à 4 minutes, en remuant. Ajouter la sauce tomate et laisser cuire 3 minutes. Verser le bouillon ou l’eau, saler, couvrir et cuire à feu doux pendant 15 à 20 minutes, jusqu’à ce que le riz soit tendre. Laisser reposer 5 minutes.",
   "Préparer le guacamole : écraser les avocats à la fourchette en gardant quelques morceaux. Ajouter le jus de citron vert, la coriandre hachée, les tomates en dés et l’oignon. Saler, mélanger délicatement et rectifier l’assaisonnement.",
   "Réchauffer les haricots frits : faire chauffer les haricots à feu doux en remuant régulièrement pour éviter qu’ils n’attachent. S’ils sont trop épais, ajouter un peu d’eau jusqu’à obtenir une texture crémeuse, facile à étaler.",
   "Assembler les burritos : réchauffer les tortillas quelques secondes de chaque côté pour les assouplir. Étaler une couche de haricots frits, puis ajouter le riz rouge et le tofu épicé. Terminer par le guacamole. Rabattre les côtés, rouler fermement et faire dorer le burrito dans une poêle chaude, fermeture vers le bas, pendant 1 à 2 minutes de chaque côté.",
   "DÉRIVATION VSG — pour l'étape 5, assembler les burritos VSG EN PREMIER : poêle (ou plaque) lavée et réservée aux VSG. Réchauffer d'abord les tortillas sans gluten, jamais après une tortilla de blé dans la même poêle. Garnir haricots + riz + tofu + guacamole, SANS mozzarella, dorer dans la poêle dédiée. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ensuite seulement, assembler les burritos standard et y ajouter la mozzarella."
  ],
  "conseils": [
   "Pour des burritos bien garnis, prévoir 12 tortillas et un peu plus de haricots si les convives ont bon appétit.",
   "Pour le riz, commencer avec environ 4½ tasses de liquide, puis en ajouter si nécessaire selon le type de riz.",
   "Le contraste est délicieux : tofu doré et légèrement épicé, haricots crémeux et guacamole frais au citron vert."
  ],
  "problemes": [
   [
    "à vérifier",
    "Ingrédients de la liste non cités dans les phases : Salade verte (ligne 10, accompagnement), Piments verts (ligne 21), Concentré de tomate (ligne 23), Origan (ligne 27)."
   ],
   [
    "à vérifier",
    "Phases 1-5 (ligne 28) issues d'une recette familiale : « le demi-oignon », « 12 tortillas », « 4½ tasses de liquide » (conseils) ne correspondent pas à une production pour 50. « Bouillon ou eau » : bouillon absent de la liste, l'eau suffit."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4), laissée vide."
   ],
   [
    "à vérifier",
    "Jus de citron vert (C28) : nouvel ingrédient, absent du référentiel. Sulfites mis par prudence (jus en bouteille souvent conservé au disulfite, comme « Jus de citron » au référentiel) ; pas de sulfites si citrons verts pressés."
   ]
  ],
  "source": {
   "onglet": "Burritos végétariens",
   "gid": 11499283
  }
 },
 "Cake méditerranéen poivron-tomate": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Poivrons verts",
    35,
    "g",
    "T",
    "",
    "Poêlés, égouttés, refroidis"
   ],
   [
    "Tofu soyeux",
    50,
    "g",
    "T",
    "Soja",
    "Mixé lisse, remplace l'oeuf"
   ],
   [
    "Farine de riz",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Fécule de maïs",
    10,
    "g",
    "T",
    "",
    "Pour le Moelleux"
   ],
   [
    "Farine de sarrasin",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Origan",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Basilic",
    0.13,
    "pièce",
    "T",
    "",
    "Botte"
   ],
   [
    "Tomates séchées",
    20,
    "g",
    "T",
    "Sulfites",
    "Emincées"
   ],
   [
    "Levure chimique",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    ""
   ],
   [
    "Lait de soja",
    30,
    "ml",
    "T",
    "Soja"
   ]
  ],
  "phases": [
   "Poivrons émincés et poêlés 10 min à l'huile, sel",
   "Mixer tofu soyeux + lait + huile jusqu'à ce que la texture soit lisse.",
   "Mélanger les poudres à sec (farines + fécule + levure + sel + origan).",
   "Réunir, incorporer poivrons froids + tomates + basilic.",
   "Cuire à 180 °C, 35–40 min. La lame doit ressortir sèche au centre."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 18 : levure chimique 0,5 g/pers (25 g pour 2,75 kg de farines + fécule) paraît faible pour un cake ; vérifier aussi qu'elle est étiquetée sans gluten (certaines contiennent de l'amidon de blé)."
   ],
   [
    "à vérifier",
    "Lignes 12-14 : farine de riz, fécule et farine de sarrasin doivent porter la mention « sans gluten » (contamination croisée), la recette étant servie à tous, VSG compris."
   ]
  ],
  "source": {
   "onglet": "Cake au poivron vert et tomat",
   "gid": 1819623492
  }
 },
 "Cake printanier petits pois-menthe": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Petits pois",
    30,
    "g",
    "T",
    "",
    "Surgelés, en écrasé 1/3 et à mélanger avec la pâte"
   ],
   [
    "Tofu soyeux",
    40,
    "g",
    "T",
    "Soja",
    "Mixé lisse, remplace l'œuf"
   ],
   [
    "Fécule de maïs",
    8,
    "g",
    "T",
    "",
    "Pour le moelleux"
   ],
   [
    "Farine de riz",
    16,
    "g",
    "T",
    "",
    "Mélanger les 2 farines"
   ],
   [
    "Farine de sarrasin",
    12,
    "g",
    "T",
    ""
   ],
   [
    "Menthe",
    0.05,
    "pièce",
    "T",
    ""
   ],
   [
    "Basilic",
    0.1,
    "pièce",
    "T",
    ""
   ],
   [
    "Feta",
    30,
    "g",
    "S",
    "Lait",
    "PAS POUR LA VERSION VEGAN"
   ],
   [
    "Levure chimique",
    1,
    "g",
    "T",
    "",
    "1/8 sachet par personne"
   ],
   [
    "Huile d'olive",
    12,
    "ml",
    "T",
    ""
   ],
   [
    "Lait de soja",
    18,
    "ml",
    "T",
    "Soja"
   ]
  ],
  "phases": [
   "Préchauffer le four à 180°.",
   "Petits pois décongelés en enceinte froide (0–3 °C, la veille), bien égouttés. Écraser 1/3.",
   "Mixer tofu soyeux + lait + huile → lisse.",
   "Mélanger les poudres à sec à part. Réunir, incorporer petits pois, herbes, poivre. Attention : la feta est salée",
   "DÉRIVATION VSG — AVANT d'ajouter la feta : prélever la part de pâte des VSG et la verser dans un moule chemisé dédié. Pâte sans blé : farines de riz et de sarrasin uniquement (mention « sans gluten » vérifiée sur la farine de sarrasin et la levure). Saler un peu plus cette part (pas de feta). Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, ajouter la feta au reste de la pâte.",
   "Cuire à 180 °C, 35–40 min. La lame doit ressortir sèche au centre."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Lignes 14 et 18 Farine de sarrasin et levure chimique servies aux VSG : risque de gluten (contamination / amidon de blé). La phase 5 impose la mention « sans gluten » : à contrôler à chaque achat."
   ],
   [
    "à vérifier",
    "Sel / poivre cités dans les phases mais absents de la liste : laissés tels quels (non ajoutés)."
   ]
  ],
  "source": {
   "onglet": "Cake aux petits pois, feta & ",
   "gid": 1246618778
  }
 },
 "Râpée de carottes, orange-cumin": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Carottes",
    95,
    "g",
    "T",
    "",
    "À râper au robot, grille moyenne"
   ],
   [
    "Échalotes",
    5,
    "g",
    "T",
    "",
    "Hachées menu"
   ],
   [
    "Raisins secs",
    5,
    "g",
    "T",
    "Sulfites",
    "Réhydratés 10 minutes dans l'eau tiède"
   ],
   [
    "Ciboulette",
    0.06,
    "pièce",
    "T",
    "",
    "Lavé, effeuillé et haché"
   ],
   [
    "Graines de courge",
    5,
    "g",
    "T",
    "",
    "Mettre dans une boîte hermétique"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    ""
   ],
   [
    "Jus d'orange",
    25,
    "ml",
    "T",
    ""
   ],
   [
    "Moutarde",
    2,
    "g",
    "T",
    "Moutarde, Sulfites",
    "1/2 c. à café par personne"
   ],
   [
    "Cumin",
    0.5,
    "g",
    "T",
    "",
    "≈ 1/4 c. à café par personne"
   ],
   [
    "Vinaigre de cidre",
    3,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Oranges",
    0.125,
    "pièce",
    "T",
    "",
    "Zeste (phase 3) — ½ orange pour 4 personnes"
   ]
  ],
  "phases": [
   "Éplucher les carottes, les laver sous un filet d'eau froide, les essuyer et les râper au robot avec une grille moyenne.",
   "Échalotes hachées, dégorgées, égouttées. Raisins réhydratés. Herbes ciselées.",
   "Vinaigrette montée à part : moutarde + sel + vinaigre + jus d'orange, puis huile en filet. Cumin, poivre, zestes.",
   "Mélanger bien et réserver."
  ],
  "conseils": [
   "les carottes deviennent plus tendres et la préparation plus goûtue si elle peut reposer une heure."
  ],
  "problemes": [
   [
    "à vérifier",
    "Graines de courge (ligne 14) : présentes dans la liste mais utilisées dans aucune phase (précision « Mettre dans une boîte hermétique »)."
   ],
   [
    "à vérifier",
    "Moutarde (ligne 17) : moutarde de Dijon contient généralement des sulfites ; Sulfites ajouté sur la ligne (déjà OUI dans le tableau Sheets)."
   ]
  ],
  "source": {
   "onglet": "Carottes râpées",
   "gid": 2134039814
  }
 },
 "Caviar d'aubergines": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Aubergines",
    85,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    15,
    "ml",
    "T",
    ""
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    ""
   ],
   [
    "Jus de citron",
    3,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ]
  ],
  "phases": [
   "Préchauffer le four en position gril à 210 °C.",
   "Laver les aubergines, les poser entières sur des plaques et les faire griller en les retournant de temps en temps, jusqu'à ce que la peau se ride (environ 20 minutes). Laisser refroidir.",
   "Couper les aubergines en deux dans la longueur, prélever la chair à la cuillère et jeter la peau.",
   "Éplucher l'ail et l'écraser avec un peu de sel jusqu'à obtenir une purée fine. Y incorporer l'huile d'olive en filet en fouettant, puis le jus de citron.",
   "Mixer la chair d'aubergine dans un grand bac, incorporer la sauce à l'ail, saler et poivrer au goût.",
   "Laver et ciseler le persil. Dresser le caviar en gastro, parsemer de persil et réserver au frais jusqu'au service."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Allergène Sulfites : Jus de citron (en bouteille) : contient souvent des sulfites (E224) — vérifier l'étiquette. Fiche Sheets = NON."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4)."
   ]
  ],
  "source": {
   "onglet": "Caviar d aubergines",
   "gid": 1473526321
  }
 },
 "Céleri rémoulade": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Céleri-rave",
    100,
    "g",
    "T",
    "Céleri"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "",
    "≈ 1 c. à café par personne"
   ],
   [
    "Moutarde",
    4,
    "g",
    "T",
    "Moutarde, Sulfites"
   ],
   [
    "Vinaigre de cidre",
    5,
    "ml",
    "T",
    "Sulfites",
    "Ou jus de citron"
   ],
   [
    "Persil",
    0.02,
    "pièce",
    "T",
    "",
    "Haché, facultatif (en bottes)"
   ],
   [
    "Câpres",
    8,
    "g",
    "T",
    "Sulfites",
    "Ou cornichons, facultatif"
   ]
  ],
  "phases": [
   "Préparer le céleri-rave. Épluchez le céleri-rave et râpez-le finement (avec une râpe à gros trous ou un robot). Arrosez-le aussitôt avec le vinaigre ou le citron pour éviter qu’il ne noircisse.",
   "Préparer la sauce rémoulade : Dans un bol, mélangez le jus de citron, la moutarde et le vinaigre (ou citron).",
   "Ajoutez le persil, les câpres ou les cornichons.",
   "Mélangez le céleri râpé avec la sauce. Salez, poivrez à votre goût.",
   "Couvrez et laissez reposer au réfrigérateur 1 heure avant de servir (meilleur bien frais)."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Lignes 12 et 15 (Moutarde, Câpres) : Sulfites ajoutés (moutarde de Dijon et câpres au vinaigre en contiennent souvent) ; à confirmer sur l'étiquette."
   ],
   [
    "à vérifier",
    "Ligne 15 / phase 3 : les cornichons, alternative aux câpres, ne sont pas dans le référentiel ni dans la liste."
   ],
   [
    "à vérifier",
    "Sauce rémoulade sans mayonnaise ni matière grasse (citron, moutarde, vinaigre uniquement) : inhabituel, à confirmer avec la cuisine. Rien n'a été ajouté."
   ]
  ],
  "source": {
   "onglet": "Céleri rémoulade",
   "gid": 304462879
  }
 },
 "Chili sin Carne, riz": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Amériques",
  "valide": true,
  "ing": [
   [
    "Oignons",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Céleri branche",
    20,
    "g",
    "T",
    "Céleri"
   ],
   [
    "Huile de tournesol",
    4,
    "ml",
    "T",
    ""
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Paprika",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Tomates concassées",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Concentré de tomate",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Haricots rouges",
    35,
    "g",
    "T",
    ""
   ],
   [
    "Protéines de soja",
    10,
    "g",
    "T",
    "Soja"
   ],
   [
    "Maïs",
    12,
    "g",
    "T",
    ""
   ],
   [
    "Piment de Cayenne",
    0.2,
    "g",
    "T",
    "",
    "À ajouter modérément, en goûtant"
   ],
   [
    "Riz",
    60,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Réhydrater les protéines de soja 15 min à l’eau bouillante salée, puis les égoutter en pressant.",
   "Émincer les oignons, hacher l’ail, couper les carottes en demi-lunes et le céleri en morceaux.",
   "Égoutter et rincer les haricots rouges et le maïs.",
   "Faire suer les oignons et l’ail dans l’huile 5 min, puis ajouter les carottes et le céleri 8 min à couvert.",
   "Ajouter le cumin, le paprika et le concentré de tomates, et remuer 2 min.",
   "Ajouter les tomates, les haricots rouges et le soja, puis laisser frémir 30 min en remuant toutes les 5 min.",
   "Ajouter le maïs, cuire 5 min, saler et poivrer.",
   "Cuire le riz à l’eau bouillante salée, l’égoutter et l’huiler légèrement."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Piment de Cayenne (C22) listé mais cité dans aucune phase : préciser quand l'ajouter (phase 5 ou 6 ?)."
   ],
   [
    "à vérifier",
    "Protéines de soja (C20) : servies à tous, y compris aux VSG ; vérifier la mention « sans gluten » sur l'étiquette."
   ]
  ],
  "source": {
   "onglet": "Chili sin Carne, riz",
   "gid": 1096622873
  }
 },
 "Clafoutis d'automne": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Carottes",
    80,
    "g",
    "T",
    "",
    "Râpées grille moyenne"
   ],
   [
    "Chou-fleur",
    80,
    "g",
    "T",
    "",
    "En petites fleurettes"
   ],
   [
    "Pois chiches en conserve",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    "",
    "Compotés pendant 15 min"
   ],
   [
    "Farine de pois chiche",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Fécule de maïs",
    5,
    "g",
    "T",
    "",
    "Pour le moelleux"
   ],
   [
    "Farine de riz",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Tofu soyeux",
    30,
    "g",
    "T",
    "Soja",
    "À la place des œufs, version vegan"
   ],
   [
    "Huile d'olive",
    15,
    "ml",
    "T",
    ""
   ],
   [
    "Lait de soja",
    60,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Ail",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Cumin",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Herbes de Provence",
    0.4,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Peler les légumes et les couper en morceaux. Peler et émincer les oignons. Égoutter les pois chiches.",
   "Préchauffer le four à 180 degrés.",
   "Faites revenir les oignons au four à 180° avec un filet d'huile d'olive, et les sortir avant qu’ils soient al dente.",
   "Appareil : mixer tofu + lait + huile lisse. Mélanger farines + fécule + sel dans un cul-de-poule, incorporer le liquide au fouet. Repos 15 min (la farine de pois chiche a besoin de s'hydrater).",
   "Disposer les légumes dans un gastro recouvert de papier cuisson et verser la pâte dessus et mélanger le tout. La farine doit cuire avec les légumes. Enfourner pour 40 minutes environ.",
   "Cuire à 200 °C, 45–50 min. Le chou fleur doit être tendre à la pointe du couteau."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 18 (Huile d'olive) : portion 1,5 vs quantité 0,75 L pour 50. Portion saisie en cl (colonne Portion × 10 = ml) : la Quantité en L est cohérente avec cette lecture, conservée car culinairement vraisemblable (la portion en ml serait 10 fois trop faible). → 15 ml/pers."
   ],
   [
    "à vérifier",
    "Ligne 19 (Lait de soja) : portion 6 vs quantité 3 L pour 50. Portion saisie en cl (colonne Portion × 10 = ml) : la Quantité en L est cohérente avec cette lecture, conservée car culinairement vraisemblable (la portion en ml serait 10 fois trop faible). → 60 ml/pers (6 ml serait insuffisant pour l'appareil)."
   ],
   [
    "à vérifier",
    "Ail (ligne 20), Cumin (ligne 21) et Herbes de Provence (ligne 22) ne sont cités dans aucune phase."
   ],
   [
    "à vérifier",
    "Phases 5 et 6 (lignes 28-29) contradictoires : « enfourner 40 minutes environ » (four préchauffé à 180°) puis « cuire à 200 °C, 45–50 min »."
   ],
   [
    "à vérifier",
    "Phase 1 : « peler les légumes et les couper en morceaux » alors que les carottes sont prévues râpées (ligne 10)."
   ]
  ],
  "source": {
   "onglet": "Clafoutis de légumes",
   "gid": 663249314
  }
 },
 "Coleslaw vegan": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "Amériques",
  "valide": true,
  "ing": [
   [
    "Carottes",
    45,
    "g",
    "T",
    "",
    "Épluchées, lavées, râpées"
   ],
   [
    "Chou blanc",
    65,
    "g",
    "T",
    "",
    "Émincé très finement au robot"
   ],
   [
    "Yaourt de soja",
    25,
    "g",
    "T",
    "Soja"
   ],
   [
    "Moutarde",
    2.5,
    "g",
    "T",
    "Moutarde, Sulfites",
    "1/2 c. à café par personne"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "",
    "1 c. à café par personne"
   ],
   [
    "Sirop d'érable",
    5,
    "ml",
    "T",
    "",
    "1 c. à café par personne"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "1 c. à café par personne"
   ]
  ],
  "phases": [
   "Éplucher, laver puis râper les carottes.",
   "Laver le chou et l'émincer très finement au robot (garder la base du chou pour faciliter la découpe).",
   "Mélanger les ingrédients de la sauce ensemble avec un petit fouet, saler, poivrer.",
   "Ajouter la sauce au mélange carottes & chou, bien mélanger."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 13 : la moutarde de Dijon industrielle contient généralement des sulfites (disulfite de potassium) : Sulfites ajouté, alors que le tableau Sheets indique Sulfites NON. Vérifier l'étiquette."
   ],
   [
    "à vérifier",
    "Phase 3 : « ingrédients de la sauce » non détaillés ; d'après la liste : yaourt de soja, moutarde, jus de citron, sirop d'érable, huile d'olive."
   ]
  ],
  "source": {
   "onglet": "Coleslaw vegan",
   "gid": 1984431307
  }
 },
 "Couscous végétarien": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Carottes",
    90,
    "g",
    "T",
    ""
   ],
   [
    "Courgettes",
    90,
    "g",
    "T",
    ""
   ],
   [
    "Patates douces",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Chou blanc",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Pois chiches en conserve",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Raisins secs",
    10,
    "g",
    "T",
    "Sulfites"
   ],
   [
    "Abricots secs",
    12,
    "g",
    "T",
    "Sulfites",
    "Mettre juste la quantité requise dans une boîte hermétique"
   ],
   [
    "Concentré de tomate",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Semoule de couscous",
    55,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Semoule sans gluten",
    55,
    "g",
    "G",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.1,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Ras-el-hanout",
    1,
    "g",
    "T",
    "",
    "1/2 c. à café par personne"
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    "",
    "1/4 c. à café par personne"
   ],
   [
    "Cannelle moulue",
    0.3,
    "g",
    "T",
    "",
    "1 pincée par personne"
   ],
   [
    "Clous de girofle",
    0.04,
    "pièce",
    "T",
    "",
    "2 clous pour 50 couverts"
   ],
   [
    "Harissa",
    1,
    "g",
    "T",
    "",
    "Mettre dans un bol en le diluant avec un peu de sauce du couscous, laisser à disposition des personnes."
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    "",
    "≈ 1/2 gousse par personne"
   ],
   [
    "Coriandre fraîche",
    0.04,
    "pièce",
    "T",
    "",
    "En topping"
   ]
  ],
  "phases": [
   "Placer les raisins secs et les abricots secs dans un bol d’eau tiède pour les réhydrater.",
   "Couper les légumes en gros morceaux, émincer les oignons, écraser l’ail.",
   "Faire revenir les oignons et l’ail dans l’huile d’olive avec le ras-el-hanout, le curcuma, la cannelle et les clous de girofle. Saler, poivrer.",
   "Ajouter le concentré de tomates et la harissa, puis les légumes. Les faire griller quelques instants.",
   "Couvrir de bouillon de légumes, porter à ébullition, puis laisser mijoter à couvert 40 minutes.",
   "Ajouter les pois chiches cuits et les fruits secs égouttés, laisser cuire encore 5 minutes.",
   "Préparer les DEUX semoules séparément, la semoule SANS GLUTEN EN PREMIER : casserole, eau, fourchette et bac dédiés, bac fermé et étiqueté « VSG » (quantité pour la case D3). Puis la semoule classique, dans d'autres contenants. Ne jamais égrener les deux avec la même fourchette.",
   "Servir le couscous sur la semoule, parsemé de coriandre fraîche."
  ],
  "conseils": [
   "Bien séparer la semoule sans gluten (ustensiles et eau de cuisson dédiés). Le bouillon peut contenir du céleri — vérifier l’étiquette."
  ],
  "problemes": [
   [
    "à vérifier",
    "Ligne 27 Harissa : la précision dit « à disposition dans un bol » mais la phase 4 l'ajoute dans la cuisson. Trancher (le plus sûr : en bol seulement)."
   ],
   [
    "à vérifier",
    "Lignes 16-17 Raisins secs et abricots secs : Sulfites (fruits secs sulfités), conforme à la fiche."
   ],
   [
    "à vérifier",
    "Sel / poivre cités dans les phases mais absents de la liste : laissés tels quels (non ajoutés)."
   ]
  ],
  "source": {
   "onglet": "Couscous végétarien",
   "gid": 998263093
  }
 },
 "Curry aux légumes et lait de coco vegan": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Inde",
  "valide": true,
  "ing": [
   [
    "Brocolis",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Patates douces",
    110,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    90,
    "g",
    "T",
    ""
   ],
   [
    "Tofu nature",
    50,
    "g",
    "T",
    "Soja"
   ],
   [
    "Lait de coco",
    30,
    "ml",
    "T",
    ""
   ],
   [
    "Curry en poudre",
    2,
    "g",
    "T",
    "Moutarde, Céleri"
   ],
   [
    "Curcuma",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Coriandre fraîche",
    0.05,
    "pièce",
    "T",
    "",
    "Au dressage"
   ],
   [
    "Riz",
    70,
    "g",
    "T",
    "",
    "Accompagnement"
   ]
  ],
  "phases": [
   "Laver et peler les légumes puis les découper en gros dés (entre 2 et 4 cm).",
   "Cuire les patates douces et les carottes à la vapeur à 200°C pendant 25 à 30 minutes. Ajouter les brocolis en milieu de cuisson.",
   "Cuire le riz à part.",
   "Couper le tofu fumé en lamelles (ou en cubes) et le faire revenir à la poêle.",
   "Ajoutez les épices puis incorporez le lait de coco.",
   "Lier délicatement pour éviter que les légumes se transforment en bouillie et garder de la matière grâce aux morceaux de légumes.",
   "Saupoudrer de coriandre ciselée et servir avec le riz."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Curry en poudre (ligne 15) : les mélanges du commerce contiennent souvent de la moutarde, parfois du céleri ; Moutarde et Céleri mis par précaution, vérifier l'étiquette."
   ],
   [
    "à vérifier",
    "Phase 4 (C23) parle de « tofu fumé » alors que la liste (ligne 13) indique « Tofu nature » ; harmoniser (allergène Soja inchangé)."
   ],
   [
    "à vérifier",
    "Phase 2 (C21) : « cuire à la vapeur à 200°C » — température inhabituelle pour une cuisson vapeur, à confirmer."
   ],
   [
    "à vérifier",
    "Lait de coco (ligne 14) : 30 ml par personne (1,5 L pour 50), quantité faible pour lier un curry ; à confirmer."
   ],
   [
    "à vérifier",
    "Écart allergène Céleri : tableau Sheets = NON, calculé = présent (standard + VSG)."
   ],
   [
    "à vérifier",
    "Écart allergène Moutarde : tableau Sheets = NON, calculé = présent (standard + VSG)."
   ]
  ],
  "source": {
   "onglet": "Curry aux légumes et lait de coco vegan",
   "gid": 1189128730
  }
 },
 "Curry de butternut, pois chiches et épices douces": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Inde",
  "valide": true,
  "ing": [
   [
    "Pommes de terre",
    120,
    "g",
    "T",
    "",
    "En accompagnement"
   ],
   [
    "Courge butternut",
    200,
    "g",
    "T",
    ""
   ],
   [
    "Pois chiches en conserve",
    60,
    "g",
    "T",
    "",
    "Rincés et égouttés"
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    "",
    "Émincés — 0.25 pièce par personne"
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    "",
    "Haché — 0.5 gousse par personne"
   ],
   [
    "Pâte de curry",
    4,
    "g",
    "T",
    "Soja, Moutarde",
    "≈ 1/4 c. à soupe par personne"
   ],
   [
    "Curcuma",
    0.7,
    "g",
    "T",
    "",
    "≈ 1/4 c. à café par personne"
   ],
   [
    "Cumin",
    0.5,
    "g",
    "T",
    "",
    "≈ 1/4 c. à café par personne"
   ],
   [
    "Lait de coco",
    100,
    "ml",
    "T",
    ""
   ],
   [
    "Huile de tournesol",
    4,
    "ml",
    "T",
    "",
    "≈ 1/4 c. à soupe par personne"
   ],
   [
    "Noix de cajou",
    10,
    "g",
    "T",
    "Fruits à coque"
   ],
   [
    "Coriandre fraîche",
    0.05,
    "pièce",
    "T",
    "",
    "Pour servir"
   ],
   [
    "Riz",
    60,
    "g",
    "T",
    "",
    "Accompagnement"
   ]
  ],
  "phases": [
   "Éplucher les pommes de terre et les couper en cubes de 3cm",
   "Épluchez la courge butternut, retirez les graines et coupez-la en cubes d’environ 2 cm.",
   "Faire revenir l’ail et l’oignon :",
   "Dans une grande poêle ou une cocotte, faites chauffer l’huile végétale. Ajoutez l’oignon émincé et l’ail haché. Faites revenir à feu moyen pendant 3 à 4 minutes jusqu’à ce qu’ils deviennent tendres et légèrement dorés.",
   "Ajout des épices :",
   "Incorporez la pâte de curry (ou la poudre), le curcuma et le cumin. Faites revenir le tout pendant 1 minute en remuant pour bien enrober les oignons et libérer les arômes.",
   "Cuisson du curry :",
   "Ajoutez les cubes de butternut et les pois chiches. Versez le lait de coco, salez, poivrez et mélangez bien. Couvrez et laissez mijoter à feu doux pendant environ 25 à 30 minutes. La butternut doit être fondante et la sauce légèrement épaissie.",
   "Finitions :",
   "Goûtez et rectifiez l’assaisonnement si nécessaire. Servez chaud, parsemé de coriandre fraîche, accompagné de riz basmati bien chaud.",
   "Texture croquante : parsemez le curry de noix de cajou grillées ou d’amandes effilées au moment de servir"
  ],
  "conseils": [
   "⚠ Pâte de curry : peut contenir soja, moutarde ou crustacés selon la marque."
  ],
  "problemes": [
   [
    "à vérifier",
    "L10 Pommes de terre (120 g, « en accompagnement ») : épluchées et coupées en phase 1 mais jamais cuites ni servies ; double féculent avec le riz (L22)."
   ],
   [
    "à vérifier",
    "L22 Riz : servi en phase 10 (« riz basmati ») mais aucune phase de cuisson."
   ],
   [
    "à vérifier",
    "Phase 11 cite des amandes effilées en alternative aux noix de cajou : absentes de la liste."
   ],
   [
    "à vérifier",
    "Phase 4 parle d’« huile végétale » : correspond à L19 Huile de tournesol."
   ],
   [
    "à vérifier",
    "Allergène Moutarde : ajouté pour la pâte de curry (L15), fiche Sheets = NON."
   ],
   [
    "à vérifier",
    "Pâte de curry (L15) : Crustacés/Poissons possibles selon la marque (la fiche H25 dit seulement « peut contenir… selon la marque ») : acheter une pâte de curry étiquetée vegan (et sans gluten pour les VSG)."
   ]
  ],
  "source": {
   "onglet": "Curry butternut, pois chiches",
   "gid": 1287888551
  }
 },
 "Curry vert": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Asie",
  "valide": true,
  "ing": [
   [
    "Patates douces",
    60,
    "g",
    "T",
    "",
    "En rondelles"
   ],
   [
    "Fèves",
    15,
    "g",
    "T",
    "",
    "Surgelés"
   ],
   [
    "Brocolis",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Champignons de Paris frais",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Petits pois",
    15,
    "g",
    "T",
    "",
    "Surgelés"
   ],
   [
    "Tofu nature",
    50,
    "g",
    "T",
    "Soja"
   ],
   [
    "Coriandre fraîche",
    0.08,
    "pièce",
    "T",
    "",
    "En topping (en bottes)"
   ],
   [
    "Pâte de curry vert",
    6,
    "g",
    "T",
    ""
   ],
   [
    "Lait de coco",
    55,
    "ml",
    "T",
    ""
   ],
   [
    "Ail",
    1.3,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Cacahuètes",
    12,
    "g",
    "T",
    "Arachides",
    "À broyer en topping"
   ],
   [
    "Riz",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Poireaux",
    40,
    "g",
    "T",
    "",
    "Émincés"
   ]
  ],
  "phases": [
   "Préparer tous les légumes en amont. Tout couper et organiser par bacs.",
   "Dans une très grande marmite, chauffer un fond d’huile. Faire revenir les poireaux avec sel et poivre jusqu’à ce qu’ils deviennent fondants. Ajouter l’ail haché et faire revenir 1–2 minutes (sans le brûler).",
   "Ajouter les champignons et laisser rendre leur eau.",
   "Ajouter les brocolis, bien mélanger.",
   "Cuire jusqu’à une demi-cuisson (légumes encore al dente).",
   "Ajouter le lait de coco + l’eau, puis la pâte de curry vert. Bien mélanger pour homogénéiser.",
   "Ajouter les petits pois et le tofu en dernier. → Mélanger délicatement. Réchauffer les fèves et les ajouter au mélange",
   "Rectifier l’assaisonnement (sel, éventuellement un peu de sauce soja si besoin).",
   "Ne pas trop cuire après ajout du lait de coco : Les légumes finiront leur cuisson dans la chaleur du curry.",
   "Ajouter de la coriandre fraîche hachée et les cacahuètes broyées pendant le service."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 10 (Patates douces) : jamais citées dans les phases (aucune étape de cuisson)."
   ],
   [
    "à vérifier",
    "Ligne 22 (Riz) : aucune phase de cuisson du riz."
   ],
   [
    "à vérifier",
    "Phase 6 (ligne 29) : « l'eau » sans quantité indiquée."
   ],
   [
    "à vérifier",
    "Phase 8 (ligne 31) : « un peu de sauce soja » absente de la liste ; la sauce soja contient Soja et Gluten : pour les VSG, n'utiliser que du tamari sans gluten, ou supprimer cette mention."
   ],
   [
    "à vérifier",
    "Titre : la table d'alias renvoie « Curry vert » vers « Curry vert vegan », mais la cellule B7 dit « Curry vert » ; titre B7 conservé, alias à corriger."
   ],
   [
    "à vérifier",
    "Ligne 17 Pâte de curry vert : Crustacés/Poissons possibles dans les pâtes du commerce ; acheter une pâte étiquetée vegan."
   ]
  ],
  "source": {
   "onglet": "Curry vert",
   "gid": 475024620
  }
 },
 "Dahl de lentilles corail au lait de coco": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Inde",
  "valide": true,
  "ing": [
   [
    "Lentilles corail",
    70,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    ""
   ],
   [
    "Lait de coco",
    80,
    "ml",
    "T",
    ""
   ],
   [
    "Concentré de tomate",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Curry en poudre",
    2,
    "g",
    "T",
    "Céleri, Moutarde",
    "vérifier l’étiquette : moutarde / céleri possibles"
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Huile de tournesol",
    10,
    "ml",
    "T",
    ""
   ],
   [
    "Coriandre fraîche",
    0.08,
    "pièce",
    "T",
    "",
    "au dressage"
   ],
   [
    "Riz",
    60,
    "g",
    "T",
    "",
    "Accompagnement"
   ]
  ],
  "phases": [
   "Rincer les lentilles à l’eau froide jusqu’à ce que l’eau soit claire. Lancer la cuisson du riz (1 volume de riz, 1,5 volume d’eau, couvert, 12 min, puis 10 min à couvert hors feu).",
   "Éplucher et émincer les oignons, râper les carottes (grosse grille), hacher l’ail.",
   "Dans la marmite, faire revenir oignons, ail et carottes dans l’huile 5 min sans coloration. Ajouter curry et cumin, remuer 1 min.",
   "Ajouter les lentilles, le concentré de tomates et 2,5 fois leur volume d’eau. Porter à ébullition puis laisser frémir 15 min en remuant régulièrement (ça attache au fond).",
   "Verser le lait de coco, saler, poivrer, poursuivre 5 min. Le dahl doit être onctueux, pas liquide : prolonger à découvert si besoin.",
   "Service en bain-marie à + de 63 °C. Dresser avec le riz, coriandre ciselée sur le dessus."
  ],
  "conseils": [
   "Vegan et sans gluten tel quel (une seule production, aucune dérivation). Au-delà de 80 couverts : cuire en deux marmites, le remuage d’un seul bac de 10 kg est trop lourd pour une personne."
  ],
  "problemes": [
   [
    "à vérifier",
    "Curry en poudre (C16) : Céleri et Moutarde mis par précaution (la précision F16 le signale) ; le tableau du Sheets dit NON pour les deux. À confirmer sur l'étiquette."
   ],
   [
    "à vérifier",
    "Ligne 17 (Cumin) : portion 1,0 g × 50 = 0,05 kg mais quantité D17 = 0,1 kg (2 g/pers.) ; portion conservée, à confirmer."
   ]
  ],
  "source": {
   "onglet": "Dahl de lentilles corail au lait de coco",
   "gid": 2112135597
  }
 },
 "Dahl de lentilles corail aux épinards": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Inde",
  "valide": true,
  "ing": [
   [
    "Lentilles corail",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Épinards",
    58,
    "g",
    "T",
    "",
    "Surgelés"
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Crème de coco",
    15,
    "ml",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.1,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Concentré de tomate",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Pâte de curry",
    4,
    "g",
    "T",
    "Soja, Moutarde",
    "Quantité selon goût"
   ],
   [
    "Quinoa",
    55,
    "g",
    "T",
    ""
   ],
   [
    "Huile de tournesol",
    5,
    "ml",
    "T",
    "",
    "Cuisson"
   ]
  ],
  "phases": [
   "Décongeler les épinards puis les essorer énergiquement par poignées, cuire dans marmite avec de l'eau. Couper les oignons en lamelles.",
   "Commencer la cuisson du Dahl (en sauteuse ou marmite) ; suer les oignons émincés dans l'huile avec les épices (curry, ail en poudre, sel) pour torréfier les arômes. Diluer le concentré de tomates avec de l'eau.",
   "Ajouter les lentilles corail (préalablement rincées), la pulpe de tomate et mouiller avec de l'eau ou un bouillon de légumes (environ 1,5 fois le volume de lentilles) ; laisser mijoter à feu doux pendant 15 à 20 minutes en remuant régulièrement. Les lentilles doivent être fondantes.",
   "Finition et liaison ; en fin de cuisson, incorporer la crème de coco pour apporter de l'onctuosité. Rectifier l'assaisonnement."
  ],
  "conseils": [
   "⚠ Pâte de curry : peut contenir soja, moutarde ou crustacés selon la marque."
  ],
  "problemes": [
   [
    "à vérifier",
    "Phase 2 (ligne 22) cite « ail en poudre » alors que la liste contient « Ail » (frais, ligne 13) ; à harmoniser."
   ],
   [
    "à vérifier",
    "Phases incomplètes : les épinards cuits (phase 1) ne sont jamais incorporés au dahl ; le quinoa (ligne 18) n'a aucune phase de cuisson."
   ],
   [
    "à vérifier",
    "Allergène Céleri : tableau Sheets = NON, recalculé (version standard) = OUI."
   ],
   [
    "à vérifier",
    "Allergène Moutarde : tableau Sheets = NON, recalculé (version standard) = OUI."
   ],
   [
    "à vérifier",
    "Pâte de curry (ligne 17) : Crustacés/Poissons possibles selon la marque (la fiche H25 dit seulement « peut contenir… selon la marque ») : acheter une pâte de curry étiquetée vegan (et sans gluten pour les VSG)."
   ]
  ],
  "source": {
   "onglet": "Dahl de lentilles corail aux épinards",
   "gid": 290065335
  }
 },
 "Dahl de pois cassés aux carottes et lait de coco": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Inde",
  "valide": true,
  "ing": [
   [
    "Oignons",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Pois cassés",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Concentré de tomate",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Lait de coco",
    25,
    "ml",
    "T",
    ""
   ],
   [
    "Garam masala",
    1,
    "g",
    "T",
    "",
    "1/4 càs par personne"
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    "",
    "1/4 càc par personne"
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    "",
    "1/4 càc par personne"
   ],
   [
    "Coriandre fraîche",
    0.08,
    "pièce",
    "T",
    "",
    "En topping — Ou persil plat (botte)"
   ],
   [
    "Huile de tournesol",
    5,
    "ml",
    "T",
    "",
    "Cuisson"
   ]
  ],
  "phases": [
   "À midi : bien rincer les pois cassés et les faire tremper dans un grand volume d’eau",
   "Peler et émincer finement les oignons, hacher les gousses d'ail",
   "Peler et couper les carottes en petits dés",
   "Dans une cocotte, faire chauffer de l'huile et faire revenir l'oignon et l'ail quelques minutes, puis ajouter les carottes et les épices, poursuivre la cuisson 2 à 3 minutes",
   "Ajouter ensuite les pois cassés, de l’eau (environ 10cL par personne), les bouillon-cubes émiettés, le concentré de tomate et du sel. Bien mélanger et laisser cuire 30 minutes à couvert sur feu doux",
   "Verser le lait de coco, mélanger puis poursuivre la cuisson 5 minutes",
   "Servir avec un peu de coriandre ou de persil frais ciselé."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 20 / phase 7 : le persil plat proposé en alternative n'a pas de ligne propre ; la coriandre reste l'ingrédient commandé."
   ]
  ],
  "source": {
   "onglet": "Dahl de pois cassés aux carot",
   "gid": 642565041
  }
 },
 "Fajitas aux haricots rouges": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Amériques",
  "valide": true,
  "ing": [
   [
    "Tortillas",
    2,
    "pièce",
    "S",
    "Gluten"
   ],
   [
    "Tortillas sans gluten",
    2,
    "pièce",
    "G",
    "",
    "Version VSG — remplace les tortillas de blé (vegan + 100 % maïs ou « sans gluten » vérifiés)"
   ],
   [
    "Haricots rouges",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Maïs",
    12.5,
    "g",
    "T",
    ""
   ],
   [
    "Oignons rouges",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    5,
    "g",
    "T",
    "",
    "1 gousse par personne"
   ],
   [
    "Poivrons rouges",
    100,
    "g",
    "T",
    ""
   ],
   [
    "Céleri branche",
    20,
    "g",
    "T",
    "Céleri",
    "≈ 1/2 branche par personne"
   ],
   [
    "Carottes",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Coriandre moulue",
    1,
    "g",
    "T",
    "",
    "1/2 cuillère à café par personne"
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    "",
    "1/4 cuillère à café par personne"
   ],
   [
    "Piment de Cayenne",
    0.3,
    "g",
    "T",
    "",
    "≈ 1 pincée par personne"
   ],
   [
    "Fromage râpé",
    25,
    "g",
    "S",
    "Lait"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson (phase 3, poêle huilée)"
   ]
  ],
  "phases": [
   "Peler les oignons et l'ail, puis les hacher. Laver les poivrons et les épépiner.",
   "Préchauffer le four à 200 degrés.",
   "Nettoyer le céleri et le couper en petits morceaux. Couper les poivrons en petits morceaux. Peler et râper les carottes. Mettre le tout à revenir dans une poêle huilée.",
   "DÉRIVATION VSG — lire avant l'étape 5 : ajouter d'abord sel, épices, haricots et maïs, puis prélever la part de garniture des VSG AVANT tout fromage. Garnir les tortillas de maïs sans gluten sur une planche lavée, AVANT de toucher aux tortillas de blé, et les ranger dans un gastro dédié, sans fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, ajouter le fromage au reste de la garniture.",
   "Laisser cuire 10 minutes environ, puis ajouter le sel, les épices, les haricots rouges égouttés, le maïs et la moitié du fromage.",
   "Farcir les tortillas du mélange précédent et les rouler.",
   "Parsemer du reste de fromage râpé et enfourner pour 10 minutes sous le grill.",
   "Déguster sans attendre (optionnel : avec une sauce au yaourt)."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 8 (ligne 31) : « sauce au yaourt » optionnelle, absente de la liste (yaourt = Lait si non végétal). Ajouter l'ingrédient ou supprimer la mention."
   ],
   [
    "à vérifier",
    "Sel cités dans les phases mais absents de la liste : laissés tels quels (non ajoutés)."
   ]
  ],
  "source": {
   "onglet": "Fajitas aux haricots rouges",
   "gid": 1913025963
  }
 },
 "Falafels maison et houmous": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Moyen-Orient",
  "valide": true,
  "ing": [
   [
    "Pois chiches secs",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    "",
    "0.25 pièce par personne"
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    "",
    "0.5 gousse par personne"
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Cumin",
    0.5,
    "g",
    "T",
    "",
    "≈ 1/4 c. à café par personne"
   ],
   [
    "Coriandre moulue",
    0.4,
    "g",
    "T",
    "",
    "≈ 1/4 c. à café par personne — optionnel"
   ],
   [
    "Bicarbonate alimentaire",
    0.6,
    "g",
    "T",
    "",
    "≈ 1/8 c. à café par personne"
   ],
   [
    "Farine de pois chiche",
    5,
    "g",
    "T",
    "",
    "≈ 1/2 c. à soupe par personne"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "Pour huiler les falafels (cuisson au four, phase 6) et pour l'houmous"
   ],
   [
    "Yaourt de soja",
    20,
    "g",
    "T",
    "Soja",
    "Sauce (phase 8) — nature, non sucré"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "",
    "Houmous et sauce (phases 7 et 8)"
   ],
   [
    "Menthe",
    0.03,
    "pièce",
    "T",
    "",
    "Sauce (phase 8), ciselée"
   ],
   [
    "Coriandre fraîche",
    0.05,
    "pièce",
    "T",
    "",
    "Sauce (phase 8), ciselée"
   ]
  ],
  "phases": [
   "Réserver 1/3 de la quantité de pois chiches et ail pour faire l’houmous",
   "Important : bien égoutter les pois chiches dans une passoire",
   "Dans le robot ou avec le mixer, mixer les pois chiches avec l’oignon, l’ail, les herbes, les épices, le sel et le poivre. Ajouter le bicarbonate et la farine. Le mélange doit être granuleux mais collant. Ne pas mixer en purée lisse.",
   "Repos (facultatif mais recommandé) : laisser reposer 30 minutes à 1 heure au réfrigérateur pour raffermir la pâte.",
   "Former des boulettes ou petits palets avec les mains (humides si besoin).",
   "Cuisson au four : huiler légèrement les falafels, enfourner à 180°C pendant 20 min en les retournant à mi-cuisson et en surveillant la cuisson.",
   "Faire l'houmous avec le reste de pois chiches : mixer le reste de pois chiches avec un peu d'huile d’olive, jus de citron, cumin, ail",
   "Pour la sauce : yaourt de soja nature, jus de citron, menthe et coriandre ciselées, cumin, sel, poivre. Pas de yaourt au lait de vache : la sauce est vegan pour tous."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 10 Pois chiches secs : aucune phase de trempage (12 h la veille) avant de mixer ; à ajouter par la cuisine (rien inventé)."
   ]
  ],
  "source": {
   "onglet": "Falafels maison et houmous",
   "gid": 1954710556
  }
 },
 "Flan de Courgettes et de Patate douce": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Courgettes",
    90,
    "g",
    "T",
    ""
   ],
   [
    "Patates douces",
    120,
    "g",
    "T",
    ""
   ],
   [
    "Tofu soyeux",
    50,
    "g",
    "T",
    "Soja"
   ],
   [
    "Crème de soja",
    50,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Lait de soja",
    50,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Fécule de maïs",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.05,
    "pièce",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    3,
    "ml",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Muscade moulue",
    0.1,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Préchauffez le four à 170 °C.",
   "Patates douces : les éplucher, les couper en rondelles de 5 mm et les cuire 6 min à l’eau salée. Elles doivent rester fermes, sinon elles s’écrasent au montage. Égoutter.",
   "Courgettes : les tailler en dés et les faire revenir 10 min dans l’huile avec l’ail, puis saler. Égoutter à fond dans une passoire, 15 min. Sans cette étape, le flan rend de l’eau et ne prend pas.",
   "Appareil : mixer le tofu, la crème, le lait, la fécule, le curcuma, le sel, le poivre et la muscade jusqu’à obtenir un mélange lisse.",
   "Montage : huiler des gastro. Y alterner une couche de patates douces, une couche de courgettes avec le persil, puis une couche de patates douces. Verser l’appareil par-dessus.",
   "Cuisson : 45 min à 170 °C, au bain-marie ou en vapeur. Le flan est cuit quand la lame du couteau ressort propre.",
   "Repos : 15 min avant de découper, sinon il s’effondre.",
   "Laissez tiédir avant de servir."
  ],
  "conseils": [],
  "problemes": [],
  "source": {
   "onglet": "Flan de Courgettes et de Patate douce",
   "gid": 558526324
  }
 },
 "Flan de semoule et courgettes": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Courgettes",
    120,
    "g",
    "T",
    ""
   ],
   [
    "Semoule de couscous",
    40,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Semoule sans gluten",
    25,
    "g",
    "G",
    "",
    "Version VSG — semoule de maïs ou de riz étiquetée sans gluten"
   ],
   [
    "Œufs",
    0.5,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Tofu soyeux",
    30,
    "g",
    "G",
    "Soja",
    "Version VSG — remplace les œufs, mixé lisse"
   ],
   [
    "Fécule de maïs",
    3,
    "g",
    "G",
    "",
    "Version VSG — liant avec le tofu soyeux"
   ],
   [
    "Fromage râpé",
    15,
    "g",
    "S",
    "Lait"
   ],
   [
    "Crème de soja",
    50,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Curry en poudre",
    0.5,
    "g",
    "T",
    "Céleri, Moutarde"
   ]
  ],
  "phases": [
   "Préchauffer le four à 180°.",
   "Couper les courgettes en julienne au robot.",
   "DÉRIVATION VSG — à faire EN PREMIER, avant d'ouvrir la semoule de blé : saladier, fourchette et gastro dédiés. Faire gonfler la semoule sans gluten (même volume d'eau chaude, ou selon le paquet) et la tasser au fond du gastro chemisé. Appareil VSG dans un cul-de-poule dédié : mixer le tofu soyeux avec la crème de soja des VSG (5 cl par personne), la fécule, le curry, sel, poivre ; ajouter la part de courgettes des VSG (60 g par personne). Verser. Aucun œuf, aucun fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans).",
   "Pendant ce temps, verser la semoule dans un saladier, recouvrir du même volume d'eau chaude et laisser gonfler. Égrainer avec une fourchette.",
   "Tapisser le fond d'un moule ou d'un gastro avec du papier cuisson et disposer la semoule par-dessus.",
   "Battre les œufs avec la crème et le fromage râpé. Ajouter les courgettes et un peu de curry. Saler et poivrer. Mélanger.",
   "Verser la préparation précédente dans le gastro ou le moule et enfourner pendant 30 minutes."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 3 (ligne 22) : la dérivation VSG prévoit 60 g de courgettes par personne alors que la ligne 10 en prévoit 120 g ; à harmoniser."
   ],
   [
    "à vérifier",
    "Ligne 18 (Curry en poudre) : Moutarde et Céleri ajoutés (présents dans de nombreux mélanges curry) ; à confirmer sur l'étiquette."
   ],
   [
    "à vérifier",
    "Allergène Céleri : NON dans le tableau du Sheets, mais présent via Curry en poudre (allergène caché probable, étiquette à vérifier)."
   ],
   [
    "à vérifier",
    "Allergène Moutarde : NON dans le tableau du Sheets, mais présent via Curry en poudre (allergène caché probable, étiquette à vérifier)."
   ]
  ],
  "source": {
   "onglet": "Flan de semoule et courgettes",
   "gid": 1628543782
  }
 },
 "Flan de semoule et potimarron": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Courge butternut",
    40,
    "g",
    "T",
    "",
    "Ou potimarron"
   ],
   [
    "Poireaux",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Semoule de couscous",
    40,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Semoule sans gluten",
    40,
    "g",
    "G",
    "",
    "Version VSG — semoule de maïs ou de riz étiquetée sans gluten"
   ],
   [
    "Œufs",
    0.5,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Fromage râpé",
    15,
    "g",
    "S",
    "Lait"
   ],
   [
    "Crème de soja",
    25,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Lait de soja",
    20,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Tofu soyeux",
    60,
    "g",
    "G",
    "Soja",
    "Pour la version vegan"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson des poireaux et des moules"
   ],
   [
    "Muscade moulue",
    0.1,
    "g",
    "T",
    ""
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Préchauffer le four à 180°.",
   "Peler et râper la courge (ou la couper en julienne ou en petits dés).",
   "Couper les poireaux en rondelles et les faire revenir sur un feu doux avec huile, sel poivre et ail",
   "Mélanger les légumes râpés aux poireaux.",
   "DÉRIVATION VSG — à faire AVANT d'ouvrir la semoule de blé : saladier, fourchette et gastro dédiés. Faire gonfler la semoule sans gluten et la tasser au fond du gastro chemisé. Appareil VSG dans un cul-de-poule dédié : mixer le tofu soyeux avec la crème de soja (2,5 cl par personne) et le lait de soja (2 cl par personne) des VSG, muscade, thym, sel, poivre ; ajouter la part de légumes des VSG. Verser. Aucun œuf, aucun fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans).",
   "Pendant ce temps, verser la semoule dans un saladier, recouvrir du même volume d'eau chaude et laisser gonfler. Égrainer avec une fourchette.",
   "Tapisser le fond d'un moule ou d'un gastro avec du papier cuisson et disposer la semoule par-dessus.",
   "Battre les œufs avec la crème et le fromage râpé. Ajouter les légumes cuits, une pincée de muscade et un peu de thym. Saler, poivrer. Mélanger.",
   "Verser la préparation précédente dans le gastro ou le moule et enfourner pendant 30 minutes. Veiller à ce que la préparation soit suffisamment liquide pour que cela ressemble à un flan !"
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Lait de soja (C18) : seule la dérivation VSG (phase 5) l'utilise ; l'appareil standard (phase 8) ne cite que la crème. Si réservé aux VSG, passer en base G."
   ],
   [
    "à vérifier",
    "Courge butternut (C10, « Ou potimarron ») alors que le titre annonce du potimarron : vérifier l'ingrédient canonique (« Potimarron » existe aussi au référentiel)."
   ]
  ],
  "source": {
   "onglet": "Flan de semoule et potimarron",
   "gid": 210935883
  }
 },
 "Fondue aux poireaux": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Poireaux",
    150,
    "g",
    "T",
    ""
   ],
   [
    "Crème de soja",
    60,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Muscade moulue",
    0.1,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson"
   ]
  ],
  "phases": [
   "Laver et émincer finement les poireaux.",
   "Mettre de l'huile d'olive dans une cocotte. Quand l'huile est chaude y faire suer les poireaux en y ajoutant du sel et en couvrant. Laisser mijoter à feu doux jusqu'à ce que les poireaux soient fondants.",
   "Ajouter un peu de sel et de poivre."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Régime : le Sheets (I3) indique « Végétarien » mais tous les ingrédients sont vegan et sans gluten → « Vegan ». Le tableau d'allergènes (Lait OUI, Sulfites OUI) laisse penser à une ancienne version avec crème et vin : vérifier que la liste est à jour."
   ],
   [
    "à vérifier",
    "Crème de soja (ligne 11), Ail (ligne 12) et Muscade (ligne 13) ne sont cités dans aucune phase."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4), laissée vide."
   ],
   [
    "à vérifier",
    "Allergène Lait : tableau Sheets = OUI, recalculé (version standard) = NON."
   ],
   [
    "à vérifier",
    "Allergène Sulfites : tableau Sheets = OUI, recalculé (version standard) = NON."
   ]
  ],
  "source": {
   "onglet": "Fondue aux poireaux",
   "gid": 809135193
  }
 },
 "Frittata de haricots verts": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Haricots verts",
    100,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Œufs",
    1.5,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Farine de pois chiche",
    40,
    "g",
    "G",
    "",
    "Version VSG — remplace les œufs : 40 g + 8 cl d'eau par personne ; mention « sans gluten » exigée"
   ],
   [
    "Parmesan râpé",
    10,
    "g",
    "S",
    "Lait"
   ],
   [
    "Quinoa",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson"
   ],
   [
    "Curcuma",
    0.3,
    "g",
    "G",
    "",
    "Version VSG — une pincée dans la pâte à la farine de pois chiche (phase 1)"
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — pâte à préparer EN PREMIER (elle doit reposer) : dans un cul-de-poule dédié, fouetter la farine de pois chiche (mention « sans gluten » vérifiée) avec l'eau froide (8 cl par personne), sel, poivre, une pincée de curcuma, sans grumeaux ; repos 10 min. Quand les légumes sont revenus, mettre d'abord la part des VSG dans un gastro chemisé dédié, verser la pâte, cuire 20 à 25 min à 180 °C (plus long que la frittata aux œufs : la lame doit ressortir sèche). Aucun œuf, aucun parmesan. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans).",
   "Dans un bol : battre les œufs, saler et poivrer puis ajouter le parmesan râpé et mélanger.",
   "Dans une poêle : faire chauffer un filet d'huile et faire revenir les oignons et les haricots verts pendant 10 minutes.",
   "Dans un gastro : disposer du papier cuisson et y verser les 2 préparations. Laisser cuire 5 minutes dans un four préchauffé à 180°.",
   "Terminer la cuisson 5 minutes au four pour cuire le dessus de la frittata."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 15 : quinoa (60 g/pers, 4,8 kg) dans la liste mais utilisé dans aucune phase (accompagnement ?) ; aucune étape de cuisson indiquée."
   ],
   [
    "à vérifier",
    "Phase 1 : l'eau de la pâte VSG (8 cl/pers) est citée mais non listée (laissée comme dans le Sheets)."
   ],
   [
    "à vérifier",
    "Phases 4-5 : 2 × 5 min à 180 °C pour 120 œufs en gastro paraît court ; vérifier la cuisson à cœur."
   ]
  ],
  "source": {
   "onglet": "Frittata de haricots verts",
   "gid": 550565249
  }
 },
 "Galettes de millet": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Carottes",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Farine de sarrasin",
    3.5,
    "g",
    "T",
    ""
   ],
   [
    "Millet",
    65,
    "g",
    "T",
    ""
   ],
   [
    "Romarin",
    0.2,
    "g",
    "T",
    "",
    "≈ 1 pincée par personne"
   ],
   [
    "Curcuma",
    0.5,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Faire cuire le millet dans deux fois son volume d'eau pendant environ 20 minutes.",
   "Mélanger au millet les carottes râpées, le sel, le poivre, le curcuma et le romarin ainsi que la farine de sarrasin.",
   "Laisser refroidir puis former les galettes.",
   "Faire cuire les galettes au four pendant environ 20 minutes sur du papier cuisson jusqu'à ce qu'elles soient bien dorées."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 11 Farine de sarrasin servie à tous, y compris VSG : naturellement sans gluten mais souvent contaminée ; exiger la mention « sans gluten »."
   ],
   [
    "à vérifier",
    "Sel / poivre cités dans les phases mais absents de la liste : laissés tels quels (non ajoutés)."
   ]
  ],
  "source": {
   "onglet": "Galettes de millet",
   "gid": 716541885
  }
 },
 "Gaspacho": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Tomates",
    150,
    "g",
    "T",
    "",
    "Bien mûres"
   ],
   [
    "Concombres",
    0.125,
    "pièce",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons verts",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Vinaigre de Xérès",
    5,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Basilic",
    0.08,
    "pièce",
    "T",
    ""
   ],
   [
    "Piments verts",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Ail en poudre",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Pain de mie sans gluten (tranches)",
    1,
    "pièce",
    "G",
    "Soja"
   ],
   [
    "Pain de mie (tranches)",
    1,
    "pièce",
    "S",
    "Gluten"
   ],
   [
    "Œufs",
    0.5,
    "pièce",
    "S",
    "Œufs",
    "Cuire au four"
   ]
  ],
  "phases": [
   "Cuire les œufs.",
   "Couper les tomates, les poivrons, les concombres, les oignons et l'ail. Réserver 1/4 des poivrons pour la fin. Passer le restant au mixer.",
   "Ébouillanter les oignons coupés (afin d’abaisser l’amertume)",
   "DÉRIVATION VSG — AVANT d'ajouter le pain de mie : prélever la part VSG du gaspacho mixé (environ 25 cl par personne) dans un bac dédié. Y mixer le pain sans gluten avec un mixeur plongeant lavé juste avant. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Topping VSG : dés de poivrons, concombre, oignons et basilic, SANS œuf dur. Ensuite seulement, ajouter le pain de mie au reste.",
   "Ajouter le pain de mie, mixer une nouvelle fois.",
   "Assaisonner avec sel, poivre, huile d'olive et vinaigre de Xérès et piment (selon les goûts).",
   "Laisser reposer au frais au minimum 1 heure.",
   "Détailler en petits dés les poivrons et concombre restants ainsi que les oignons nouveaux. Écraser les œufs durs à la fourchette. Parsemer la soupe de basilic ciselé."
  ],
  "conseils": [
   "Détailler en petits dés les poivrons et concombre restants ainsi que les oignons. Écraser les œufs durs à la fourchette. Cela vous servira de topping sur le gaspacho"
  ],
  "problemes": [
   [
    "à vérifier",
    "Pain de mie sans gluten (ligne 20) : vérifier qu'il est vegan (sans œufs ni lait) ; Soja mis par précaution (farine/protéine de soja fréquente)."
   ],
   [
    "à vérifier",
    "Pain de mie (ligne 21) : selon la marque, peut aussi contenir Lait, Soja ou Sésame."
   ],
   [
    "à vérifier",
    "Phase 2 (C25) : « couper l'ail » alors que la liste contient de l'ail en poudre (ligne 19)."
   ],
   [
    "à vérifier",
    "Phase 8 (C31) : « oignons nouveaux » alors que la liste indique « Oignons » (ligne 14)."
   ],
   [
    "à vérifier",
    "Écart allergène Soja : tableau Sheets = NON, calculé = présent (VSG)."
   ]
  ],
  "source": {
   "onglet": "Gaspacho",
   "gid": 1652706169
  }
 },
 "Gratin de sarrasin aux poireaux": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Sarrasin",
    45,
    "g",
    "T",
    ""
   ],
   [
    "Poireaux",
    170,
    "g",
    "T",
    ""
   ],
   [
    "Fromage râpé",
    20,
    "g",
    "S",
    "Lait"
   ],
   [
    "Œufs",
    0.75,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Tofu soyeux",
    40,
    "g",
    "G",
    "Soja",
    "Version VSG — remplace les œufs, mixé lisse"
   ],
   [
    "Fécule de maïs",
    5,
    "g",
    "G",
    "",
    "Version VSG — liant avec le tofu soyeux"
   ],
   [
    "Lait de soja",
    20,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    "",
    "0.5 gousse par personne"
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Curry en poudre",
    0.5,
    "g",
    "T",
    "Céleri, Moutarde"
   ],
   [
    "Graines de sésame",
    4,
    "g",
    "T",
    "Sésame",
    "≈ 1/2 c. à soupe par personne"
   ]
  ],
  "phases": [
   "Faire cuire le millet dans deux fois son volume d'eau bouillante salée",
   "Rincer les poireaux et les couper en rondelles. Faites les précuire dans de l'eau bouillante.",
   "Préchauffer le four à 180°",
   "DÉRIVATION VSG — à faire AVANT l'appareil aux œufs : dans un cul-de-poule dédié, mixer le tofu soyeux avec la part de lait de soja des VSG (2 cl par personne), la fécule, l'ail, le thym, le curry, sel, poivre. Ajouter la part de sarrasin et de poireaux des VSG. Verser dans un gastro chemisé dédié, parsemer de graines de sésame, SANS fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Sarrasin : mention « sans gluten » vérifiée sur le paquet.",
   "Dans un saladier, mélanger les œufs avec le lait. Ajouter l'ail pelé et émincé, le thym et le curry. Saler et poivrer",
   "Ajouter le millet, les poireaux et les deux tiers du fromage râpé",
   "Verser cette préparation dans un plat à four recouvert d'un papier cuisson et parsemer du reste de fromage râpé et des graines de sésame",
   "Enfourner pour 30 à 40 minutes",
   "Déguster bien chaud avec une sauce épicée et de la salade"
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phases 1 et 6 parlent de « millet » alors que l’ingrédient (L10), le titre et la dérivation VSG disent sarrasin : texte laissé tel quel, remplacer par « sarrasin » après validation."
   ],
   [
    "à vérifier",
    "Phase 9 : « sauce épicée » et « salade » d’accompagnement absentes de la liste."
   ],
   [
    "à vérifier",
    "Allergène Céleri / Moutarde : le curry en poudre (L19) en contient souvent ; fiche Sheets = NON."
   ]
  ],
  "source": {
   "onglet": "Gratin de sarrasin aux poireaux",
   "gid": 1613715351
  }
 },
 "Gratin végan pommes de terre, poireaux, protéines de soja": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Pommes de terre",
    200,
    "g",
    "T",
    ""
   ],
   [
    "Poireaux",
    125,
    "g",
    "T",
    ""
   ],
   [
    "Protéines de soja",
    12,
    "g",
    "T",
    "Soja"
   ],
   [
    "Graines de sésame",
    5,
    "g",
    "T",
    "Sésame"
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    15,
    "ml",
    "T",
    "",
    "Béchamel végane"
   ],
   [
    "Farine de blé",
    15,
    "g",
    "S",
    "Gluten",
    "Béchamel végane"
   ],
   [
    "Lait de soja",
    30,
    "ml",
    "T",
    "Soja",
    "Non sucré ; béchamel végane"
   ],
   [
    "Ail en poudre",
    0.3,
    "g",
    "T",
    "",
    "≈ 1 pincée par personne"
   ],
   [
    "Muscade moulue",
    0.1,
    "g",
    "T",
    ""
   ],
   [
    "Farine de riz",
    15,
    "g",
    "G",
    "",
    "Pour les vegan Sans Gluten — béchamel VSG (remplace la farine de blé)"
   ]
  ],
  "phases": [
   "Réhydratation des protéines de soja : faire chauffer l’eau ou le bouillon, hors du feu verser les protéines de soja texturées, laisser reposer 10–15 min.",
   "Cuisson des légumes : couper les pommes de terre et les poireaux en rondelles fines. Faire revenir les poireaux dans un peu d’huile d’olive jusqu’à légère coloration.",
   "Béchamel végane : chauffer l’huile d’olive dans une grande marmite, ajouter la farine, mélanger pour former un roux souple.",
   "Verser progressivement le lait végétal en fouettant pour éviter les grumeaux. Ajouter ail en poudre, muscade, sel, poivre. Laisser épaissir 10–15 min à feu moyen — la béchamel doit être lisse, nappante et assez épaisse.",
   "Montage du gratin dans des bacs gastros : une couche de pommes de terre, une couche de poireaux, une couche de protéines de soja, napper généreusement de béchamel. Saupoudrer de graines de sésame.",
   "Cuisson : recouvrir de papier aluminium, 1h15 à 1h30 à 180°C selon l’épaisseur des bacs. Retirer l’aluminium les 10–15 dernières minutes pour une dorure naturelle.",
   "DÉRIVATION VSG — à faire AVANT la béchamel classique (phases 3 et 4) : dans une casserole dédiée, lavée juste avant, préparer la béchamel VSG avec la farine de riz à la place de la farine de blé : chauffer l'huile d'olive (15 ml par VSG), ajouter la farine de riz (15 g par VSG) et mélanger, puis verser le lait de soja (30 ml par VSG) en fouettant ; ajouter ail en poudre, muscade, sel, poivre et laisser épaissir. Monter le gastro VSG EN PREMIER, sur un plan de travail lavé : pommes de terre, poireaux, protéines de soja, béchamel VSG, graines de sésame. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, ouvrir la farine de blé."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 18 (Lait de soja) : portion 3 ml × 50 = 0,15 L, mais quantité D18 = 1,5 L ; 30 ml par personne retenu, mais c'est peu pour 15 g de farine (béchamel classique ≈ 150 ml) : quantité à confirmer."
   ],
   [
    "à vérifier",
    "Ligne 14 (Thym) : jamais cité dans les phases."
   ],
   [
    "à vérifier",
    "Phase 1 (ligne 23) : « l'eau ou le bouillon » sans quantité ; ni eau ni bouillon dans la liste."
   ],
   [
    "à vérifier",
    "Ligne 17 Farine de blé : formule sur F3 (tous les repas) alors qu'elle ne sert plus qu'aux non-VSG ; passer sur D4 si souhaité."
   ]
  ],
  "source": {
   "onglet": "Gratin végan pommes de terre,",
   "gid": 2073802897
  }
 },
 "Hachis parmentier aux lentilles": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Pommes de terre",
    200,
    "g",
    "T",
    ""
   ],
   [
    "Lentilles vertes",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Champignons surgelés",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Fromage râpé",
    20,
    "g",
    "S",
    "Lait"
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Lait de soja",
    25,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Protéines de soja",
    5,
    "g",
    "T",
    "Soja",
    "À réhydrater"
   ],
   [
    "Cerneaux de noix",
    10,
    "g",
    "T",
    "Fruits à coque"
   ],
   [
    "Persil",
    0.02,
    "pièce",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson"
   ],
   [
    "Flocons de pomme de terre",
    5,
    "g",
    "G",
    "Sulfites",
    "Version VSG — topping à la place du fromage (vérifier : sans lait, sans gluten)"
   ],
   [
    "Carottes",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    "",
    "Eau de réhydratation des protéines de soja"
   ],
   [
    "Paprika",
    1,
    "g",
    "T",
    "",
    "Eau de réhydratation des protéines de soja"
   ],
   [
    "Harissa",
    1,
    "g",
    "T",
    "",
    "Eau de réhydratation des protéines de soja"
   ],
   [
    "Ail en poudre",
    0.3,
    "g",
    "T",
    "",
    "Ail moulu, eau de réhydratation des protéines de soja"
   ]
  ],
  "phases": [
   "Faire cuire les pommes de terre avec un fond d'huile. Ajouter un peu d'eau et couvrir. Cuire environ 30 minutes. Les réduire en purée avec le mixeur. Saler et poivrer. Ajouter persil haché.",
   "Réhydrater les protéines de soja à l'eau chaude épicée (curcuma, sel, poivre, paprika, harissa, ail moulu), les faire revenir avec de l'huile en incorporant progressivement de l'eau jusqu'à une texture proche de la viande, puis hacher au mixeur.",
   "Laver, éplucher les carottes et les oignons et les émincer au robot.",
   "Faire revenir les oignons dans un peu d'huile. Ajouter les champignons, puis les protéines de soja, ensuite de l’ail, puis les lentilles tout à la fin avec des noix concassées et laisser cuire pendant 5 à 10 minutes.",
   "DÉRIVATION VSG — AVANT d'incorporer le fromage : prélever la part de farce des VSG dans un gastro dédié, la recouvrir de purée (purée commune, sans produit laitier), parsemer de flocons de pomme de terre, SANS fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, incorporer le fromage au reste de la farce. Protéines de soja : étiquette « sans gluten » vérifiée.",
   "Laisser un peu refroidir et incorporer le fromage (parmesan) puis mélanger",
   "Disposer la préparation au fond du gastro",
   "Recouvrir le tout de purée de pommes de terre.",
   "Parsemer de fromage (ou de flocons de pommes de terre pour les vegans)",
   "Enfourner à 190°C pendant 45 minutes."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Lait de soja (C15) listé mais cité dans aucune phase (la purée de la phase 1 n'en parle pas)."
   ],
   [
    "à vérifier",
    "Flocons de pomme de terre (C20) : souvent conservés aux sulfites ; Sulfites mis par précaution (absent du tableau du Sheets). Vérifier aussi « sans lait, sans gluten » (F20)."
   ],
   [
    "à vérifier",
    "Phase 6 parle de « parmesan » alors que la liste dit « Fromage râpé » (C13) ; un parmesan à présure animale n'est pas végétarien."
   ],
   [
    "à vérifier",
    "Protéines de soja (C16) servies aux VSG : étiquette « sans gluten » à vérifier (rappelé en phase 5)."
   ],
   [
    "à vérifier",
    "L25 Harissa : vérifier l'étiquette (mélange d'épices, gluten possible selon la marque) — servie aussi aux VSG."
   ]
  ],
  "source": {
   "onglet": "Hachis parmentier aux lentilles",
   "gid": 1245273946
  }
 },
 "Haricots blancs mijotés à la tomate": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Quinoa",
    55,
    "g",
    "T",
    ""
   ],
   [
    "Haricots blancs",
    150,
    "g",
    "T",
    "",
    "En boîte"
   ],
   [
    "Courgettes",
    120,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    8,
    "ml",
    "T",
    ""
   ],
   [
    "Herbes de Provence",
    2,
    "g",
    "T",
    "",
    "En surgelé"
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Persil surgelé",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Menthe surgelée",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Ciboulette surgelée",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Tomates concassées",
    80,
    "g",
    "T",
    "",
    "En boîte"
   ]
  ],
  "phases": [
   "Émincer les oignons et couper les courgettes en demi-rondelles.",
   "Faire revenir les oignons dans l'huile d'olive. Ajouter l'ail puis les courgettes et cuire 5 à 8 minutes.",
   "Ajouter les haricots blancs égouttés / tomates concassées, les herbes, le sel et le poivre.",
   "Laisser mijoter à feu doux 20 minutes. Rectifier l'assaisonnement avant le service."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Quinoa (ligne 10) non cité dans les phases (accompagnement sans cuisson décrite)."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4), laissée vide."
   ],
   [
    "à vérifier",
    "Allergène Céleri : tableau Sheets = NON, recalculé (version standard) = OUI."
   ]
  ],
  "source": {
   "onglet": "Haricots blancs mijotés à la tomate",
   "gid": 1079406131
  }
 },
 "Houmous": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "Moyen-Orient",
  "valide": true,
  "ing": [
   [
    "Pois chiches en conserve",
    70,
    "g",
    "T",
    ""
   ],
   [
    "Tahin",
    15,
    "g",
    "T",
    "Sésame"
   ],
   [
    "Cumin",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Tamari",
    1,
    "ml",
    "T",
    "Soja",
    "Ou sauce soja"
   ]
  ],
  "phases": [
   "Mettre tous les ingrédients dans un récipient.",
   "Mixer longuement afin d'obtenir une consistance bien lisse. Ajouter un peu de jus des pois chiches si le houmous est trop épais."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 16 : la précision « Ou sauce soja » est dangereuse : la sauce soja contient du Gluten et la recette est servie à tous (VSG compris). N'utiliser que du tamari étiqueté sans gluten."
   ],
   [
    "à vérifier",
    "Ligne 12 : cumin 2 g/pers (100 g pour 3,5 kg de pois chiches) paraît élevé."
   ]
  ],
  "source": {
   "onglet": "Houmous",
   "gid": 1453631241
  }
 },
 "Laksa (soupe thaï)": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Nouilles de riz",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Tofu fumé",
    60,
    "g",
    "T",
    "Soja"
   ],
   [
    "Lait de coco",
    150,
    "ml",
    "T",
    ""
   ],
   [
    "Tamari",
    10,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Jus de citron",
    10,
    "ml",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Concentré de tomate",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Gingembre frais",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Citronnelle",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Coriandre fraîche",
    0.08,
    "pièce",
    "T",
    ""
   ]
  ],
  "phases": [
   "Préparer en amont : éplucher et râper le gingembre ; retirer les feuilles extérieures dures de la citronnelle et l'émincer finement ; couper le tofu fumé en dés ; laver et ciseler la coriandre. Tout organiser par bacs.",
   "Dans une grande marmite, porter à ébullition l'eau (quantité indiquée sur l'étiquette des cubes) avec les cubes de bouillon de légumes, le gingembre, la citronnelle et le concentré de tomate. Laisser frémir 15 minutes.",
   "Ajouter le lait de coco et le tamari, bien mélanger et poursuivre 5 minutes à petit frémissement, sans faire bouillir fort.",
   "Ajouter les dés de tofu fumé et laisser chauffer 5 minutes.",
   "Pendant ce temps, cuire les nouilles de riz dans une grande quantité d'eau bouillante selon le temps indiqué sur le paquet, puis les égoutter.",
   "Hors du feu, ajouter le jus de citron au bouillon et rectifier l'assaisonnement (tamari).",
   "Dresser : répartir les nouilles au fond des bols (ou des gastros) et verser le bouillon bien chaud par-dessus.",
   "Parsemer de coriandre ciselée au moment du service. Maintien en bain-marie à plus de 63 °C."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 13 Tamari servi à tous (VSG compris) : vérifier qu'il est certifié sans gluten (certains tamaris contiennent du blé)."
   ],
   [
    "à vérifier",
    "Phase 2 : l'eau du bouillon n'est pas dans la liste (comme l'eau dans les autres fiches) ; dosage selon l'étiquette des cubes."
   ]
  ],
  "source": {
   "onglet": "Laksa (soupe thaï)",
   "gid": 1347265705
  }
 },
 "Lasagnes aux épinards et à la ricotta": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Épinards",
    150,
    "g",
    "T",
    "",
    "En surgelés"
   ],
   [
    "Feuilles de lasagnes",
    70,
    "g",
    "S",
    "Gluten, Œufs"
   ],
   [
    "Feuilles de lasagnes sans gluten",
    70,
    "g",
    "G",
    "",
    "Pour les vegan Sans Gluten"
   ],
   [
    "Ricotta",
    60,
    "g",
    "S",
    "Lait"
   ],
   [
    "Tofu soyeux",
    60,
    "g",
    "G",
    "Soja",
    "Pour les vegan Sans Gluten"
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Muscade moulue",
    0.1,
    "g",
    "T",
    ""
   ],
   [
    "Sauce tomate",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Œufs",
    0.25,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Chapelure",
    4,
    "g",
    "S",
    "Gluten",
    "Ne pas mettre en sans gluten"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson"
   ],
   [
    "Fromage râpé",
    25,
    "g",
    "S",
    "Lait",
    "Finition (phase 5) — ne pas mettre en sans gluten"
   ]
  ],
  "phases": [
   "Décongeler les épinards puis les ESSORER énergiquement par poignées (presser fort, plusieurs fois) : c’est LE geste clé — des épinards mal essorés donnent une lasagne détrempée qui ne se tient pas à la découpe.",
   "Faire revenir les oignons émincés et l’ail dans l’huile d’olive, ajouter les épinards essorés et les faire « sécher » 5 minutes à feu vif en remuant. Saler, poivrer. Laisser tiédir.",
   "DÉRIVATION VSG — à faire AVANT l'appareil à la ricotta : prélever la part d'épinards revenus des VSG (150 g par personne) dans un cul-de-poule dédié, y mélanger le tofu soyeux écrasé, la muscade, sel, poivre. Monter le gastro VSG EN PREMIER, sur un plan de travail lavé : coulis, plaques de lasagnes SANS gluten, appareil épinards-tofu, coulis (2 à 3 couches). Ni ricotta, ni œuf, ni chapelure, ni fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, ouvrir les plaques de lasagnes classiques.",
   "Préparer l’appareil : mélanger la ricotta avec les œufs, et la muscade. Assaisonner GÉNÉREUSEMENT (la ricotta est fade par nature — goûter : le mélange doit avoir du caractère). Incorporer les épinards.",
   "Monter en gastros huilés : une louche de coulis au fond, plaques de lasagnes, appareil épinards-ricotta, coulis — répéter 2 à 3 fois selon la hauteur, terminer par plaques + coulis + fromage râpé.",
   "Cuire 30 minutes à 180° COUVERT d’aluminium (les plaques cuisent à la vapeur sans dessécher), puis 10-15 minutes À DÉCOUVERT pour gratiner.",
   "Laisser REPOSER 15 minutes hors du four avant la découpe : les parts se tiennent, la découpe est nette"
  ],
  "conseils": [
   "les deux gestes qui changent tout — l’essorage des épinards et le repos avant découpe. Vérifier que le montage garde assez de liquide (plaques couvertes de coulis aux angles) sinon les plaques restent dures. Version sans gluten possible avec des plaques de lasagnes sans gluten pour les VGSG, montées dans un gastro séparé."
  ],
  "problemes": [
   [
    "à vérifier",
    "Chapelure (ligne 20) : listée mais utilisée dans aucune phase de la version classique (seulement citée « ni chapelure » en phase 3)."
   ],
   [
    "à vérifier",
    "Feuilles de lasagnes (ligne 11) : souvent aux œufs, Œufs mis par précaution."
   ],
   [
    "à vérifier",
    "Feuilles de lasagnes sans gluten (ligne 12) : vérifier qu'elles sont sans œufs (version VSG)."
   ],
   [
    "à vérifier",
    "Muscade (ligne 17) : utilisée dans la version classique (phase 4) et VSG (phase 3) ; une seule ligne T, quantité commune."
   ]
  ],
  "source": {
   "onglet": "Lasagnes aux épinards et à la",
   "gid": 529059892
  }
 },
 "Lasagnes d'aubergines": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Feuilles de lasagnes",
    70,
    "g",
    "S",
    "Gluten, Œufs"
   ],
   [
    "Feuilles de lasagnes sans gluten",
    70,
    "g",
    "G",
    "",
    "Pour les vegan Sans Gluten"
   ],
   [
    "Aubergines",
    200,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Farine de riz",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Coulis de tomates",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Courgettes",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    "",
    "0.25 pièce par personne"
   ],
   [
    "Parmesan râpé",
    7,
    "g",
    "S",
    "Lait"
   ],
   [
    "Fromage râpé",
    25,
    "g",
    "S",
    "Lait"
   ],
   [
    "Herbes de Provence",
    0.5,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Préchauffer le four à 190°.",
   "Couper les aubergines (sans les peler) en tranches pas trop épaisses dans le sens de la longueur. Précuire les aubergines au four avec les oignons. Réserver.",
   "Dans une casserole, faire chauffer l’huile d’olive. Ajouter la farine et remuer bien. Incorporer progressivement le coulis puis le bouillon, jusqu'à obtenir une consistance moyennement liquide.",
   "Les ajouter dans la sauce tomate ainsi que les oignons. Saler, poivrer et parsemer d'herbes de Provence. Laisser cuire 30 minutes sur feu très doux, en remuant régulièrement.",
   "DÉRIVATION VSG — monter le plat VSG EN PREMIER, sur un plan de travail lavé : sauce, plaques de lasagnes SANS gluten, aubergines, sauce (3 couches), SANS parmesan ni fromage râpé. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). La sauce est commune (roux à la farine de riz ; bouillon : étiquette vérifiée). Ensuite seulement, ouvrir les plaques classiques et monter les plats standard.",
   "Couvrir le fond d'un plat à gratin de quelques cuillères de sauce. Recouvrir de feuilles de lasagne (sans les faire se chevaucher) puis de tranches d'aubergine. Saler, poivrer et parsemer de parmesan et d'une poignée de fromage râpé. Recommencer l'opération deux fois (soit 3 couches). Terminer par une bonne couche de fromage râpé.",
   "Enfourner pour 20 minutes."
  ],
  "conseils": [
   "⚠ Bouillon : vérifier la composition (céleri fréquent)."
  ],
  "problemes": [
   [
    "à vérifier",
    "L17 Courgettes (25 g) : jamais citées dans les phases ; le « Les » de la phase 4 est ambigu (courgettes ?)."
   ],
   [
    "à vérifier",
    "L18 Oignons : précuits avec les aubergines (phase 2) puis ajoutés à la sauce (phase 4) : clarifier."
   ],
   [
    "à vérifier",
    "L11 Feuilles de lasagnes sans gluten : vérifier qu’elles sont sans œufs (VSG)."
   ],
   [
    "à vérifier",
    "Allergène Œufs : feuilles de lasagnes classiques parfois aux œufs ; fiche Sheets = NON."
   ],
   [
    "à vérifier",
    "L19 Parmesan : présure animale (non végétarien strict) sauf équivalent « type parmesan »."
   ]
  ],
  "source": {
   "onglet": "Lasagnes d aubergines",
   "gid": 1646758437
  }
 },
 "Lasagnes végétariennes d'été": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Courgettes",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Aubergines",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Tomates concassées",
    160,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    7,
    "ml",
    "T",
    ""
   ],
   [
    "Feuilles de lasagnes sans gluten",
    40,
    "g",
    "G",
    ""
   ],
   [
    "Feuilles de lasagnes",
    40,
    "g",
    "S",
    "Gluten, Œufs"
   ],
   [
    "Béchamel",
    100,
    "g",
    "S",
    "Gluten, Lait",
    "1 sachet pour 5 personnes"
   ],
   [
    "Fromage râpé",
    30,
    "g",
    "S",
    "Lait"
   ]
  ],
  "phases": [
   "Préchauffer le four à 180 °C.",
   "Laver les légumes. Éplucher et émincer les oignons et l'ail. Couper les aubergines et les courgettes en petits cubes ; épépiner les poivrons et les couper en morceaux.",
   "Dans une grande marmite, faire revenir les oignons et l'ail dans l'huile d'olive, puis ajouter les aubergines et les laisser dorer.",
   "Ajouter les tomates concassées, saler, poivrer, couvrir et laisser mijoter 30 minutes à feu doux. Ajouter les poivrons et les courgettes et cuire encore 5 minutes. Réserver.",
   "DÉRIVATION VSG — monter le plat VSG EN PREMIER, sur un plan de travail lavé : sauce aux légumes, plaques de lasagnes SANS gluten, sauce aux légumes (2 à 3 couches), SANS béchamel ni fromage râpé. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Ensuite seulement, ouvrir les plaques classiques et la béchamel.",
   "Préparer la béchamel selon les indications du sachet.",
   "Monter en gastros huilés : béchamel, plaques de lasagnes, sauce aux légumes ; répéter 2 à 3 fois et terminer par la béchamel et le fromage râpé.",
   "Cuire 30 minutes à 180 °C couvert d'aluminium, puis 10 à 15 minutes à découvert pour gratiner.",
   "Laisser reposer 15 minutes hors du four avant de découper."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Origine vide (cellule I4)."
   ],
   [
    "à vérifier",
    "Ligne 18 (Feuilles de lasagnes) : Œufs ajouté (feuilles souvent aux œufs) ; à confirmer sur l'étiquette."
   ],
   [
    "à vérifier",
    "Allergène Œufs : NON dans le tableau du Sheets, mais présent via Feuilles de lasagnes (allergène caché probable, étiquette à vérifier)."
   ]
  ],
  "source": {
   "onglet": "Lasagnes végétariennes d été",
   "gid": 132764617
  }
 },
 "Macédoine de légumes": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Macédoine de légumes",
    100,
    "g",
    "T",
    "",
    "Surgelée ou boîte"
   ],
   [
    "Mayonnaise",
    10,
    "g",
    "S",
    "Œufs, Moutarde, Sulfites"
   ],
   [
    "Mayonnaise vegan",
    10,
    "g",
    "G",
    "Soja, Moutarde, Sulfites",
    "Version VSG — sans œuf ; étiquette « sans gluten » vérifiée"
   ],
   [
    "Moutarde",
    5,
    "g",
    "T",
    "Moutarde, Sulfites",
    "≈ 1 c. à café par personne"
   ],
   [
    "Échalotes",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ]
  ],
  "phases": [
   "Égoutte bien la macédoine et rince-la sous l’eau froide.",
   "DÉRIVATION VSG — à faire AVANT la sauce classique : dans un bac dédié, mélanger la part de macédoine des VSG (100 g par personne) avec la mayonnaise vegan et la moutarde (étiquette « sans gluten » vérifiée), saler, poivrer. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au frais. Ensuite seulement, préparer la sauce à la mayonnaise classique pour le reste.",
   "Dans un grand bol, mélange la mayonnaise et la moutarde. Sale et poivre.",
   "Ajoute la macédoine égouttée, puis mélange délicatement pour bien enrober les légumes.",
   "Réserve au frais 30 minutes avant de servir pour plus de fraîcheur."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Persil : quantité D15 = 1 botte alors que 0,01 × 50 = 0,5 botte (arrondi à la botte entière ?). Portion conservée."
   ],
   [
    "à vérifier",
    "Tableau du Sheets : Lait = OUI, mais aucun ingrédient laitier dans la liste (mayonnaise classique sans lait). Lait non repris ; vérifier la mayonnaise utilisée."
   ],
   [
    "à vérifier",
    "Sulfites ajoutés par précaution (vinaigre de la mayonnaise ; moutarde de Dijon souvent au disulfite) : absent du tableau du Sheets."
   ],
   [
    "à vérifier",
    "Soja mis pour la mayonnaise vegan (C12, souvent à base de soja) : version VSG seulement, absent du tableau du Sheets."
   ],
   [
    "à vérifier",
    "Échalotes (C14) et persil (C15) listés mais cités dans aucune phase."
   ]
  ],
  "source": {
   "onglet": "Macédoine de légumes",
   "gid": 39299744
  }
 },
 "Moussaka végétarienne": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Aubergines",
    100,
    "g",
    "T",
    ""
   ],
   [
    "Courgettes",
    150,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    3,
    "g",
    "T",
    "",
    "Écrasé — 0,5 gousse par personne"
   ],
   [
    "Tomates concassées",
    100,
    "g",
    "T",
    "",
    "Avec le jus"
   ],
   [
    "Feta",
    15,
    "g",
    "S",
    "Lait",
    "Émiettée (NON VEGAN)"
   ],
   [
    "Tofu soyeux",
    22,
    "g",
    "T",
    "Soja"
   ],
   [
    "Riz",
    60,
    "g",
    "T",
    "",
    "En accompagnement"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "+ fines herbes"
   ],
   [
    "Fines herbes",
    2,
    "g",
    "T",
    "",
    "Surgelées"
   ]
  ],
  "phases": [
   "Couper les aubergines, dans le sens de la longueur, en tranches épaisses (option : faites-les dégorger avec du sel pendant une heure).",
   "Couper les courgettes en tranches moyennes et les poivrons en lamelles.",
   "Épépiner et couper les poivrons en lanières.",
   "Cuire le tout séparément dans des gastro au four avec un peu de vapeur pendant 20 à 25 min à 180°.",
   "Peler les oignons et l'ail. Couper les oignons en rondelles, écraser l'ail. Faites-les revenir au four (ou dans une poêle) avec de l'huile d'olive.",
   "Ajouter les tomates en dés, avec le jus, saler, poivrer et parsemer de fines herbes. Laisser mijoter pendant 30 minutes.",
   "DÉRIVATION VSG — monter le gastro VSG EN PREMIER, avec des ustensiles dédiés : mêmes couches de légumes et de tomate, recouvertes de tofu soyeux, SANS feta. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ensuite seulement, monter les gastros standard (tofu soyeux + feta). Riz d'accompagnement commun, cuit à part.",
   "Huiler un gastro. Mettre une couche d'aubergine, une couche de courgettes, une couche de poivrons, une couche de tomate avec le jus.",
   "Recouvrir de tofu soyeux et de feta. Recommencer. Terminer par une couche d'aubergine.",
   "Préchauffer le four à 160°. Laisser cuire pendant 25 min, jusqu'à ce que le jus commence à bouillir dans le plat."
  ],
  "conseils": [
   "⚠ Lait : feta. Soja : tofu soyeux. Version vegan possible sans la feta."
  ],
  "problemes": [
   [
    "à vérifier",
    "Phases 2 et 3 (lignes 22-23) redondantes : les poivrons sont coupés deux fois (lamelles puis lanières)."
   ],
   [
    "à vérifier",
    "Ligne 18 Riz (60 g, « en accompagnement ») : aucune phase de cuisson ni de service."
   ],
   [
    "à vérifier",
    "Ligne 20 Fines herbes : absent du référentiel (nouvel ingrédient créé)."
   ]
  ],
  "source": {
   "onglet": "Moussaka végétarienne",
   "gid": 1951582369
  }
 },
 "Nouilles sautées aux légumes": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Sucre roux",
    3,
    "g",
    "T",
    "",
    "Pour la sauce"
   ],
   [
    "Sauce soja",
    7.5,
    "ml",
    "S",
    "Gluten, Soja",
    "Pour la sauce"
   ],
   [
    "Vinaigrette à l'huile de sésame de riz",
    10,
    "ml",
    "T",
    "Sésame, Sulfites",
    "Pour la sauce — Prendre bouteille spéciale vinaigrette huile de sésame"
   ],
   [
    "Nouilles de riz",
    70,
    "g",
    "T",
    ""
   ],
   [
    "Champignons surgelés",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Courgettes",
    85,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons verts",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Aubergines",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.08,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Graines de courge",
    10,
    "g",
    "T",
    "",
    "A griller"
   ],
   [
    "Ail",
    2.5,
    "g",
    "T",
    ""
   ],
   [
    "Graines de sésame",
    3,
    "g",
    "T",
    "Sésame",
    "Garniture"
   ]
  ],
  "phases": [
   "Préparer en amont : éplucher et émincer les oignons, hacher l'ail ; laver les courgettes et les aubergines, les couper en dés ; laver et épépiner les poivrons verts, les couper en lanières. Tout organiser par bacs.",
   "Griller les graines de courge à sec sur une plaque, au four à 160 °C, 10 à 15 minutes, jusqu'à ce qu'elles dorent. Réserver.",
   "Délayer les cubes de bouillon de légumes dans l'eau chaude (quantité indiquée sur l'étiquette).",
   "Cuire les nouilles de riz dans une grande quantité d'eau bouillante selon le temps indiqué sur le paquet, les égoutter et les rincer à l'eau froide pour qu'elles ne collent pas.",
   "Dans une grande sauteuse (ou un wok), faire revenir les oignons et l'ail 2 minutes avec un peu de bouillon, puis ajouter les aubergines, les poivrons, les courgettes et les champignons surgelés. Cuire 10 minutes à feu vif en remuant, en mouillant de bouillon au besoin.",
   "Ajouter les nouilles égouttées aux légumes et bien mélanger.",
   "DÉRIVATION VSG — la sauce soja contient du gluten : AVANT de préparer la sauce, mélanger dans un bol dédié la part de sucre roux et de vinaigrette à l'huile de sésame des VSG, SANS sauce soja. Prélever la part VSG de nouilles aux légumes dans un gastro dédié et la napper de cette sauce. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ensuite seulement, préparer la sauce du reste avec la sauce soja.",
   "Sauce : mélanger le sucre roux, la vinaigrette à l'huile de sésame (bouteille spéciale, bien agitée) et la sauce soja. La verser sur les nouilles aux légumes et mélanger sur le feu jusqu'à ce que tout soit bien chaud.",
   "Au service, parsemer de graines de courge grillées et de graines de sésame (part VSG comprise, avec une cuillère dédiée)."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 12 : aucun remplaçant G pour la sauce soja (ex. Tamari sans gluten) ; la version VSG perd la sauce soja."
   ],
   [
    "à vérifier",
    "Ligne 13 : composition de la vinaigrette à l'huile de sésame (vinaigre → Sulfites ; parfois soja ou moutarde) à contrôler sur l'étiquette."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4)."
   ],
   [
    "à vérifier",
    "Aucune matière grasse dans la liste : les légumes sont revenus au bouillon (seul liquide de cuisson listé). Ajouter une huile si l'équipe préfère les faire sauter à l'huile."
   ]
  ],
  "source": {
   "onglet": "Nouilles sautées aux légumes",
   "gid": 255840900
  }
 },
 "Paella végétarienne": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Riz",
    68,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.1,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Oignons",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    55,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons verts",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Petits pois",
    25,
    "g",
    "T",
    "",
    "Frais ou surgelés"
   ],
   [
    "Haricots verts",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Tomates concassées",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Pois chiches en conserve",
    35,
    "g",
    "T",
    "",
    "Optionnel, mais donne de la consistance et des protéines"
   ],
   [
    "Ail en poudre",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    "",
    "≈ 1/3 c. à café par personne"
   ],
   [
    "Paprika fumé",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "≈ 2 c. à café par personne"
   ],
   [
    "Courgettes",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Citrons jaunes",
    0.1,
    "pièce",
    "T",
    "",
    "Garniture optionnelle (phases 6 et 8), en quartiers"
   ],
   [
    "Olives vertes",
    7,
    "g",
    "T",
    "",
    "Garniture optionnelle (phases 6 et 8)"
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    "",
    "Garniture optionnelle (phases 6 et 8), haché"
   ]
  ],
  "phases": [
   "Préparer les légumes : Émincer l’oignon. Couper les poivrons en lanières, les haricots en tronçons.",
   "Base aromatique : Dans une grande poêle à paella (ou un gastro), chauffer l’huile d’olive. Faire revenir l’oignon et l’ail quelques minutes. Ajouter les poivrons, la courgette et les haricots verts. Faire revenir 5 min.",
   "Tomates & épices : Ajouter les tomates concassées, le paprika fumé, l’ail en poudre, le curcuma (infusé dans un peu de bouillon). Laisser mijoter 5 min.",
   "Cuisson du riz : Verser le riz et bien l’enrober dans la sauce. Ajouter tout le bouillon chaud d’un coup. Mélanger une seule fois, puis laisser cuire à feu moyen environ 18-20 min, sans remuer (comme pour une vraie paella).",
   "Ajouter les garnitures : À mi-cuisson, disposer les petits pois et les pois chiches par-dessus. Éteindre le feu 10 min avant fin de cuisson : Ne pas mélanger, laisser le riz absorber.",
   "Repos et finition : Quand le riz est cuit et le liquide absorbé, couvrir et laisser reposer 5 min hors du feu. Décorer de quartiers de citron, d’olives, de persil haché.",
   "Astuce : Pour obtenir la fameuse socarrat (croûte de riz grillée au fond), augmenter légèrement le feu les 2 dernières minutes de cuisson, sans remuer.",
   "Option garniture : quartiers de citron, olives vertes, persil frais"
  ],
  "conseils": [
   "Bouillon : vérifier la composition (céleri fréquent)."
  ],
  "problemes": [
   [
    "à vérifier",
    "Phase 2 (ligne 25) : « faire revenir l'oignon et l'ail » alors que seul l'ail en poudre est listé, ajouté en phase 3. Doublon à clarifier."
   ],
   [
    "à vérifier",
    "Phases 5 et 7 : « éteindre le feu 10 min avant la fin » puis « augmenter le feu les 2 dernières minutes » (socarrat) : consignes contradictoires."
   ]
  ],
  "source": {
   "onglet": "Paella végétarienne",
   "gid": 1355601839
  }
 },
 "Pains pita garnis": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Moyen-Orient",
  "valide": true,
  "ing": [
   [
    "Pains pita",
    1,
    "pièce",
    "S",
    "Gluten"
   ],
   [
    "Pains pita sans gluten",
    1,
    "pièce",
    "G",
    "",
    "Version VSG — vegan et « sans gluten » vérifiés (sinon galette 100 % maïs)"
   ],
   [
    "Concombres",
    0.15,
    "pièce",
    "T",
    ""
   ],
   [
    "Oignons rouges",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Olives noires dénoyautées",
    7,
    "g",
    "T",
    ""
   ],
   [
    "Feta",
    25,
    "g",
    "S",
    "Lait"
   ],
   [
    "Pois chiches en conserve",
    30,
    "g",
    "G",
    "",
    "Option VSG"
   ],
   [
    "Tomates",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons verts",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    0.8,
    "g",
    "T",
    ""
   ],
   [
    "Salade verte",
    0.08,
    "pièce",
    "T",
    ""
   ],
   [
    "Yaourt de soja",
    13,
    "g",
    "T",
    "Soja"
   ],
   [
    "Huile d'olive",
    15,
    "ml",
    "T",
    "",
    "1 cuillère à soupe par personne"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "",
    "≈ 1 c. à café par personne"
   ],
   [
    "Origan",
    0.4,
    "g",
    "T",
    "",
    "≈ 1/2 c. à café par personne"
   ],
   [
    "Sucre",
    1.25,
    "g",
    "T",
    "",
    "Sauce au yaourt (phase 3)"
   ]
  ],
  "phases": [
   "Peler et amasser le concombre en petits dés et l'oignon en rondelles. Couper les olives en fines rondelles et la feta en petits dés.",
   "Laver les tomates et les poivrons. Épépiner les poivrons. Couper les tomates et les poivrons en petits dés. Laver et émincer la laitue en julienne.",
   "Dans un saladier : mélanger l'huile d'olive, le yaourt, le jus de citron, l'ail préalablement haché et l'origan, le sucre, le sel et le poivre.",
   "DÉRIVATION VSG — AVANT de toucher aux pains pita classiques : sur une plaque propre posée au niveau le plus haut, toaster d'abord les pains sans gluten ; les garnir sur une planche lavée de légumes, sauce au yaourt de soja et pois chiches égouttés, SANS feta. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Les dés de feta restent dans un bac séparé, ajoutés uniquement aux pitas classiques.",
   "Toaster légèrement les pains pita. Ouvrez-les et garnissez-les généreusement du mélange. Refermer."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Pains pita (ligne 10) : peuvent contenir Sésame ou Lait selon la marque."
   ],
   [
    "à vérifier",
    "Phase 1 (C26) : « Peler et amasser le concombre en petits dés » — « amasser » probablement pour « détailler » ; non corrigé faute de certitude."
   ],
   [
    "à vérifier",
    "Phase 2 (C27) : « laitue » = ligne « Salade verte » (ligne 20)."
   ]
  ],
  "source": {
   "onglet": "Pains pita garnis",
   "gid": 467778387
  }
 },
 "Pâtes au pesto": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Pâtes",
    90,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Pâtes sans gluten",
    90,
    "g",
    "G",
    ""
   ],
   [
    "Pesto",
    30,
    "g",
    "S",
    "Lait, Fruits à coque",
    "≈ 2 c. à soupe par personne (NON VEGAN : lait, fruits à coque)"
   ],
   [
    "Fromage râpé",
    15,
    "g",
    "S",
    "Lait"
   ],
   [
    "Tomates séchées",
    12,
    "g",
    "G",
    "Sulfites",
    "Alternative vegan — pesto de tomates séchées"
   ],
   [
    "Amandes",
    8,
    "g",
    "G",
    "Fruits à coque"
   ],
   [
    "Ail",
    1.25,
    "g",
    "G",
    ""
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "G",
    "",
    "Ou récupérer une partie de l'huile des tomates séchées"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "G",
    "Sulfites",
    "1 c. à café par personne"
   ],
   [
    "Basilic",
    0.01,
    "pièce",
    "G",
    ""
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — à faire EN PREMIER : préparer le pesto VSG (étapes 4 à 6) dans un mixeur et un bac dédiés. Cuire les pâtes sans gluten AVANT les pâtes classiques, dans une casserole, une eau et une passoire dédiées (jamais l'eau des pâtes de blé). Les mélanger au pesto VSG. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Le pesto du commerce (parmesan) et le fromage râpé sont réservés aux pâtes classiques.",
   "Faire cuire les pâtes al dente dans un grand volume d'eau bouillante salée, avec une cuillère à soupe d'huile.",
   "Mélanger les pâtes et le pesto. Servir immédiatement.",
   "Pesto VSG : dans un mixeur lavé juste avant, mettre les tomates séchées, les amandes, l'ail et le basilic.",
   "Mixer en versant l'huile d'olive petit à petit jusqu'à obtenir une texture crémeuse mais un peu granuleuse.",
   "Rectifier avec un peu de jus de citron, sel et poivre."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "L13 Fromage râpé : aucune phase ne dit quand l’ajouter (seulement « réservé aux pâtes classiques » en phase 1)."
   ],
   [
    "à vérifier",
    "Phase 2 : « une cuillère à soupe d'huile » dans l’eau des pâtes, non comptée dans la liste (L17 = huile du pesto VSG)."
   ],
   [
    "à vérifier",
    "L12 Pesto : parmesan à présure animale possible (végétarien strict)."
   ],
   [
    "à vérifier",
    "Allergène Sulfites (VSG) : tomates séchées et jus de citron ; fiche Sheets = NON."
   ]
  ],
  "source": {
   "onglet": "Pâtes au pesto",
   "gid": 1318612343
  }
 },
 "Pâtes bolognaises": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Pâtes",
    85,
    "g",
    "S",
    "Gluten, Œufs",
    "Penne, spaghetti, farfalle..."
   ],
   [
    "Pâtes sans gluten",
    85,
    "g",
    "G",
    ""
   ],
   [
    "Protéines de soja",
    10,
    "g",
    "T",
    "Soja",
    "À prendre en vrac"
   ],
   [
    "Tomates concassées",
    17,
    "g",
    "T",
    "",
    "Boîte : prendre selon poids net égoutté"
   ],
   [
    "Sauce tomate",
    35,
    "g",
    "T",
    ""
   ],
   [
    "Concentré de tomate",
    2.5,
    "g",
    "T",
    ""
   ],
   [
    "Champignons surgelés",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1.1,
    "g",
    "T",
    ""
   ],
   [
    "Fromage râpé",
    25,
    "g",
    "S",
    "Lait",
    "Pour gratiner"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson de la sauce"
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Harissa",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Ail en poudre",
    0.3,
    "g",
    "T",
    "",
    "« Ail moulu » de la phase 3"
   ],
   [
    "Origan",
    0.4,
    "g",
    "T",
    ""
   ],
   [
    "Basilic",
    0.13,
    "pièce",
    "T",
    "",
    "En bottes"
   ]
  ],
  "phases": [
   "Émincer l'oignon",
   "Laver et couper les champignons en fines lamelles",
   "Réhydrater les protéines de soja en les couvrant d'eau chaude. les épicer (curcuma, harissa, sel, poivre, ail moulu) et faire revenir sur le feu avec huile d'olive et rajout d'eau progressif, puis hacher au mixeur, Réserver",
   "Dans une cocotte, verser un fond d'huile d'olive puis : les oignons, jusqu'à ce qu'ils soient tendres. Puis les champignons jusqu'à ce qu'ils aient rendu leur eau. Saler. Ajouter les protéines, mélanger et laisser mijoter une dizaine de minutes",
   "Ajouter les tomates en boîte coupées en cubes et la sauce tomate, la tomate concentrée et épicer (sel, poivre, piment rouge ou harissa)",
   "Ajouter l'ail haché, l'origan et le basilic. Laissez cuire la sauce tomate environ 1 heure à feu doux en découvrant légèrement",
   "DÉRIVATION VSG — cuire les pâtes sans gluten EN PREMIER, dans une casserole, une eau et une passoire dédiées (jamais l'eau des pâtes de blé). Les mettre dans un gastro dédié et les napper de sauce (sauce commune, vegan). Pas de fromage sur ce gastro. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Le fromage râpé reste à part, servi uniquement avec les pâtes classiques. Protéines de soja et sauce tomate : étiquettes « sans gluten » vérifiées.",
   "Cuire les pâtes dans un grand volume d'eau salé, puis les égoutter. Les mettre dans un gastro dans l'étuve. Servir les pâtes bien chaudes, en versant la sauce dessus. Proposer du fromage râpé à mettre sur le mélange"
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 16 / phase 2 : champignons surgelés, mais la phase dit « laver et couper en fines lamelles »."
   ],
   [
    "à vérifier",
    "Ligne 10 (Pâtes) : Œufs ajouté (certaines pâtes en contiennent) ; à confirmer sur l'étiquette."
   ],
   [
    "à vérifier",
    "Allergène Œufs : NON dans le tableau du Sheets, mais présent via Pâtes (allergène caché probable, étiquette à vérifier)."
   ]
  ],
  "source": {
   "onglet": "Pâtes bolognaises",
   "gid": 1651545113
  }
 },
 "Pâtes gratinées aux légumes du soleil": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Pâtes",
    60,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Pâtes sans gluten",
    60,
    "g",
    "G",
    "",
    "Version VSG — vérifier : sans œuf"
   ],
   [
    "Poivrons verts",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Tomates",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.02,
    "pièce",
    "T",
    "",
    "Haché"
   ],
   [
    "Lait de soja",
    50,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Yaourt de soja",
    25,
    "g",
    "T",
    "Soja",
    "0.25 pièce par personne"
   ],
   [
    "Crème de soja",
    50,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Œufs",
    0.5,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Fromage râpé",
    20,
    "g",
    "S",
    "Lait"
   ],
   [
    "Piments verts",
    1,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — à faire EN PREMIER : gastro chemisé dédié. Y étaler les pâtes sans gluten et la part de légumes hachés des VSG. Préparer la sauce commune (eau, lait, crème, yaourt de soja, sel, poivre, piment) SANS œufs ; en verser la part des VSG sur ce gastro. Pas de fromage. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans). Les pâtes sans gluten cuisent plus vite : contrôler après 15 min. Ensuite seulement, ajouter les œufs au reste de la sauce pour les gastros standard.",
   "Étaler les pâtes dans un gastro AVEC DU PAPIER CUISSON",
   "Hacher le poivron vert, la tomate, l'oignon et le persil. Disposer le tout sur les pâtes et mélanger avec une spatule.",
   "Dans un saladier, ajouter l’eau, le lait, la crème, le yaourt, les œufs (option), sel, poivre, piment doux. Mélangez bien le tout au fouet pour faire une belle sauce.",
   "Verser la sauce sur les pâtes, et bien l’étaler sur toutes les pâtes.",
   "Placer le tout au four à 160 degrés pendant 20 minutes.",
   "Retirer le plat du four et ajouter le fromage ensuite remettre au four à 160° pendant 10 minutes."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Persil : quantité D15 = 2 bottes alors que 0,02 × 80 = 1,6 (arrondi à la botte entière ?). Portion conservée."
   ],
   [
    "à vérifier",
    "Pâtes sans gluten (C11) : vérifier « sans œuf » (F11), sinon la version VSG contiendrait des œufs."
   ],
   [
    "à vérifier",
    "Pâtes (C10) : Gluten ; vérifier qu'elles sont sans œuf (Œufs déjà déclaré en standard)."
   ]
  ],
  "source": {
   "onglet": "Pâtes gratinées aux légumes d",
   "gid": 1126112506
  }
 },
 "Poêlée aux légumes racines et pois chiches": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Carottes",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Panais",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Pommes de terre",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Pois chiches en conserve",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    "",
    "Phase 5"
   ],
   [
    "Romarin",
    0.2,
    "g",
    "T",
    "",
    "Phase 5"
   ]
  ],
  "phases": [
   "Éplucher et couper les légumes en cubes.",
   "Faire revenir oignons + ail dans l’huile.",
   "Précuire les légumes au four préchauffé à 180°C : 20 min.",
   "Terminer la cuisson au faitout avec les oignons.",
   "Ajouter les pois chiches avec le thym et le romarin, poursuivre la cuisson 15 min à couvert.",
   "Rectifier l’assaisonnement."
  ],
  "conseils": [],
  "problemes": [],
  "source": {
   "onglet": "Poêlée aux légumes racines et",
   "gid": 295469599
  }
 },
 "Poêlée de poivrons à l’ail et au basilic": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Poivrons rouges",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons verts",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons jaunes",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Basilic",
    0.13,
    "pièce",
    "T",
    "",
    "Botte"
   ],
   [
    "Huile d'olive",
    3,
    "ml",
    "T",
    ""
   ]
  ],
  "phases": [
   "Couper les poivrons en lanières et les faire revenir dans l’huile d’olive avec l’ail émincé jusqu’à ce qu’ils soient tendres.",
   "Saler, poivrer et ajouter le basilic juste avant de servir."
  ],
  "conseils": [],
  "problemes": [],
  "source": {
   "onglet": "Poêlée de poivrons à l ail et",
   "gid": 328529419
  }
 },
 "Poêlée paysanne vegan aux pois chiches": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Salade verte",
    0.09,
    "pièce",
    "T",
    ""
   ],
   [
    "Poêlée paysanne surgelée",
    250,
    "g",
    "T",
    ""
   ],
   [
    "Pois chiches en conserve",
    55,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Tomates concassées",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    7,
    "ml",
    "T",
    ""
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Cumin",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Herbes de Provence",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.02,
    "pièce",
    "T",
    ""
   ],
   [
    "Pommes de terre",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Paprika fumé",
    1,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Cuire la poêlée paysanne : verser directement les 25 kg de poêlée paysanne encore surgelée dans la sauteuse, marmite basculante ou sur plaques. Ajouter l'huile et cuire à découvert, afin de permettre à l'eau des légumes surgelés de s'évaporer. 👉 C'est le point important : ne pas chercher à faire mijoter la poêlée dans son eau.",
   "Assaisonner : lorsque les légumes commencent à être bien chauds et que l'excédent d'eau s'est évaporé, ajouter : ail ; paprika fumé ; cumin ; herbes de Provence ; poivre. Mélanger délicatement.",
   "Ajouter la tomate : incorporer les 5 kg de tomates concassées. Poursuivre la cuisson 10 à 15 minutes à découvert, jusqu'à obtenir une sauce qui enrobe les légumes sans être liquide.",
   "Ajouter les pois chiches : ajouter les pois chiches égouttés en fin de cuisson. Mélanger délicatement pour éviter de les écraser.",
   "Finaliser : ajouter le jus de citron et le persil. Goûter et rectifier le sel.",
   "Pommes de terre — à lancer en même temps que la phase 1 : éplucher les pommes de terre, les couper en dés, les disposer dans des plaques à four avec un filet d'huile d'olive, saler, et cuire au four à 200 °C pendant 20 minutes. Les ajouter à la poêlée avec les pois chiches (phase 4) et mélanger délicatement."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 10 Salade verte : utilisée dans aucune phase (accompagnement ?). Quantité 0,09 × 50 = 4,5 → 5 pièces : cohérent (arrondi à la salade entière)."
   ],
   [
    "à vérifier",
    "Phases 1 et 3 : « 25 kg de poêlée » et « 5 kg de tomates » correspondent à 100 personnes, alors que la fiche est calculée pour 50 (12,5 kg et 2,5 kg). Remplacer par « la quantité prévue »."
   ],
   [
    "à vérifier",
    "Ligne 11 Poêlée paysanne surgelée : vérifier la composition (certaines recettes du commerce contiennent lardons, beurre ou crème — incompatible Vegan/VSG). Aucun allergène retenu."
   ]
  ],
  "source": {
   "onglet": "Poêlée paysanne vegan aux pois chiches",
   "gid": 1237436560
  }
 },
 "Pommes de terre aux carottes, petits pois et tofu vegan": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Pommes de terre",
    150,
    "g",
    "T",
    ""
   ],
   [
    "Petits pois carottes",
    125,
    "g",
    "T",
    "",
    "Frais ou surgelés"
   ],
   [
    "Tofu fumé",
    70,
    "g",
    "T",
    "Soja",
    "Ou nature"
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "≈ 1 c. à café par personne — 6 ml"
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Crème de soja",
    40,
    "ml",
    "T",
    "Soja",
    "Sauce crémeuse à la moutarde (vegan)"
   ],
   [
    "Moutarde",
    5,
    "g",
    "T",
    "Moutarde, Sulfites",
    "≈ 5 g par personne — 1 c. à café (Dijon) par personne"
   ],
   [
    "Jus de citron",
    2.5,
    "ml",
    "T",
    "",
    "Quelques gouttes par personne"
   ],
   [
    "Paprika",
    1,
    "g",
    "T",
    "",
    "Pour dorer le tofu (phase 6)"
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    "",
    "Pour dorer le tofu (phase 6)"
   ]
  ],
  "phases": [
   "Cuire les légumes",
   "Couper les pommes de terre en dés, les disposer dans un gastro et assaisonner des herbes et un peu d’huile d’olive. Rôtir 190 °C, 20–25 min.",
   "Réchauffer les petits pois carottes 5 min (ou les ajouter surgelés directement au montage).",
   "Faire revenir les oignons dans un peu d’huile d’olive",
   "Préparer le tofu, les couper en dés.",
   "Faire dorer au four 10 mn ou à la poêle dans un peu d’huile avec paprika + cumin.",
   "Sauce moutarde : Mélanger crème végétale + moutardes + jus de citron.",
   "Chauffer doucement dans une petite casserole (ne pas faire bouillir la sauce). Rectifier l’assaisonnement.",
   "Mélanger les légumes rôtis + tofu.",
   "Servir nappé de sauce moutarde et parsemer d’herbes fraîches."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 2 (C21) : « assaisonner des herbes » — herbes non précisées (seul le persil, ligne 15, est listé)."
   ],
   [
    "à vérifier",
    "Moutarde (ligne 17) : la moutarde de Dijon contient généralement des sulfites ; Sulfites ajouté (NON dans le tableau Sheets)."
   ],
   [
    "à vérifier",
    "Huile d'olive (ligne 14) : précision « 6 ml » alors que portion/quantité donnent 5 ml par personne."
   ],
   [
    "à vérifier",
    "Écart allergène Sulfites : tableau Sheets = NON, calculé = présent (standard + VSG)."
   ]
  ],
  "source": {
   "onglet": "Pommes de terre aux carottes,",
   "gid": 904807505
  }
 },
 "Quiche vegan au tofu soyeux": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Carottes",
    75,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Brocolis",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Tofu soyeux",
    50,
    "g",
    "T",
    "Soja"
   ],
   [
    "Crème de soja",
    25,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Moutarde",
    5,
    "g",
    "T",
    "Moutarde, Sulfites",
    "≈ 1 c. à café par personne"
   ],
   [
    "Fécule de maïs",
    3,
    "g",
    "T",
    "",
    "≈ 1 c. à café par personne"
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Faire revenir les légumes avec du sel, du poivre et du thym.",
   "Dans un saladier, battre le tofu soyeux avec la crème, la moutarde et la maïzena.",
   "Déposer les légumes dans un gastro recouvert de papier cuisson et recouvrir de la préparation au tofu soyeux.",
   "Enfourner pour 30min à 180°"
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 2 « maïzena » = L16 Fécule de maïs."
   ],
   [
    "à vérifier",
    "Phase 1 : huile de cuisson des légumes non listée."
   ],
   [
    "à vérifier",
    "Allergène Sulfites : la moutarde en contient souvent (E224) ; fiche Sheets = NON."
   ]
  ],
  "source": {
   "onglet": "Quiche vegan au tofu soyeux",
   "gid": 503588864
  }
 },
 "Ratatouille": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Courgettes",
    100,
    "g",
    "T",
    ""
   ],
   [
    "Tomates",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Aubergines",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Tofu nature",
    40,
    "g",
    "T",
    "Soja"
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1.25,
    "g",
    "T",
    ""
   ],
   [
    "Protéines de soja",
    15,
    "g",
    "T",
    "Soja"
   ],
   [
    "Riz",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "Cuisson des légumes"
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    "",
    "Phase 4"
   ],
   [
    "Laurier (feuilles)",
    0.1,
    "pièce",
    "T",
    "",
    "Phase 4"
   ]
  ],
  "phases": [
   "Préchauffer le four à 180°",
   "Laver les légumes. Peler l'aubergine. Épépiner le poivron.",
   "Couper l'oignon en quartier, les courgettes en 2 dans le sens de la longueur puis en tronçons d'environ 1,5 cm et les tomates poivrons et aubergines en gros dés.",
   "Déposer tous les ingrédients dans la sauteuse ou dans un plat allant au four. Huiler, saler et poivrer. Ajouter du thym et du laurier ou à défaut des herbes de Provence. Bien mélanger le tout.",
   "Mettre au four chaud pendant 1h en mélangeant régulièrement (tous les 1/4 d’heure environ)."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Lignes 14, 16, 17, 18 : tofu, ail, protéines de soja et riz ne sont pas cités explicitement dans les phases (pas de réhydratation des protéines de soja ni de cuisson du riz)."
   ]
  ],
  "source": {
   "onglet": "Ratatouille",
   "gid": 552954308
  }
 },
 "Repas de fêtes": {
  "type": "Repas complet",
  "regime": "Végétarien",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Panais",
    167,
    "g",
    "T",
    "",
    "Velouté (1 kg pour 6)"
   ],
   [
    "Poires",
    0.5,
    "pièce",
    "T",
    "",
    "1/3 dans le velouté, 1/6 en dés pour la garniture (3 poires pour 6)"
   ],
   [
    "Bouillon de légumes (cubes)",
    0.5,
    "pièce",
    "T",
    "Céleri",
    "1/3 de cube pour le velouté + 1/6 pour la sauce"
   ],
   [
    "Crème de soja",
    7.5,
    "ml",
    "T",
    "Soja",
    "Velouté (« Sojami cuisine », 3 c. à soupe pour 6)"
   ],
   [
    "Jus de citron",
    2,
    "ml",
    "T",
    "Sulfites",
    "Un filet sur les dés de poire"
   ],
   [
    "Flocons d'avoine sans gluten",
    8,
    "g",
    "T",
    "",
    "Granola salé (50 g pour 6)"
   ],
   [
    "Noisettes concassées",
    5,
    "g",
    "T",
    "Fruits à coque",
    "Granola salé (une poignée pour 6)"
   ],
   [
    "Huile de tournesol",
    7.5,
    "ml",
    "T",
    "",
    "2,5 ml pour le granola + 5 ml pour la farce"
   ],
   [
    "Sel fin",
    0.4,
    "g",
    "T",
    "",
    "Fleur de sel du granola"
   ],
   [
    "Champignons de Paris frais",
    150,
    "g",
    "T",
    "",
    "Farce du feuilleté"
   ],
   [
    "Lentilles vertes",
    35,
    "g",
    "T",
    "",
    "35 g crues = 100 g cuites par personne"
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    "",
    "Farce du feuilleté"
   ],
   [
    "Ail",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Cerneaux de noix",
    25,
    "g",
    "T",
    "Fruits à coque",
    "Concassés"
   ],
   [
    "Pâte feuilletée",
    1,
    "pièce",
    "S",
    "Gluten, Lait",
    "Une part par personne"
   ],
   [
    "Moutarde",
    5,
    "g",
    "T",
    "Moutarde, Sulfites",
    "1 c. à café par personne"
   ],
   [
    "Parmesan râpé",
    5,
    "g",
    "S",
    "Lait"
   ],
   [
    "Échalotes",
    20,
    "g",
    "T",
    "",
    "Sauce"
   ],
   [
    "Margarine végétale",
    9,
    "g",
    "T",
    "",
    "Sauce (« beurre ou margarine »)"
   ],
   [
    "Fécule de maïs",
    3,
    "g",
    "T",
    "",
    "Sauce (Maïzena)"
   ]
  ],
  "phases": [
   "Velouté : éplucher les panais et les deux tiers des poires, les couper en morceaux. Les mettre dans une grande marmite, couvrir d'eau (environ 17 cl par personne), ajouter les cubes de bouillon (1/3 de cube par personne) et cuire 20 minutes à frémissement.",
   "Ajouter la crème de soja et mixer finement. Rectifier l'assaisonnement et garder au chaud.",
   "Granola salé : mélanger les flocons d'avoine, les noisettes concassées, l'huile (2,5 ml par personne) et la fleur de sel. Étaler sur une plaque et cuire 10 minutes à 180 °C en remuant à mi-cuisson. Laisser refroidir.",
   "Garniture : couper le reste des poires en petits dés et les arroser de jus de citron.",
   "Farce : cuire les lentilles 20 à 25 minutes dans l'eau non salée, égoutter.",
   "Faire revenir les oignons émincés et l'ail dans l'huile, ajouter les champignons émincés et cuire jusqu'à ce que leur eau s'évapore. Ajouter les lentilles, les noix concassées et la moutarde, mélanger.",
   "DÉRIVATION VSG — avant d'ajouter le parmesan, prélever la part de farce des VSG dans un bac dédié (ustensiles lavés juste avant), étiqueté « VSG » : elle est servie chaude en ramequin, sans pâte feuilletée.",
   "Ajouter le parmesan au reste de la farce. Garnir les parts de pâte feuilletée, refermer et cuire environ 25 minutes à 200 °C, jusqu'à ce que la pâte soit dorée.",
   "Sauce : faire suer les échalotes ciselées dans la margarine, mouiller avec le bouillon (environ 8 cl par personne, 1/6 de cube), porter à frémissement puis lier avec la fécule délayée dans un peu d'eau froide. Cuire 2 minutes en remuant.",
   "Servir le velouté avec les dés de poire et le granola, puis le feuilleté nappé de sauce (farce seule pour les VSG)."
  ],
  "conseils": [
   "Velouté de panais à la poire (recette chefsimon.com, « Dans la cuisine de Gin », pour 6) à la place du velouté de potimarron, puis feuilleté champignons, lentilles et noix, sauce à l'échalote."
  ],
  "problemes": [
   [
    "à vérifier",
    "Flocons d'avoine : à acheter certifiés sans gluten pour les VSG."
   ],
   [
    "à vérifier",
    "Parmesan : présure animale en général, pas strictement végétarien."
   ]
  ],
  "source": {
   "onglet": "Repas de fêtes",
   "gid": null
  }
 },
 "Risotto crémeux aux tomates séchées": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Riz arborio",
    88,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.125,
    "pièce",
    "T",
    "Céleri",
    "Éviter de saler le plat car présence de tomates séchées et bouillons de légumes déjà très salés"
   ],
   [
    "Tomates séchées",
    12,
    "g",
    "T",
    "Sulfites"
   ],
   [
    "Parmesan râpé",
    12,
    "g",
    "S",
    "Lait"
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1,
    "g",
    "T",
    "",
    "0.25 gousse par personne"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    ""
   ],
   [
    "Crème de soja",
    20,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Jus de citron",
    4,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Thym",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Laurier (feuilles)",
    0.1,
    "pièce",
    "T",
    ""
   ]
  ],
  "phases": [
   "Couper les pétales de tomates séchées/confites en petits dés.",
   "Préparer le bouillon de légumes : 1 cube de bouillon pour 1 l d'eau chaude.",
   "Hacher l'oignon puis le faire revenir dans une cocotte dans un fond d'huile d'olive jusqu'à ce qu'il soit bien fondu. Ajouter ensuite le riz (spécial risotto) et mélanger bien.",
   "Verser le bouillon de légumes au fur et à mesure de son absorption par le riz (répéter l'opération jusqu'à cuisson du riz)",
   "Poivrer, ajouter les tomates séchées/confites et laisser mijoter environ 15 minutes.",
   "DÉRIVATION VSG — AVANT d'ajouter le parmesan : prélever la part VSG du risotto dans un bac dédié, avec une louche dédiée. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ensuite seulement, ajouter le parmesan au reste. Bouillon : étiquette vérifiée (gluten, céleri, lait).",
   "Servir de suite pour conserver le crémeux et le parmesan fondant."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Bouillon : 6 cubes = 6 L de bouillon (phase 2) pour 4,4 kg de riz arborio, soit environ 1,4 L par kg ; un risotto en absorbe habituellement 2,5 à 3 L par kg. Quantité à confirmer."
   ],
   [
    "à vérifier",
    "Ail (C15), crème de soja (C17), jus de citron (C18), thym (C19) et laurier (C20) listés mais cités dans aucune phase."
   ],
   [
    "à vérifier",
    "Jus de citron (C18) : le jus en bouteille contient souvent des sulfites (déjà déclarés via les tomates séchées)."
   ],
   [
    "à vérifier",
    "Parmesan (C13) : le parmesan AOP est fait avec de la présure animale, donc pas végétarien ; choisir un fromage à pâte dure à présure microbienne."
   ]
  ],
  "source": {
   "onglet": "Risotto crémeux aux tomates séchées",
   "gid": 1073012425
  }
 },
 "Riz cantonnais": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "Asie",
  "valide": true,
  "ing": [
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Œufs",
    1,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Sauce soja",
    5,
    "ml",
    "S",
    "Gluten, Soja",
    "1 cuillère à soupe par personne"
   ],
   [
    "Riz",
    70,
    "g",
    "T",
    ""
   ],
   [
    "Petits pois",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Tofu fumé",
    70,
    "g",
    "T",
    "Soja"
   ],
   [
    "Carottes",
    30,
    "g",
    "T",
    "",
    "En petits dés (phase 4)"
   ]
  ],
  "phases": [
   "Cuire le riz.",
   "Faire cuire les petits pois dans une casserole.",
   "Dans une poêle, faire cuire l'oignon tranché en lamelles puis réserver.",
   "Mélanger petits pois carottes, oignons et œufs, puis ajouter la sauce soja en la laissant s'évaporer un peu.",
   "Une fois le riz cuit, le saler et le mettre dans un grand faitout pour le faire chauffer en le cassant.",
   "Ajouter le mélange petits pois, oignon, œufs et sauce soja, et mélanger avec le riz à feu doux."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 12 (Sauce soja) : portion 0,5 vs quantité 0,3 L pour 50, et précision « 1 cuillère à soupe par personne » (15 ml, soit 0,75 L). Lecture en cl retenue (5 ml/pers, cohérente avec la quantité) : trancher entre 5 et 15 ml."
   ],
   [
    "à vérifier",
    "Pas de remplaçant G pour la sauce soja (ex. Tamari, présent au référentiel) ni pour les œufs : la part VSG reste cohérente (riz, petits pois, tofu fumé) mais sans assaisonnement ; aucune phase DÉRIVATION VSG."
   ],
   [
    "à vérifier",
    "Tofu fumé (ligne 15) n'est cité dans aucune phase ; les œufs n'ont pas de phase de cuisson (omelette/brouillés)."
   ],
   [
    "à vérifier",
    "Carottes : aucune phase de cuisson (seulement mélangées en phase 4) ; les cuire avec les petits pois (phase 2) ?"
   ]
  ],
  "source": {
   "onglet": "Riz cantonnais",
   "gid": 240343344
  }
 },
 "Rouleaux de printemps": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Feuilles de riz",
    1,
    "pièce",
    "T",
    ""
   ],
   [
    "Vermicelles de riz",
    9,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Concombres",
    0.06,
    "pièce",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Tofu fumé",
    15,
    "g",
    "T",
    "Soja"
   ],
   [
    "Menthe",
    0.05,
    "pièce",
    "T",
    "",
    "Botte"
   ],
   [
    "Coriandre fraîche",
    0.05,
    "pièce",
    "T",
    "",
    "Botte"
   ],
   [
    "Sucre roux",
    3,
    "g",
    "T",
    "",
    "Pour la sauce"
   ],
   [
    "Sauce soja",
    7.5,
    "ml",
    "S",
    "Gluten, Soja",
    "Pour la sauce"
   ],
   [
    "Vinaigre de riz",
    5,
    "ml",
    "T",
    "Sulfites",
    "Pour la sauce"
   ],
   [
    "Huile de sésame",
    4,
    "ml",
    "T",
    "Sésame",
    "Pour la sauce"
   ]
  ],
  "phases": [
   "Cuire les vermicelles de riz quelques minutes dans une grande marmite d'eau bouillante, les égoutter, les rafraîchir à l'eau froide et bien les égoutter.",
   "Laver les légumes. Éplucher et râper les carottes, râper grossièrement les concombres, épépiner les poivrons et les tailler en fines lanières.",
   "Couper le tofu fumé en bâtonnets. Laver et effeuiller la menthe et la coriandre.",
   "Sauce : mélanger le sucre roux, le vinaigre de riz et l'huile de sésame jusqu'à ce que le sucre soit dissous.",
   "DÉRIVATION VSG — AVANT d'ajouter la sauce soja (elle contient du gluten) : prélever la part de sauce des VSG dans un bol dédié, fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ustensiles dédiés, lavés juste avant.",
   "Ajouter ensuite la sauce soja au reste de la sauce et mélanger.",
   "Tremper les feuilles de riz une à une environ 1 minute dans un grand plat d'eau tiède, jusqu'à ce qu'elles soient souples, puis les poser sur le plan de travail.",
   "Disposer au centre de chaque feuille les vermicelles, les carottes, le concombre, le poivron, le tofu, la menthe et la coriandre. Replier le bas, puis les côtés, et rouler en serrant fermement.",
   "Réserver les rouleaux au frais sous film et les servir avec la sauce en coupelles."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 20 : aucun remplaçant G pour la sauce soja (ex. Tamari sans gluten) ; la sauce VSG n'a plus de base salée."
   ],
   [
    "à vérifier",
    "Ligne 21 : vinaigre de riz → Sulfites selon l'étiquette (cohérent avec le tableau Sheets)."
   ],
   [
    "à vérifier",
    "Ligne 10 : 1 rouleau par personne (9 g de vermicelles) paraît juste pour une entrée."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4)."
   ]
  ],
  "source": {
   "onglet": "Rouleaux de printemps",
   "gid": 556772958
  }
 },
 "Salade complète de printemps": {
  "type": "Repas complet",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Riz",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Œufs",
    1,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Pommes",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Concombres",
    0.1,
    "pièce",
    "T",
    ""
   ],
   [
    "Maïs",
    12,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Emmental",
    25,
    "g",
    "S",
    "Lait"
   ],
   [
    "Pois chiches en conserve",
    60,
    "g",
    "G",
    "",
    "Version VSG — protéine à la place de l'œuf et de l'emmental (conserve, poids égoutté)"
   ],
   [
    "Radis",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Graines de tournesol",
    10,
    "g",
    "G",
    "",
    "Option VEGAN"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    ""
   ],
   [
    "Vinaigre de cidre",
    10,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Moutarde",
    1,
    "g",
    "T",
    "Moutarde, Sulfites"
   ],
   [
    "Miel",
    1,
    "g",
    "S",
    ""
   ]
  ],
  "phases": [
   "Cuire le riz 10 à 12 minutes dans une grande marmite d'eau bouillante salée, l'égoutter, le rincer à l'eau froide et le laisser refroidir en gastro.",
   "Cuire les œufs 10 minutes dans l'eau bouillante, les plonger dans l'eau froide, les écaler et les couper en quartiers. Réserver au frais.",
   "Laver et éplucher les carottes, puis les râper. Laver les concombres et les radis : concombres en dés, radis en rondelles. Couper les pommes en dés. Égoutter le maïs. Couper l'emmental en dés.",
   "Vinaigrette : fouetter la moutarde, le vinaigre de cidre, le sel et le poivre, puis ajouter l'huile d'olive en filet.",
   "DÉRIVATION VSG — à faire EN PREMIER, avant d'ajouter le miel à la vinaigrette et avant de toucher aux œufs et à l'emmental : prélever la part de vinaigrette des VSG. Dans un bac dédié, mélanger la part VSG de riz, carottes, concombres, radis, pommes et maïs avec les pois chiches égouttés et rincés, la vinaigrette sans miel, puis parsemer de graines de tournesol. Aucun œuf, aucun emmental, aucun miel. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche.",
   "Ajouter le miel au reste de la vinaigrette et bien fouetter.",
   "Dans les gastros, mélanger le riz, les carottes, les concombres, les radis, les pommes, le maïs et l'emmental avec la vinaigrette. Rectifier l'assaisonnement.",
   "Disposer les quartiers d'œufs sur la salade. Réserver au frais jusqu'au service."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 23 Miel : pas de remplaçant G pour la vinaigrette VSG (ex. sirop d'érable). Le plat reste cohérent sans miel."
   ],
   [
    "à vérifier",
    "Ligne 19 Graines de tournesol « Option VEGAN » : classées G (version VSG). À confirmer si elles sont aussi servies aux autres."
   ],
   [
    "à vérifier",
    "Lignes 20-21 Huile d'olive / Vinaigre de cidre : portions 1,0 mais quantités 0,5 L pour 50. Colonne Portion du Sheets manifestement saisie en cl (et non en ml) pour les liquides ; 10 ml/pers. retenus. Ratio huile/vinaigre 1:1 très acide : à vérifier."
   ]
  ],
  "source": {
   "onglet": "Salade complète de printemps",
   "gid": 1136738551
  }
 },
 "Salade de betteraves": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Cerneaux de noix",
    10,
    "g",
    "T",
    "Fruits à coque"
   ],
   [
    "Betteraves cuites",
    110,
    "g",
    "T",
    ""
   ],
   [
    "Feta",
    20,
    "g",
    "S",
    "Lait"
   ],
   [
    "Huile d'olive",
    6,
    "ml",
    "T",
    ""
   ],
   [
    "Persil",
    0.02,
    "pièce",
    "T",
    ""
   ]
  ],
  "phases": [
   "Tout couper et mélanger, SAUF la feta. Assaisonner avec du cumin, curcuma, paprika en poudre si besoin.",
   "DÉRIVATION VSG — AVANT d'ajouter la feta : prélever la part VSG dans un bac dédié. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ensuite seulement, ajouter la feta émiettée au reste."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 1 (C16) : cumin, curcuma, paprika cités « si besoin » mais absents de la liste."
   ],
   [
    "à vérifier",
    "Origine vide (I4) dans le Sheets."
   ]
  ],
  "source": {
   "onglet": "Salade de betteraves",
   "gid": 1169650660
  }
 },
 "Salade de chou blanc, pommes, raisins, graines": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Chou blanc",
    70,
    "g",
    "T",
    ""
   ],
   [
    "Graines de tournesol",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Pommes",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    20,
    "g",
    "T",
    "",
    "Optionnel — recette plus douce et juteuse"
   ],
   [
    "Raisins secs",
    8,
    "g",
    "T",
    "Sulfites",
    "Mettre juste la quantité requise dans un sachet hermétique"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Vinaigre de cidre",
    5,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Moutarde",
    5,
    "g",
    "T",
    "Moutarde, Sulfites"
   ]
  ],
  "phases": [
   "Émincer le chou très très fin (au robot)",
   "Éplucher et couper la pomme en petits morceaux",
   "Mélanger le chou, les raisins et les pommes",
   "Préparer une vinaigrette à la moutarde",
   "Mélanger tous les ingrédients et laisser macérer au frais le plus longtemps possible avant le service."
  ],
  "conseils": [
   "⚠ Sulfites possibles selon produits (vinaigre, fruits secs, tomates séchées, câpres...)."
  ],
  "problemes": [
   [
    "à vérifier",
    "L11 Graines de tournesol et L13 Carottes (optionnelles) : pas citées explicitement, seulement via « tous les ingrédients » (phase 5)."
   ]
  ],
  "source": {
   "onglet": "Salade de chou blanc, pommes, raisins",
   "gid": 1009319079
  }
 },
 "Salade de chou rouge": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "Amériques",
  "valide": true,
  "ing": [
   [
    "Carottes",
    45,
    "g",
    "T",
    "",
    "Épluchées, lavées, râpées"
   ],
   [
    "Chou rouge",
    65,
    "g",
    "T",
    "",
    "Émincé très finement au robot"
   ],
   [
    "Yaourt de soja",
    25,
    "g",
    "T",
    "Soja"
   ],
   [
    "Moutarde",
    2.5,
    "g",
    "T",
    "Moutarde, Sulfites",
    "1/2 c. à café par personne"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "",
    "1 c. à café par personne"
   ],
   [
    "Sirop d'érable",
    5,
    "ml",
    "T",
    "",
    "1 c. à café par personne"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "1 c. à café par personne"
   ]
  ],
  "phases": [
   "Éplucher, laver puis râper les carottes.",
   "Laver le chou et l'émincer très finement au robot (garder la base du chou pour faciliter la découpe).",
   "Mélanger les ingrédients de la sauce ensemble avec un petit fouet, saler, poivrer.",
   "Ajouter la sauce au mélange carottes & chou, bien mélanger."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Allergène Sulfites : NON dans le tableau du Sheets, mais présent via Moutarde (allergène caché probable, étiquette à vérifier)."
   ]
  ],
  "source": {
   "onglet": "Salade de chou rouge",
   "gid": 253315942
  }
 },
 "Salade de concombre à la menthe": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Concombres",
    0.25,
    "pièce",
    "T",
    ""
   ],
   [
    "Yaourt de soja",
    15,
    "g",
    "T",
    "Soja"
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "Sulfites",
    "1/4 CS par personne"
   ],
   [
    "Huile d'olive",
    4,
    "ml",
    "T",
    "",
    "1/4 CS par personne"
   ],
   [
    "Menthe",
    0.03,
    "pièce",
    "T",
    ""
   ],
   [
    "Ail",
    1.5,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Cumin",
    1.5,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Préparer le concombre : laver et éplucher les concombres.",
   "Les couper en fines rondelles ou en demi-lunes. (Optionnel) Les saler légèrement et les laisser dégorger dans une passoire pendant 15–20 minutes.",
   "Préparer la sauce : dans un bol, mélanger le yaourt, le jus de citron, l’huile d’olive, l’ail (si utilisé), du sel, du poivre et la menthe finement ciselée.",
   "Mélanger les concombres avec la sauce au yaourt.",
   "Réserver au frais au moins 30 minutes pour que les saveurs se développent."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Jus de citron (C12) : le jus en bouteille contient souvent des sulfites ; Sulfites mis par précaution (NON dans le tableau du Sheets)."
   ],
   [
    "à vérifier",
    "Persil (C16) et cumin (C17) listés mais cités dans aucune phase ; 1,5 g de cumin par personne paraît beaucoup pour une entrée."
   ]
  ],
  "source": {
   "onglet": "Salade de concombre à la menthe",
   "gid": 1029078443
  }
 },
 "Salade de haricots verts et maïs": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Haricots verts",
    100,
    "g",
    "T",
    "",
    "Surgelés"
   ],
   [
    "Échalotes",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    4,
    "ml",
    "T",
    ""
   ],
   [
    "Vinaigre balsamique",
    4,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Maïs",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Tomates",
    60,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Faire cuire les haricots verts à la vapeur douce. Environ 30 mn dans le cuit vapeur (jusqu'à ce qu'ils soient tendres mais pas trop mous non plus). Puis les faire refroidir et les couper en tronçons d'environ 3 cm.",
   "Laver les tomates, les couper en dés d'environ 1,5 cm sur 1,5 cm.",
   "Hacher l'échalote finement. Hacher le persil.",
   "Dans un saladier, mettre les haricots verts, les tomates, l'échalote, le persil. Saler et poivrer. Ajouter huile d’olive et vinaigre balsamique. Mélanger."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Maïs (ligne 15), ingrédient du titre, n'est cité dans aucune phase."
   ]
  ],
  "source": {
   "onglet": "Salade de haricots verts et maïs",
   "gid": 798251815
  }
 },
 "Salade de haricots verts et tomates": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Haricots verts",
    70,
    "g",
    "T",
    "",
    "Surgelés"
   ],
   [
    "Tomates",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Échalotes",
    5,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.02,
    "pièce",
    "T",
    "",
    "Botte"
   ],
   [
    "Huile d'olive",
    4,
    "ml",
    "T",
    ""
   ],
   [
    "Vinaigre balsamique",
    4,
    "ml",
    "T",
    "Sulfites"
   ]
  ],
  "phases": [
   "Faire cuire les haricots verts à la vapeur douce. Environ 30 mn dans le cuit vapeur (jusqu'à ce qu'ils soient tendres mais pas trop mous non plus). Puis les faire refroidir et les couper en tronçons d'environ 3 cm.",
   "Laver les tomates, les couper en dés d'environ 1,5 cm sur 1,5 cm",
   "Hacher l'échalote finement. Hacher le persil.",
   "Dans un saladier, mettre les haricots verts, les tomates, l'échalote, le persil. Saler et poivrer. Ajouter huile d’olive et vinaigre balsamique. Mélanger."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 13 : persil 0,01 botte/pers × 50 = 0,5 botte mais quantité = 1 botte ; retenu 1 botte pour 50 (0,02 botte/pers), plus vraisemblable."
   ]
  ],
  "source": {
   "onglet": "Salade de haricots verts et tomates",
   "gid": 1111562517
  }
 },
 "Salade de lentilles vertes aux tomates séchées": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Lentilles vertes",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Échalotes",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Tomates séchées",
    10,
    "g",
    "T",
    "Sulfites"
   ],
   [
    "Vinaigre balsamique",
    5,
    "ml",
    "T",
    "Sulfites",
    "1 c. à café par personne"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "≈ 2 c. à café par personne"
   ],
   [
    "Parmesan râpé",
    8,
    "g",
    "S",
    "Lait",
    "Copeaux — assiettes standard uniquement"
   ]
  ],
  "phases": [
   "Verser les lentilles dans 4 fois leur volume d'eau froide. Porter à ébullition et laisser cuire en remuant de temps en temps jusqu'à ce que les lentilles soient suffisamment tendres (environ 25 mn). Égoutter et laisser refroidir.",
   "Réserver au frais jusqu'au service.",
   "Éplucher et hacher finement les échalotes. Préparer une vinaigrette avec l'huile d'olive et le vinaigre balsamique. Ajouter les échalotes, saler, poivrer. Verser sur les lentilles et remuer.",
   "Prélever des copeaux de parmesan à l'aide d'un économe et les réserver.",
   "Au moment de servir : servir d'abord la part VSG (bac dédié, étiqueté « VSG »), sans parmesan ; puis parsemer les autres assiettes de copeaux de parmesan."
  ],
  "conseils": [
   "Sulfites possibles selon produits (vinaigre, fruits secs, tomates séchées, câpres...)."
  ],
  "problemes": [
   [
    "à vérifier",
    "Lignes 13-14 Vinaigre balsamique / Huile d'olive : portions 0,5 / 1,0 mais quantités 0,3 / 0,5 L pour 50 et précisions « 1 c. à café » / « 2 c. à café » (= 5 / 10 ml). Colonne Portion du Sheets manifestement saisie en cl (et non en ml) pour les liquides ; 5 et 10 ml/pers. retenus."
   ],
   [
    "à vérifier",
    "Ligne 12 Tomates séchées : utilisées dans aucune phase (à ajouter à la salade : étape manquante)."
   ],
   [
    "à vérifier",
    "Phase 4 (ligne 20) : copeaux « à l'aide d'un économe » impossibles avec du « Parmesan râpé » ; il faut du parmesan en bloc (absent du référentiel) ou modifier la phase."
   ],
   [
    "à vérifier",
    "Parmesan (AOP) fabriqué avec présure animale : pas strictement végétarien. Choisir un équivalent à présure végétale."
   ],
   [
    "à vérifier",
    "Sel / poivre cités dans les phases mais absents de la liste : laissés tels quels (non ajoutés)."
   ]
  ],
  "source": {
   "onglet": "Salade de lentilles vertes aux tomates séchées",
   "gid": 1768401947
  }
 },
 "Salade de pois chiches au concombre et à la feta": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Pois chiches en conserve",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Concombres",
    0.25,
    "pièce",
    "T",
    "",
    "0.25 pièce par personne"
   ],
   [
    "Feta",
    30,
    "g",
    "S",
    "Lait"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    "",
    "Au four, avec les pois chiches."
   ],
   [
    "Curcuma",
    1,
    "g",
    "T",
    "",
    "Au four, avec les pois chiches."
   ],
   [
    "Paprika fumé",
    1,
    "g",
    "T",
    "",
    "Au four, avec les pois chiches."
   ]
  ],
  "phases": [
   "Rincer et égoutter les pois chiches.",
   "Placer les pois sur une plaque de four et les arroser d’huile d’olive. Saler, poivrer et saupoudrer d'épices.",
   "Mélanger bien et enfourner pour 30’ à 180°, en les retournant régulièrement. Laisser refroidir.",
   "Couper les concombres en dés, les mélanger aux pois chiches croquants et arroser d'huile d'olive. DÉRIVATION VSG — AVANT d'ajouter la feta : prélever la part VSG dans un bac dédié. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche.",
   "Couper la feta en dés et l'ajouter au reste de la salade."
  ],
  "conseils": [],
  "problemes": [],
  "source": {
   "onglet": "Salade de pois chiches au con",
   "gid": 1981994411
  }
 },
 "Salade de tagliatelles de courgette": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Courgettes",
    90,
    "g",
    "T",
    ""
   ],
   [
    "Jus de citron",
    6,
    "ml",
    "T",
    "Sulfites",
    "≈ 1 c. à café par personne"
   ],
   [
    "Huile d'olive",
    6,
    "ml",
    "T",
    "",
    "≈ 1 c. à café par personne"
   ],
   [
    "Amandes effilées",
    10,
    "g",
    "T",
    "Fruits à coque"
   ],
   [
    "Citrons jaunes",
    0.1,
    "pièce",
    "T",
    "",
    "Zeste (phase 3)"
   ]
  ],
  "phases": [
   "Tailler les courgettes dans le sens de la longueur à l’économe ou à la mandoline.",
   "Torréfier les amandes, puis les laisser refroidir. En parsemer les tagliatelles.",
   "Arroser de jus et de zeste de citron, et d’huile d’olive. Saler et poivrer",
   "Laisser mariner 15 à 20 minutes avant de servir."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Allergène Sulfites : Jus de citron (en bouteille) : contient souvent des sulfites (E224) — vérifier l'étiquette. Fiche Sheets = NON."
   ]
  ],
  "source": {
   "onglet": "Salade de tagliatelles de cou",
   "gid": 765657399
  }
 },
 "Salade grecque": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "Méditerranée",
  "valide": true,
  "ing": [
   [
    "Tomates",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Concombres",
    0.125,
    "pièce",
    "T",
    ""
   ],
   [
    "Oignons rouges",
    10,
    "g",
    "T",
    "",
    "Bien émincé"
   ],
   [
    "Poivrons rouges",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Feta",
    15,
    "g",
    "S",
    "Lait"
   ],
   [
    "Olives noires dénoyautées",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Basilic",
    0.13,
    "pièce",
    "T",
    "",
    "En bottes"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "≈ 2 c. à café par personne"
   ],
   [
    "Vinaigre de cidre",
    4,
    "ml",
    "T",
    "Sulfites",
    "≈ 1 c. à café par personne"
   ]
  ],
  "phases": [
   "Laver les légumes. Éplucher le concombre et l'oignon. Épépiner le poivron.",
   "Couper les oignons en fins quartiers, les tomates, concombres et poivrons en cubes de taille moyenne.",
   "Couper la feta en cubes d'environ 1cm.",
   "Émincer le basilic (si frais).",
   "Mélanger tous les ingrédients SAUF la feta ; saler, poivrer, ajouter l'huile et le vinaigre. DÉRIVATION VSG — AVANT la feta : prélever la part VSG dans un bac dédié. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche.",
   "Ajouter les cubes de feta au reste de la salade et mélanger délicatement."
  ],
  "conseils": [],
  "problemes": [],
  "source": {
   "onglet": "Salade grecque",
   "gid": 356592096
  }
 },
 "Salade lentilles, câpres et échalotes": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Lentilles vertes",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Échalotes",
    3,
    "g",
    "T",
    ""
   ],
   [
    "Câpres",
    5,
    "g",
    "T",
    "Sulfites"
   ],
   [
    "Vinaigre balsamique",
    5,
    "ml",
    "T",
    "Sulfites",
    "1 c à café par personne"
   ],
   [
    "Huile d'olive",
    15,
    "ml",
    "T",
    "",
    "1 c à soupe par personne"
   ],
   [
    "Tomates séchées",
    6,
    "g",
    "T",
    "Sulfites"
   ]
  ],
  "phases": [
   "Verser les lentilles dans 4 fois leur volume d'eau froide. Porter à ébullition et laisser cuire en remuant de temps en temps jusqu'à ce que les lentilles soient suffisamment tendres (environ 25 mn). Egoutter et laisser refroidir.",
   "Réserver au frais jusqu'au service.",
   "Éplucher et hacher finement les échalotes. Préparer une vinaigrette avec l'huile d'olive et le vinaigre balsamique. Ajouter les échalotes, saler, poivrer. Verser sur les lentilles et remuer.",
   "Au moment de servir, ajouter les tomates séchées coupées en dés."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Câpres (C12) listées (et dans le titre) mais citées dans aucune phase : préciser quand les ajouter."
   ],
   [
    "à vérifier",
    "Câpres (C12) : souvent conservées au vinaigre, Sulfites mis par précaution (déjà OUI dans le tableau du Sheets)."
   ]
  ],
  "source": {
   "onglet": "Salade lentilles, câpres et échalotes",
   "gid": 1400402236
  }
 },
 "Semoule aux pois chiches et à la tomate": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "Maghreb",
  "valide": true,
  "ing": [
   [
    "Semoule de couscous",
    40,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Semoule sans gluten",
    40,
    "g",
    "G",
    "",
    "Version VSG — semoule de maïs ou de riz étiquetée sans gluten"
   ],
   [
    "Pois chiches en conserve",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Tomates",
    80,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "≈ 2 c. à café par personne"
   ]
  ],
  "phases": [
   "Peler et émincer l'oignon.",
   "Ébouillanter les tomates une à deux minutes, puis les plonger dans un saladier d'eau froide. Les égoutter puis les peler. Les couper en petits morceaux.",
   "DÉRIVATION VSG — à faire AVANT la semoule de blé : cuire la semoule sans gluten dans une casserole, une eau et une passoire dédiées. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. La sauce tomate-pois chiches est commune : servir d'abord la part VSG avec une louche dédiée.",
   "Faire cuire la semoule 5 minutes à l'eau bouillante. L’égoutter, puis la verser dans un plat.",
   "Dans une autre casserole, faire chauffer les pois chiches.",
   "Dans une casserole ou sauteuse, faire chauffer l'huile d'olive. Y mettre l'oignon à dorer, puis ajouter les tomates en remuant fréquemment. Saler et poivrer. Après une ou deux minutes de cuisson, ajouter un peu d'eau si vous souhaitez obtenir plus de sauce, puis incorporer les pois chiches."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Les 40 g de semoule s'entendent par personne dans chaque version : à la commande, compter la semoule de blé pour les seuls standard et la semoule sans gluten pour les seuls VSG (et non 3,2 kg de chaque)."
   ]
  ],
  "source": {
   "onglet": "Semoule aux pois chiches et à",
   "gid": 84348163
  }
 },
 "Soupe mexicaine de maïs et aux légumes": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Salade verte",
    0.083,
    "pièce",
    "T",
    "",
    "Accompagnement — 1 salade pour 12 personnes"
   ],
   [
    "Maïs",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Carottes",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Pommes de terre",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Courgettes",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Tomates",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Tomates concassées",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    20,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    2,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    3.5,
    "ml",
    "T",
    ""
   ],
   [
    "Coriandre fraîche",
    0.1,
    "pièce",
    "T",
    "",
    "Botte"
   ],
   [
    "Piments verts",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.24,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Laurier (feuilles)",
    0.1,
    "pièce",
    "T",
    ""
   ],
   [
    "Cumin",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Citrons jaunes",
    0.1,
    "pièce",
    "T",
    ""
   ]
  ],
  "phases": [
   "Tailler : légumes en dés de 1 à 1,5 cm, oignons ciselés, ail et piments épépinés hachés. Coriandre : tiges hachées, feuilles ciselées.",
   "Mixer 1/3 du maïs avec 1 L de bouillon (c’est la liaison).",
   "Suer 5 min dans l’huile : oignons, ail, piments, cumin, tiges de coriandre.",
   "Ajouter carottes et pommes de terre, puis 9 L de bouillon, concassées et laurier. Cuire 15 min à couvert.",
   "Ajouter courgettes, tomates fraîches et le reste du maïs. Cuire 10 min à feu doux.",
   "Lier avec le maïs mixé, puis cuire 5 min.",
   "Hors du feu : jus de citron, feuilles de coriandre, sel. Retirer le laurier."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 21 : piments verts 1,0 g/pers × 50 = 0,05 kg mais quantité = 0,1 kg ; portion conservée (1 g/pers) par prudence, à confirmer."
   ],
   [
    "à vérifier",
    "Ligne 10 : salade verte (accompagnement) n'apparaît dans aucune phase."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4)."
   ]
  ],
  "source": {
   "onglet": "Soupe mexicaine de maïs aux légumes",
   "gid": 574289874
  }
 },
 "Taboulé à la figue": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Semoule de couscous",
    30,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Semoule sans gluten",
    30,
    "g",
    "G",
    ""
   ],
   [
    "Pois chiches en conserve",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Concombres",
    0.1,
    "pièce",
    "T",
    ""
   ],
   [
    "Tomates",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Poivrons rouges",
    40,
    "g",
    "T",
    ""
   ],
   [
    "Figues sèches",
    10,
    "g",
    "T",
    "Sulfites"
   ],
   [
    "Oignons rouges",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Menthe",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Amandes effilées",
    5,
    "g",
    "T",
    "Fruits à coque"
   ],
   [
    "Jus de citron",
    10,
    "ml",
    "T",
    "",
    "≈ 2 c. à café par personne"
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "≈ 2 c. à café par personne"
   ],
   [
    "Ras-el-hanout",
    0.5,
    "g",
    "T",
    "",
    "≈ 1/4 c. à café par personne"
   ],
   [
    "Citrons jaunes",
    0.1,
    "pièce",
    "T",
    "",
    "Zeste (phase 8)"
   ]
  ],
  "phases": [
   "Couper les figues sèches en petits dés et les mettre à réhydrater 30 minutes dans le jus de citron (elles deviennent moelleuses et parfument le jus).",
   "Émincer finement les oignons rouges et les ajouter aux figues : ils marinent et s’adoucissent en rosissant.",
   "DÉRIVATION VSG — à faire AVANT la semoule de blé : dans un bac dédié, hydrater la semoule sans gluten avec la part de marinade des VSG (environ 1,5 c. à soupe de marinade figues-oignons-citron par personne), l'huile, le ras-el-hanout (étiquette vérifiée), sel et eau ; si le paquet de semoule SG demande de l'eau chaude, suivre le paquet. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au service, ajouter à cette part ses légumes, pois chiches, herbes et amandes avec des ustensiles dédiés.",
   "Hydrater la semoule À FROID (méthode libanaise) : dans un grand bac, mélanger la semoule crue avec le jus de citron des figues (figues et oignons compris), l’huile d’olive, le ras-el-hanout, le sel et 2 à 3 c. à soupe d’eau froide par personne. Filmer et laisser gonfler 30 minutes minimum au froid, en égrenant à la fourchette à mi-parcours. Le grain reste ferme et s’imprègne à cœur.",
   "Pendant ce temps, couper les concombres et les tomates en petits dés, les faire dégorger 10 minutes avec une pincée de sel dans une passoire, puis bien les égoutter (c’est ce qui évite le taboulé qui rend l’eau). Couper les poivrons en petits dés.",
   "Toaster les amandes effilées à sec quelques minutes à la poêle ou au four, jusqu’à légère coloration. Réserver.",
   "Laver et hacher le persil plat et la menthe au dernier moment.",
   "Au moment du service : mélanger à la semoule les légumes égouttés, les pois chiches, les herbes et le zeste de citron. Rectifier sel, citron et huile.",
   "Dresser en gastro et parsemer d’amandes toastées au dernier moment (elles doivent rester croquantes)."
  ],
  "conseils": [
   "Les légumes et les amandes s’ajoutent au service, jamais à l’avance. Le taboulé gagne à reposer 1 h au froid une fois assemblé (sans les amandes). Sulfites possibles selon les figues sèches — vérifier l’étiquette."
  ],
  "problemes": [],
  "source": {
   "onglet": "Taboulé à la figue",
   "gid": 1596859561
  }
 },
 "Taboulé aux flageolets": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Boulgour",
    30,
    "g",
    "S",
    "Gluten"
   ],
   [
    "Semoule sans gluten",
    30,
    "g",
    "G",
    ""
   ],
   [
    "Flageolets",
    50,
    "g",
    "T",
    "",
    "Boites"
   ],
   [
    "Tomates",
    60,
    "g",
    "T",
    ""
   ],
   [
    "Concombres",
    0.125,
    "pièce",
    "T",
    ""
   ],
   [
    "Poivrons jaunes",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Oignons rouges",
    10,
    "g",
    "T",
    "",
    "ou cébette"
   ],
   [
    "Persil",
    0.01,
    "pièce",
    "T",
    ""
   ],
   [
    "Jus de citron",
    3,
    "ml",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    8,
    "ml",
    "T",
    ""
   ],
   [
    "Vinaigre de cidre",
    3,
    "ml",
    "T",
    "Sulfites"
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — à faire EN PREMIER : hydrater la semoule sans gluten selon son paquet, dans une casserole et un bac dédiés, égrener avec une fourchette dédiée ; y ajouter la part des VSG de légumes, flageolets, herbes et vinaigrette. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Ensuite seulement, préparer le boulgour (il se cuit ou se trempe plus longtemps que la semoule : suivre le paquet).",
   "Cuire/hydrater la semoule : un volume d'eau pour un volume de semoule. Couvrir, laisser gonfler puis égrainer soigneusement.",
   "Laisser refroidir. Préparer les légumes en petits dés réguliers.",
   "Égoutter soigneusement les flageolets. S'ils sont très gros, on peut en écraser légèrement une petite partie : cela donne davantage de liaison au taboulé.",
   "Mélanger semoule, légumes, flageolets et herbes.",
   "Préparer la vinaigrette citron-huile-vinaigre et l'incorporer progressivement. Rectifier l'assaisonnement.",
   "Réserver au froid et idéalement laisser maturer quelques heures avant le service.",
   "Conseil restauration collective : ne pas mettre toute la vinaigrette immédiatement. Garder environ 10–15 % de l'assaisonnement pour une rectification juste avant le service, car la semoule et les légumes vont absorber une partie de l'humidité."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 2 (C23) : parle de « semoule » (1 volume d'eau pour 1 de semoule) alors que la version classique utilise du boulgour (phase 1 : suivre le paquet)."
   ],
   [
    "à vérifier",
    "Phase 8 (C29) : conseil de service numéroté comme une phase ; laissé en phase."
   ],
   [
    "à vérifier",
    "Origine vide (I4) dans le Sheets."
   ]
  ],
  "source": {
   "onglet": "Taboulé aux flageolets",
   "gid": 697331034
  }
 },
 "Tofu fumé grillé et potatoes": {
  "type": "Plat",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Tofu nature",
    80,
    "g",
    "T",
    "Soja"
   ],
   [
    "Tofu fumé",
    30,
    "g",
    "T",
    "Soja"
   ],
   [
    "Pommes de terre",
    240,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Herbes de Provence",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Lait de coco",
    30,
    "ml",
    "T",
    ""
   ],
   [
    "Sirop d'érable",
    1,
    "ml",
    "T",
    ""
   ],
   [
    "Jus de citron",
    5,
    "ml",
    "T",
    "Sulfites"
   ],
   [
    "Pâte de curry",
    8,
    "g",
    "T",
    "Soja, Moutarde",
    "Étiquette vérifiée : vegan, sans gluten"
   ],
   [
    "Ail en poudre",
    0.3,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    10,
    "ml",
    "T",
    "",
    "Potatoes + cuisson du tofu"
   ],
   [
    "Paprika",
    1,
    "g",
    "T",
    "",
    "Potatoes"
   ]
  ],
  "phases": [
   "Potatoes au four",
   "Disposer les potatoes dans les plats à four",
   "Mettre un filet d’huile d’olive,",
   "Ajouter du sel, du paprika et mélanger",
   "Faire cuire au four à 200 degrés pendant 20 minutes en position sec/60% vapeur",
   "ou PDT surgelées",
   "Tofu",
   "Faire cuire les cubes de tofu avec un peu d’huile dans le grand bac à cuisiner : peux-tu le nommer correctement ?",
   "Cela peut accrocher : veillez à ne pas les faire brûler.",
   "Ajouter de l’huile en cours de cuisson si besoin",
   "Lorsque c’est bien grillé, réservez.",
   "Sauce coco-curry",
   "Mélanger l’ensemble des ingrédients : lait de coco, pâte de curry (étiquette vérifiée : vegan, sans gluten), jus de citron, ail en poudre, sel.",
   "Concernant le sirop d’érable : commencez par ajouter la moitié de la quantité indiquée : goûtez et ajustez au besoin."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase « Tofu » : note interne « peux-tu le nommer correctement ? » laissée telle quelle, à reformuler."
   ],
   [
    "à vérifier",
    "L13 Oignons et L14 Herbes de Provence : jamais cités dans les phases."
   ],
   [
    "à vérifier",
    "Pas d’étape de découpe des pommes de terre / du tofu, ni de dressage (sauce + tofu + potatoes) ; tofu fumé et nature non distingués."
   ],
   [
    "à vérifier",
    "Allergène Moutarde : possible dans la pâte de curry (L18) ; fiche Sheets = NON."
   ],
   [
    "à vérifier",
    "Allergène Sulfites : Jus de citron (en bouteille) : contient souvent des sulfites (E224) — vérifier l'étiquette. Fiche Sheets = NON."
   ],
   [
    "à vérifier",
    "Origine vide dans le Sheets (I4)."
   ],
   [
    "à vérifier",
    "Ligne 18 (Pâte de curry) : les pâtes de curry du commerce peuvent contenir crustacés ou poisson ; n'acheter qu'une pâte étiquetée vegan (la phase le demande)."
   ]
  ],
  "source": {
   "onglet": "Tofu fumé grillé et potatoes",
   "gid": 1544285112
  }
 },
 "Tomates Mozzarella": {
  "type": "Entrée",
  "regime": "Végétarien",
  "origine": "Italie",
  "valide": true,
  "ing": [
   [
    "Tomates",
    100,
    "g",
    "T",
    ""
   ],
   [
    "Mozzarella",
    50,
    "g",
    "S",
    "Lait"
   ],
   [
    "Basilic",
    0.13,
    "pièce",
    "T",
    "",
    "En bottes"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ]
  ],
  "phases": [
   "Laver, équeuter et couper les tomates en tranches fines (1 cm)",
   "DÉRIVATION VSG — dresser EN PREMIER le plat VSG : tranches de tomates seules, basilic, huile, sel, poivre, SANS mozzarella, avec une planche et un couteau qui n'ont pas touché la mozzarella. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Plat filmé, au frais.",
   "Couper la mozzarella en tranches fines (1 cm)",
   "Dans un plat, intercaler 1 tranche de tomate, 1 tranche de mozzarella, 1 tranche de tomate etc...",
   "Hacher le basilic et le disposer sur les tomates mozzarella",
   "Saler et poivrer généreusement",
   "Faire couler un généreux filet d'huile d'olive sur la préparation",
   "Garder au frais jusqu'au service"
  ],
  "conseils": [],
  "problemes": [],
  "source": {
   "onglet": "Tomates Mozzarella",
   "gid": 1500037222
  }
 },
 "Tortilla de pommes de terre": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Pommes de terre",
    200,
    "g",
    "T",
    ""
   ],
   [
    "Œufs",
    2,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Farine de pois chiche",
    45,
    "g",
    "G",
    "",
    "Version VSG — remplace les œufs : 45 g + 9 cl d'eau par personne ; mention « sans gluten » exigée"
   ],
   [
    "Oignons",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson des pommes de terre et des oignons (phase 3)"
   ]
  ],
  "phases": [
   "DÉRIVATION VSG — préparée EN PREMIER : dans un cul-de-poule dédié, fouetter la farine de pois chiche (mention « sans gluten » vérifiée) avec l'eau froide (9 cl par personne), sel, poivre, sans grumeaux ; repos 10 min. Ajouter la part VSG de pommes de terre et d'oignons cuits, verser dans un gastro chemisé dédié, cuire 25 à 30 min à 180 °C (la lame doit ressortir sèche). Aucun œuf. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche. Au four, toujours au niveau le plus haut (rien ne doit couler dedans).",
   "Préchauffer le four à 190 °C. Éplucher et laver les pommes de terre, les couper en fines rondelles (robot) ; éplucher et émincer les oignons.",
   "Disposer les pommes de terre et les oignons dans des gastros, arroser d'huile d'olive et mélanger. Cuire 20 à 25 minutes à 190 °C en remuant à mi-cuisson, jusqu'à ce que les pommes de terre soient tendres.",
   "Prélever la part VSG de pommes de terre et d'oignons cuits avec une louche dédiée et l'ajouter à la pâte VSG (phase 1), AVANT tout contact avec les œufs. Baisser le four à 180 °C.",
   "Dans un grand cul-de-poule, battre les œufs, saler et poivrer. Ajouter le reste des pommes de terre et des oignons, mélanger délicatement.",
   "Verser dans des gastros chemisés de papier cuisson et lisser la surface. Cuire 25 à 30 minutes à 180 °C, jusqu'à ce que la lame d'un couteau ressorte propre.",
   "Laisser tiédir quelques minutes, puis découper en parts."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Farine de pois chiche (C12) : mention « sans gluten » à vérifier (risque de contamination croisée)."
   ],
   [
    "à vérifier",
    "Origine vide (I4)."
   ],
   [
    "à vérifier",
    "Phase 1 (C16) : la mention « (fiche sans phases : à compléter) » est désormais obsolète ; non modifiée (cellule non vide), à retirer à la main."
   ],
   [
    "à vérifier",
    "Phase 5 : sel et poivre cités mais non listés (comme dans la phase 1 et le reste de la bibliothèque)."
   ]
  ],
  "source": {
   "onglet": "Tortilla de pommes de terre",
   "gid": 772767475
  }
 },
 "Velouté de champignons végan": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Champignons surgelés",
    100,
    "g",
    "T",
    ""
   ],
   [
    "Lait de soja",
    30,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Farine de riz",
    4,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ]
  ],
  "phases": [
   "Faire fondre les champignons surgelés dans un faitout (ou alternativement laver les champignons, les couper en lamelles et les faire revenir à feu moyen, dans un peu d’huile d’olive, pendant une dizaine de minutes, d’abord à couvert (5 minutes), puis à découvert (5/6 minutes), en prenant soin de remuer à la cuillère régulièrement).",
   "Verser la farine ainsi que 1/2 c. à soupe d’huile d’olive dans une casserole et faire un roux, c’est-à-dire attendre que la préparation crépite, tout en mélangeant au fouet.",
   "Ajouter le lait végétal peu à peu, sans jamais cesser de fouetter, porter à ébullition, à feu moyen (la préparation s’épaissit légèrement).",
   "Couper le feu, saler et poivrer à votre convenance.",
   "Mixer les champignons et la préparation à la béchamel."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 11 (Lait de soja) : portion 3 vs quantité 1,5 L pour 50. Portion saisie en cl (colonne Portion × 10 = ml) : la Quantité en L est cohérente avec cette lecture, conservée car culinairement vraisemblable (la portion en ml serait 10 fois trop faible). → 30 ml/pers."
   ],
   [
    "à vérifier",
    "Ligne 13 (Huile d'olive) : portion 0,5 vs quantité 0,3 L pour 50. Portion saisie en cl (colonne Portion × 10 = ml) : la Quantité en L est cohérente avec cette lecture, conservée car culinairement vraisemblable (la portion en ml serait 10 fois trop faible). → 5 ml/pers."
   ],
   [
    "à vérifier",
    "Volume de liquide faible pour un velouté (30 ml de lait de soja pour 100 g de champignons, ni eau ni bouillon dans la liste) : le résultat sera une purée épaisse ; vérifier s'il manque un mouillement."
   ]
  ],
  "source": {
   "onglet": "Velouté de champignons végan",
   "gid": 1203977563
  }
 },
 "Velouté de courgettes": {
  "type": "Plat",
  "regime": "Végétarien",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Courgettes",
    175,
    "g",
    "T",
    ""
   ],
   [
    "Pommes de terre",
    35,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    15,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1,
    "g",
    "T",
    ""
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Curry en poudre",
    0.5,
    "g",
    "T",
    ""
   ],
   [
    "Œufs",
    1,
    "pièce",
    "S",
    "Œufs"
   ],
   [
    "Tofu fumé",
    40,
    "g",
    "G",
    "Soja",
    "Version VSG — garniture protéinée à la place de l'œuf (dés poêlés)"
   ],
   [
    "Herbes de Provence",
    0.3,
    "g",
    "T",
    "",
    "Phase 2"
   ]
  ],
  "phases": [
   "Faire revenir les 1,5 kg d'oignons dans 500 ml d'huile d'olive pendant 5 à 8 minutes.",
   "Ajouter les 100 g d'ail haché, le curry et les herbes de Provence.",
   "Faire revenir au four les courgettes coupées gros morceaux (3 à 4 cm) et PDT coupées en dés avec oignons, ail, épices",
   "Incorporer et couvrir avec le bouillon de légumes et cuire 20 à 25 minutes.",
   "Mixer très finement.",
   "Ajuster la texture avec le bouillon restant si nécessaire, puis rectifier le sel et le poivre.",
   "DÉRIVATION VSG — le velouté est commun et vegan (bouillon : étiquette vérifiée). Garniture : œufs (durs ou pochés, cuits à part) pour les végétariens ; pour les VSG, dés de tofu fumé dorés dans une poêle dédiée. Ustensiles, planche, bac et louche dédiés, lavés juste avant ; bac fermé et étiqueté « VSG » ; nombre de parts = case « Vegan sans Gluten prévus » (D3) en haut de la fiche."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 20 (phases 1-2) : « 1,5 kg d'oignons », « 500 ml d'huile », « 100 g d'ail » = le double de la liste (0,75 kg, 0,25 L, 0,05 kg pour 50) ; phases sans doute écrites pour 100 personnes. Se fier à la liste."
   ],
   [
    "à vérifier",
    "Type « Plat » pour un velouté : confirmer qu'il ne s'agit pas d'une entrée."
   ]
  ],
  "source": {
   "onglet": "Velouté de courgettes",
   "gid": 959400314
  }
 },
 "Velouté de panais et céleri-rave": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "",
  "valide": true,
  "ing": [
   [
    "Céleri-rave",
    50,
    "g",
    "T",
    "Céleri"
   ],
   [
    "Panais",
    75,
    "g",
    "T",
    ""
   ],
   [
    "Pommes de terre",
    50,
    "g",
    "T",
    ""
   ],
   [
    "Oignons",
    30,
    "g",
    "T",
    ""
   ],
   [
    "Ail",
    1.25,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.1,
    "pièce",
    "T",
    "Céleri"
   ]
  ],
  "phases": [
   "Éplucher les panais et le céleri-rave et les couper en rondelles/dés",
   "Éplucher et émincer les oignons et l’ail.",
   "Faire revenir l’ensemble à feu doux, puis arroser de bouillon de légumes.",
   "Couper les pommes de terre en dés et les ajouter au mélange",
   "Saler et poivrer, puis laisser sur le feu, avec le couvercle.",
   "Mixer le tout pour obtenir une soupe lisse"
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Phase 3 (ligne 19) : « faire revenir l'ensemble » sans matière grasse listée (huile ?). Ajouter la ligne si nécessaire."
   ],
   [
    "à vérifier",
    "Ligne 25 : la fiche indique « Allergènes à compléter après import » ; ligne 18 Céleri saisi « oui » en minuscules."
   ],
   [
    "à vérifier",
    "Sel / poivre cités dans les phases mais absents de la liste : laissés tels quels (non ajoutés)."
   ]
  ],
  "source": {
   "onglet": "Velouté de panais et céleri-rave",
   "gid": 1790839276
  }
 },
 "Velouté de petits pois": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Petits pois",
    90,
    "g",
    "T",
    "",
    "Frais ou surgelés"
   ],
   [
    "Oignons",
    10,
    "g",
    "T",
    "",
    "ou la partie verte de 2 cébettes si tu veux plus de douceur par personne — 1/4 par personne, émincé"
   ],
   [
    "Pommes de terre",
    25,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.15,
    "pièce",
    "T",
    "Céleri",
    "En cube"
   ],
   [
    "Crème de soja",
    23,
    "ml",
    "T",
    "Soja"
   ],
   [
    "Menthe",
    0.02,
    "pièce",
    "T",
    "",
    "Quelques feuilles, facultatif"
   ],
   [
    "Huile d'olive",
    5,
    "ml",
    "T",
    "",
    "Cuisson (phase 1)"
   ],
   [
    "Ail",
    1.25,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Émincer l’oignon et l’ail, les faire revenir 2–3 min dans l’huile d’olive.",
   "Ajouter la pomme de terre en dés, les petits pois, le bouillon et l'eau : 22 cl par personne (11 L pour 50 couverts).",
   "Cuire 15–20 min (juste le temps que la pomme de terre soit tendre).",
   "Mixer au blender jusqu’à obtenir une texture bien lisse.",
   "Ajouter la crème végétale, saler, poivrer, et mixer à nouveau.",
   "Servir chaud, décoré de quelques feuilles de menthe ou d’un filet de crème végétale."
  ],
  "conseils": [
   "Bouillon : vérifier la composition (céleri fréquent)."
  ],
  "problemes": [
   [
    "à vérifier",
    "Note I25 du Sheets : « ⚠ Bouillon : vérifier la composition (céleri fréquent) » — Céleri retenu."
   ],
   [
    "à vérifier",
    "Phase 2 (C19) : eau 22 cl par personne citée mais pas en ligne d'ingrédient (non ajoutée, conformément aux consignes)."
   ]
  ],
  "source": {
   "onglet": "Velouté de petits pois",
   "gid": 2122350983
  }
 },
 "Velouté de poireaux": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "France",
  "valide": true,
  "ing": [
   [
    "Poireaux",
    150,
    "g",
    "T",
    ""
   ],
   [
    "Pommes de terre",
    75,
    "g",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri",
    "En cube"
   ],
   [
    "Oignons",
    10,
    "g",
    "T",
    ""
   ],
   [
    "Jus de citron",
    3,
    "ml",
    "T",
    "Sulfites"
   ]
  ],
  "phases": [
   "Couper les poireaux en tronçons de 2cm environ. Garder un maximum de vert.",
   "Bien laver les poireaux dans un bain d'eau froide, afin d'enlever toute la terre.",
   "Brosser les pommes de terre pelez-les et détaillez-les en cubes de 2cm environ. Emincer les oignons",
   "Mélanger pommes de terre, poireaux et oignons dans une grande cocotte.",
   "Recouvrir d'eau et cuire à feu vif jusqu'à ébullition puis à feu doux. Laisser mijoter jusqu'à ce que les légumes soient bien tendres. Ajouter le citron et le bouillon de légume.",
   "Mixer longuement jusqu'à ce que le potage devienne très velouté.",
   "Saler, poivrer, et rectifier l'assaisonnement si besoin."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Allergène Sulfites : Jus de citron (en bouteille) : contient souvent des sulfites (E224) — vérifier l'étiquette. Fiche Sheets = NON."
   ]
  ],
  "source": {
   "onglet": "Velouté de poireaux",
   "gid": 1737948952
  }
 },
 "Velouté de potimarron au lait de coco et 4 épices": {
  "type": "Entrée",
  "regime": "Vegan",
  "origine": "Asie",
  "valide": true,
  "ing": [
   [
    "Potimarron",
    170,
    "g",
    "T",
    ""
   ],
   [
    "Lait de coco",
    50,
    "ml",
    "T",
    ""
   ],
   [
    "Bouillon de légumes (cubes)",
    0.2,
    "pièce",
    "T",
    "Céleri"
   ],
   [
    "Mélange 4 épices",
    2,
    "g",
    "T",
    ""
   ]
  ],
  "phases": [
   "Vous pouvez garder la peau du potimarron",
   "Vous pouvez aussi récupérer les graines, les laver sous l'eau puis les sécher, avant de les faire revenir dans une poêle à sec pour vous en servir pour parsemer les bols",
   "Couper le potimarron en morceaux puis les mettre dans une casserole avec le lait de coco. Ajouter l'eau : 22 cl par personne (11 L pour 50 couverts), elle doit dépasser d'un doigt le niveau des morceaux de potimarron.",
   "Saler, poivrer et cuire doucement pendant 1 heure.",
   "Passer au mixeur afin d’obtenir un velouté.",
   "Ajouter les épices, bien mélanger et servir."
  ],
  "conseils": [],
  "problemes": [
   [
    "à vérifier",
    "Ligne 12 (Bouillon de légumes) : jamais cité dans les phases (seule l'eau est mentionnée en phase 3)."
   ],
   [
    "à vérifier",
    "Ligne 13 (Mélange 4 épices) : 2 g par personne (100 g pour 50) paraît élevé pour un mélange aussi puissant."
   ]
  ],
  "source": {
   "onglet": "Velouté de potimarron au lait",
   "gid": 316583579
  }
 }
};
