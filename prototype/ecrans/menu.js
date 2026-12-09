/* Popote — écran « Menu » : grille de la semaine, vue d'une journée, changement d'une recette, menus types. */
(function () {
  const IMPRIMANTE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>';
  /* « Valider et imprimer » : menu + tableau des allergènes (A4 paysage), téléchargés en un PDF. */
  async function telechargerPDF(sem, P) {
    try {
      const I = Popote.imprimables;
      const liste = [{ html: I.pageMenu(sem, P) }].concat(I.pagesAllergenes(sem, P).map(html => ({ html })));
      const n = await I.telechargerPDF(liste, 'Menu ' + sem.num.replace('/', '-') + '.pdf');
      /* Vraie version : le serveur range aussi menu, allergènes et toutes les fiches dans le Drive
         et les envoie par mail au responsable restauration (R20). Ici : récapitulatif de démo. */
      const e = P.etatEcran('menu');
      e.fenetre = 'valide'; e.valide = { pages: n, fiches: I.fichesSemaine(sem, P).length };
      P.rendre();
    } catch (err) {
      console.error(err);
      P.message('Le PDF n’a pas pu être fabriqué ici : ouvre l’aperçu et utilise Ctrl+P.');
      const imp = P.etatEcran('impressions');
      Object.assign(imp, { mode: 'toutes', page: 0 });
      Object.assign(imp.cases, { menu: true, allergenes: true, fiches: false });
      P.sauver(); P.aller('impressions/apercu');
    }
  }

  /* Menus types de démonstration : nom et petit bilan. */
  const OEIL = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  /* Icônes réduites pour l'en-tête des jours. */
  const OEIL_P = OEIL.replace(/width="14" height="14"/, 'width="13" height="13"');
  const IMPRIMANTE_P = IMPRIMANTE.replace(/width="14" height="14"/, 'width="13" height="13"');
  const FERMER = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const RADIO = 'accent-color: var(--terre); width: 18px; height: 18px; flex: none';
  const choixCase = (on, contenu) => `<label style="display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 8px 14px; border: ${on ? '2px solid var(--safran-fonce)' : '1px solid #D9CBBE'}; background: ${on ? 'var(--safran-pale)' : '#FFFFFF'}; border-radius: 8px; cursor: pointer">${contenu}</label>`;

  /* Fenêtres « Charger un menu type » et « Enregistrer comme menu type ». */
  function fenetre(e, P) {
    const h = P.h;
    if (!e.fenetre) return '';
    const tete = (id, titre, reglages) => `<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px">
        <h2 id="${id}" style="margin: 0; font-size: 24px">${titre}</h2>
        <span style="display: flex; gap: 8px; flex: none">
          ${reglages ? `<a href="#/menus-types" class="btn" data-action="reglagesMT" aria-label="Paramètres des menus types" title="Paramètres des menus types" style="width: 44px; height: 44px; padding: 0; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></a>` : ''}
          <button type="button" class="btn" data-action="fermer" aria-label="Fermer" style="width: 44px; height: 44px; padding: 0; justify-content: center">${FERMER}</button>
        </span>
      </div>`;
    let corps, largeur = 560;
    if ((e.fenetre === 'choixPlat' || e.fenetre === 'voirRecette') && e.plat) {
      const p = e.plat, f = P.fiche(p.nom);
      const fermerX = `<button type="button" class="btn" data-action="fermer" aria-label="Fermer" style="width: 44px; height: 44px; padding: 0; justify-content: center; flex: none">${FERMER}</button>`;
      const entete = `<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px">
          <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; color: var(--gris)">${h(p.service)}</span><h2 id="titre-fenetre" style="margin: 0; font-size: 24px">${h(p.nom)}</h2></div>${fermerX}</div>`;
      if (e.fenetre === 'choixPlat') {
        const gros = 'flex: 1 1 200px; min-height: 96px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font-size: 16px; font-weight: 700';
        corps = entete + `<div style="display: flex; flex-wrap: wrap; gap: 12px">
            <button type="button" class="btn" data-action="voirRecette" style="${gros}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Voir la recette</button>
            <button type="button" class="btn btn-accent" data-action="changerDepuisChoix" style="${gros}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>Changer de recette</button>
          </div>`;
      } else {
        const I = Popote.imprimables, A = P.D.allergenes || [];
        const all = f && I ? [...new Set(I.allergenesDe(f, 'S').concat(I.allergenesDe(f, 'G')))].sort((x, y) => A.indexOf(x) - A.indexOf(y)) : [];
        const R = window.POPOTE_RECETTES;
        largeur = 640;
        corps = entete + (!f ? '<span class="inconnu">Fiche absente de la bibliothèque.</span>' : `
          ${f.valide ? '' : '<span style="color: #B42318; font-weight: 700">Recette en brouillon : à valider avant impression.</span>'}
          <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center"><b>Allergènes :</b>${all.length ? all.map(a => `<span class="pastille">${h(a)}</span>`).join('') : '<span>aucun</span>'}</div>
          <div style="max-height: 320px; overflow-y: auto; border: 1px solid var(--trait); border-radius: 6px">
            <table class="t" style="margin: 0"><thead style="position: sticky; top: 0; background: var(--carte)"><tr><th scope="col">Ingrédient</th><th scope="col" class="nb">Par personne</th></tr></thead>
              <tbody>${f.ing.map(l => `<tr><th scope="row" style="font-weight: 500">${h(l[0])}</th><td class="nb">${h(String(l[1]).replace('.', ','))} ${h(l[2])}</td></tr>`).join('')}</tbody></table>
          </div>
          ${f.phases && f.phases.length ? `<ol style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 4px; max-height: 160px; overflow-y: auto">${f.phases.map(ph => `<li>${h(Array.isArray(ph) ? ph.join(' : ') : ph)}</li>`).join('')}</ol>` : ''}`) + `
          <div class="actions" style="justify-content: space-between">
            <button type="button" class="btn" data-action="cliquerPlatRetour">← Retour</button>
            <span style="display: flex; gap: 8px">${R ? `<a class="btn" href="#/recette/${h(R.slug(p.nom))}">Ouvrir la fiche complète</a>` : ''}<button type="button" class="btn btn-accent" data-action="changerDepuisChoix">Changer de recette</button></span>
          </div>`;
      }
    } else if (e.fenetre === 'valide') {
      const sem = P.semaine(), v = e.valide || {}, n = sem.num.replace('/', '-');
      const OK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--vert)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: none"><path d="M5 12l5 5L20 7"/></svg>';
      const ligne = (t, d, demo) => `<li style="display: flex; gap: 10px; align-items: flex-start">${OK}<span style="display: flex; flex-direction: column"><b>${t}${demo ? ' <span style="font-weight: 400; font-size: 12px; color: var(--gris)">(démo)</span>' : ''}</b><span style="font-size: 13px; color: var(--gris)">${d}</span></span></li>`;
      corps = `<h2 id="titre-fenetre" style="margin: 0; font-size: 24px">Menu de la semaine ${h(sem.num)} validé</h2>
        <ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px">
          ${ligne('PDF téléchargé', `Menu ${h(n)}.pdf : menu affiché et tableau des allergènes (${v.pages || '?'} pages)`)}
          ${ligne('Sauvegardé sur le Drive', `Dossier Popote › Semaines › ${h(n)} : menu, allergènes et les ${v.fiches || 0} fiches cuisine`, true)}
          ${ligne('Mail envoyé au responsable restauration', `Pièces jointes : menu et allergènes, fiches cuisine (${v.fiches || 0} pages)`, true)}
        </ul>
        <span style="font-size: 13px; color: var(--gris)">Si le site ne répond plus, tout est dans le Drive et dans ce mail.</span>
        <div class="actions" style="justify-content: flex-end"><button type="button" class="btn btn-accent" data-action="fermer">Fermer</button></div>`;
    } else if (e.fenetre === 'recette' && e.edit) {
      largeur = 600;
      const sem = P.semaine(), jours = P.jours(sem);
      const ou = {};
      ['midi', 'soir'].forEach(m => sem.menu[m].forEach((x, i) => (x || []).forEach(n => { if (n && !ou[n]) ou[n] = 'placée ' + jours[i].toLowerCase() + ' ' + m; })));
      const type = e.typeListe || e.edit.role;
      const f = e.filtre.trim().toLowerCase();
      const liste = P.recettesValidees(type).filter(r => !f || r.toLowerCase().includes(f));
      const choisi = e.choixRecette || e.edit.nom || '';
      const libRole = e.edit.role === 'Entrée' ? 'l’entrée' : 'le plat';
      corps = `<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px">
          <div style="display: flex; flex-direction: column; gap: 2px">
            <h2 id="titre-fenetre" style="margin: 0; font-size: 24px">${e.edit.nom ? 'Changer ' + libRole : 'Choisir ' + libRole}</h2>
            <span style="font-size: 14px; color: var(--gris)">${h(e.edit.service)}${e.edit.nom ? ` · actuellement <b style="color: var(--encre)">${h(e.edit.nom)}</b>` : ''}</span>
          </div>
          <button type="button" class="btn" data-action="fermer" aria-label="Fermer" style="width: 44px; height: 44px; padding: 0; justify-content: center; flex: none">${FERMER}</button>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
          <label for="cherche-recette" style="position: absolute; left: -9999px">Chercher une recette</label>
          <input id="cherche-recette" type="search" class="saisie" placeholder="Chercher une recette…" value="${h(e.filtre)}" data-change="filtrer" style="flex: 1 1 220px; min-height: 42px; background: #FFFFFF">
          <div role="group" aria-label="Type de recette" style="display: flex; background: #FFFFFF; border: 1px solid #D9CBBE; border-radius: 8px; padding: 3px">
            ${['Entrée', 'Plat'].map(t => `<button type="button" data-action="typeListe" data-t="${t}" aria-pressed="${t === type}" style="background: ${t === type ? 'var(--safran)' : 'transparent'}; color: var(--encre); border: 0; border-radius: 6px; padding: 8px 12px; font: inherit; font-weight: 600; cursor: pointer">${t}</button>`).join('')}
          </div>
        </div>
        <fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column; gap: 6px; max-height: 330px; overflow-y: auto">
          <legend style="position: absolute; left: -9999px">Recette à placer</legend>
          ${liste.length ? liste.map(r => `<label style="display: flex; align-items: center; gap: 12px; min-height: 46px; padding: 6px 14px; border: ${r === choisi ? '2px solid var(--safran-fonce)' : '1px solid #D9CBBE'}; background: ${r === choisi ? 'var(--safran-pale)' : '#FFFFFF'}; border-radius: 8px; cursor: pointer">
            <input type="radio" name="recette" value="${h(r)}" data-change="choixRecette"${r === choisi ? ' checked' : ''} style="${RADIO}">
            <b style="flex: 1; font-size: 15px; font-weight: ${r === choisi ? 700 : 600}">${h(r)}</b><span style="font-size: 12px; color: var(--gris)">${r === e.edit.nom ? 'actuelle' : h(ou[r] || '')}</span>
          </label>`).join('') : '<span class="muet">Aucune recette validée ne correspond.</span>'}
        </fieldset>
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px">
          ${e.edit.nom ? '<button type="button" class="btn" data-action="viderCase" style="color: #B3261E">Vider la case</button>' : '<span></span>'}
          <span style="display: flex; gap: 8px">
            <button type="button" class="btn" data-action="fermer">Annuler</button>
            <button type="button" class="btn btn-accent" data-action="placerRecette"${choisi && choisi !== e.edit.nom ? '' : ' disabled'}>${choisi && choisi !== e.edit.nom ? 'Placer « ' + h(choisi) + ' »' : 'Placer'}</button>
          </span>
        </div>`;
    } else if (e.fenetre === 'charger') {
      corps = `${tete('titre-fenetre', 'Charger un menu type', true)}
        <fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column; gap: 8px">
          <legend style="position: absolute; left: -9999px">Menu type à charger</legend>
          ${P.nomsMenusTypes().map(nom => choixCase(nom === e.mtCharger, `<input type="radio" name="menu-type" value="${h(nom)}" data-change="mtCharger"${nom === e.mtCharger ? ' checked' : ''} style="${RADIO}">
            <b style="font-size: 15px">${h(nom)}</b>`)).join('')}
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
            <select id="mt-existant" class="saisie" data-change="mtExistant" style="background: #FFFFFF; min-height: 44px">${P.nomsMenusTypes().map(n => `<option${n === e.mtExistant ? ' selected' : ''}>${h(n)}</option>`).join('')}</select></label>
            <span style="padding-left: 44px; font-size: 13px; color: var(--terre-fonce); font-weight: 600">Son contenu actuel sera remplacé par le menu de la semaine ${h(P.semaine().num)}.</span>` : ''}
        </fieldset>
        <div class="actions" style="justify-content: flex-end">
          <button type="button" class="btn" data-action="fermer">Annuler</button>
          <button type="button" class="btn btn-accent" data-action="enregistrerMT">Enregistrer</button>
        </div>`;
    }
    return `<div style="position: fixed; inset: 0; z-index: 40; background: rgba(43, 29, 23, .45); display: flex; align-items: center; justify-content: center; padding: 16px">
      <section role="dialog" aria-modal="true" aria-labelledby="titre-fenetre" style="width: ${largeur}px; max-width: 100%; max-height: calc(100vh - 32px); overflow-y: auto; background: #FFFFFF; border-radius: 10px; border-top: 4px solid var(--terre); box-shadow: 0 20px 60px rgba(43, 29, 23, .25); padding: 24px; display: flex; flex-direction: column; gap: 16px">${corps}</section>
    </div>`;
  }
  const slug = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* Services de la semaine travaillée. Un service vide (null) propose une entrée et un plat à choisir. */
  function services(e, P) {
    const sem = P.semaine();
    const jours = P.jours(sem);
    const svc = (moment, i) => {
      const x = sem.menu[moment][i];
      const brut = [['Entrée', x ? x[0] : ''], ['Plat', x ? x[1] : '']];
      const plats = brut.map((b, pos) => {
        const cle = moment + '-' + i + '-' + pos;
        const f = b[1] ? P.fiche(b[1]) : null;
        return { cle, role: b[0], nom: b[1], vide: !b[1], brouillon: !!(f && !f.valide), on: e.edit && e.edit.cle === cle,
          service: jours[i] + ' · ' + (moment === 'midi' ? 'déjeuner' : 'dîner') + ' · ' + b[0] };
      });
      const chef = sem.chefs[moment][i];
      const c = P.couverts(sem, moment, i);
      return { moment: moment === 'midi' ? 'Déjeuner' : 'Dîner', plats, chef: chef || 'manquant', chefC: chef ? '#4A3A32' : '#B42318',
        repas: c ? String(c.total) : '<span class="inconnu">?</span>' };
    };
    const l = m => [0, 1, 2, 3, 4, 5, 6].map(i => svc(m, i));
    return { midi: l('midi'), soir: l('soir'), jours, sem };
  }

  /* Place une recette dans une case : cle = moment-jour-position. */
  function placer(sem, cle, nom, role) {
    const [m, i, pos] = cle.split('-'); const j = Number(i);
    const x = sem.menu[m][j];
    const v = x ? x.slice() : ['', ''];
    v[Number(pos)] = nom; sem.menu[m][j] = v;
  }

  /* Case d'un plat : seulement le nom, centré ; un clic propose « Voir la recette » ou « Changer de recette ». */
  const bouton = (p, h) => `<button type="button" data-action="${p.vide ? 'changer' : 'cliquerPlat'}" data-cle="${h(p.cle)}" data-nom="${h(p.nom)}" data-role="${h(p.role)}" data-service="${h(p.service)}" aria-label="${h(p.role)} : ${p.vide ? 'à choisir' : h(p.nom)}" style="flex: 1 1 0; min-height: 44px; text-align: center; cursor: pointer; background: ${p.on ? 'var(--accent-doux)' : '#fff'}; border: 1.5px ${p.vide ? 'dashed var(--accent)' : 'solid ' + (p.on ? 'var(--accent)' : '#EDE3D8')}; border-radius: 6px; padding: 6px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; line-height: 1.25"><span style="font-size: 13px; font-weight: 600; color: ${p.vide ? '#A15C00' : 'inherit'}">${p.vide ? 'à choisir' : h(p.nom)}</span>${p.brouillon ? '<b style="font-size: 10.5px; color: #B42318">brouillon</b>' : ''}</button>`;
  const pied = (s, h) => `<div title="${h(String(s.repas).replace(/<[^>]+>/g, ''))} — ${h(s.chef)}" style="margin-top: auto; display: flex; flex-wrap: nowrap; gap: 0 4px; font-size: 13px; line-height: 1.3; white-space: nowrap; overflow: hidden; min-width: 0"><span style="color: #2B1D17; font-weight: 700">${s.repas}</span><span style="font-weight: 700">—</span><span style="font-weight: 700; color: ${s.chef === 'manquant' ? '#B42318' : '#2B1D17'}">${h(s.chef)}</span></div>`;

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
          <div style="background: #FBF7F1; border-bottom: 1px solid #EDE3D8; border-left: 1px solid #EDE3D8; padding: 6px 5px; display: flex; flex-direction: column; gap: 2px">
            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 3px">
              <span style="font-weight: 700; font-size: 13px; white-space: nowrap">${h(j)}</span>
              <span style="display: flex; gap: 3px; flex: none; margin-left: auto">
                <button type="button" data-action="ouvrirJour" data-i="${i}" aria-label="Voir la journée du ${h(j)}" title="Voir la journée" style="background: var(--carte); border: 1px solid #D9CBBE; border-radius: 6px; width: 24px; height: 24px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none">${OEIL_P}</button>
                <button type="button" data-action="imprimerJour" data-i="${i}" aria-label="Imprimer la journée du ${h(j)}" title="Imprimer la journée" style="background: var(--carte); border: 1px solid #D9CBBE; border-radius: 6px; width: 24px; height: 24px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex: none">${IMPRIMANTE_P}</button>
              </span>
            </div>
          </div>`).join('')}
          <span style="display: flex; align-items: center; justify-content: center; background: var(--terre-fonce); color: #FFFFFF; border-bottom: 2px solid #FFFFFF; padding: 6px 2px; font-size: 10px; font-weight: 700; letter-spacing: .04em; text-align: center; line-height: 1.1">PETIT<br>DÉJ.</span>
          ${[0, 1, 2, 3, 4, 5, 6].map(i => { const pd = P.petitDej(sem, i); return `<div style="padding: 6px 5px; border-bottom: 1px solid #EDE3D8; border-left: 1px solid #EDE3D8; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px">${pd ? pd.total + ' pers.' : '<span class="inconnu">?</span>'}</div>`; }).join('')}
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
              <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px"><span style="font-family: var(--titre); font-weight: 700; font-size: 18px">${h(s.moment)}</span><span style="font-size: 13px; color: #7A6A62">${s.repas} repas · <span style="font-weight: 600; color: ${s.chefC}">Chef : ${h(s.chef)}</span></span></div>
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


      const _l = P.semaines(), _k = _l.indexOf(P.semaine()), premiere = _k <= 0, derniere = _k >= _l.length - 1;
      return `
      <div style="display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start; align-content: flex-start">
        <section style="flex: 999 1 640px; min-width: 0; display: flex; flex-direction: column; gap: 14px">
          <div class="tete en-ligne" style="align-items: center">
            <div style="display: flex; align-items: center; gap: 10px"><button type="button" class="btn" data-action="changerSemaine" data-sens="-1" aria-label="Semaine précédente" title="Semaine précédente"${premiere ? ' disabled' : ''} style="padding: 6px 10px; display: inline-flex; align-items: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button><h1 style="white-space: nowrap">Menu</h1><button type="button" class="btn" data-action="changerSemaine" data-sens="1" aria-label="Semaine suivante" title="Semaine suivante"${derniere ? ' disabled' : ''} style="padding: 6px 10px; display: inline-flex; align-items: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div>
            <div class="actions" style="justify-content: flex-end; flex-wrap: nowrap; flex: none">
              <button type="button" class="btn" data-action="ouvrir" data-f="charger" aria-haspopup="dialog">Charger un menu type</button>
              <button type="button" class="btn" data-action="ouvrir" data-f="enregistrer" aria-haspopup="dialog">Enregistrer comme menu type</button>
              <button type="button" class="btn btn-accent" data-action="valider" title="Valide le menu et télécharge le PDF : menu de la semaine + tableau des allergènes" style="display: inline-flex; gap: 8px; align-items: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/></svg>Valider et imprimer</button>
            </div>
          </div>
          ${e.jour === null ? grille : vueJour}
        </section>
      </div>
      ${fenetre(e, P)}`;
    },
    actions: {
      ouvrirJour(e, d) { e.jour = Number(d.i); e.edit = null; },
      retour(e) { e.jour = null; e.edit = null; },
      cliquerPlat(e, d) { e.plat = { cle: d.cle, nom: d.nom, role: d.role || 'Plat', service: d.service }; e.fenetre = 'choixPlat'; },
      /* « Voir la recette » ouvre directement la fiche de la recette (pas d'autre fenêtre). */
      changerSemaine(e, d, el, ev, P) { const l = P.semaines(), k = l.indexOf(P.semaine()) + Number(el.dataset.sens); if (l[k]) P.choisirSemaine(l[k].num); return false; },
      voirRecette(e, d, el, ev, P) { const R = window.POPOTE_RECETTES, nom = e.plat && e.plat.nom; e.fenetre = null; if (R && nom) P.aller('recette/' + R.slug(nom)); return false; },
      cliquerPlatRetour(e) { e.fenetre = 'choixPlat'; },
      changerDepuisChoix(e) { const p = e.plat; e.edit = { cle: p.cle, nom: p.nom, role: p.role, service: p.service }; e.filtre = ''; e.typeListe = null; e.choixRecette = null; e.fenetre = 'recette'; },
      changer(e, d) { e.edit = { cle: d.cle, nom: d.nom, role: d.role || 'Plat', service: d.service }; e.filtre = ''; e.typeListe = null; e.choixRecette = null; e.fenetre = 'recette'; },
      filtrer(e, d) { e.filtre = d.valeur; },
      typeListe(e, d) { e.typeListe = d.t; },
      choixRecette(e, d) { e.choixRecette = d.valeur; },
      placerRecette(e, d, el, ev, P) {
        const nom = e.choixRecette;
        if (e.edit && nom) { placer(P.semaine(), e.edit.cle, nom); P.message('« ' + nom + ' » placé dans le menu.'); }
        e.edit = null; e.fenetre = null;
      },
      viderCase(e, d, el, ev, P) {
        if (e.edit) { placer(P.semaine(), e.edit.cle, ''); P.message('Case vidée.'); }
        e.edit = null; e.fenetre = null;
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
        const vides = cases.filter(x => !x || !x[0] || !x[1]).length;
        const brouillons = [...new Set(cases.flat().filter(n => n && P.fiche(n) && !P.fiche(n).valide))];
        if (vides) { P.message(vides + ' service' + (vides > 1 ? 's' : '') + ' incomplet' + (vides > 1 ? 's' : '') + ' : complète le menu avant de le valider.'); return false; }
        if (brouillons.length) { P.message('Recette' + (brouillons.length > 1 ? 's' : '') + ' en brouillon : ' + brouillons.join(', ') + '. À valider ou remplacer.'); return false; }
        if (sem.etat === 'vide' || sem.etat === 'menu') sem.etat = 'prepa';
        sem.fait = Math.max(sem.fait, 2);
        P.message('Menu de la semaine ' + sem.num + ' validé : préparation du PDF…');
        telechargerPDF(sem, P);
      },
      ouvrir(e, d) { e.fenetre = d.f; e.edit = null; },
      fermer(e) { e.fenetre = null; e.edit = null; },
      reglagesMT(e, d, el, ev, P) { e.fenetre = null; P.aller('menus-types'); return false; },
      mtCharger(e, d) { e.mtCharger = d.valeur; },
      mtMode(e, d) { e.mtMode = d.valeur; },
      mtExistant(e, d) { e.mtExistant = d.valeur; },
      mtNom(e, d) { e.mtNom = d.valeur; return false; },
      chargerMT(e, d, el, ev, P) {
        e.fenetre = null;
        if (P.chargerMenuType(e.mtCharger)) P.message('Menu type « ' + e.mtCharger + ' » chargé : il remplace tout le menu de la semaine ' + P.semaine().num + '.');
        else P.message('Menu type introuvable.');
      },
      enregistrerMT(e, d, el, ev, P) {
        const champ = document.getElementById('mt-nom'); if (champ) e.mtNom = champ.value;
        const nom = e.mtMode === 'existant' ? e.mtExistant : e.mtNom.trim();
        if (!nom) { P.message('Donne un nom au menu type.'); return false; }
        if (e.mtMode !== 'existant' && P.menusTypes()[nom]) { P.message('« ' + nom + ' » existe déjà : choisis « Mettre à jour un menu type existant ».'); return false; }
        const remplace = P.enregistrerMenuType(nom);
        e.fenetre = null; e.mtNom = ''; e.mtCharger = nom; e.mtExistant = nom;
        P.message('Menu de la semaine ' + P.semaine().num + (remplace ? ' enregistré à la place de « ' : ' enregistré comme menu type « ') + nom + ' ».');
      }
    }
  });
})();
