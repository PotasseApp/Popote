/* Popote — lecture de la ROTA mensuelle dans le navigateur (prototype).
 * Même règle que app/Services/ChefsRota.php : on lit l'onglet « Tableau Rotation »
 * (missions en lignes, jours en colonnes), pas le tableau dépivoté de la configuration,
 * qui perd la ligne « Chef cuisine du dîner » (sans POLE ni Groupe).
 * Deux façons de fournir la ROTA :
 *  - le lien du classeur : lu directement si le fichier est partagé « Tous les utilisateurs
 *    disposant du lien » (lecture) ; sinon Google refuse et on le dit clairement ;
 *  - le fichier : onglet « Tableau Rotation » téléchargé en CSV (Fichier › Télécharger › CSV).
 * Rien n'est envoyé ailleurs : les prénoms restent dans ce navigateur. */
(function () {
  const MISSIONS = { 'chef cuisine du déjeuner': 'midi', 'chef cuisine du dîner': 'soir' };
  const PAS_UN_CHEF = ['', 'N/A', 'À remplir', 'Bénévole'];
  const JOURS = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];

  /* CSV → tableau de lignes (gère les guillemets et les retours à la ligne dans une case). */
  function csv(texte) {
    const lignes = []; let ligne = [], champ = '', guil = false;
    for (let i = 0; i < texte.length; i++) {
      const c = texte[i];
      if (guil) {
        if (c === '"' && texte[i + 1] === '"') { champ += '"'; i++; }
        else if (c === '"') guil = false;
        else champ += c;
      } else if (c === '"') guil = true;
      else if (c === ',') { ligne.push(champ); champ = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && texte[i + 1] === '\n') i++;
        ligne.push(champ); lignes.push(ligne); ligne = []; champ = '';
      } else champ += c;
    }
    if (champ !== '' || ligne.length) { ligne.push(champ); lignes.push(ligne); }
    return lignes;
  }

  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  /* Le fichier ne dit pas son mois : on le retrouve avec le jour de la semaine du 1er
     (« dim. 01 ») et le nombre de jours, en prenant le mois le plus proche d'aujourd'hui. */
  function trouverMois(entetes) {
    const premier = entetes[0];
    const n = entetes.findIndex((t, k) => k > 0 && t.jour === 1);
    const nbJours = n > 0 ? n : entetes.length;
    const auj = new Date(), cands = [];
    for (let dm = -14; dm <= 14; dm++) {
      const d = new Date(auj.getFullYear(), auj.getMonth() + dm, 1);
      const fin = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      if (JOURS[d.getDay()] === premier.abr && fin === nbJours) cands.push({ d, ecart: Math.abs(dm) });
    }
    cands.sort((a, b) => a.ecart - b.ecart);
    return cands.length ? cands[0].d : null;
  }

  /* Lignes brutes de l'onglet → { mois: Date du 1er, chefs: { 'AAAA-MM-JJ': { midi, soir } } } */
  function lireTableau(lignes) {
    const iEnt = lignes.findIndex(l => (l[0] || '').trim() === 'POLE' && (l[2] || '').trim() === 'Liste des missions');
    if (iEnt < 0) throw new Error('Onglet « Tableau Rotation » introuvable : la ligne POLE / Liste des missions manque.');
    const cols = [];
    lignes[iEnt].forEach((t, c) => {
      const m = c >= 5 && String(t).trim().match(/^([a-zéû]+)\.?\s+(\d{1,2})$/i);
      if (m) cols.push({ c, abr: m[1].toLowerCase().slice(0, 3), jour: Number(m[2]) });
    });
    if (!cols.length) throw new Error('Aucune colonne de jour (« dim. 01 », « lun. 02 »…) dans la ROTA.');
    const debut = trouverMois(cols);
    if (!debut) throw new Error('Impossible de reconnaître le mois de cette ROTA.');
    let mois = 0, prec = 0;
    cols.forEach(col => { if (col.jour < prec) mois++; prec = col.jour; col.date = iso(new Date(debut.getFullYear(), debut.getMonth() + mois, col.jour)); });
    const chefs = {};
    let trouve = { midi: false, soir: false };
    lignes.slice(iEnt + 1).forEach(l => {
      const moment = MISSIONS[(l[2] || '').trim().toLowerCase()];
      if (!moment) return;
      trouve[moment] = true;
      cols.forEach(col => {
        const nom = (l[col.c] || '').trim();
        if (PAS_UN_CHEF.includes(nom)) return;
        (chefs[col.date] = chefs[col.date] || {})[moment] = nom;
      });
    });
    if (!trouve.midi && !trouve.soir) throw new Error('Ni « Chef cuisine du déjeuner » ni « Chef cuisine du dîner » dans la ROTA.');
    return { mois: debut, chefs, manque: !trouve.soir ? 'dîner' : (!trouve.midi ? 'déjeuner' : '') };
  }

  /* Texte d'un fichier : CSV de l'onglet, ou export complet avec des « ## Sheet name: ». */
  function depuisTexte(texte) {
    const marque = '## Sheet name: Tableau Rotation';
    const i = texte.indexOf(marque);
    if (i >= 0) {
      const j = texte.indexOf('## Sheet name:', i + marque.length);
      texte = texte.slice(i + marque.length, j < 0 ? undefined : j);
    }
    return lireTableau(csv(texte));
  }

  function idDepuisLien(lien) { const m = String(lien).match(/\/spreadsheets\/d\/([A-Za-z0-9_-]{25,})/); return m ? m[1] : null; }

  async function depuisLien(lien) {
    const id = idDepuisLien(lien);
    if (!id) throw new Error('Ce lien n’est pas celui d’un classeur Google Sheets.');
    const url = 'https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?tqx=out:csv&sheet=' + encodeURIComponent('Tableau Rotation');
    let r;
    try { r = await fetch(url, { credentials: 'omit' }); }
    catch (err) { const e = new Error('prive'); e.prive = true; throw e; }
    const texte = await r.text();
    if (!r.ok || /^\s*</.test(texte)) { const e = new Error('prive'); e.prive = true; throw e; }
    return lireTableau(csv(texte));
  }

  /* Range les chefs lus dans toutes les semaines concernées. Renvoie le nombre de services remplis. */
  function appliquer(P, res) {
    let n = 0;
    P.semaines(true).forEach(s => {
      for (let i = 0; i < 7; i++) {
        const d = new Date(s.debut + 'T12:00:00'); d.setDate(d.getDate() + i);
        const k = iso(d);
        if (k.slice(0, 7) !== iso(res.mois).slice(0, 7) && !res.chefs[k]) continue;
        ['midi', 'soir'].forEach(m => {
          if (!s.chefs) s.chefs = { midi: Array(7).fill(''), soir: Array(7).fill('') };
          const v = (res.chefs[k] || {})[m] || '';
          if (k.slice(0, 7) === iso(res.mois).slice(0, 7) || v) { s.chefs[m][i] = v; if (v) n++; }
        });
      }
    });
    P.sauver();
    return n;
  }

  window.Popote = window.Popote || {};
  window.Popote.rota = { csv, lireTableau, depuisTexte, depuisLien, idDepuisLien, appliquer, iso };
})();
