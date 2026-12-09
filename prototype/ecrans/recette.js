/* Popote — Fiche recette (édition). Données de démonstration, fictives. */
(function () {
  'use strict';
  const BASES = ['Tous', 'Végétariens', 'VSG'];

  /* Fiche complète pour la démo : lasagnes aux épinards (quantités par personne). */
  const LASAGNES = [
    ['Feuilles de lasagne', '60', 'g', 'Végétariens'], ['Feuilles de lasagne sans gluten', '60', 'g', 'VSG'],
    ['Épinards', '150', 'g', 'Tous'], ['Oignons', '40', 'g', 'Tous'], ['Ail', '0,125', 'gousse', 'Tous'],
    ['Ricotta', '60', 'g', 'Végétariens'], ['Tofu soyeux', '70', 'g', 'VSG'], ['Beurre', '12', 'g', 'Végétariens'],
    ['Farine de blé', '12', 'g', 'Végétariens'], ['Lait', '0,12', 'L', 'Végétariens'], ["Huile d'olive", '10', 'ml', 'VSG'],
    ['Fécule de maïs', '10', 'g', 'VSG'], ['Boisson soja nature', '0,12', 'L', 'VSG'], ['Fromage râpé à présure végétale', '15', 'g', 'Végétariens']
  ];
  const PHASES = ['Émincer oignons et ail, faire suer 10 min.', "Ajouter les épinards, cuire jusqu'à évaporation de l'eau, assaisonner.",
    'Béchamel : beurre fondu et farine, puis le lait froid en fouettant ; muscade.', 'Mélanger la ricotta à la moitié des épinards.',
    'Monter en 3 couches : béchamel, feuilles, épinards ; finir béchamel et fromage.', 'Four 180 °C, 40 min ; vérifier la cuisson au couteau.'];
  const ALL_LASAGNES = { 'Gluten': 'oui', 'Crustacés': 'non', 'Œufs': 'non', 'Poissons': 'non', 'Arachides': 'non', 'Soja': 'oui', 'Lait': 'oui', 'Moutarde': 'non', 'Sésame': 'non', 'Lupin': 'non', 'Mollusques': 'non' };

  function source(P, param) {
    const R = window.POPOTE_RECETTES || { liste: [], slug: s => s };
    if (!param || param === 'nouvelle') return { slug: 'nouvelle', titre: 'Nouvelle recette', type: 'Plat', regime: 'Végétarien', statut: 'Brouillon', validation: 'pas encore enregistrée', nouvelle: true };
    const connue = R.liste.find(r => r.slug === param);
    if (connue) return connue;
    const F = window.POPOTE_FICHES || {};
    const nom = Object.keys(F).find(n => R.slug(n) === param);
    if (nom) return { slug: param, titre: nom, type: F[nom].type, regime: 'Végétarien', statut: F[nom].valide ? 'Validée' : 'Brouillon', validation: F[nom].valide ? 'Resp. recettes' : 'à valider', depuisFiche: true };
    return { slug: param, titre: param, type: 'Plat', regime: 'Végétarien', statut: 'Brouillon', validation: 'fiche absente' };
  }

  /* Réponses initiales aux 14 allergènes : rien n'est pré-coché, sauf ce que la recette déclare. */
  function reponsesInitiales(P, r) {
    const A = P.D.allergenes || [];
    if (r.slug === 'lasagnes-aux-epinards') return Object.assign({}, ALL_LASAGNES);
    if (r.nouvelle || r.allergenesAlerte) {
      const rep = {};
      if (r.allergenesAlerte) A.forEach((a, i) => { if (i < A.length - 3) rep[a] = 'non'; });
      return rep;
    }
    const dits = String(r.allergenes || '').toLowerCase();
    const rep = {};
    A.forEach(a => { rep[a] = dits.includes(a.toLowerCase()) ? 'oui' : 'non'; });
    return rep;
  }

  const BASE = { T: 'Tous', S: 'Végétariens', G: 'VSG' };
  const donnees = (P, r) => P.fiche(r.titre);
  function reponsesFiche(P, f) {
    const pres = new Set(); f.ing.forEach(l => { if (l[4]) l[4].split(',').forEach(a => pres.add(a.trim())); });
    const rep = {}; (P.D.allergenes || []).forEach(a => { rep[a] = pres.has(a) ? 'oui' : 'non'; });
    return rep;
  }

  function fiche(e, P, r) {
    const fd = donnees(P, r);
    if (!e.fiches[r.slug] && fd && r.slug !== 'lasagnes-aux-epinards' && !r.allergenesAlerte) {
      e.fiches[r.slug] = { statut: r.statut, reponses: reponsesFiche(P, fd),
        lignes: fd.ing.map(l => [l[0], String(l[1]).replace('.', ','), l[2], BASE[l[3]]]),
        champs: { type: r.type, regime: r.regime === 'Vegan' ? 'Vegan' : 'Végétarien', difficulte: 'Facile', veille: 'Non' } };
    }
    if (!e.fiches[r.slug]) {
      e.fiches[r.slug] = {
        statut: r.slug === 'lasagnes-aux-epinards' ? 'Brouillon' : r.statut,
        reponses: reponsesInitiales(P, r),
        lignes: r.slug === 'lasagnes-aux-epinards' ? LASAGNES.map(l => l.slice()) : (fd ? fd.ing.map(l => [l[0], String(l[1]).replace('.', ','), l[2], BASE[l[3]]]) : []),
        champs: { type: r.type, regime: r.regime === 'Vegan' ? 'Vegan' : 'Végétarien', difficulte: 'Facile', veille: 'Non' }
      };
    }
    return e.fiches[r.slug];
  }

  /* Référentiel des ingrédients connus (une seule unité par ingrédient, R19) : nom → unité. */
  function referentiel(e) {
    const ref = {};
    Object.values(window.POPOTE_FICHES || {}).forEach(f => f.ing.forEach(l => { if (!ref[l[0]]) ref[l[0]] = l[2]; }));
    LASAGNES.forEach(l => { if (!ref[l[0]]) ref[l[0]] = l[2]; });
    Object.assign(ref, e.nouveaux || {});
    return ref;
  }
  /* Forme comparable : sans accents, sans majuscules, sans espaces en trop, sans « s » final. */
  const norme = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ').trim().split(' ').map(m => m.replace(/(s|x)$/, '')).join(' ');
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  /* Ingrédients existants qui ressemblent au nom saisi : même nom écrit autrement, faute de frappe, ou nom contenu dans l'autre. */
  function proches(nom, ref) {
    const n = norme(nom); if (!n) return { exact: null, proches: [] };
    let exact = null; const out = [];
    Object.keys(ref).forEach(k => {
      const m = norme(k);
      if (m === n) { exact = k; return; }
      const court = Math.min(m.length, n.length);
      if (distance(m, n) <= (court > 8 ? 2 : 1) || (court >= 4 && (m.startsWith(n + ' ') || n.startsWith(m + ' ')))) out.push(k);
    });
    return { exact, proches: out.slice(0, 4) };
  }

  const UNITES = ['g', 'ml', 'pièce', 'botte', 'gousse', 'cube'];
  function formAjout(e, P) {
    const a = e.ajout; if (!a) return '';
    const h = P.h, ref = referentiel(e), t = proches(a.nom, ref);
    const uniteFixe = t.exact ? ref[t.exact] : null;
    const alerte = !t.exact && t.proches.length && a.choix !== 'nouveau' ? `<div role="alert" style="background:#FDE7D3;border:1px solid var(--orange);border-radius:6px;padding:8px 12px;display:flex;flex-direction:column;gap:6px">
        <span style="font-weight:600;color:#7A3D00">Cet ingrédient existe peut-être déjà :</span>
        <span style="display:flex;flex-wrap:wrap;gap:6px">${t.proches.map(k => `<button type="button" class="btn" style="padding:5px 10px" data-action="ajoutUtiliser" data-nom="${h(k)}">Utiliser « ${h(k)} » (${h(ref[k])})</button>`).join('')}
          <button type="button" class="btn" style="padding:5px 10px;border-style:dashed" data-action="ajoutNouveau">Non, c'est un nouvel ingrédient</button></span>
      </div>` : '';
    return `<div style="background:var(--fond);border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:8px">
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end">
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--gris);flex:2 1 200px">Ingrédient
          <input id="ajout-nom" class="saisie" list="liste-ingredients" value="${h(a.nom)}" data-change="ajoutNom" placeholder="ex. Haricots blancs" style="background:#fff"></label>
        <datalist id="liste-ingredients">${Object.keys(ref).sort((x, y) => x.localeCompare(y, 'fr')).map(k => `<option value="${h(k)}">`).join('')}</datalist>
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--gris);width:90px">Pour 1 pers.
          <input id="ajout-q" class="saisie" inputmode="decimal" value="${h(a.q)}" data-change="ajoutQ" style="background:#fff;text-align:right"></label>
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--gris);width:100px">Unité
          ${uniteFixe ? `<span class="saisie" style="background:#F1E9DF;display:block" title="Une seule unité par ingrédient">${h(uniteFixe)}</span>` : `<select class="saisie" data-change="ajoutU" style="background:#fff">${UNITES.map(u => `<option${u === a.u ? ' selected' : ''}>${u}</option>`).join('')}</select>`}</label>
        <button type="button" class="btn btn-accent" data-action="ajoutValider">Ajouter</button>
        <button type="button" class="btn" data-action="ajoutAnnuler">Annuler</button>
      </div>
      ${t.exact && t.exact !== a.nom.trim() ? `<span style="font-size:12px;color:var(--gris)">Reconnu : « ${h(t.exact)} »</span>` : ''}
      ${alerte}
    </div>`;
  }

  const sel = (id, lib, cle, val, opts) => `<div style="display:flex;flex-direction:column;gap:4px"><label for="${id}" style="font-size:12px;color:var(--gris)">${lib}</label>
    <select id="${id}" class="saisie" data-change="champ" data-cle="${cle}">${opts.map(o => `<option${o === val ? ' selected' : ''}>${o}</option>`).join('')}</select></div>`;

  Popote.ecran('recette', {
    titre: 'Fiche recette',
    nav: 'recettes',
    formes: [['droite', 'Allergènes à droite'], ['dessous', 'Allergènes en dessous']],
    etat: () => ({ fiches: {}, courante: '', ajout: null, nouveaux: {} }),
    rendu(e, P, param) {
      const r = source(P, param);
      e.courante = r.slug;
      const f = fiche(e, P, r);
      const A = P.D.allergenes || [];
      const sansReponse = A.filter(a => !f.reponses[a]);
      const n = sansReponse.length;
      const dessous = P.forme('recette') === 'dessous';
      const valide = f.statut === 'Validée';
      const lasagnes = r.slug === 'lasagnes-aux-epinards';

      const lignes = f.lignes.length ? f.lignes.map((l, i) => `<tr>
          <th scope="row" style="font-weight:600">${P.h(l[0])}</th>
          <td class="nb">${P.h(l[1])}</td><td>${P.h(l[2])}</td>
          <td><label class="sr" style="position:absolute;left:-9999px" for="base-${i}">Base de ${P.h(l[0])}</label>
            <select id="base-${i}" class="saisie" style="padding:5px 8px;${l[3] === 'VSG' ? 'color:var(--orange);font-weight:600' : ''}" data-change="base" data-i="${i}">
              ${BASES.map(b => `<option${b === l[3] ? ' selected' : ''}>${b}</option>`).join('')}</select></td></tr>`).join('')
        : `<tr><td colspan="4" class="muet">${r.nouvelle ? 'Aucun ingrédient pour l’instant : « + Ajouter un ingrédient ».' : 'Aucun ingrédient saisi pour cette recette.'}</td></tr>`;

      const allergenes = A.map((a, i) => {
        const v = f.reponses[a] || '';
        return `<fieldset style="margin:0;border:1.5px solid ${v ? 'var(--trait)' : 'var(--rouge)'};background:${v ? '#fff' : 'var(--rouge-fond)'};border-radius:6px;padding:6px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;min-width:0">
          <legend style="float:left;padding:0;font-weight:600;font-size:13px">${P.h(a)}</legend>
          <span style="display:flex;gap:10px;font-size:13px">
            <label style="display:flex;align-items:center;gap:4px"><input type="radio" name="all${i}" value="oui" data-change="allergene" data-nom="${P.h(a)}"${v === 'oui' ? ' checked' : ''}> Oui</label>
            <label style="display:flex;align-items:center;gap:4px"><input type="radio" name="all${i}" value="non" data-change="allergene" data-nom="${P.h(a)}"${v === 'non' ? ' checked' : ''}> Non</label>
          </span></fieldset>`;
      }).join('');

      return `
      <a href="#/recettes" style="font-size:13px;color:var(--gris)">← Recettes</a>
      <div class="tete" style="align-items:flex-start">
        <div style="display:flex;flex-direction:column;gap:6px">
          <h1>${P.h(r.titre)}</h1>
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
            <span class="chip ${valide ? 'ok' : 'attention'}">${valide ? 'Validée' : 'Brouillon'}</span>
            <span style="font-size:13px;color:var(--gris)">${valide ? 'Validée à l’instant par le responsable recettes (démo)' : lasagnes ? 'Validée le 03/12 · repassée en brouillon après modification le 08/12' : P.h(r.validation)}</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <div class="actions">
            ${donnees(P, r) ? `<a class="btn" href="#/impressions/fiche/${P.h(r.slug)}">Voir la fiche imprimée</a>` : ''}
            <button type="button" class="btn ${n || valide ? '' : 'btn-accent'}" data-action="valider"${n || valide ? ' disabled' : ''}>${valide ? 'Recette validée' : 'Valider la recette'}</button>
          </div>
          <span style="font-size:12px;font-weight:600;color:${n ? 'var(--rouge)' : 'var(--vert)'}" role="status">${n ? `${n} allergène${n > 1 ? 's' : ''} sans réponse` : valide ? 'Proposée dans les menus' : 'Les 14 allergènes sont répondus'}</span>
        </div>
      </div>

      <div class="carte grille-4" style="padding:14px 16px">
        ${sel('ty', 'Type', 'type', f.champs.type, ['Entrée', 'Plat'])}
        ${sel('rg', 'Régime', 'regime', f.champs.regime, ['Végétarien', 'Vegan'])}
        ${sel('df', 'Difficulté', 'difficulte', f.champs.difficulte, ['Facile', 'Moyen', 'Demande un savoir-faire'])}
        ${sel('mp', 'À préparer la veille', 'veille', f.champs.veille, ['Non', 'Oui'])}
      </div>

      <div style="display:flex;flex-direction:${dessous ? 'column' : 'row'};flex-wrap:wrap;gap:18px;align-items:flex-start">
        <div style="flex:2 1 520px;width:100%;min-width:0;display:flex;flex-direction:column;gap:18px">
          <section class="carte" style="padding:16px;display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
              <h2>Ingrédients pour 1 personne</h2>
              <button type="button" class="btn" style="border:0;padding:6px 0;background:none" data-action="ajouter">+ Ajouter un ingrédient</button>
            </div>
            ${formAjout(e, P)}
            <div class="defile"><table class="t" style="min-width:560px">
              <thead><tr><th scope="col" style="width:40%">Ingrédient</th><th scope="col" class="nb" style="width:16%">Quantité</th><th scope="col" style="width:12%">Unité</th><th scope="col" style="width:32%">Base</th></tr></thead>
              <tbody>${lignes}</tbody></table></div>
          </section>
          <section class="carte" style="padding:16px;display:flex;flex-direction:column;gap:8px">
            <h2>Phases</h2>
            ${(lasagnes ? PHASES : (donnees(P, r) || {}).phases || []).length ? `<ol style="margin:0;padding-left:22px;display:flex;flex-direction:column;gap:6px">${(lasagnes ? PHASES : donnees(P, r).phases).map(p => `<li>${P.h(p)}</li>`).join('')}</ol>` : '<p class="muet" style="margin:0">Phases à saisir.</p>'}
          </section>
        </div>
        <div style="flex:1 1 300px;width:100%;min-width:0;display:flex;flex-direction:column;gap:18px">
          <section class="carte" style="padding:16px;display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:baseline"><h2>14 allergènes</h2><span style="font-size:12px;color:var(--gris)">réponse obligatoire</span></div>
            <div style="display:grid;grid-template-columns:${dessous ? 'repeat(auto-fill,minmax(190px,1fr))' : 'minmax(0,1fr)'};gap:6px">${allergenes}</div>
          </section>
        </div>
      </div>`;
    },
    actions: {
      allergene(e, d, el, ev, P) {
        const f = e.fiches[e.courante]; f.reponses[d.nom] = el.value;
        if (f.statut === 'Validée') { f.statut = 'Brouillon'; P.message('Allergène modifié : la recette repasse en brouillon.'); }
      },
      base(e, d, el, ev, P) {
        const f = e.fiches[e.courante]; f.lignes[+d.i][3] = el.value;
        if (f.statut === 'Validée') { f.statut = 'Brouillon'; P.message('Recette modifiée : elle repasse en brouillon.'); }
      },
      champ(e, d, el) { e.fiches[e.courante].champs[d.cle] = el.value; },
      valider(e, d, el, ev, P) {
        const f = e.fiches[e.courante];
        if ((P.D.allergenes || []).some(a => !f.reponses[a])) { P.message('Réponds d’abord aux 14 allergènes.'); return false; }
        f.statut = 'Validée'; P.message('Recette validée : elle peut entrer dans les menus.');
      },
      ajouter(e) { e.ajout = { nom: '', q: '', u: 'g', choix: null }; },
      ajoutNom(e, d, el) { e.ajout.nom = el.value; e.ajout.choix = null; },
      ajoutQ(e, d, el) { e.ajout.q = el.value; return false; },
      ajoutU(e, d, el) { e.ajout.u = el.value; },
      ajoutUtiliser(e, d) { e.ajout.nom = d.nom; e.ajout.choix = 'existant'; },
      ajoutNouveau(e) { e.ajout.choix = 'nouveau'; },
      ajoutAnnuler(e) { e.ajout = null; },
      ajoutValider(e, d, el, ev, P) {
        const a = e.ajout, ref = referentiel(e);
        const q = document.getElementById('ajout-q'); if (q) a.q = q.value;
        if (!a.nom.trim() || !a.q.trim()) { P.message('Indique l’ingrédient et la quantité pour 1 personne.'); return false; }
        const t = proches(a.nom, ref);
        const nom = t.exact || a.nom.trim();
        if (!t.exact && t.proches.length && a.choix !== 'nouveau') { P.message('Choisis d’abord : ingrédient existant ou nouvel ingrédient.'); return false; }
        const u = ref[nom] || a.u;
        if (!ref[nom]) { e.nouveaux = Object.assign(e.nouveaux || {}, { [nom]: u }); }
        const f = e.fiches[e.courante];
        if (f.lignes.some(l => norme(l[0]) === norme(nom))) { P.message('« ' + nom + ' » est déjà dans la recette.'); return false; }
        f.lignes.push([nom, a.q.trim(), u, 'Tous']);
        if (f.statut === 'Validée') f.statut = 'Brouillon';
        e.ajout = null;
        P.message('« ' + nom + ' » ajouté' + (ref[nom] ? ' (ingrédient existant, unité ' + u + ').' : ' comme nouvel ingrédient.'));
      }
    }
  });
})();
