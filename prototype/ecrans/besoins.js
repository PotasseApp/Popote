/* Popote — Besoins (étape 3) : ce qu'il faut commander = besoin de la semaine + sécurité (pas d'inventaire). */
(function () {
  /* Besoins calculés depuis le menu de la semaine et les fiches reprises de la bibliothèque :
     quantité par personne × couverts du service (T = tous, S = total − VSG, G = VSG).
     Sécurité et fournisseur viennent du référentiel des ingrédients. Couverts inconnus = « inconnu ».
     Ligne : [nom, besoin de la semaine, sécurité, à commander, note commande, qté forcée, note forcée, fournisseur] */
  const NOM_FOURN = { 'Drive - Hyper U': 'Drive Hyper U', 'Cadencier - Hyper U': 'Cadencier Hyper U' };
  const nb = v => Number(v).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  function calculer(P) {
    const sem = P.semaine(), tot = {}, inconnu = {};
    ['midi', 'soir'].forEach(m => sem.menu[m].forEach((x, i) => {
      if (!x) return;
      const c = P.couverts(sem, m, i);
      x.forEach(nom => {
        const f = nom && P.fiche(nom); if (!f) return;
        f.ing.forEach(l => {
          const k = l[0] + '|' + l[2];
          const n = !c ? null : l[3] === 'T' ? c.total : l[3] === 'G' ? c.vsg : c.std;
          if (n == null) { inconnu[k] = true; tot[k] = tot[k] || 0; return; }
          tot[k] = (tot[k] || 0) + l[1] * n;
        });
      });
    }));
    const ref = {}; (window.POPOTE_INGREDIENTS || []).forEach(i => { ref[i.nom] = i; });
    return Object.keys(tot).map(k => {
      const [nom, u] = k.split('|'), t = tot[k], r = ref[nom] || {};
      const v = u === 'g' ? [t / 1000, 'kg'] : u === 'ml' ? [t / 1000, 'L'] : [Math.ceil(t - 1e-9), 'pièces'];
      const besoin = (inconnu[k] ? 'au moins ' : '') + nb(v[0]) + ' ' + v[1];
      const secu = Number(String(r.stock_securite || '').replace(',', '.')) || 0;
      const secuTxt = secu ? nb(secu) + ' ' + (r.unite || v[1]) : 'non renseignée';
      const cmd = (inconnu[k] ? 'au moins ' : '') + nb(v[0] + (r.unite === v[1] ? secu : 0)) + ' ' + v[1];
      return [nom, besoin, secuTxt, cmd, inconnu[k] ? 'couverts inconnus sur un service' : '', '', '', NOM_FOURN[r.fournisseur] || r.fournisseur || 'À classer'];
    });
  }
  const FOURNISSEURS = ['Drive Hyper U', 'Mme Ledru', 'Cadencier Hyper U', 'Promocash', 'Biocoop', 'Sans fournisseur'];
  const cmp = (a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' });

  Popote.ecran('besoins', {
    titre: 'Besoins',
    etat: () => ({ col: 'nom', sens: 1, fourn: {}, secu: {} }),
    actions: {
      trier(e, d) { if (e.col === d.col) e.sens = -e.sens; else { e.col = d.col; e.sens = 1; } },
      recalculer(e, d, el, ev, P) { P.message('Besoins recalculés depuis le menu et les repas.'); },
      classer(e, d, el, ev, P) { e.fourn[d.nom] = d.valeur; P.message(d.nom + ' → ' + d.valeur); },
      securite(e, d) { e.secu[d.nom] = d.valeur; }
    },
    rendu(e, P) {
      const h = P.h, O = 'var(--orange)';
      const lignes = calculer(P).map(r => {
        const fourn = e.fourn[r[0]] || r[7];
        const secuSaisie = e.secu[r[0]];
        const nr = r[2] === 'non renseignée' && !secuSaisie;
        const sm = r[2].match(/^([\d,]+)\s*(.*)$/);
        return {
          nom: r[0], besoin: r[1],
          secuVal: secuSaisie != null ? secuSaisie : (sm ? sm[1] : ''), secuUnite: sm && sm[2] ? sm[2] : r[1].replace(/^[\d,]+\s*/, ''), nr,
          cmd: r[3], cmdNote: r[4], force: r[5], forceNote: r[6], fourn, classer: fourn === 'À classer'
        };
      }).sort((a, b) => e.sens * (cmp(a[e.col], b[e.col]) || cmp(a.nom, b.nom)));

      const fl = c => e.col === c ? (e.sens === 1 ? 'A → Z' : 'Z → A') : '↕';
      const ar = c => e.col === c ? (e.sens === 1 ? 'ascending' : 'descending') : 'none';
      const bTri = (c, lib) => `<button type="button" data-action="trier" data-col="${c}" style="font: inherit; color: inherit; background: none; border: 0; padding: 4px 0; cursor: pointer; display: inline-flex; gap: 6px; align-items: center">${lib} <span style="color: var(--encre)">${fl(c)}</span></button>`;

      const corps = lignes.map(r => `<tr>
        <th scope="row" style="font-weight: 600">${h(r.nom)}</th>
        <td class="nb">${h(r.besoin)}</td>
        <td class="nb"><label style="display: inline-flex; gap: 4px; align-items: center"><input value="${h(r.secuVal)}" placeholder="à saisir" inputmode="decimal" aria-label="Stock de sécurité, ${h(r.nom)}" data-change="securite" data-nom="${h(r.nom)}" style="width: 72px; padding: 5px 6px; border: 1px ${r.nr ? 'dashed ' + O : 'solid var(--trait-fort)'}; border-radius: 6px; text-align: right; background: ${r.nr ? '#FDE7D3' : '#fff'}"><span class="muet">${h(r.secuUnite)}</span></label></td>
        <td class="nb" style="font-weight: 700; ${r.force ? 'color: var(--gris); text-decoration: line-through' : ''}">${h(r.cmd)}${r.cmdNote ? `<span style="display: block; font-weight: 400; font-size: 12px; color: var(--gris); text-decoration: none">${h(r.cmdNote)}</span>` : ''}</td>
        <td>${r.force ? `<span style="font-weight: 700">${h(r.force)}</span><span style="display: block; font-size: 12px; color: var(--gris)">${h(r.forceNote)}</span>` : ''}</td>
        <td>${r.classer
          ? `<select aria-label="Fournisseur pour ${h(r.nom)}" data-change="classer" data-nom="${h(r.nom)}" style="font-weight: 700; color: ${O}; background: #FDE7D3; border: 1px solid ${O}; border-radius: 6px; padding: 7px 8px; max-width: 100%"><option selected>À classer</option>${FOURNISSEURS.map(f => `<option>${h(f)}</option>`).join('')}</select>`
          : h(r.fourn)}</td>
      </tr>`).join('');

      return `
      <div class="tete en-ligne" style="align-items: center">
        <h1 style="white-space: nowrap">Besoins</h1>
        <div class="actions" style="justify-content: flex-end; flex-wrap: nowrap; flex: none">
          <a class="btn btn-accent" href="#/comptage">Ouvrir l'appli téléphone</a>
          <button type="button" class="btn btn-sombre" data-action="recalculer">Recalculer</button>
        </div>
      </div>

      <div class="carte defile" style="padding: 0">
        <table class="t" style="min-width: 760px">
          <thead><tr>
            <th scope="col" aria-sort="${ar('nom')}" style="width: 20%">${bTri('nom', 'Ingrédient')}</th>
            <th scope="col" class="nb" style="width: 14%">Besoin de la semaine</th>
            <th scope="col" class="nb" style="width: 14%">Sécurité<span style="display: block; font-weight: 400">enregistrée dans Ingrédients</span></th>
            <th scope="col" class="nb" style="width: 14%">À commander</th>
            <th scope="col" style="width: 14%">Qté forcée</th>
            <th scope="col" aria-sort="${ar('fourn')}" style="width: 16%">${bTri('fourn', 'Fournisseur')}</th>
          </tr></thead>
          <tbody>${corps}</tbody>
        </table>
      </div>`;
    }
  });
})();
