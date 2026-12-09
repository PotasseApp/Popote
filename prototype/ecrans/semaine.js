/* Popote — écran « Semaines » : choix de la semaine travaillée, création d'une semaine et cycle.
   Les semaines sont enregistrées dans ce navigateur (démo) : en créer une la rend disponible dans tous les écrans. */
(function () {
  const ETAPES = [['0', 'Nouvelle'], ['1', 'Listes'], ['2b', 'Repas'], ['3', 'Besoins'], ['4', 'Courses'], ['8', 'Imprimer']];
  const ETATS = {
    service: ['Semaine en cours', '#E3F1E8', '#2E7D4F'], prepa: ['En préparation', '#FDEBDD', '#7E3424'],
    menu: ['Menu en cours', '#FFF4D6', '#7A5600'], vide: ['Pas commencée', '#F1E9DF', '#5A4A41']
  };
  const VERT = '#2E7D4F';
  const ARCHIVE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8"/><path d="M10 12h4"/></svg>';
  const POUBELLE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/><path d="M10 11v6M14 11v6"/></svg>';
  const ICONE = 'background: var(--carte); border: 1px solid #D9CBBE; border-radius: 6px; width: 30px; height: 30px; padding: 0; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; color: #5A4A41; flex: none';

  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  /* « du vendredi 18 au jeudi 24 décembre » (mois répété si la semaine change de mois). */
  function datesLongues(debut) {
    const a = new Date(debut + 'T12:00:00'), b = new Date(debut + 'T12:00:00'); b.setDate(b.getDate() + 6);
    const j = d => JOURS[d.getDay()] + ' ' + d.getDate();
    return a.getMonth() === b.getMonth() ? `du ${j(a)} au ${j(b)} ${MOIS[b.getMonth()]}` : `du ${j(a)} ${MOIS[a.getMonth()]} au ${j(b)} ${MOIS[b.getMonth()]}`;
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
        const confirmer = e.supprimer === s.num;
        return `
        <div style="background: var(--carte); border: 2px solid ${on ? 'var(--accent)' : 'transparent'}; border-radius: 8px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px">
            <button type="button" data-action="choisir" data-num="${h(s.num)}" aria-pressed="${on}" aria-label="Travailler sur la semaine ${h(s.num)}" style="background: none; border: 0; padding: 0; cursor: pointer; font-family: var(--titre); font-weight: 700; font-size: 20px; color: var(--encre)">${h(s.num)}</button>
            <span style="display: flex; gap: 4px">
              <button type="button" data-action="archiver" data-num="${h(s.num)}" aria-label="Archiver la semaine ${h(s.num)}" title="Archiver" style="${ICONE}">${ARCHIVE}</button>
              <button type="button" data-action="demanderSuppr" data-num="${h(s.num)}" aria-label="Supprimer la semaine ${h(s.num)}" title="Supprimer" style="${ICONE}; color: #B3261E">${POUBELLE}</button>
            </span>
          </div>
          <button type="button" data-action="choisir" data-num="${h(s.num)}" tabindex="-1" aria-hidden="true" style="background: none; border: 0; padding: 0; cursor: pointer; display: flex; flex-direction: column; gap: 8px; font: inherit">
            <span style="align-self: stretch; text-align: center; font-size: 16px; font-weight: 600; color: #5A4A41">${h(s.dates)}</span>
            <span style="display: block; height: 6px; width: 100%; border-radius: 3px; background: #EDE3D8; overflow: hidden"><span style="display: block; height: 6px; width: ${pct}; background: ${s.etat === 'service' ? VERT : 'var(--accent)'}"></span></span>
          </button>
          ${confirmer ? `<div role="alert" style="display: flex; flex-direction: column; gap: 6px; border-top: 1px solid var(--trait); padding-top: 8px">
            <span style="color: var(--rouge); font-weight: 600; font-size: 13px">Supprimer la semaine ${h(s.num)} et son menu ?</span>
            <span style="display: flex; gap: 6px"><button type="button" class="btn btn-danger" style="padding: 6px 10px" data-action="supprimer" data-num="${h(s.num)}">Supprimer</button><button type="button" class="btn" style="padding: 6px 10px" data-action="annulerSuppr">Annuler</button></span>
          </div>` : ''}
        </div>`;
      }).join('')}</div>`;

      const cycle = `<div class="carte" style="padding: 20px; display: flex; flex-direction: column; gap: 16px">
        <h2>Cycle de la semaine ${h(cur.num)}</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(84px, 1fr)); gap: 12px 6px">${ETAPES.map((n, i) => `
          <div style="display: flex; flex-direction: column; gap: 6px; align-items: flex-start">
            <div style="height: 6px; width: 100%; border-radius: 3px; background: ${i < cur.fait ? VERT : (i === cur.fait ? 'var(--accent)' : '#EDE3D8')}"></div>
            <span style="font-family: var(--titre); font-weight: 700; font-size: 15px; color: ${i <= cur.fait ? '#2B1D17' : '#9C8C83'}">${h(n[0])}</span>
            <span style="font-size: 12px; line-height: 1.3; color: #4A3A32">${h(n[1])}</span>
          </div>`).join('')}</div>
      </div>`;

      const archivees = P.semainesArchivees();
      const archives = !archivees.length ? '' : `<div class="carte" style="padding: 14px 20px; display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center">
        <h2 style="font-size: 16px">Semaines archivées</h2>
        ${archivees.map(s => `<span style="display: inline-flex; gap: 6px; align-items: center; background: var(--fond); border-radius: 999px; padding: 4px 6px 4px 12px"><b>${h(s.num)}</b><span class="muet" style="font-size: 12px">${h(s.dates)}</span><button type="button" class="btn" style="padding: 4px 10px; font-size: 12px" data-action="desarchiver" data-num="${h(s.num)}">Restaurer</button></span>`).join('')}
      </div>`;

      return `
      <div class="tete" style="align-items: center">
        <div style="display: flex; flex-direction: column; gap: 2px; flex: 1 1 200px; min-width: 0">
          <h1 style="white-space: nowrap">Semaine ${h(cur.num)}</h1>
          <span style="font-size: 14px; color: #7A6A62">${h(datesLongues(cur.debut))}</span>
        </div>
        <form data-action="creer" class="ligne-creation" style="display: flex; gap: 10px; align-items: center; justify-content: flex-end; background: var(--carte); border: 1px solid #D9CBBE; border-radius: 8px; padding: 10px 14px">
          <label for="nouvelle-semaine" style="position: absolute; left: -9999px">Nouvelle semaine à préparer</label>
          <select id="nouvelle-semaine" class="saisie" data-change="aCreer" style="background: #FFFFFF; border-color: #D9CBBE">${proposees.map(o => `<option value="${h(o.num)}"${o.num === e.aCreer ? ' selected' : ''}>${h(o.num)} · ${h(o.dates)}</option>`).join('')}</select>
          <label style="display: flex; gap: 6px; align-items: center; font-size: 13px"><input type="checkbox" data-change="copier"${e.copier ? ' checked' : ''}> Copier le menu de la ${h(cur.num)}</label>
          <button type="submit" class="btn btn-accent">Créer</button>
        </form>
      </div>
      ${cartes}
      ${cycle}
      ${archives}`;
    },
    actions: {
      choisir(e, data, el, ev, P) { e.supprimer = ''; P.choisirSemaine(data.num); return false; },
      aCreer(e, data) { e.aCreer = data.valeur; },
      copier(e, data) { e.copier = data.coche; },
      creer(e, data, el, ev, P) {
        const o = P.semainesACreer().find(x => x.num === e.aCreer) || P.semainesACreer()[0];
        const s = P.creerSemaine(o.num, o.debut, e.copier);
        if (!s) { P.message('La semaine ' + o.num + ' existe déjà.'); return; }
        P.message('Semaine ' + s.num + ' créée' + (s.etat === 'menu' ? ' : menu copié, à vérifier.' : (e.copier ? ' : la semaine copiée n’a pas de menu, menu vide.' : ', menu vide.')));
      },
      demanderSuppr(e, data) { e.supprimer = data.num; },
      annulerSuppr(e) { e.supprimer = ''; },
      supprimer(e, data, el, ev, P) {
        e.supprimer = '';
        if (P.supprimerSemaine(data.num)) P.message('Semaine ' + data.num + ' supprimée.');
        else P.message('Impossible de supprimer la dernière semaine.');
      },
      archiver(e, data, el, ev, P) {
        e.supprimer = '';
        if (P.archiverSemaine(data.num, true)) P.message('Semaine ' + data.num + ' archivée : elle reste consultable en bas de la page.');
        else P.message('Impossible d’archiver la dernière semaine.');
      },
      desarchiver(e, data, el, ev, P) { P.archiverSemaine(data.num, false); P.message('Semaine ' + data.num + ' restaurée.'); }
    }
  });
})();
