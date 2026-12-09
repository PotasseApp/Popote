/* Popote — écran « Semaines » : choix de la semaine travaillée, création d'une semaine et cycle.
   Les semaines sont enregistrées dans ce navigateur (démo) : en créer une la rend disponible dans tous les écrans. */
(function () {
  const ETAPES = [['0', 'Nouvelle'], ['1', 'Listes'], ['2b', 'Repas'], ['2c', 'Inventaire'], ['3', 'Besoins'], ['4', 'Courses'], ['8', 'Imprimer']];
  const ETATS = {
    service: ['Semaine en cours', '#E3F1E8', '#2E7D4F'], prepa: ['En préparation', '#FDEBDD', '#7E3424'],
    menu: ['Menu en cours', '#FFF4D6', '#7A5600'], vide: ['Pas commencée', '#F1E9DF', '#5A4A41']
  };
  const VERT = '#2E7D4F';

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
        return `
        <button type="button" data-action="choisir" data-num="${h(s.num)}" aria-pressed="${on}" aria-label="Semaine ${h(s.num)}, ${h(et[0]).toLowerCase()}" style="text-align: left; cursor: pointer; background: var(--carte); border: 2px solid ${on ? 'var(--accent)' : 'transparent'}; border-radius: 8px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
          <span style="font-family: var(--titre); font-weight: 700; font-size: 20px">${h(s.num)}</span>
          <span style="align-self: stretch; text-align: center; font-size: 16px; font-weight: 600; color: #5A4A41">${h(s.dates)}</span>
          <div style="height: 6px; width: 100%; border-radius: 3px; background: #EDE3D8; overflow: hidden"><div style="height: 6px; width: ${pct}; background: ${s.etat === 'service' ? VERT : 'var(--accent)'}"></div></div>
        </button>`;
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

      const suppression = !cur.cree ? '' : `<div class="actions">${e.supprimer === cur.num
          ? `<span style="color: var(--rouge); font-weight: 600">Supprimer la semaine ${h(cur.num)} et son menu ?</span>
             <button type="button" class="btn btn-danger" data-action="supprimer" data-num="${h(cur.num)}">Oui, supprimer</button>
             <button type="button" class="btn" data-action="annulerSuppr">Non</button>`
          : `<button type="button" class="btn btn-danger" data-action="demanderSuppr" data-num="${h(cur.num)}">Supprimer cette semaine</button>`}</div>`;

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
      ${suppression}`;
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
      supprimer(e, data, el, ev, P) { P.supprimerSemaine(data.num); e.supprimer = ''; P.message('Semaine ' + data.num + ' supprimée.'); }
    }
  });
})();
