# Journal des changements

## 2026-12-10 — Bibliothèque complète : 79 recettes validées

- Les 36 recettes bloquées sont complétées (ingrédients manquants ajoutés, étapes écrites d'après des
  exemples cités), dans Popote et dans le Google Sheets. Mentions « bouillon sans gluten » retirées.
- Repas de fêtes : velouté de panais à la poire à la place du velouté de potimarron.
- Référentiel : 7 nouveaux ingrédients ; « Utilisé dans » recalculé.
- Menu de démo : Brunch et Repas de fêtes exclus des semaines ordinaires.

## 2026-12-09 (nuit) — Repas de fêtes et Brunch

- Deux recettes « Repas complet » créées depuis le menu de Noël (Semaine 51) : **Repas de fêtes** (velouté de
  potimarron aux châtaignes, feuilleté champignons-lentilles-noix, sauce à l'échalote) et **Brunch** (pancakes
  classiques et sans gluten, garnitures). En brouillon : pas de phases dans le menu, pâte sans gluten du brunch non vegan.
- 13 ingrédients ajoutés au référentiel (châtaignes, pâte feuilletée, lait, sucre, sel fin, Nutella, etc.).
- Même ajout dans la « Bibliothèque de recettes » Google Sheets (onglets, index, référentiel).

## 2026-12-09 (soir, 7) — Vraies recettes et vrai référentiel

- **Bibliothèque** : les 77 recettes réelles de la « Bibliothèque de recettes » (Google Sheets) remplacent les
  fiches fictives (`prototype/fiches.js`, généré). Chaque ligne vérifiée deux fois (agents puis vérification
  indépendante) : portions par personne (cl → ml pour les liquides), base Tous / Végétariens / VSG,
  allergènes (cachés compris), phases. **42 validées, 35 en brouillon** : la liste de ce qui bloque est dans
  `docs/09-reprise-bibliotheque.md`, et chaque fiche affiche « À corriger avant validation » / « Points à vérifier ».
  Une recette avec un point bloquant ne peut pas être validée.
- **Ingrédients** : le référentiel réel (175 ingrédients, fournisseurs, remplaçants VSG) remplace la liste
  fictive (`prototype/ingredients-ref.js`). Numéro de téléphone de particulier exclu.
- **Menu de démo** et menus types refaits avec des recettes validées ; type « Repas complet » accepté comme plat.
- **Besoins** calculés pour de vrai : menu × couverts × quantités par personne, fournisseur du référentiel.
- Données de démo enregistrées dans le navigateur remises à zéro (nouvelle clé `popote-demo-v3`).

## 2026-12-09 (soir, 6) — Titre du menu

- Le titre affiche la semaine en cours (« Menu 51/26 ») et suit les flèches.

## 2026-12-09 (soir, 5) — Menu centré

- Flèches de semaine centrées entre le titre et les boutons.
- Bandeaux MIDI / SOIR limités aux recettes (ne couvrent plus la ligne « 50 — Prénom »).

## 2026-12-09 (soir, 4) — Flèches de semaine à droite

- Flèches doubles « » sur fond jaune, à droite du titre Menu.

## 2026-12-09 (soir, 3) — Retouches Menu

- « 50 — Prénom » passe en haut de chaque case, au-dessus des recettes.
- Fenêtre du plat : plus de sous-titre (jour · service). Menu validé : phrase « Si le site ne répond plus… » retirée.

## 2026-12-09 (soir, 2) — Flèches de semaine

- Flèches **‹ Menu ›** : passent à la semaine précédente ou suivante (désactivées aux bouts).

## 2026-12-09 (soir) — Petit déjeuner et Menu

- L'import KBS garde aussi le **petit déjeuner** de chaque jour. Le Menu affiche une ligne
  **PETIT DÉJ.** avec le nombre de personnes (marge comprise).
- Œufs du dîner : 0,7 × le petit déjeuner réel du lendemain (hors VSG, marge comprise) ;
  le jeudi soir lit le vendredi de la semaine suivante.
- Pied « 44 — Prénom » sur une seule ligne, plus petit : les cadres restent alignés.
- « Voir la recette » ouvre directement la fiche recette, sans fenêtre intermédiaire.

## 2026-12-09 (après-midi, 6) — Import KBS réel

- **Importer depuis KBS** lit pour de vrai un ou plusieurs PDF « Nombre de repas entre deux dates »,
  dans le navigateur (pdf.js, `prototype/kbs.js`). Lecture par la **position** des nombres sur la
  page (colonne de chaque jour, 12 nombres de haut en bas), donc indépendante de l'ordre du texte ;
  ordre des services vérifié par les trois totaux du pied de page : sinon **import refusé**, rien
  n'est écrit. VSG = végétarien sans gluten + végétalien sans gluten (comme le script Apps Script).
- Les repas lus remplissent toutes les semaines concernées (déjeuner et dîner, total et VSG) ;
  « PDF KBS importé … » affiche l'heure réelle de l'import.
- Essayé sur les exports du 11/12 au 25/12 et du 25/12 au 08/01 : totaux 522/552/565 et 434/439/486
  retrouvés ; texte du PDF mélangé au hasard : même résultat.

## 2026-12-09 (après-midi, 5) — Menu : cases épurées, voir ou changer un plat

- Cases du menu : plus les mots « Entrée » et « Plat », nom du plat centré dans la case (« brouillon »
  reste signalé en petit).
- Clic sur un plat : fenêtre avec deux choix, **Voir la recette** (allergènes, ingrédients par
  personne, étapes, lien vers la fiche complète) ou **Changer de recette** (fenêtre existante).

## 2026-12-09 (après-midi, 4) — Lecture de la ROTA résistante aux changements

- La ROTA est lue **sans dépendre de sa mise en page**, dans le prototype (`prototype/rota.js`) comme
  sur le serveur (`ChefsRota::lireTableau`) : ligne d'en-tête = celle qui a le plus de cases « jour »,
  où qu'elle soit ; lignes de chef reconnues par leur intitulé dans n'importe quelle colonne et
  n'importe quel ordre ; intitulés tolérés sans accents, en majuscules ou reformulés (« Chef de
  cuisine - MIDI », « chef cuisine diner ») ; jours « dim. 01 », « Dimanche 1 », « lun 2 » ;
  « Commis » et « Petit-déjeuner » jamais pris pour un chef.
- Mois lu dans un titre « … NOVEMBRE 2026 » s'il existe, sinon déduit des jours.
- Anomalies signalées au lieu d'être tues : ligne du déjeuner ou du dîner absente, deux noms pour un
  même service.
- Essayé sur la ROTA de novembre avec lignes inversées, colonne ajoutée, colonnes POLE/Groupe
  retirées, intitulés changés, jours sans point : même résultat à chaque fois (24 déjeuners,
  22 dîners). Tests PHP : 41 OK.

## 2026-12-09 (après-midi, 3) — ROTA : tout le mois d'un coup d'œil

- Fenêtre « Chefs de cuisine (ROTA) » : calendrier du mois choisi dans un cadre qui défile (midi et
  soir pour chaque jour, « manquant » en rouge, semaine choisie en jaune).
- Bouton **« + Mois suivant »** à côté des onglets de mois ; petite croix en haut à droite de chaque
  onglet pour supprimer un mois qui ne sert plus (avec confirmation ; remplace la poubelle).

## 2026-12-09 (après-midi, 2) — La ROTA se lit vraiment dans le prototype

- Fenêtre « Chefs de cuisine (ROTA) » : onglets par mois calculés à partir des semaines (et des
  ROTA déjà lues) ; **Lire** essaie de lire le lien collé (possible seulement si le classeur est
  partagé « Tous les utilisateurs disposant du lien ») et explique clairement le refus de Google
  sinon ; **Importer le fichier ROTA (.csv)** lit l'onglet « Tableau Rotation » téléchargé en CSV.
- Même règle que `ChefsRota.php` : onglet « Tableau Rotation », déjeuner et dîner, « N/A »,
  « À remplir » et « Bénévole » ne sont pas des chefs ; le mois est reconnu tout seul (jour de la
  semaine du 1er et nombre de jours). Les chefs sont rangés dans toutes les semaines concernées.
- Les prénoms restent dans le navigateur : rien n'est envoyé ni enregistré dans le dépôt.

## 2026-12-09 (après-midi) — Validation du menu : copie de secours

- « Valider et imprimer » affiche un récapitulatif : PDF téléchargé ; sauvegarde sur le Drive
  (menu, allergènes, toutes les fiches) et mail au responsable restauration, simulés dans la démo.
  Règle R20 ajoutée (le serveur fera le dépôt Drive et l'envoi ; adresse dans les paramètres).
- Semaines : « Copier la semaine 51/26 » (au lieu de « Copier le menu de la 51/26 »).
- Tests : `ChefsRota` 8 tests OK, dont la lecture de l'onglet « Tableau Rotation ».

## 2026-12-09 (midi, 3) — ROTA de novembre, menu latéral

- **ROTA** : `ChefsRota::lireTableau()` lit l'onglet « Tableau Rotation » (missions en lignes, jours en
  colonnes). Le tableau dépivoté de « NE-PAS-MODIFIER-CONFIGURATION » oublie « Chef cuisine du
  dîner » (ligne sans POLE ni Groupe dans la ROTA de novembre 2026 : 35 déjeuners, 0 dîner).
  « Bénévole » n'est plus pris pour un nom de chef (même traitement que « N/A » et « À remplir »).
  Essai sur le vrai fichier de novembre : 24 déjeuners et 22 dîners avec un chef.
- **Menu latéral** : « + » encadré à côté de Menu pour aller créer une nouvelle semaine ; plus de
  barre de défilement visible quand Bibliothèque et Système sont ouverts (on peut toujours défiler).

## 2026-12-09 (midi, suite) — La marge en % fonctionne

- Repas et chefs : la marge en % est enregistrée avec la semaine ; sous chaque service, « → 59 prévus ».
- Fiches cuisine, accompagnements (salade, œufs) et menu utilisent les repas **prévus** (KBS + marge,
  arrondis au-dessus, VSG compris) ; les chiffres KBS saisis restent visibles dans Repas et chefs.
- « Charger un menu type » : roue dentée vers l'écran Menus types.

## 2026-12-09 (midi) — Menus types qui fonctionnent

- **Charger un menu type** remplace vraiment le menu de la semaine ; **Enregistrer comme menu type**
  crée un nouveau menu type ou remplace un existant. Les menus types sont gardés dans le navigateur
  (démo) et l'écran **Menus types** les affiche ; un changement de recette y est enregistré.
- Menu : sous chaque service, « 47 — Prénom » (plus le mot « repas »).

## 2026-12-09 (fin de matinée, 3) — Cadencier, allergènes et fiche repris du fichier semaine

- **Cadencier Hyper U (fruits et légumes)** repris tel quel du fichier semaine : 80 légumes et
  21 fruits avec leur conditionnement, quantités modifiables, PDF « Fiche de commande » à envoyer au
  magasin. Coordonnées (téléphone, n° client, responsable, adresse du rayon) en emplacements à
  remplir : jamais dans ce dépôt public.
- **Tableau des allergènes** sur le modèle du fichier : titre INCO, règlement UE 1169/2011, plats
  groupés par jour, croix, ligne Vinaigrette, mentions de bas de page ; une page A4 paysage.
- **Fiche cuisine** : allergènes sous le nom du plat ; cadre couverts compact (nombre en grand) ;
  œufs du petit-déjeuner sous l'en-tête ; tableau des ingrédients plus gros ; plus de ligne
  « semaine · validée · imprimée le ».
- **Fiche recette** : « + Ajouter un ingrédient » propose les ingrédients existants et signale les
  doublons probables (« Haricot blanc » → « Haricots blancs cuits », « tomate concasee » → « Tomates
  concassées ») ; l'unité d'un ingrédient existant est imposée (R19).
- **Menu latéral** : lien Impressions retiré (on imprime depuis le Menu) ; icône utilisateur au lieu
  de « Connecté : » ; le choix de semaine n'est plus tronqué.

## 2026-12-09 (midi, suite) — Repris du fichier « Semaine 50/26 »

- Fournisseur **Biocoop** à la place de Manjushri (prototype et docs).
- **Accompagnements** sur la fiche du plat : salade verte 1 pour 12, un service par jour en
  alternance ; à chaque dîner, encadré à part « Pour le petit-déjeuner de demain » avec les œufs durs
  (0,7 par végétarien). Œufs et salade verte apparaissent dans Besoins.
- Fiche recette : « Reste(s) à passer » remplacé par un grand cadre ligné **« Retour cuisinier »** à
  remplir à la main.
- Règle R19 : une seule unité par ingrédient.

## 2026-12-09 (fin de matinée, suite) — Page de chargement

- À l'ouverture : logo Popote en grand sur fond terre cuite, barre de chargement safran, puis fondu
  vers le **Menu** de la semaine en cours (celle qui contient aujourd'hui, sinon la semaine choisie).
- Menu latéral plus étroit : 200 px au lieu de 240 (logo 160 px), la ligne « Connecté » passe à la ligne.

## 2026-12-09 (midi) — Maquettes reportées dans le prototype

- **Plus d'inventaire** : écran Inventaire et étape 2c retirés. **Besoins** : à commander = besoin de
  la semaine + sécurité (colonnes « Compté », « Reste N-1 » et choix « à partir de » retirés) ;
  bouton « Ouvrir l'appli téléphone ».
- **Plus de « repas complet »** : chaque service a une entrée et un plat (menu, menus types,
  recettes, fiches, impressions). Une ancienne case « repas complet » enregistrée dans le
  navigateur devient « entrée à choisir » + plat.
- **Menu** : un clic sur un plat ouvre la fenêtre « Changer la recette » (recherche, Entrée / Plat,
  où la recette est déjà placée, Vider la case, Placer). « Charger un menu type » n'affiche plus que
  les noms.
- **Commandes** : liste des fournisseurs à gauche, fenêtre du fournisseur choisi à droite ;
  « Sans fournisseur » liste les ingrédients non ventilés avec un fournisseur à choisir pour chacun,
  « Retenir ce fournisseur » et « Ventiler ».
- **Semaines** : boutons Archiver et Supprimer (avec confirmation) sur chaque carte ; les semaines
  archivées sont listées en bas de page et peuvent être restaurées.
- **Repas et chefs** : marge de sécurité à côté de « Nombre de repas » ; « Total » ; dans la fenêtre
  ROTA, une poubelle supprime le mois choisi (avec confirmation).

## 2026-12-09 (fin de matinée) — Menu : en-tête

- Titre réduit à « Menu » (la semaine est déjà dans le menu de gauche).
- Les trois boutons restent sur une ligne à côté du titre.
- Repas et chefs : boutons sur la même ligne que le titre.
- Œil et impression plus compacts : ils restent visibles côte à côte et passent sous le jour si la colonne est étroite.

## 2026-12-09 (matin, suite) — Menu et allergènes en paysage

- Menu affiché et tableau des allergènes imprimés en **A4 paysage** (jours en colonnes) ; fiches en portrait.
- Thèmes de journée retirés du menu imprimé.
- Impressions : « Télécharger le PDF » remplace l'impression du navigateur ; chaque page garde son
  orientation dans le même fichier (le navigateur, lui, réduit tout dès qu'on mélange paysage et portrait).

## 2026-12-09 (matin) — Menu et Repas repris des maquettes, PDF du menu

- **Menu** : boutons à côté du titre (« Compléter au hasard » retiré) ; en-tête de jour sur une ligne
  (œil = voir la journée, imprimante) ; thèmes de journée retirés de la grille ; bandes MIDI / SOIR
  terre cuite ; nombre de repas et chef (sans « Chef : ») en 14 px gras ; grille fluide, sans défilement.
- **« Valider et imprimer »** : vérifie le menu (aucune case vide, aucune recette en brouillon), le valide
  puis **télécharge « Menu 51-26.pdf »** (menu de la semaine + tableau des allergènes, A4). Fabriqué dans le
  navigateur avec html2canvas et jsPDF (`prototype/lib/`, MIT), chargés au premier clic ; en cas d'échec,
  ouvre l'aperçu d'impression.
- **Repas et chefs** : chefs (ROTA) dans une fenêtre ouverte par un bouton à côté de « Importer depuis KBS » ;
  légende, phrase d'aide de la marge, option « Par tranche » et ligne « x végé · y VSG » retirées ;
  marge « + … en % » ; grille fluide.

## 2026-12-09 (nuit, suite) — Menu latéral et page Semaines repris des maquettes

- Maquettes des pages sur une toile Claude Design (« Popote — maquettes des pages »), reprises du prototype.
- **Menu latéral** : logo seul (la page Semaines s'ouvre par le logo), ligne « Semaine » + sélecteur blanc entre
  deux traits, liens en 18 px, **Bibliothèque** et **Système** en menus dépliants (ouverts d'office sur leurs
  pages), « Connecté : … » sous Système. Un seul bloc : si la fenêtre est trop basse, seuls les liens défilent,
  le logo et la semaine restent en haut.
- **Page Semaines** : titre « Semaine 51/26 » + dates en toutes lettres ; le bloc « Préparer une nouvelle
  semaine » reste à côté du titre (il ne passe dessous que sur téléphone) ; cartes sans étiquette d'état,
  date plus grande au milieu ; chiffres clés et raccourcis retirés.
- **R14 précisée** : une nouvelle semaine copie le menu de la **semaine en cours** (celle du sélecteur).

## 2026-12-09 (nuit, suite) — Charte « Terre cuite » et logo définitif

- Logo définitif en tête du menu latéral (`prototype/img/`), icône d'onglet bol + lotus.
- Charte « Terre cuite » (`docs/charte-graphique.md`) : menu et bandeaux terre cuite `#9F4431`, texte crème ;
  **boutons, sélecteurs et choix actifs couleur du lotus** (safran `#F4BE4A`) ; gris chauds ; titres en Fraunces.
  Remplace la direction « Ardoise ».

## 2026-12-09 (nuit) — Prototype : vraies semaines et vrai aperçu d'impression

- **Créer une semaine** (écran Semaines) : propose les 3 semaines suivant la dernière, copie le menu de la
  semaine précédente (R14, case à décocher) ; la semaine apparaît partout (sélecteur, menu, repas, impressions).
  Une semaine créée peut être supprimée. Tout est enregistré dans le navigateur (`localStorage`, clé `popote-demo-v2`).
- **Menu** branché sur la semaine : cases vides « à choisir », choix parmi les recettes validées du bon type,
  « Compléter au hasard » et « Valider le menu » fonctionnent (refus si case vide ou recette en brouillon).
- **Repas et chefs** : saisie des couverts par service (total et VSG) en attendant KBS2 ; case vide = « inconnu ».
- **Impressions** : menu affiché, tableau des allergènes (S / V) et fiches cuisine calculées
  (quantité par personne × couverts : lignes T sur tous, S sur total − VSG, G sur les VSG), aperçu A4 page par page
  (`#/impressions/apercu`) et « Imprimer / Enregistrer en PDF ». Toutes les pages sont en A4 portrait.
- `prototype/fiches.js` : 34 fiches recettes fictives (ingrédients par personne, base, allergènes, phases) ;
  les allergènes de la fiche se déduisent des ingrédients.
- Retirés à la demande : statut des semaines dans le sélecteur, choix « Affichage » des écrans Semaines et
  Repas, mise à jour automatique des chefs (horaires codés en dur) et alerte de changement de chef.

## 2026-12-09 — Prototype Popote en ligne

- L'ancien prototype « Safran » est remplacé par le **prototype Popote** (style « Ardoise ») sur
  GitHub Pages : 15 écrans (semaine, menu, repas et chefs, inventaire, besoins, commandes,
  fournisseurs, appli de comptage, impressions, recettes, fiche recette, ingrédients, menus types,
  santé du système, maintenance), choix de la semaine travaillée, choix d'affichage par écran.
- Structure : `prototype/app.js` (navigation, état, événements), `prototype/popote.css`,
  `prototype/donnees.js` (données fictives), `prototype/ecrans/*.js` (un fichier par écran).

## 2026-12-08 (soir) — Décisions des maquettes Popote

- Nom de l'outil : **Popote**. Direction graphique retenue : « Ardoise » (menu latéral sombre).
- Plusieurs semaines préparées en parallèle : sélecteur « Semaine travaillée » et écran « Semaines » (docs/01).
- **Origine / pays supprimés** : colonne `recettes.origine`, seeds, filtres, tirage R4, export des Sheets.
- **Pas de texte de dérivation** SG / vegan : `recette_phases.derivation` supprimé ; R12 = bon calcul des
  quantités par base (tous / végétariens / VSG) ; ADR-005 précise le rôle des substitutions.
- **Menus types** : charger un menu type **écrase tout** ; une nouvelle semaine **copie le menu précédent**
  (R14, ADR-008). Service `MenusTypes` implémenté et testé ; route de modification d'un menu type.
- **Chefs relus 2 fois par jour** : commande `php spark rota:relire` (squelette), table `chefs_changements`,
  colonnes `services.chef_lu_le` et `services.fiche_imprimee_le`, `ChefsRota::changements()` et
  `prochaineRelecture()` testés (R10, ADR-004).
- **Marge de sécurité** sur le nombre de repas (aucune / pourcentage / par tranche) : service
  `MargeRepas` implémenté et testé ; le chiffre KBS reste affiché (R1/R2).
- Écrans **Fournisseurs** (depuis Commandes) et **Maintenance / Dev** : routes et contrôleurs squelettes.
- ADR-001 : accès Google Drive (dossier de secours), Sheets (ROTA) et Gmail (brouillons) depuis le serveur.
- Achats permanents sans écran ; petit-déjeuner, utilisateurs et droits reportés (docs/00, 01).
- Tests : 37 réussis (avec une imitation de PHPUnit, le vrai n'ayant pas pu être installé ici).

## 2026-12-08 — Remise à niveau sur l'outil en production

Le dépôt datait du 24/09/2026. Entre-temps, l'outil Sheets est passé en production (20/10),
a connu plusieurs pannes instructives, et un cahier des charges de l'outil cible a été arrêté
dans Notion (07/11). Cette mise à jour aligne la maquette sur cette réalité. Code
fonctionnel : `CalculBesoins` (le soir s'y ajoutent `MargeRepas`, `MenusTypes` et une partie de `ChefsRota`).

### Parcours et règles
- Étapes renumérotées comme dans les Sheets au 07/12 : **0** Nouvelle semaine, **2c** Inventaire
  synchronisé, **5** liste Drive Hyper U, **6** Mme Ledru (SMS + QR), **7 / 7b** cadencier et
  brouillon Gmail, **8** impression unique à cases à cocher (remplace 8 / 8b). Ordre réel des
  commandes : Drive → Mme Ledru → cadencier.
- Besoins : le reste de la semaine en cours se compte **à partir d'un jour / service choisi**
  (défaut lundi midi). `CalculBesoins` et ses tests (18) mis à jour.
- Nouvelles règles **R11 à R18** : jamais de zéro silencieux, versions sans gluten / vegan,
  arrondi aux conditionnements, menus types, comptage qui fusionne, suivi de la semaine, écran
  de santé, profil « gros événement » (à définir).

### Modèle de données
- **Identifiants stables** partout, synonymes d'ingrédients, **produits fournisseur** avec
  facteur de conditionnement (fin de la colonne K du cadencier), substitutions SG / vegan,
  menus types, paramètres historisés (ADR-005, 006, 008).
- Une **unité canonique** par ingrédient ; `NULL` = inconnu, jamais 0 par défaut (ADR-007).
- Fournisseurs : modes `liste_pdf`, `brouillon_email_pdf`, `sms`, `email_pdf`, `manuel`, ordre de
  passage, heure limite.
- Menu par **position** (case haute / basse) au lieu d'entrée / plat (07/12).
- Inventaire non destructif : une ligne par ingrédient remplacée à chaque synchro, rien d'autre
  effacé (incident du 23/10) ; `saisie_uid` pour l'idempotence ; journal `comptage_synchros`.
- Suivi de la semaine (`semaine_journal`).

### Appli de comptage (absente du dépôt jusqu'ici)
- `docs/07-appli-comptage.md` : existant v3 (23/10), pannes du 23/10 et du 07/11, cible hors
  ligne avec zones dans l'ordre des étagères.
- ADR-009 : étiquettes **NFC on-metal avec QR de secours**, posées sur l'étagère.
- Copie de référence du code actuel dans `outils/appli-comptage-actuelle/`.
- Contrôleur `Comptage` décrit et routes déclarées (`/comptage`, `/comptage/sync`,
  `/comptage/e/{code}`, `/comptage/etiquettes`…).

### Migration et exploitation
- `docs/05-migration.md` : prérequis (copie de la Bibliothèque vers le compte de l'organisation),
  nettoyage avant identifiants, import en brouillon, double fonctionnement.
- `outils/migration-sheets/README.md` : spécification d'`export.gs` colonne par colonne.
- ADR-001 : environnement de test dès le départ, sauvegardes hors Synology, alertes hors du canal
  surveillé. ADR-002 : lecture de KBS2 remontée en priorité (panne PDF du 04/11), questions pour
  l'administrateur.
- `docs/08-feuille-de-route.md` : lots 0 à 7 et décisions ouvertes.

### Divers
- Routes : menus types, impressions à la carte, dossier de secours, écran de santé ; contrôleurs
  squelettes `MenusTypes` et `Sante`.
- Données fictives et seed remis au nouveau schéma (fournisseurs Hyper U scindés, zones et
  emplacements, achats permanents rattachés à un ingrédient, une sécurité à NULL pour l'exemple).
- Modèles : `allowedFields` renseignés ; horodatage automatique désactivé là où la table n'a pas
  de colonnes de date.
