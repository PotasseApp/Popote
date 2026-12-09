/* Popote — fiches recettes de démonstration (entièrement fictives).
 *
 * Une fiche par recette :
 *   type    : 'Entrée' | 'Plat' | 'Repas complet'
 *   valide  : false = brouillon (allergènes ou quantités non vérifiés)
 *   ing     : [nom, quantité POUR 1 PERSONNE, unité, base, allergènes]
 *             unité : 'g' | 'ml' | 'pièce' | 'gousse'
 *             base  : 'T' = tous les couverts, 'S' = standard (végétariens = total − VSG), 'G' = VSG seulement
 *             allergènes : noms des 14 allergènes réglementaires, séparés par des virgules
 *   phases  : étapes de préparation, dans l'ordre
 *
 * Les allergènes de la fiche se déduisent des ingrédients : version standard = lignes T + S,
 * version VSG (végétalien sans gluten) = lignes T + G. Rien n'est saisi deux fois.
 */
window.POPOTE_FICHES = {
  'Velouté de potimarron': { type: 'Entrée', valide: true, ing: [
    ['Potimarron', 200, 'g', 'T'], ['Oignons', 30, 'g', 'T'], ['Bouillon de légumes', 200, 'ml', 'T', 'Céleri'],
    ["Huile d'olive", 5, 'ml', 'T'], ['Sel, poivre', 2, 'g', 'T']],
    phases: ['Laver le potimarron, retirer les graines, couper en cubes (sans éplucher).', 'Faire suer les oignons dans l’huile 5 min.',
      'Ajouter potimarron et bouillon, cuire 25 min à frémissement.', 'Mixer finement, assaisonner, servir chaud.'] },

  'Dahl de lentilles corail': { type: 'Plat', valide: true, ing: [
    ['Lentilles corail', 70, 'g', 'T'], ['Lait de coco', 60, 'ml', 'T'], ['Oignons', 40, 'g', 'T'], ['Tomates concassées', 80, 'g', 'T'],
    ['Gingembre frais', 3, 'g', 'T'], ['Curry en poudre', 2, 'g', 'T'], ['Riz basmati', 70, 'g', 'T'], ['Coriandre fraîche', 2, 'g', 'T']],
    phases: ['Rincer les lentilles jusqu’à ce que l’eau soit claire.', 'Faire revenir oignons, gingembre et curry 5 min.',
      'Ajouter lentilles, tomates et 2 fois leur volume d’eau ; cuire 20 min en remuant.', 'Ajouter le lait de coco, rectifier l’assaisonnement.',
      'Cuire le riz à part (1,5 volume d’eau, 12 min) ; parsemer de coriandre au service.'] },

  'Couscous de légumes': { type: 'Repas complet', valide: true, ing: [
    ['Semoule de blé', 80, 'g', 'S', 'Gluten'], ['Quinoa', 70, 'g', 'G'], ['Pois chiches cuits', 80, 'g', 'T'], ['Carottes', 80, 'g', 'T'],
    ['Courgettes', 80, 'g', 'T'], ['Navets', 50, 'g', 'T'], ['Oignons', 30, 'g', 'T'], ['Concentré de tomate', 10, 'g', 'T'],
    ['Bouillon de légumes', 250, 'ml', 'T', 'Céleri'], ['Ras el hanout', 2, 'g', 'T'], ["Huile d'olive", 8, 'ml', 'T']],
    phases: ['Éplucher et tailler les légumes en gros tronçons.', 'Faire revenir oignons et ras el hanout, ajouter concentré et bouillon.',
      'Ajouter carottes et navets (15 min), puis courgettes et pois chiches (10 min).', 'Semoule : même volume d’eau bouillante salée, couvrir 5 min, égrener.',
      'VSG : quinoa rincé, 2 volumes d’eau, 15 min, dans un bac à part étiqueté.'] },

  'Houmous, crudités': { type: 'Entrée', valide: true, ing: [
    ['Pois chiches cuits', 60, 'g', 'T'], ['Tahini', 10, 'g', 'T', 'Sésame'], ['Jus de citron', 8, 'ml', 'T'], ['Ail', 0.1, 'gousse', 'T'],
    ['Carottes', 60, 'g', 'T'], ['Concombre', 50, 'g', 'T'], ['Pain pita', 40, 'g', 'S', 'Gluten'], ['Galettes de riz', 15, 'g', 'G']],
    phases: ['Mixer pois chiches, tahini, citron et ail avec un peu d’eau froide jusqu’à texture lisse.', 'Tailler carottes et concombre en bâtonnets.',
      'Couper le pain pita en triangles ; galettes de riz servies à part pour les VSG.'] },

  'Gratin dauphinois': { type: 'Plat', valide: true, ing: [
    ['Pommes de terre', 250, 'g', 'T'], ['Ail', 0.15, 'gousse', 'T'], ['Lait', 80, 'ml', 'S', 'Lait'], ['Crème fraîche', 50, 'ml', 'S', 'Lait'],
    ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait'], ['Boisson soja nature', 80, 'ml', 'G', 'Soja'], ['Crème de soja', 50, 'ml', 'G', 'Soja'],
    ['Sel, poivre, muscade', 2, 'g', 'T']],
    phases: ['Éplucher et trancher les pommes de terre à 3 mm (ne pas les laver après).', 'Frotter les plats à l’ail.',
      'Chauffer lait et crème (VSG : boisson et crème de soja, casserole à part), assaisonner.', 'Ranger les pommes de terre, couvrir de liquide ; fromage sur la version standard.',
      'Four 160 °C, 1 h 15 ; vérifier au couteau.'] },

  'Salade de lentilles': { type: 'Entrée', valide: true, ing: [
    ['Lentilles vertes', 40, 'g', 'T'], ['Carottes', 30, 'g', 'T'], ['Échalotes', 10, 'g', 'T'], ['Persil', 2, 'g', 'T'],
    ['Huile de colza', 10, 'ml', 'T'], ['Vinaigre de cidre', 5, 'ml', 'T', 'Sulfites'], ['Moutarde', 3, 'g', 'T', 'Moutarde']],
    phases: ['Cuire les lentilles 20 min départ eau froide, sans sel ; égoutter, refroidir.', 'Tailler carottes en petits dés, ciseler échalotes et persil.',
      'Vinaigrette : moutarde, vinaigre, sel, puis l’huile en fouettant ; mélanger le tout.'] },

  'Chili sin carne': { type: 'Plat', valide: true, ing: [
    ['Haricots rouges cuits', 100, 'g', 'T'], ['Protéines de soja texturées', 20, 'g', 'T', 'Soja'], ['Tomates concassées', 120, 'g', 'T'],
    ['Poivrons', 60, 'g', 'T'], ['Oignons', 40, 'g', 'T'], ['Maïs doux', 40, 'g', 'T'], ['Épices chili', 2, 'g', 'T'], ['Riz long', 70, 'g', 'T']],
    phases: ['Réhydrater les protéines de soja 10 min dans l’eau chaude, égoutter.', 'Faire revenir oignons et poivrons, ajouter épices et soja.',
      'Ajouter tomates, haricots et maïs ; mijoter 30 min.', 'Cuire le riz à part, 12 min.'] },

  'Pizza maison': { type: 'Repas complet', valide: true, ing: [
    ['Farine de blé', 110, 'g', 'S', 'Gluten'], ['Levure boulangère', 2, 'g', 'S'], ['Mélange pâte à pizza sans gluten', 120, 'g', 'G'],
    ['Sauce tomate', 60, 'g', 'T'], ['Mozzarella', 60, 'g', 'S', 'Lait'], ['Fromage végétal', 40, 'g', 'G'], ['Poivrons', 40, 'g', 'T'],
    ['Champignons de Paris', 40, 'g', 'T'], ['Olives noires', 10, 'g', 'T'], ['Origan', 0.5, 'g', 'T'], ['Salade verte', 30, 'g', 'T']],
    phases: ['Pâte : farine, levure, eau tiède (60 % du poids de farine), sel ; pétrir, lever 1 h.', 'Pâte VSG : préparer à part, plan de travail et ustensiles propres.',
      'Étaler, garnir sauce, légumes, fromage (fromage végétal pour les VSG).', 'Four 240 °C, 12 à 15 min. Salade servie à côté.'] },

  'Taboulé': { type: 'Entrée', valide: true, ing: [
    ['Semoule de blé', 40, 'g', 'S', 'Gluten'], ['Quinoa', 35, 'g', 'G'], ['Tomates', 50, 'g', 'T'], ['Concombre', 40, 'g', 'T'],
    ['Persil plat', 8, 'g', 'T'], ['Jus de citron', 10, 'ml', 'T'], ["Huile d'olive", 8, 'ml', 'T']],
    phases: ['Semoule : même volume d’eau bouillante, couvrir 5 min, égrener, refroidir.', 'VSG : quinoa cuit 15 min, refroidi, dans un bac à part.',
      'Tailler tomates et concombre en petits dés, hacher le persil.', 'Assaisonner citron, huile, sel ; réserver au frais.'] },

  'Falafels, tahini': { type: 'Plat', valide: true, ing: [
    ['Pois chiches secs trempés 12 h', 70, 'g', 'T'], ['Oignons', 20, 'g', 'T'], ['Persil', 6, 'g', 'T'], ['Coriandre fraîche', 3, 'g', 'T'],
    ['Cumin', 1, 'g', 'T'], ['Farine de pois chiche', 8, 'g', 'T'], ['Tahini', 15, 'g', 'T', 'Sésame'], ['Jus de citron', 8, 'ml', 'T'],
    ['Pain pita', 50, 'g', 'S', 'Gluten'], ['Riz long', 60, 'g', 'G']],
    phases: ['Mixer pois chiches crus égouttés, oignons, herbes, cumin et farine de pois chiche.', 'Former des boulettes de 30 g, poser sur plaque huilée.',
      'Four 200 °C, 25 min, retourner à mi-cuisson.', 'Sauce : tahini, citron, eau froide, sel.', 'Pita pour la version standard, riz pour les VSG.'] },

  'Œufs mimosa': { type: 'Entrée', valide: true, ing: [
    ['Œufs', 1, 'pièce', 'S', 'Œufs'], ['Mayonnaise', 15, 'g', 'S', 'Œufs,Moutarde'], ['Tofu ferme', 60, 'g', 'G', 'Soja'],
    ['Mayonnaise végétale', 15, 'g', 'G', 'Moutarde,Soja'], ['Curcuma', 0.3, 'g', 'G'], ['Salade verte', 20, 'g', 'T'], ['Ciboulette', 1, 'g', 'T']],
    phases: ['Œufs durs : 10 min à l’eau bouillante, refroidir, écaler, couper en deux.', 'Écraser les jaunes avec la mayonnaise, garnir les blancs.',
      'VSG : tofu émietté, curcuma, mayonnaise végétale, en quenelles.', 'Dresser sur la salade, ciboulette ciselée.'] },

  'Hachis parmentier végétal': { type: 'Plat', valide: true, ing: [
    ['Pommes de terre', 220, 'g', 'T'], ['Lait', 40, 'ml', 'S', 'Lait'], ['Beurre', 8, 'g', 'S', 'Lait'], ['Boisson soja nature', 40, 'ml', 'G', 'Soja'],
    ["Huile d'olive", 8, 'ml', 'G'], ['Lentilles vertes', 50, 'g', 'T'], ['Carottes', 50, 'g', 'T'], ['Oignons', 30, 'g', 'T'],
    ['Champignons de Paris', 50, 'g', 'T'], ['Tamari sans gluten', 5, 'ml', 'T', 'Soja'], ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait']],
    phases: ['Cuire les lentilles 20 min ; faire revenir oignons, carottes et champignons hachés.', 'Mélanger avec les lentilles et le tamari.',
      'Purée : pommes de terre cuites, lait et beurre (VSG : boisson soja et huile, à part).', 'Monter farce puis purée ; fromage sur la version standard.',
      'Four 200 °C, 25 min.'] },

  'Carottes au cumin': { type: 'Entrée', valide: true, ing: [
    ['Carottes', 120, 'g', 'T'], ["Jus d'orange", 10, 'ml', 'T'], ["Huile d'olive", 6, 'ml', 'T'], ['Cumin', 0.5, 'g', 'T'], ['Persil', 2, 'g', 'T']],
    phases: ['Râper les carottes.', 'Assaisonner : jus d’orange, huile, cumin, sel.', 'Parsemer de persil, réserver au frais.'] },

  'Lasagnes aux épinards': { type: 'Plat', valide: false, ing: [
    ['Feuilles de lasagne', 60, 'g', 'S', 'Gluten'], ['Feuilles de lasagne sans gluten', 60, 'g', 'G'], ['Épinards', 150, 'g', 'T'],
    ['Oignons', 40, 'g', 'T'], ['Ail', 0.125, 'gousse', 'T'], ['Ricotta', 60, 'g', 'S', 'Lait'], ['Tofu soyeux', 70, 'g', 'G', 'Soja'],
    ['Beurre (béchamel)', 12, 'g', 'S', 'Lait'], ['Farine de blé (béchamel)', 12, 'g', 'S', 'Gluten'], ['Lait (béchamel)', 120, 'ml', 'S', 'Lait'],
    ["Huile d'olive (béchamel VSG)", 10, 'ml', 'G'], ['Fécule de maïs (béchamel VSG)', 10, 'g', 'G'], ['Boisson soja nature (béchamel VSG)', 120, 'ml', 'G', 'Soja'],
    ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait'], ['Sel, poivre, muscade', 2, 'g', 'T']],
    phases: ['Émincer oignons et ail, faire suer 10 min.', "Ajouter les épinards, cuire jusqu'à évaporation de l'eau, assaisonner.",
      'Béchamel : beurre fondu + farine, puis le lait froid en fouettant ; muscade.', 'Mélanger la ricotta à la moitié des épinards.',
      'Monter : béchamel, feuilles, épinards, 3 couches ; finir béchamel + fromage.', 'Four 180 °C, 40 min ; vérifier la cuisson au couteau.'] },

  'Soupe de pois chiches': { type: 'Entrée', valide: true, ing: [
    ['Pois chiches cuits', 60, 'g', 'T'], ['Tomates concassées', 60, 'g', 'T'], ['Oignons', 25, 'g', 'T'], ['Carottes', 30, 'g', 'T'],
    ['Bouillon de légumes', 200, 'ml', 'T', 'Céleri'], ['Cumin', 0.5, 'g', 'T'], ["Huile d'olive", 5, 'ml', 'T']],
    phases: ['Faire revenir oignons et carottes avec le cumin.', 'Ajouter tomates, pois chiches et bouillon ; cuire 20 min.', 'Mixer à moitié pour garder des morceaux.'] },

  'Tajine de légumes': { type: 'Plat', valide: true, ing: [
    ['Carottes', 70, 'g', 'T'], ['Courgettes', 70, 'g', 'T'], ['Pommes de terre', 80, 'g', 'T'], ['Pois chiches cuits', 60, 'g', 'T'],
    ['Oignons', 30, 'g', 'T'], ['Abricots secs', 15, 'g', 'T', 'Sulfites'], ['Ras el hanout', 2, 'g', 'T'], ['Bouillon de légumes', 100, 'ml', 'T', 'Céleri'],
    ['Semoule de blé', 70, 'g', 'S', 'Gluten'], ['Quinoa', 60, 'g', 'G']],
    phases: ['Faire revenir oignons et épices.', 'Ajouter pommes de terre et carottes, bouillon ; 15 min à couvert.',
      'Ajouter courgettes, pois chiches et abricots ; 15 min.', 'Semoule pour la version standard, quinoa pour les VSG (bac à part).'] },

  'Velouté de poireaux': { type: 'Entrée', valide: true, ing: [
    ['Poireaux', 130, 'g', 'T'], ['Pommes de terre', 70, 'g', 'T'], ['Bouillon de légumes', 200, 'ml', 'T', 'Céleri'],
    ['Crème fraîche', 15, 'ml', 'S', 'Lait'], ['Crème de soja', 15, 'ml', 'G', 'Soja']],
    phases: ['Laver soigneusement les poireaux, émincer ; couper les pommes de terre.', 'Faire suer les poireaux, ajouter pommes de terre et bouillon ; 25 min.',
      'Mixer ; séparer la part VSG avant d’ajouter la crème (crème de soja pour les VSG).'] },

  'Risotto aux champignons': { type: 'Plat', valide: true, ing: [
    ['Riz arborio', 80, 'g', 'T'], ['Champignons de Paris', 100, 'g', 'T'], ['Oignons', 20, 'g', 'T'], ['Bouillon de légumes', 250, 'ml', 'T', 'Céleri'],
    ['Beurre', 8, 'g', 'S', 'Lait'], ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait'], ["Huile d'olive", 8, 'ml', 'G'], ['Persil', 2, 'g', 'T']],
    phases: ['Faire sauter les champignons, réserver.', 'Nacrer oignons et riz 2 min, mouiller au bouillon chaud louche par louche (18 min).',
      'Ajouter les champignons ; séparer la part VSG (huile d’olive).', 'Standard : monter au beurre et au fromage. Persil au service.'] },

  'Crème de courgettes': { type: 'Entrée', valide: true, ing: [
    ['Courgettes', 180, 'g', 'T'], ['Oignons', 20, 'g', 'T'], ['Bouillon de légumes', 120, 'ml', 'T', 'Céleri'],
    ['Fromage frais', 15, 'g', 'S', 'Lait'], ['Crème de soja', 15, 'ml', 'G', 'Soja'], ['Basilic', 1, 'g', 'T']],
    phases: ['Faire suer oignons et courgettes 10 min.', 'Ajouter le bouillon, cuire 15 min.', 'Mixer avec le basilic ; fromage frais (standard) ou crème de soja (VSG).'] },

  'Pâtes au pesto': { type: 'Plat', valide: true, ing: [
    ['Pâtes de blé', 100, 'g', 'S', 'Gluten'], ['Pâtes sans gluten', 100, 'g', 'G'], ['Basilic', 8, 'g', 'T'], ["Huile d'olive", 15, 'ml', 'T'],
    ['Pignons de pin', 5, 'g', 'T'], ['Ail', 0.1, 'gousse', 'T'], ['Fromage râpé à présure végétale', 12, 'g', 'S', 'Lait'], ['Tomates cerises', 60, 'g', 'T']],
    phases: ['Pesto : mixer basilic, pignons, ail, huile, sel (sans fromage).', 'Cuire les pâtes al dente ; pâtes sans gluten dans une eau et une passoire à part.',
      'Mélanger au pesto ; fromage seulement sur la version standard. Tomates cerises en accompagnement.'] },

  'Minestrone': { type: 'Entrée', valide: true, ing: [
    ['Haricots blancs cuits', 40, 'g', 'T'], ['Carottes', 40, 'g', 'T'], ['Courgettes', 40, 'g', 'T'], ['Céleri branche', 20, 'g', 'T', 'Céleri'],
    ['Tomates concassées', 60, 'g', 'T'], ['Bouillon de légumes', 200, 'ml', 'T', 'Céleri'], ['Petites pâtes', 15, 'g', 'S', 'Gluten'], ['Riz', 12, 'g', 'G'], ['Basilic', 1, 'g', 'T']],
    phases: ['Tailler les légumes en petits dés, faire revenir 5 min.', 'Ajouter tomates et bouillon, cuire 20 min ; ajouter les haricots.',
      'Séparer la part VSG et y cuire le riz ; petites pâtes dans la marmite standard (10 min).'] },

  'Polenta, légumes rôtis': { type: 'Plat', valide: true, ing: [
    ['Polenta', 80, 'g', 'T'], ['Beurre', 8, 'g', 'S', 'Lait'], ["Huile d'olive", 18, 'ml', 'T'], ['Courgettes', 90, 'g', 'T'], ['Poivrons', 80, 'g', 'T'],
    ['Aubergines', 80, 'g', 'T'], ['Oignons rouges', 30, 'g', 'T'], ['Herbes de Provence', 0.5, 'g', 'T'], ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait']],
    phases: ['Couper les légumes en gros morceaux, huile et herbes ; four 200 °C, 35 min.', 'Polenta : 4 volumes d’eau salée bouillante, pluie, 5 min en remuant.',
      'Standard : beurre et fromage dans la polenta. VSG : un filet d’huile, à part.'] },

  'Soupe à l’oignon': { type: 'Entrée', valide: true, ing: [
    ['Oignons', 120, 'g', 'T'], ['Beurre', 6, 'g', 'S', 'Lait'], ["Huile d'olive", 6, 'ml', 'G'], ['Farine de blé', 5, 'g', 'S', 'Gluten'],
    ['Fécule de maïs', 4, 'g', 'G'], ['Bouillon de légumes', 220, 'ml', 'T', 'Céleri'], ['Pain', 20, 'g', 'S', 'Gluten'],
    ['Pain sans gluten', 20, 'g', 'G'], ['Fromage râpé à présure végétale', 12, 'g', 'S', 'Lait']],
    phases: ['Émincer les oignons, les faire blondir 30 min à feu doux.', 'Standard : singer à la farine. VSG : marmite à part, huile et fécule.',
      'Mouiller au bouillon, cuire 20 min.', 'Croûtons gratinés au fromage (standard) ; pain sans gluten nature pour les VSG.'] },

  'Tarte aux poireaux': { type: 'Plat', valide: true, ing: [
    ['Pâte brisée', 70, 'g', 'S', 'Gluten,Lait'], ['Poireaux', 150, 'g', 'T'], ['Œufs', 0.6, 'pièce', 'S', 'Œufs'], ['Crème fraîche', 40, 'ml', 'S', 'Lait'],
    ['Fromage râpé à présure végétale', 10, 'g', 'S', 'Lait'], ['Sel, poivre, muscade', 1, 'g', 'T']],
    phases: ['Émincer et laver les poireaux, les faire fondre 15 min.', 'Foncer les moules, précuire 10 min à 180 °C.',
      'Appareil : œufs, crème, muscade ; garnir poireaux, appareil, fromage.', 'Four 180 °C, 30 min.'] },

  'Velouté de châtaignes': { type: 'Entrée', valide: false, ing: [
    ['Châtaignes cuites', 80, 'g', 'T'], ['Céleri-rave', 60, 'g', 'T', 'Céleri'], ['Oignons', 20, 'g', 'T'],
    ['Bouillon de légumes', 180, 'ml', 'T', 'Céleri'], ["Huile d'olive", 5, 'ml', 'T']],
    phases: ['Faire suer oignons et céleri-rave en dés.', 'Ajouter châtaignes et bouillon, cuire 25 min.', 'Mixer finement, rectifier l’assaisonnement.'] },

  'Wellington de légumes': { type: 'Plat', valide: false, ing: [
    ['Pâte feuilletée', 80, 'g', 'S', 'Gluten,Lait'], ['Champignons de Paris', 100, 'g', 'T'], ['Lentilles vertes cuites', 60, 'g', 'T'],
    ['Épinards', 60, 'g', 'T'], ['Oignons', 30, 'g', 'T'], ['Châtaignes cuites', 30, 'g', 'T'], ['Moutarde', 5, 'g', 'T', 'Moutarde'], ['Thym', 0.3, 'g', 'T']],
    phases: ['Hacher et faire revenir oignons et champignons jusqu’à évaporation.', 'Ajouter lentilles, châtaignes concassées, épinards, thym.',
      'Étaler la pâte, badigeonner de moutarde, garnir, rouler, souder.', 'Four 200 °C, 35 min ; laisser reposer 10 min avant de trancher.'] },

  'Curry vert de légumes': { type: 'Plat', valide: true, ing: [
    ['Lait de coco', 80, 'ml', 'T'], ['Pâte de curry vert', 6, 'g', 'T'], ['Brocoli', 70, 'g', 'T'], ['Courgettes', 60, 'g', 'T'],
    ['Poivrons', 50, 'g', 'T'], ['Pois gourmands', 40, 'g', 'T'], ['Tofu ferme', 60, 'g', 'T', 'Soja'], ['Riz jasmin', 75, 'g', 'T']],
    phases: ['Couper le tofu en dés, le dorer à la poêle.', 'Chauffer la pâte de curry, ajouter le lait de coco.', 'Ajouter les légumes du plus dur au plus tendre, 12 min.',
      'Ajouter le tofu ; riz jasmin cuit à part.'] },

  'Gnocchis à la sauge': { type: 'Plat', valide: true, ing: [
    ['Gnocchis de pommes de terre', 200, 'g', 'S', 'Gluten'], ['Gnocchis sans gluten', 200, 'g', 'G'], ['Beurre', 12, 'g', 'S', 'Lait'],
    ["Huile d'olive", 12, 'ml', 'G'], ['Sauge fraîche', 0.5, 'g', 'T'], ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait'], ['Salade verte', 30, 'g', 'T']],
    phases: ['Pocher les gnocchis jusqu’à ce qu’ils remontent ; sans gluten dans une eau à part.', 'Poêler au beurre et à la sauge (VSG : huile, poêle à part).',
      'Fromage sur la version standard ; salade à côté.'] },

  'Moussaka végétale': { type: 'Plat', valide: true, ing: [
    ['Aubergines', 150, 'g', 'T'], ['Lentilles vertes', 45, 'g', 'T'], ['Tomates concassées', 80, 'g', 'T'], ['Oignons', 30, 'g', 'T'],
    ['Lait (béchamel)', 80, 'ml', 'S', 'Lait'], ['Beurre (béchamel)', 8, 'g', 'S', 'Lait'], ['Farine de blé (béchamel)', 8, 'g', 'S', 'Gluten'],
    ['Boisson soja nature (béchamel VSG)', 80, 'ml', 'G', 'Soja'], ['Fécule de maïs (béchamel VSG)', 7, 'g', 'G'], ["Huile d'olive (béchamel VSG)", 8, 'ml', 'G'],
    ['Fromage râpé à présure végétale', 12, 'g', 'S', 'Lait']],
    phases: ['Trancher les aubergines, les rôtir au four 200 °C, 20 min.', 'Sauce : oignons, lentilles cuites, tomates, 15 min.',
      'Béchamel standard et béchamel VSG dans deux casseroles.', 'Monter aubergines, sauce, béchamel ; four 180 °C, 30 min.'] },

  'Chakchouka': { type: 'Plat', valide: true, ing: [
    ['Poivrons', 120, 'g', 'T'], ['Tomates concassées', 120, 'g', 'T'], ['Oignons', 40, 'g', 'T'], ['Cumin', 0.5, 'g', 'T'],
    ['Œufs', 1.5, 'pièce', 'S', 'Œufs'], ['Tofu soyeux', 80, 'g', 'G', 'Soja'], ['Pain', 50, 'g', 'S', 'Gluten'], ['Riz long', 60, 'g', 'G']],
    phases: ['Faire revenir oignons et poivrons en lanières, 15 min.', 'Ajouter tomates et cumin, mijoter 15 min.',
      'Standard : casser les œufs sur la sauce, couvrir 8 min. VSG : tofu soyeux, bac à part.', 'Pain pour la version standard, riz pour les VSG.'] },

  'Gratin de chou-fleur': { type: 'Plat', valide: true, ing: [
    ['Chou-fleur', 220, 'g', 'T'], ['Pommes de terre', 80, 'g', 'T'], ['Lait (béchamel)', 80, 'ml', 'S', 'Lait'], ['Beurre (béchamel)', 8, 'g', 'S', 'Lait'],
    ['Farine de blé (béchamel)', 8, 'g', 'S', 'Gluten'], ['Boisson soja nature (béchamel VSG)', 80, 'ml', 'G', 'Soja'], ['Fécule de maïs (béchamel VSG)', 7, 'g', 'G'],
    ["Huile d'olive (béchamel VSG)", 8, 'ml', 'G'], ['Fromage râpé à présure végétale', 15, 'g', 'S', 'Lait']],
    phases: ['Cuire chou-fleur en fleurettes et pommes de terre en rondelles à la vapeur, 12 min.', 'Préparer les deux béchamels.',
      'Napper ; fromage sur la version standard.', 'Four 200 °C, 20 min.'] },

  'Soupe de lentilles': { type: 'Entrée', valide: true, ing: [
    ['Lentilles corail', 35, 'g', 'T'], ['Carottes', 40, 'g', 'T'], ['Oignons', 20, 'g', 'T'], ['Bouillon de légumes', 200, 'ml', 'T', 'Céleri'],
    ['Cumin', 0.5, 'g', 'T'], ["Huile d'olive", 5, 'ml', 'T']],
    phases: ['Faire revenir oignons, carottes et cumin.', 'Ajouter lentilles rincées et bouillon, 20 min.', 'Mixer, rectifier l’assaisonnement.'] },

  'Salade de betteraves': { type: 'Entrée', valide: true, ing: [
    ['Betteraves cuites', 100, 'g', 'T'], ['Pommes', 30, 'g', 'T'], ['Cerneaux de noix', 8, 'g', 'T', 'Fruits à coque'],
    ['Huile de colza', 8, 'ml', 'T'], ['Vinaigre de cidre', 4, 'ml', 'T', 'Sulfites'], ['Moutarde', 2, 'g', 'T', 'Moutarde']],
    phases: ['Tailler betteraves et pommes en dés.', 'Vinaigrette moutarde.', 'Mélanger, parsemer de noix concassées au moment du service.'] },

  'Riz cantonais aux légumes': { type: 'Plat', valide: true, ing: [
    ['Riz long', 80, 'g', 'T'], ['Œufs', 0.5, 'pièce', 'S', 'Œufs'], ['Tofu ferme', 50, 'g', 'G', 'Soja'], ['Petits pois', 40, 'g', 'T'],
    ['Carottes', 40, 'g', 'T'], ['Oignons', 20, 'g', 'T'], ['Tamari sans gluten', 6, 'ml', 'T', 'Soja'], ["Huile d'olive", 8, 'ml', 'T']],
    phases: ['Cuire le riz la veille ou le refroidir étalé.', 'Faire sauter carottes, oignons et petits pois.',
      'Ajouter le riz et le tamari ; standard : omelette émincée, VSG : tofu sauté (poêle à part).'] }
};
