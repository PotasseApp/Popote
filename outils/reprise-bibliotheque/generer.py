"""Génère prototype/fiches.js, prototype/ingredients-ref.js et le menu de démo de donnees.js
à partir des sorties vérifiées (/home/claude/biblio/sortie, sortie_referentiel)."""
import json, glob, re, sys

BIB = '/home/claude/biblio'
APP = '/home/claude/popote2/prototype'
ALL = ['Gluten', 'Crustacés', 'Œufs', 'Poissons', 'Arachides', 'Soja', 'Lait', 'Fruits à coque', 'Céleri',
       'Moutarde', 'Sésame', 'Sulfites', 'Lupin', 'Mollusques']

fiches, erreurs = {}, []
for f in sorted(glob.glob(BIB + '/sortie/*.json')):
    o = json.load(open(f))
    ing = []
    for l in o['ing']:
        nom, q, u, base = l[0], l[1], l[2], l[3]
        alls = l[4] if len(l) > 4 else ''
        prec = l[5] if len(l) > 5 else ''
        if u not in ('g', 'ml', 'pièce'): erreurs.append(f"{o['titre']}: unité {u}")
        if base not in ('T', 'S', 'G'): erreurs.append(f"{o['titre']}: base {base}")
        for a in [x.strip() for x in (alls or '').split(',') if x.strip()]:
            if a not in ALL: erreurs.append(f"{o['titre']}: allergène inconnu {a!r}")
        if not isinstance(q, (int, float)): erreurs.append(f"{o['titre']}: quantité {q!r} pour {nom}")
        ing.append([nom, q, u, base, alls or ''] + ([prec] if prec else []))
    pb = [[p['gravite'], p['texte']] for p in o.get('problemes', []) if p['gravite'] in ('bloquant', 'à vérifier')]
    bloq = any(p[0] == 'bloquant' for p in pb)
    if o['valide'] and bloq: erreurs.append(f"{o['titre']}: validée avec un bloquant")
    if o['titre'] in fiches: erreurs.append(f"doublon {o['titre']}")
    fiches[o['titre']] = {'type': o['type'], 'regime': o['regime'], 'origine': o.get('origine', ''),
                          'valide': bool(o['valide']), 'ing': ing, 'phases': o.get('phases', []),
                          'conseils': o.get('conseils', []), 'problemes': pb,
                          'source': {'onglet': o.get('onglet', ''), 'gid': o.get('gid')}}

if erreurs:
    print('\n'.join(erreurs)); sys.exit(1)

entete = '''/* Popote — fiches recettes reprises de la « Bibliothèque de recettes » du centre (Google Sheets),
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
window.POPOTE_FICHES = '''
open(APP + '/fiches.js', 'w').write(entete + json.dumps(fiches, ensure_ascii=False, indent=1) + ';\n')

ref = json.load(open(BIB + '/sortie_referentiel/ingredients.json'))
ref = [{k: i.get(k) for k in ('nom', 'unite', 'synonymes', 'stock_securite', 'prix', 'zone', 'fournisseur',
                              'conditionnement', 'allergenes', 'remplacant_vsg', 'recettes', 'problemes')} for i in ref]
open(APP + '/ingredients-ref.js', 'w').write(
    '/* Popote — référentiel des ingrédients repris de la Bibliothèque de recettes (09/12/2026). Fichier généré. */\n'
    'window.POPOTE_INGREDIENTS = ' + json.dumps(ref, ensure_ascii=False, indent=1) + ';\n'
    'window.POPOTE_REF_NETTOYAGE = { fusions: [], nonAliments: [] };\n')

# Menu de démo : recettes validées, entrée + plat, sans doublon sur la semaine.
ent = sorted([t for t, f in fiches.items() if f['valide'] and f['type'] == 'Entrée'])
pla = sorted([t for t, f in fiches.items() if f['valide'] and f['type'] in ('Plat', 'Repas complet') and t not in ('Brunch', 'Repas de fêtes')])
print('validées : entrées', len(ent), 'plats', len(pla), '/ total', len(fiches))
pas_e, pas_p = max(1, len(ent) // 14), max(1, len(pla) // 14)
E = [ent[(i * pas_e) % len(ent)] for i in range(14)]
Pl = [pla[(i * pas_p) % len(pla)] for i in range(14)]
midi = [[E[i], Pl[i]] for i in range(7)]
soir = [[E[7 + i], Pl[7 + i]] for i in range(7)]
js = lambda m: ',\n      '.join('[' + json.dumps(a, ensure_ascii=False) + ', ' + json.dumps(b, ensure_ascii=False) + ']' for a, b in m)
menu = ("  /* Menu de la semaine 51/26 : [entrée, plat], pris parmi les recettes validées. */\n  menu: {\n    midi: [" + js(midi) +
        "],\n    soir: [" + js(soir) + "]\n  },")
d = open(APP + '/donnees.js').read()
d = re.sub(r"  /\* Menu de la semaine 51/26 : \[entrée, plat\][^\n]*\n  menu: \{.*?\n  \},", lambda m: menu, d, flags=re.S)
d = re.sub(r"\n  /\* Recettes validées proposées quand on change une case\. \*/\n  recettesValidees: \[.*?\],\n", "\n", d, flags=re.S)
open(APP + '/donnees.js', 'w').write(d)
print('menu midi', midi); print('menu soir', soir)
