/* Popote — écran « Menu » : grille de la semaine, vue d'une journée, changement d'une recette, menus types. */
(function () {
  const IMPRIMANTE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>';
  /* « Valider et imprimer » : menu + tableau des allergènes, téléchargés en un PDF A4.
     Les pages sont celles d'Impressions ; html2canvas et jsPDF (prototype/lib) ne sont chargés qu'au premier clic. */
  const chargerScript = src => new Promise((ok, ko) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('chargement ' + src)); document.head.appendChild(s);
  });
  async function telechargerPDF(sem, P) {
    let zone;
    try {
      await chargerScript('prototype/lib/html2canvas.min.js');
      await chargerScript('prototype/lib/jspdf.umd.min.js');
      const I = Popote.imprimables;
      zone = document.createElement('div');
      zone.setAttribute('aria-hidden', 'true');
      zone.style.cssText = 'position: fixed; left: -10000px; top: 0; width: 794px; background: #fff';
      zone.innerHTML = I.STYLE + [I.pageMenu(sem, P)].concat(I.pagesAllergenes(sem, P)).map(h => `<div>${h}</div>`).join('');
      document.body.appendChild(zone);
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
      const feuilles = [...zone.querySelectorAll('.feuille')];
      for (let k = 0; k < feuilles.length; k++) {
        feuilles[k].style.boxShadow = 'none';
        const toile = await window.html2canvas(feuilles[k], { scale: 2, backgroundColor: '#ffffff', logging: false });
        if (k) pdf.addPage();
        pdf.addImage(toile.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297);
      }
      pdf.save('Menu ' + sem.num.replace('/', '-') + '.pdf');
      P.message('Menu de la semaine ' + sem.num + ' validé et téléchargé en PDF (' + feuilles.length + ' pages).');
    } catch (err) {
      console.error(err);
      P.message('Le PDF n’a pas pu être fabriqué ici : ouvre l’aperçu et choisis « Enregistrer au format PDF ».');
      const imp = P.etatEcran('impressions');
      Object.assign(imp, { mode: 'toutes', page: 0 });
      Object.assign(imp.cases, { menu: true, allergenes: true, fiches: false });
      P.sauver(); P.aller('impressions/apercu');
    } finally {
      if (zone) zone.remove();
    }
  }

  /* Menus types de démonstration : nom et petit bilan. */
  const OEIL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const MENUS_TYPES = [['Automne 1', '14 services · 2 recettes en brouillon'], ['Hiver 1', '14 services · toutes validées'],
    ['Hiver 2', '14 services · toutes validées'], ['Pic 100 couverts', '14 services · plats faciles à grande échelle'], ['Printemps 1', '12 services · 2 cases vides']];
  const FERMER = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const RADIO = 'accent-color: var(--terre); width: 18px; height: 18px; flex: none';
  const choixCase = (on, contenu) => `<label style="display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 8px 14px; border: ${on ? '2px solid var(--safran-fonce)' : '1px solid #D9CBBE'}; background: ${on ? 'var(--safran-pale)' : '#FFFFFF'}; border-radius: 8px; cursor: pointer">${contenu}</label>`;

  /* Fenêtres « Charger un menu type » et « Enregistrer comme menu type ». */
  function fenetre(e, P) {
    const h = P.h;
    if (!e.fenetre) return '';
    const tete = (id, titre) => `<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px">
        <h2 id="${id}" style="margin: 0; font-size: 24px">${titre}</h2>
        <button type="button" class="btn" data-action="fermer" aria-label="Fermer" style="width: 44px; height: 44px; padding: 0; justify-content: center; flex: none">${FERMER}</button>
      </div>`;
    let corps;
    if (e.fenetre === 'charger') {
      corps = `${tete('titre-fenetre', 'Charger un menu type')}
        <fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column; gap: 8px">
          <legend style="position: absolute; left: -9999px">Menu type à charger</legend>
          ${MENUS_TYPES.map(([nom, detail]) => choixCase(nom === e.mtCharger, `<input type="radio" name="menu-type" value="${h(nom)}" data-change="mtCharger"${nom === e.mtCharger ? ' checked' : ''} style="${RADIO}">
            <span style="display: flex; flex-direction: column"><b style="font-size: 15px">${h(nom)}</b><span style="font-size: 13px; color: var(--gris)">${h(detail)}</span></span>`)).join('')}
        </fieldset>
        <div class="actions" style="justify-content: flex-end">
          <button type="button" class="btn" data-action="fermer">Annuler</button>
          <button type="button" class="btn btn-accent" data-action="chargerMT">Charger « ${h(e.mtCharger)} »</button>
        </div>`;
    } else {
      const nouveau = e.mtMode !== 'existant';
      corps = `${tete('titre-fenetre', 'Enregistrer comme menu type')}
        <fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column; gap: 10px">
          <legend style="position: absolute; left: -9999px">Où enregistrer le menu</legend>
          ${choixCase(nouveau, `<input type="radio" name="destination" value="nouveau" data-change="mtMode"${nouveau ? ' checked' : ''} style="${RADIO}"><b style="font-size: 15px">Nouveau menu type</b>`)}
          ${nouveau ? `<label for="mt-nom" style="display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--gris); padding-left: 44px">Nom du menu type
            <input id="mt-nom" class="saisie" placeholder="ex. Hiver 3" value="${h(e.mtNom)}" data-change="mtNom" style="background: #FFFFFF; min-height: 44px"></label>` : ''}
          ${choixCase(!nouveau, `<input type="radio" name="destination" value="existant" data-change="mtMode"${!nouveau ? ' checked' : ''} style="${RADIO}"><b style="font-size: 15px">Mettre à jour un menu type existant</b>`)}
          ${!nouveau ? `<label for="mt-existant" style="display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--gris); padding-left: 44px">Menu type à remplacer
            <select id="mt-existant" class="saisie" data-change="mtExistant" style="background: #FFFFFF; min-height: 44px">${MENUS_TYPES.map(([n]) => `<option${n === e.mtExistant ? ' selected' : ''}>${h(n)}</option>`).join('')}</select></label>
            <span style="padding-left: 44px; font-size: 13px; color: var(--terre-fonce); font-weight: 600">Son contenu actuel sera remplacé par le menu de la semaine ${h(P.semaine().num)}.</span>` : ''}
        </fieldset>
        <div class="actions" style="justify-content: flex-end">
          <button type="button" class="btn" data-action="fermer">Annuler</button>
          <button type="button" class="btn btn-accent" data-action="enregistrerMT">Enregistrer</button>
        </div>`;
    }
    return `<div style="position: fixed; inset: 0; z-index: 40; background: rgba(43, 29, 23, .45); display: flex; align-items: center; justify-content: center; padding: 16px">
      <section role="dialog" aria-modal="true" aria-labelledby="titre-fenetre" style="width: 560px; max-width: 100%; max-height: calc(100vh - 32px); overflow-y: auto; background: #FFFFFF; border-radius: 10px; border-top: 4px solid var(--terre); box-shadow: 0 20px 60px rgba(43, 29, 23, .25); padding: 24px; display: flex; flex-direction: column; gap: 16px">${corps}</section>
    </div>`;
  }
  const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* Services de la semaine travaillée. Un service vide (null) propose une entrée et un plat à choisir. */
  function services(e, P) {
    const sem = P.semaine();
    const jours = P.jours(sem);
    const svc = (moment, i) => {
      const x = sem.menu[moment][i];
      const brut = x && x[0] === 'Repas complet' ? [['Repas complet', x[1]]] : [['Entrée', x ? x[0] : ''], ['Plat', x ? x[1] : '']];
      const plats = brut.map((b, pos) => {
        const cle = moment + '-' + i + '-' + pos;
        const f = b[1] ? P.fiche(b[1]) : null;
        return { cle, role: b[0], nom: b[1], vide: !b[1], brouillon: !!(f && !f.valide), on: e.edit && e.edit.cle === cle,
          service: jours[i] + ' · ' + (moment === 'midi' ? 'déjeuner' : 'dîner') + ' · ' + b[0] };
      });
      const chef = sem.chefs[moment][i];
      const c = P.couverts(sem, moment, i);
      return { moment: moment === 'midi' ? 'Déjeuner' : 'Dîner', plats, chef: chef || 'manquant', chefC: chef ? '#4A3A32' : '#B42318',
        repas: c ? c.total + ' repas' : '<span class="inconnu">repas inconnus</span>' };
    };
    const l = m => [0, 1, 2, 3, 4, 5, 6].map(i => svc(m, i));
    return { midi: l('midi'), soir: l('soir'), jours, sem };
  }

  /* Place une recette dans une case : cle = moment-jour-position. */
  function placer(sem, cle, nom, role) {
    const [m, i, pos] = cle.split('-'); const j = Number(i);
    const x = sem.menu[m][j];
    if (role === 'Repas complet') { sem.menu[m][j] = ['Repas complet', nom]; return; }
    const v = x && x[0] !== 'Repas complet' ? x.slice() : ['', ''];
    v[Number(pos)] = nom; sem.menu[m][j] = v;
  }

  const bouton = (p, h) => `<button type="button" data-action="changer" data-cle="${h(p.cle)}" data-nom="${h(p.nom)}" data-role="${h(p.role)}" data-service="${h(p.service)}" style="text-align: left; cursor: pointer; background: ${p.on ? 'var(--accent-doux)' : '#fff'}; border: 1.5px ${p.vide ? 'dashed var(--accent)' : 'solid ' + (p.on ? 'var(--accent)' : '#EDE3D8')}; border-radius: 6px; padding: 4px 6px; display: flex; flex-direction: column; gap: 0; line-height: 1.25"><span style="font-size: 10.5px; color: #7A6A62">${h(p.role)}${p.brouillon ? ' · <b style="color: #B42318">brouillon</b>' : ''}</span><span style="font-size: 13px; font-weight: 600; color: ${p.vide ? '#A15C00' : 'inherit'}">${p.vide ? 'à choisir' : h(p.nom)}</span></button>`;
  const pied = (s, h) => `<div style="margin-top: auto; display: flex; flex-wrap: wrap; gap: 0 6px; font-size: 14px; line-height: 1.3"><span style="color: #2B1D17; font-weight: 700">${s.repas}</span><span style="font-weight: 700; color: ${s.chef === 'manquant' ? '#B42318' : '#2B1D17'}">${h(s.chef)}</span></div>`;

  Popote.ecran('menu', {
    titre: 'Menu',
    etat: () => ({ edit: null, jour: null, filtre: '', fenetre: null, mtCharger: 'Hiver 1', mtMode: 'nouveau', mtExistant: 'Hiver 1', mtNom: '' }),
    rendu(e, P) {
      const h = P.h;
      const { midi, soir, jours, sem } = services(e, P);

      const grille = `
      <div style="background: var(--carte); border-radius: 8px; overflow: hidden">
        <div style="display: grid; grid-template-columns: 52px repeat(7, minmax(0, 1fr)); overflow-wrap: anywhere; hyphens: auto">
          <span style="padding: 12px; background: #FBF7F1; border-bottom: 1px solid #EDE3D8"></span>
          ${jours.map((j, i) => `
          <div style="background: #FBF7F1; border-bottom: 1px solid #EDE3D8; border-left: 1px solid #EDE3D8; padding: 6px 6px; display: flex; flex-direction: column; gap: 2px">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px">
              <span style="font-weight: 700; white-space: nowrap">${h(j)}</span>
              <span style="display: flex; gap: 4px">
                <button type="button" data-action="ouvrirJour" data-i="${i}" aria-label="Voir la journée du ${h(j)}" title="Voir la journée" style="background: var(--carte); border: 1px solid #D9CBBE; border-radius: 6px; width: 32px; height: 32px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none">${OEIL}</button>
                <button type="button" data-action="imprimerJour" data-i="${i}" aria-label="Imprimer la journée du ${h(j)}" title="Imprimer la journée" style="background: var(--carte); border: 1px solid #D9CBBE; border-radius: 6px; width: 32px; height: 32px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none">${IMPRIMANTE}</button>
              </span>
            </div>
          </div>`).join('')}
          <span style="display: flex; align-items: center; justify-content: center; background: var(--terre); color: #FFFFFF; border-bottom: 2px solid #FFFFFF"><span style="writing-mode: vertical-rl; transform: rotate(180deg); font-family: var(--titre); font-size: 18px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase">Midi</span></span>
          ${midi.map(s => `<div style="padding: 6px 5px; min-height: 0; border-bottom: 1px solid #EDE3D8; border-left: 1px solid #EDE3D8; display: flex; flex-direction: column; gap: 4px">${s.plats.map(p => bouton(p, h)).join('')}${pied(s, h)}</div>`).join('')}
          <span style="display: flex; align-items: center; justify-content: center; background: var(--terre); color: #FFFFFF;"><span style="writing-mode: vertical-rl; transform: rotate(180deg); font-family: var(--titre); font-size: 18px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase">Soir</span></span>
          ${soir.map(s => `<div style="padding: 6px 5px; min-height: 0; border-left: 1px solid #EDE3D8; display: flex; flex-direction: column; gap: 4px">${s.plats.map(p => bouton(p, h)).join('')}${pied(s, h)}</div>`).join('')}
        </div>
      </div>`;

      let vueJour = '';
      if (e.jour !== null) {
        const i = e.jour;
        vueJour = `
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px">
            <button type="button" class="btn" data-action="retour" style="padding: 8px 12px">← Toute la semaine</button>
            <h2 style="font-size: 22px">${h(jours[i])}</h2>
            <button type="button" class="btn" data-action="imprimerJour" data-i="${i}" style="margin-left: auto; padding: 8px 12px">${IMPRIMANTE}Imprimer la journée</button>
          </div>
          <div class="grille-2" style="gap: 12px">
            ${[midi[i], soir[i]].map(s => `
            <div style="background: var(--carte); border-radius: 8px; border-top: 3px solid var(--accent); padding: 16px; display: flex; flex-direction: column; gap: 10px">
              <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px"><span style="font-family: var(--titre); font-weight: 700; font-size: 18px">${h(s.moment)}</span><span style="font-size: 13px; color: #7A6A62">${s.repas} · <span style="font-weight: 600; color: ${s.chefC}">Chef : ${h(s.chef)}</span></span></div>
              ${s.plats.map(p => `
              <div style="border: 1.5px solid ${p.on ? 'var(--accent)' : '#EDE3D8'}; background: ${p.on ? 'var(--accent-doux)' : '#fff'}; border-radius: 6px; padding: 10px 12px; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 10px; align-items: center">
                <div style="display: flex; flex-direction: column"><span style="font-size: 11px; color: #7A6A62">${h(p.role)}${p.brouillon ? ' · <b style="color: #B42318">brouillon</b>' : ''}</span><span style="font-weight: 600; color: ${p.vide ? '#A15C00' : 'inherit'}">${p.vide ? 'à choisir' : h(p.nom)}</span></div>
                ${p.vide ? '<span></span>' : `<a href="#/recette/${h(slug(p.nom))}" style="font-size: 13px; font-weight: 600">Voir la recette</a>`}
                <button type="button" data-action="changer" data-cle="${h(p.cle)}" data-nom="${h(p.nom)}" data-role="${h(p.role)}" data-service="${h(p.service)}" class="btn" style="padding: 6px 10px; font-size: 13px">${p.vide ? 'Choisir' : 'Changer'}</button>
              </div>`).join('')}
            </div>`).join('')}
          </div>
        </div>`;
      }

      let panneau = '';
      if (e.edit) {
        const f = e.filtre.trim().toLowerCase();
        const choix = P.recettesValidees(e.edit.role).filter(r => !f || r.toLowerCase().includes(f));
        panneau = `
        <aside style="flex: 1 1 280px; min-width: 0; background: var(--carte); border-radius: 8px; border-top: 3px solid var(--accent); padding: 16px; display: flex; flex-direction: column; gap: 8px">
          <span style="font-size: 12px; color: #7A6A62">${h(e.edit.service)}</span>
          <h2 style="font-size: 17px">${e.edit.nom ? 'Changer : ' + h(e.edit.nom) : h(e.edit.role) + ' à choisir'}</h2>
          <label for="cherche-recette" style="font-size: 12px; color: #7A6A62">Recettes validées · ${h(e.edit.role.toLowerCase())}</label>
          <input id="cherche-recette" class="saisie" placeholder="Chercher une recette…" value="${h(e.filtre)}" data-change="filtrer">
          ${choix.length ? choix.map(r => `<button type="button" data-action="choisirRecette" data-nom="${h(r)}" style="text-align: left; cursor: pointer; background: var(--carte); border: 1px solid #EDE3D8; border-radius: 6px; padding: 8px 10px; font-weight: 600">${h(r)}</button>`).join('') : '<span class="muet">Aucune recette validée ne correspond.</span>'}
          <button type="button" data-action="annuler" style="margin-top: 4px; background: none; border: 0; color: #7A6A62; text-decoration: underline; cursor: pointer; align-self: flex-start">Annuler</button>
        </aside>`;
      }

      return `
      <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start; align-content: flex-start">
        <section style="flex: 999 1 640px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
          <div class="tete en-ligne" style="align-items: center">
            <h1 style="white-space: nowrap">Menu · semaine ${h(P.semaine().num)}</h1>
            <div class="actions" style="justify-content: flex-end">
              <button type="button" class="btn" data-action="ouvrir" data-f="charger" aria-haspopup="dialog">Charger un menu type</button>
              <button type="button" class="btn" data-action="ouvrir" data-f="enregistrer" aria-haspopup="dialog">Enregistrer comme menu type</button>
              <button type="button" class="btn btn-accent" data-action="valider" title="Valide le menu et télécharge le PDF : menu de la semaine + tableau des allergènes" style="display: inline-flex; gap: 8px; align-items: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>Valider et imprimer</button>
            </div>
          </div>
          ${e.jour === null ? grille : vueJour}
        </section>
        ${panneau}
      </div>
      ${fenetre(e, P)}`;
    },
    actions: {
      ouvrirJour(e, d) { e.jour = Number(d.i); e.edit = null; },
      retour(e) { e.jour = null; e.edit = null; },
      changer(e, d) { e.edit = { cle: d.cle, nom: d.nom, role: d.role || 'Plat', service: d.service }; e.filtre = ''; },
      annuler(e) { e.edit = null; },
      filtrer(e, d) { e.filtre = d.valeur; },
      choisirRecette(e, d, el, ev, P) {
        if (e.edit) { placer(P.semaine(), e.edit.cle, d.nom, e.edit.role); P.message('« ' + d.nom + ' » placé dans le menu.'); }
        e.edit = null;
      },
      imprimerJour(e, d, el, ev, P) {
        const imp = P.etatEcran('impressions');
        Object.assign(imp, { mode: 'jour', jour: Number(d.i), page: 0 });
        imp.cases.fiches = true;
        P.sauver(); P.aller('impressions/apercu'); return false;
      },
      /* Complète les cases vides avec des recettes validées tirées au hasard (pas deux fois la même dans la semaine si possible). */
      hasard(e, d, el, ev, P) {
        const sem = P.semaine();
        const pris = new Set(sem.menu.midi.concat(sem.menu.soir).flat().filter(Boolean));
        const tirer = role => { const l = P.recettesValidees(role); const libres = l.filter(r => !pris.has(r)); const t = (libres.length ? libres : l); const r = t[Math.floor(Math.random() * t.length)]; pris.add(r); return r; };
        let n = 0;
        ['midi', 'soir'].forEach(m => sem.menu[m].forEach((x, i) => {
          if (x && x[0] === 'Repas complet') { if (!x[1]) { x[1] = tirer('Repas complet'); n++; } return; }
          const v = x ? x.slice() : ['', ''];
          if (!v[0]) { v[0] = tirer('Entrée'); n++; }
          if (!v[1]) { v[1] = tirer('Plat'); n++; }
          sem.menu[m][i] = v;
        }));
        if (n && sem.etat === 'vide') sem.etat = 'menu';
        P.message(n ? n + ' case' + (n > 1 ? 's' : '') + ' complétée' + (n > 1 ? 's' : '') + ' avec des recettes validées.' : 'Le menu est déjà complet.');
      },
      valider(e, d, el, ev, P) {
        const sem = P.semaine();
        const cases = sem.menu.midi.concat(sem.menu.soir);
        const vides = cases.filter(x => !x || !x[1] || (x[0] !== 'Repas complet' && !x[0])).length;
        const brouillons = [...new Set(cases.flat().filter(n => n && P.fiche(n) && !P.fiche(n).valide))];
        if (vides) { P.message(vides + ' service' + (vides > 1 ? 's' : '') + ' incomplet' + (vides > 1 ? 's' : '') + ' : complète le menu avant de le valider.'); return false; }
        if (brouillons.length) { P.message('Recette' + (brouillons.length > 1 ? 's' : '') + ' en brouillon : ' + brouillons.join(', ') + '. À valider ou remplacer.'); return false; }
        if (sem.etat === 'vide' || sem.etat === 'menu') sem.etat = 'prepa';
        sem.fait = Math.max(sem.fait, 2);
        P.message('Menu de la semaine ' + sem.num + ' validé : préparation du PDF…');
        telechargerPDF(sem, P);
      },
      ouvrir(e, d) { e.fenetre = d.f; e.edit = null; },
      fermer(e) { e.fenetre = null; },
      mtCharger(e, d) { e.mtCharger = d.valeur; },
      mtMode(e, d) { e.mtMode = d.valeur; },
      mtExistant(e, d) { e.mtExistant = d.valeur; },
      mtNom(e, d) { e.mtNom = d.valeur; return false; },
      chargerMT(e, d, el, ev, P) { e.fenetre = null; P.message('Démo : « ' + e.mtCharger + ' » remplace tout le menu de la semaine (rien n’arrive validé).'); },
      enregistrerMT(e, d, el, ev, P) {
        const champ = document.getElementById('mt-nom'); if (champ) e.mtNom = champ.value;
        const nom = e.mtMode === 'existant' ? e.mtExistant : (e.mtNom.trim() || 'sans nom');
        e.fenetre = null;
        P.message('Démo : menu enregistré comme menu type « ' + nom + ' ».');
      }
    }
  });
})();
