/* Popote — écran « Repas et chefs » : nombre de repas (KBS), marge de sécurité, chefs lus dans la ROTA. */
(function () {
  const NOMS_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const libMois = cle => { const [a, m] = cle.split('-'); return NOMS_MOIS[+m - 1] + ' ' + a; };
  /* Mois proposés : ceux des semaines (une semaine vendredi → jeudi peut toucher deux mois), plus ceux déjà lus. */
  function moisDisponibles(e, P) {
    const set = new Set(Object.keys(e.rota || {}));
    P.semaines().forEach(s => [0, 6].forEach(k => { const d = new Date(s.debut + 'T12:00:00'); d.setDate(d.getDate() + k); set.add(Popote.rota.iso(d).slice(0, 7)); }));
    (e.masques || []).forEach(k => { if (!(e.rota || {})[k] || !(e.rota[k].lu || e.rota[k].lien)) set.delete(k); });
    return [...set].sort();
  }
  const MARGES = [['aucune', 'Aucune'], ['pct', 'Pourcentage']];
  const champ = 'font-size: 14px; padding: 7px 8px; border: 1px solid #D9CBBE; border-radius: 6px; text-align: right; background: #fff';

  /* Chefs lus : rangés dans les semaines, mois de la ROTA retenu (même s'il ne correspond pas à l'onglet choisi). */
  function enregistrer(e, P, res, lien) {
    const k = Popote.rota.iso(res.mois).slice(0, 7);
    e.masques = (e.masques || []).filter(x => x !== k);
    const n = Popote.rota.appliquer(P, res);
    const maintenant = new Date();
    e.rota[k] = Object.assign(e.rota[k] || {}, { chefs: res.chefs, lien: lien || (e.rota[k] || {}).lien || '', lu: maintenant.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) + ' ' + maintenant.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) });
    e.moisCle = k;
    e.rotaErreur = (res.alertes || []).length ? '<b>À vérifier dans la ROTA :</b>' + res.alertes.slice(0, 6).map(a => '<span>' + P.h(a) + '</span>').join('') : '';
    const jours = Object.keys(res.chefs).length;
    P.sauver(); P.rendre();
    P.message('ROTA de ' + libMois(k) + ' lue : ' + jours + ' jours avec un chef' + (n ? ', ' + n + ' services remplis dans les semaines.' : ' (aucune semaine de Popote sur ce mois pour l’instant).'));
  }

  Popote.ecran('repas', {
    titre: 'Repas et chefs',
    etat: () => ({ chefsOuvert: false, suppMois: false, moisCle: '', rota: {}, masques: [], rotaErreur: '', parTranche: '', tranche: '' }),
    rendu(e, P) {
      const h = P.h;
      const sem = P.semaine();
      const jours = P.jours(sem).map((n, i) => ({ nom: n, i }));

      if (!sem.marge) sem.marge = { mode: 'pct', pct: '' };
      const mg = sem.marge;
      const marge = `
      <div style="display: flex; flex-wrap: wrap; gap: 10px 14px; align-items: center; padding: 6px 12px; background: #FBF7F1; border: 1px solid #EDE3D8; border-radius: 8px">
        <span style="font-weight: 600">Marge de sécurité</span>
        <div role="group" aria-label="Type de marge" style="display: flex; background: var(--carte); border: 1px solid #D9CBBE; border-radius: 8px; padding: 3px">
          ${MARGES.map(m => `<button type="button" data-action="marge" data-mode="${m[0]}" aria-pressed="${mg.mode === m[0]}" style="background: ${mg.mode === m[0] ? 'var(--safran)' : 'transparent'}; color: var(--encre); border: 0; border-radius: 6px; padding: 8px 12px; font-weight: 600; cursor: pointer">${m[1]}</button>`).join('')}
        </div>
        ${mg.mode === 'pct' ? `<label style="display: flex; gap: 6px; align-items: center">+ <input inputmode="decimal" placeholder="ex. 5" aria-label="Marge en pourcentage" value="${h(mg.pct)}" data-change="pct" style="width: 64px; ${champ}"> en %</label>` : ''}
      </div>`;

      /* Saisie des couverts par service (en attendant la lecture directe dans KBS2). Vide = « inconnu », jamais 0. */
      const saisie = 'width: 52px; font-size: 15px; padding: 5px 6px; border: 1px solid #D9CBBE; border-radius: 6px; text-align: right; background: #fff';
      const cellule = (m, j, enLigne) => {
        const r = sem.repas[m][j.i] || {};
        const c = P.couverts(sem, m, j.i);
        const lib = (m === 'midi' ? 'Déjeuner' : 'Dîner') + ' du ' + j.nom;
        return `<div style="display: flex; flex-direction: ${enLigne ? 'row' : 'column'}; flex-wrap: wrap; gap: 4px 8px; align-items: ${enLigne ? 'center' : 'flex-start'}">
          <label style="display: flex; gap: 6px; align-items: center; font-size: 12px; color: #7A6A62"><input id="c-${m}-${j.i}-total" inputmode="numeric" aria-label="${h(lib)} : total des repas" value="${h(r.total == null ? '' : r.total)}" placeholder="Total" data-change="couverts" data-m="${m}" data-i="${j.i}" data-k="total" style="${saisie}; font-weight: 700">Total</label>
          <label style="display: flex; gap: 6px; align-items: center; font-size: 12px; color: #7A6A62"><input id="c-${m}-${j.i}-vsg" inputmode="numeric" aria-label="${h(lib)} : dont VSG" value="${h(r.vsg == null ? '' : r.vsg)}" placeholder="VSG" data-change="couverts" data-m="${m}" data-i="${j.i}" data-k="vsg" style="${saisie}">VSG</label>
          ${c ? (P.marge(sem) ? `<span style="font-size: 12px; font-weight: 700; color: var(--terre-fonce)" title="Repas prévus, marge comprise">→ ${c.total} prévus</span>` : '') : '<span style="font-size: 12px"><span class="inconnu">inconnu</span></span>'}
        </div>`;
      };

      const colonnes = `
      <div>
        <div style="display: grid; grid-template-columns: 84px repeat(7, minmax(0, 1fr)); border-top: 1px solid #EDE3D8">
          <span style="padding: 10px 8px; border-bottom: 1px solid #EDE3D8"></span>
          ${jours.map(j => `<span style="padding: 10px 8px; border-bottom: 1px solid #EDE3D8; border-left: 1px solid #EDE3D8; font-weight: 700">${h(j.nom)}</span>`).join('')}
          <span style="padding: 10px 8px; border-bottom: 1px solid #EDE3D8; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #7A6A62">Déjeuner</span>
          ${jours.map(j => `<div style="padding: 10px 8px; border-bottom: 1px solid #EDE3D8; border-left: 1px solid #EDE3D8; background: ${P.couverts(sem, 'midi', j.i) ? 'transparent' : '#FDF1E7'}">${cellule('midi', j)}</div>`).join('')}
          <span style="padding: 10px 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #7A6A62">Dîner</span>
          ${jours.map(j => `<div style="padding: 10px 8px; border-left: 1px solid #EDE3D8; background: ${P.couverts(sem, 'soir', j.i) ? 'transparent' : '#FDF1E7'}">${cellule('soir', j)}</div>`).join('')}
        </div>
      </div>`;

      const lignes = `
      <div style="display: flex; flex-direction: column">
        <div style="display: grid; grid-template-columns: 110px repeat(2, minmax(0, 1fr)); gap: 10px; padding: 8px 0; border-bottom: 1px solid #EDE3D8; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #7A6A62"><span>Jour</span><span>Déjeuner</span><span>Dîner</span></div>
        ${jours.map(j => `
        <div style="display: grid; grid-template-columns: 110px repeat(2, minmax(0, 1fr)); gap: 10px; padding: 10px 0; border-bottom: 1px solid #EDE3D8; align-items: center">
          <span style="font-weight: 700">${h(j.nom)}</span>${cellule('midi', j, true)}${cellule('soir', j, true)}
        </div>`).join('')}
      </div>`;

      const mois = moisDisponibles(e, P);
      if (!mois.length) mois.push(Popote.rota.iso(new Date(sem.debut + 'T12:00:00')).slice(0, 7));
      if (!mois.includes(e.moisCle)) { const s0 = Popote.rota.iso(new Date(sem.debut + 'T12:00:00')).slice(0, 7); e.moisCle = mois.includes(s0) ? s0 : mois[0]; }
      const m = [null, libMois(e.moisCle)];
      const fiche = (e.rota || {})[e.moisCle] || {};
      const lien = fiche.lien || '';
      /* Tout le mois lu dans la ROTA, dans un cadre qui défile ; la semaine choisie en jaune. */
      const JC = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'];
      const [an, mo] = e.moisCle.split('-').map(Number);
      const nbJ = new Date(an, mo, 0).getDate(), decal = (new Date(an, mo - 1, 1).getDay() + 6) % 7;
      const debutSem = sem.debut, finSem = Popote.rota.iso(new Date(new Date(sem.debut + 'T12:00:00').getTime() + 6 * 864e5));
      const lus = fiche.chefs || null;
      const nomC = v => v ? `<span>${h(v)}</span>` : '<span style="color: #B42318; font-weight: 700">manquant</span>';
      const cases = Array.from({ length: nbJ }, (_, k) => {
        const d = new Date(an, mo - 1, k + 1), cle = Popote.rota.iso(d), c = (lus || {})[cle] || {};
        const dansSem = cle >= debutSem && cle <= finSem;
        return `<div style="border: ${dansSem ? '2px solid var(--safran-fonce)' : '1px solid #EDE3D8'}; background: ${dansSem ? 'var(--safran-pale)' : '#fff'}; border-radius: 8px; padding: 6px 8px; display: flex; flex-direction: column; gap: 2px; font-size: 13px; min-width: 0">
          <b>${JC[d.getDay()]} ${String(k + 1).padStart(2, '0')}</b>
          <span style="overflow-wrap: anywhere"><span style="font-size: 10px; font-weight: 700; color: var(--gris)">MIDI </span>${lus ? nomC(c.midi) : '—'}</span>
          <span style="overflow-wrap: anywhere"><span style="font-size: 10px; font-weight: 700; color: var(--gris)">SOIR </span>${lus ? nomC(c.soir) : '—'}</span>
        </div>`;
      }).join('');
      const chefs = `<div style="display: flex; flex-direction: column; gap: 6px">
        <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px"><b><span style="text-transform: capitalize">${h(libMois(e.moisCle))}</span>${lus ? ' · tout le mois lu dans la ROTA' : ' · ROTA pas encore lue'}</b><span style="font-size: 12px; color: var(--gris)">en jaune : semaine ${h(sem.num)}</span></div>
        <div style="max-height: 300px; overflow-y: auto; border: 1px solid #EDE3D8; border-radius: 8px; padding: 8px; background: #FBF7F1">
          <div style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px">
            ${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(x => `<span style="font-size: 11px; font-weight: 700; color: var(--gris); text-transform: uppercase; text-align: center">${x}</span>`).join('')}
            ${'<div></div>'.repeat(decal)}${cases}
          </div>
        </div>
      </div>`;

      return `
      <div class="tete en-ligne" style="align-items: center">
        <h1 style="white-space: nowrap">Repas et chefs</h1>
        <div class="actions" style="justify-content: flex-end; flex-wrap: nowrap; flex: none">
          ${e.kbs ? `<span style="font-size: 13px; color: #2E7D4F; font-weight: 600; max-width: 150px; text-align: right; line-height: 1.3" title="${h(e.kbs.detail || '')}">PDF KBS importé ${h(e.kbs.quand)}</span>` : '<span style="font-size: 13px; color: var(--orange); font-weight: 600; max-width: 130px; text-align: right; line-height: 1.3">Aucun PDF KBS importé</span>'}
          <button type="button" class="btn" data-action="ouvrirChefs" aria-haspopup="dialog" style="padding: 10px 14px">Chefs de cuisine (ROTA)</button>
          <label class="btn btn-accent" style="padding: 10px 14px; cursor: pointer">Importer depuis KBS<input type="file" accept="application/pdf,.pdf" multiple data-change="importerKBS" style="position: absolute; left: -9999px"></label>
        </div>
      </div>

      <section class="carte" style="padding: 20px; display: flex; flex-direction: column; gap: 14px">
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px">
          <h2>Nombre de repas</h2>
          ${marge}
        </div>
        ${colonnes}
      </section>

      ${e.chefsOuvert ? `<div style="position: fixed; inset: 0; z-index: 40; background: rgba(43, 29, 23, .45); display: flex; align-items: center; justify-content: center; padding: 16px">
      <section role="dialog" aria-modal="true" aria-labelledby="titre-chefs" style="width: 960px; max-width: 100%; max-height: calc(100vh - 32px); overflow-y: auto; background: #FFFFFF; border-radius: 10px; border-top: 4px solid var(--terre); box-shadow: 0 20px 60px rgba(43, 29, 23, .25); padding: 24px; display: flex; flex-direction: column; gap: 16px">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px">
          <h2 id="titre-chefs" style="margin: 0; font-size: 24px">Chefs de cuisine (ROTA)</h2>
          <button type="button" class="btn" data-action="fermerChefs" aria-label="Fermer" style="width: 44px; height: 44px; padding: 0; justify-content: center; flex: none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 12px">
          <div role="tablist" aria-label="Mois de la ROTA" style="display: flex; flex-wrap: wrap; gap: 6px">
            ${mois.map(k => { const on = k === e.moisCle, lu = (e.rota[k] || {}).lu; return `<span style="position: relative; display: inline-flex"><button type="button" role="tab" aria-selected="${on}" data-action="mois" data-cle="${k}" style="background: ${on ? 'var(--safran)' : 'var(--carte)'}; color: var(--encre); border: 1px solid ${on ? 'var(--safran-fonce)' : '#D9CBBE'}; border-radius: 8px; padding: 8px 14px 8px 12px; font: inherit; cursor: pointer; display: flex; flex-direction: column; align-items: flex-start"><b style="text-transform: capitalize">${h(libMois(k))}</b><span style="font-size: 12px; color: ${lu ? 'var(--vert)' : 'var(--orange)'}">${lu ? 'lue ' + h(lu) : 'à lire'}</span></button><button type="button" data-action="demanderSuppMois" data-cle="${k}" aria-label="Supprimer le mois de ${h(libMois(k))}" title="Supprimer le mois" style="position: absolute; top: -7px; right: -7px; width: 22px; height: 22px; padding: 0; border: 1px solid #D9CBBE; border-radius: 999px; background: #fff; color: #B3261E; cursor: pointer; display: flex; align-items: center; justify-content: center"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></span>`; }).join('')}
            <button type="button" data-action="moisSuivant" title="Ajouter le mois suivant" style="background: #fff; color: var(--encre); border: 1.5px dashed var(--terre); border-radius: 8px; padding: 8px 12px; font: inherit; font-weight: 600; cursor: pointer; display: flex; gap: 6px; align-items: center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Mois suivant</button>
          </div>
          <form data-action="lire" style="display: flex; flex-direction: column; gap: 6px">
            <label for="rota-lien" style="font-weight: 600">ROTA de ${h(m[1])}</label>
            <div style="display: flex; gap: 8px">
              <input id="rota-lien" value="${h(lien)}" placeholder="Coller le lien de la ROTA du mois" data-change="lien" style="flex: 1; min-width: 0; padding: 10px 12px; border: 1px ${lien ? 'solid #D9CBBE' : 'dashed var(--accent)'}; border-radius: 6px; background: ${lien ? '#F7F1E8' : '#fff'}">
              <button type="submit" class="btn btn-sombre">${lien ? 'Relire' : 'Lire'}</button>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 13px; color: var(--gris)">
              <span>ou</span>
              <label class="btn" style="padding: 6px 12px; cursor: pointer">Importer le fichier ROTA (.csv)<input type="file" accept=".csv,text/csv,text/plain" data-change="fichierRota" style="position: absolute; left: -9999px"></label>
              <span>onglet « Tableau Rotation » : Fichier › Télécharger › CSV</span>
            </div>
            ${e.rotaErreur ? `<div role="alert" style="background: #FDECEA; border-radius: 6px; padding: 8px 12px; color: #7A1F17; font-size: 13px; display: flex; flex-direction: column; gap: 4px">${e.rotaErreur}</div>` : ''}
            ${e.suppMois ? `<div role="alert" style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; background: #FDECEA; border-radius: 6px; padding: 8px 12px">
              <span style="color: var(--rouge); font-weight: 600">Supprimer le mois de ${h(m[1])}, sa ROTA et ses chefs ?</span>
              <button type="button" class="btn btn-danger" style="padding: 6px 10px" data-action="supprimerMois">Supprimer</button>
              <button type="button" class="btn" style="padding: 6px 10px" data-action="annulerSuppMois">Annuler</button>
            </div>` : ''}
          </form>
        </div>
        ${chefs}
        <div class="actions" style="justify-content: flex-end"><button type="button" class="btn btn-accent" data-action="fermerChefs">Fermer</button></div>
      </section>
      </div>` : ''}`;
    },
    actions: {
      marge(e, d, el, ev, P) { P.semaine().marge = Object.assign(P.semaine().marge || {}, { mode: d.mode }); P.sauver(); },
      pct(e, d, el, ev, P) {
        const v = el.value.replace(',', '.').replace('%', '').trim();
        if (v !== '' && !(Number(v) >= 0 && Number(v) <= 100)) { P.message('La marge doit être un pourcentage entre 0 et 100.'); return; }
        P.semaine().marge = { mode: 'pct', pct: v }; P.sauver();
        if (v) P.message('Marge de ' + v.replace('.', ',') + ' % appliquée : les fiches et les besoins utilisent les repas prévus.');
      },
      ouvrirChefs(e) { e.chefsOuvert = true; },
      fermerChefs(e) { e.chefsOuvert = false; },
      couverts(e, d, el, ev, P) {
        const sem = P.semaine();
        const v = String(d.valeur).trim();
        const n = v === '' ? null : Math.max(0, Math.round(Number(v.replace(',', '.'))));
        if (v !== '' && Number.isNaN(n)) { P.message('Saisis un nombre entier.'); return; }
        const r = Object.assign({ total: null, vsg: null }, sem.repas[d.m][+d.i] || {});
        r[d.k] = n;
        if (r.total != null && r.vsg != null && r.vsg > r.total) { P.message('Le nombre de VSG dépasse le total.'); return; }
        sem.repas[d.m][+d.i] = r.total == null && r.vsg == null ? null : r;
      },
      champ(e, d) { e[d.nom] = d.valeur; },
      mois(e, d) { e.moisCle = d.cle; e.suppMois = false; e.rotaErreur = ''; },
      moisSuivant(e, d, el, ev, P) {
        const dern = moisDisponibles(e, P).slice(-1)[0];
        const [a, m] = dern.split('-').map(Number), n = new Date(a, m, 1);
        const k = Popote.rota.iso(n).slice(0, 7);
        e.rota[k] = e.rota[k] || {}; e.moisCle = k; e.masques = (e.masques || []).filter(x => x !== k); e.rotaErreur = ''; e.suppMois = false;
        P.sauver(); P.message('Mois de ' + libMois(k) + ' ajouté : colle le lien de sa ROTA ou importe le fichier.');
      },
      demanderSuppMois(e, d) { if (d.cle) e.moisCle = d.cle; e.suppMois = true; },
      annulerSuppMois(e) { e.suppMois = false; },
      supprimerMois(e, d, el, ev, P) {
        const k = e.moisCle; delete e.rota[k]; e.suppMois = false;
        e.masques = (e.masques || []).filter(x => x !== k).concat(k); e.moisCle = '';
        P.semaines(true).forEach(s => { for (let i = 0; i < 7; i++) { const dt = new Date(s.debut + 'T12:00:00'); dt.setDate(dt.getDate() + i); if (Popote.rota.iso(dt).slice(0, 7) === k) { s.chefs.midi[i] = ''; s.chefs.soir[i] = ''; } } });
        P.sauver(); P.message('Mois de ' + libMois(k) + ' supprimé : sa ROTA et ses chefs sont effacés.');
      },
      lien(e, d) { e.rota[e.moisCle] = Object.assign(e.rota[e.moisCle] || {}, { lien: d.valeur.trim() }); },
      lire(e, d, el, ev, P) {
        const champ = el.querySelector('#rota-lien'), lien = champ ? champ.value.trim() : '';
        if (!lien) { P.message('Colle d’abord le lien de la ROTA.'); return; }
        e.rota[e.moisCle] = Object.assign(e.rota[e.moisCle] || {}, { lien });
        e.rotaErreur = ''; P.message('Lecture de la ROTA…');
        Popote.rota.depuisLien(lien).then(res => enregistrer(e, P, res, lien)).catch(err => {
          e.rotaErreur = err.prive
            ? '<b>Google refuse de donner ce fichier à Popote.</b><span>Le site de démo ne peut lire que si la ROTA est partagée « Tous les utilisateurs disposant du lien » (lecteur). Sinon, importe le fichier CSV de l’onglet « Tableau Rotation » ci-dessus. La vraie version lira la ROTA avec un compte de service Google, sans la rendre publique.</span>'
            : P.h(err.message);
          P.rendre();
        });
        return false;
      },
      fichierRota(e, d, el, ev, P) {
        const f = el.files && el.files[0]; if (!f) return false;
        f.text().then(t => enregistrer(e, P, Popote.rota.depuisTexte(t, f.name), '')).catch(err => { e.rotaErreur = P.h(err.message); P.rendre(); });
        return false;
      },
      /* PDF KBS « Nombre de repas entre deux dates » : lu dans le navigateur, vérifié par les totaux du pied de page. */
      importerKBS(e, d, el, ev, P) {
        const fichiers = [...(el.files || [])]; if (!fichiers.length) return false;
        P.message('Lecture du PDF KBS…');
        (async () => {
          let services = 0; const lus = [], refus = [];
          for (const f of fichiers) {
            try {
              const res = await Popote.kbs.lireFichier(f);
              services += Popote.kbs.appliquer(P, res);
              lus.push(res.debut.split('-').reverse().slice(0, 2).join('/') + ' → ' + res.fin.split('-').reverse().slice(0, 2).join('/'));
            } catch (err) { refus.push(f.name + ' : ' + err.message); }
          }
          if (lus.length) {
            const n = new Date();
            e.kbs = { quand: n.toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: '2-digit' }) + ' à ' + n.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), detail: lus.join(' · ') };
          }
          P.sauver(); P.rendre();
          if (refus.length) P.message('PDF refusé — ' + refus.join(' | '));
          else P.message('PDF KBS lu (' + lus.join(', ') + ') : ' + services + ' services remplis dans les semaines' + (services ? '.' : ' (aucune semaine de Popote sur ces dates).'));
        })();
        return false;
      }
    }
  });
})();
