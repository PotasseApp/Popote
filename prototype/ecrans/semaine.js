/* Popote — écran « Semaines » : choix de la semaine travaillée, création d'une semaine, chiffres clés et cycle.
   Les semaines sont enregistrées dans ce navigateur (démo) : en créer une la rend disponible dans tous les écrans. */
(function () {
  const ETAPES = [['0', 'Nouvelle'], ['1', 'Listes'], ['2b', 'Repas'], ['2c', 'Inventaire'], ['3', 'Besoins'], ['4', 'Courses'], ['8', 'Imprimer']];
  const ETATS = {
    service: ['Semaine en cours', '#E3F1E8', '#2E7D4F'], prepa: ['En préparation', '#FDEBDD', '#7E3424'],
    menu: ['Menu en cours', '#FFF4D6', '#7A5600'], vide: ['Pas commencée', '#F1E9DF', '#5A4A41']
  };
  const VERT = '#2E7D4F', ORANGE = '#A15C00', ROUGE = '#B42318';

  /* Chiffres clés calculés sur la semaine elle-même (14 services : 7 déjeuners + 7 dîners). */
  function chiffres(s, P) {
    const services = [];
    ['midi', 'soir'].forEach(m => { for (let i = 0; i < 7; i++) services.push([m, i]); });
    const menu = services.filter(([m, i]) => { const x = s.menu[m][i]; return x && x[1]; }).length;
    const repas = services.filter(([m, i]) => P.couverts(s, m, i)).length;
    const chefs = services.filter(([m, i]) => s.chefs[m][i]).length;
    const brouillons = [];
    services.forEach(([m, i]) => { const x = s.menu[m][i]; if (!x) return; (x[0] === 'Repas complet' ? [x[1]] : x).forEach(n => { const f = n && P.fiche(n); if (f && !f.valide && !brouillons.includes(n)) brouillons.push(n); }); });
    const k = (lib, n, notes) => ({ lib, val: n + ' / 14', note: n === 14 ? notes[0] : notes[1](14 - n), c: n === 14 ? VERT : (n === 0 ? ROUGE : ORANGE) });
    return [
      k('Menu', menu, ['complet', r => r + ' service' + (r > 1 ? 's' : '') + ' à remplir']),
      k('Repas connus', repas, ['tous les services', r => r + ' service' + (r > 1 ? 's' : '') + ' « inconnu »']),
      k('Chefs', chefs, ['complet', r => r + ' chef' + (r > 1 ? 's' : '') + ' manquant' + (r > 1 ? 's' : '')]),
      { lib: 'Recettes en brouillon au menu', val: String(brouillons.length), note: brouillons.length ? brouillons.join(', ') : 'aucune', c: brouillons.length ? ROUGE : VERT }
    ];
  }

  Popote.ecran('semaine', {
    titre: 'Semaines',
    etat: () => ({ aCreer: '', copier: true, supprimer: '' }),
    rendu(e, P) {
      const h = P.h;
      const cur = P.semaine();
      const proposees = P.semainesACreer();
      if (!proposees.some(x => x.num === e.aCreer)) e.aCreer = proposees[0].num;

      const cartes = `<div class="grille-4">${P.semaines().map(s => {
        const et = ETATS[s.etat] || ETATS.vide;
        const on = s.num === cur.num;
        const pct = Math.round(Math.min(s.fait, ETAPES.length) / ETAPES.length * 100) + '%';
        return `
        <button type="button" data-action="choisir" data-num="${h(s.num)}" aria-pressed="${on}" style="text-align: left; cursor: pointer; background: var(--carte); border: 2px solid ${on ? 'var(--accent)' : 'transparent'}; border-radius: 8px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
          <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px; width: 100%"><span style="font-family: var(--titre); font-weight: 700; font-size: 20px">${h(s.num)}</span><span style="font-size: 12px; color: #7A6A62">${h(s.dates)}</span></div>
          <span style="align-self: flex-start; font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: ${et[1]}; color: ${et[2]}">${h(et[0])}</span>
          <div style="height: 6px; width: 100%; border-radius: 3px; background: #EDE3D8; overflow: hidden"><div style="height: 6px; width: ${pct}; background: ${s.etat === 'service' ? VERT : 'var(--accent)'}"></div></div>
        </button>`;
      }).join('')}</div>`;

      const kpi = `<div class="grille-4">${chiffres(cur, P).map(k => `
        <div class="kpi"><span>${h(k.lib)}</span><b>${h(k.val)}</b><span style="color: ${k.c}">${h(k.note)}</span></div>`).join('')}</div>`;

      const cycle = `<div class="carte" style="padding: 20px; display: flex; flex-direction: column; gap: 16px">
        <h2>Cycle de la semaine ${h(cur.num)}</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 12px 6px">${ETAPES.map((n, i) => `
          <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start">
            <div style="height: 6px; width: 100%; border-radius: 3px; background: ${i < cur.fait ? VERT : (i === cur.fait ? 'var(--accent)' : '#EDE3D8')}"></div>
            <span style="font-family: var(--titre); font-weight: 700; font-size: 15px; color: ${i <= cur.fait ? '#2B1D17' : '#9C8C83'}">${h(n[0])}</span>
            <span style="font-size: 12px; line-height: 1.3; color: #4A3A32">${h(n[1])}</span>
          </div>`).join('')}</div>
      </div>`;

      const suivantes = `<div class="actions">
        <a class="btn" href="#/menu">Menu de la ${h(cur.num)}</a>
        <a class="btn" href="#/repas">Nombre de repas</a>
        <a class="btn" href="#/impressions">Impressions</a>
        ${cur.cree ? (e.supprimer === cur.num
          ? `<span style="color: var(--rouge); font-weight: 600">Supprimer la semaine ${h(cur.num)} et son menu ?</span>
             <button type="button" class="btn btn-danger" data-action="supprimer" data-num="${h(cur.num)}">Oui, supprimer</button>
             <button type="button" class="btn" data-action="annulerSuppr">Non</button>`
          : `<button type="button" class="btn btn-danger" data-action="demanderSuppr" data-num="${h(cur.num)}" style="margin-left: auto">Supprimer cette semaine</button>`) : ''}
      </div>`;

      return `
      <div class="tete" style="align-items: center">
        <h1>Semaines</h1>
        <form data-action="creer" style="display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; background: var(--carte); border: 1px solid #D9CBBE; border-radius: 8px; padding: 10px 14px">
          <label for="nouvelle-semaine" style="font-weight: 600">Préparer une nouvelle semaine</label>
          <select id="nouvelle-semaine" class="saisie" data-change="aCreer">${proposees.map(o => `<option value="${h(o.num)}"${o.num === e.aCreer ? ' selected' : ''}>${h(o.num)} · ${h(o.dates)}</option>`).join('')}</select>
          <label style="display: flex; gap: 6px; align-items: center; font-size: 13px"><input type="checkbox" data-change="copier"${e.copier ? ' checked' : ''}> Copier le menu de la semaine précédente</label>
          <button type="submit" class="btn btn-accent">Créer</button>
        </form>
      </div>
      ${cartes}
      ${kpi}
      ${suivantes}
      ${cycle}`;
    },
    actions: {
      choisir(e, data, el, ev, P) { e.supprimer = ''; P.choisirSemaine(data.num); return false; },
      aCreer(e, data) { e.aCreer = data.valeur; },
      copier(e, data) { e.copier = data.coche; },
      creer(e, data, el, ev, P) {
        const o = P.semainesACreer().find(x => x.num === e.aCreer) || P.semainesACreer()[0];
        const s = P.creerSemaine(o.num, o.debut, e.copier);
        if (!s) { P.message('La semaine ' + o.num + ' existe déjà.'); return; }
        P.message('Semaine ' + s.num + ' créée' + (s.etat === 'menu' ? ' : menu de la semaine précédente copié, à vérifier.' : (e.copier ? ' : la semaine précédente n’a pas de menu, menu vide.' : ', menu vide.')));
      },
      demanderSuppr(e, data) { e.supprimer = data.num; },
      annulerSuppr(e) { e.supprimer = ''; },
      supprimer(e, data, el, ev, P) { P.supprimerSemaine(data.num); e.supprimer = ''; P.message('Semaine ' + data.num + ' supprimée.'); }
    }
  });
})();
