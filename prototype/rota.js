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
  /* Lecture tolérante : on ne dépend ni de la place des lignes, ni de celle des colonnes,
     ni des accents / majuscules / espaces des intitulés. */
  const norme = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  /* Mission → moment. « Chef cuisine du déjeuner », « Chef de cuisine midi », « CHEF CUISINE DU DINER »… ; jamais « commis ». */
  function momentDe(libelle) {
    const t = norme(libelle);
    if (!/\bchef\b/.test(t) || !/cuisin/.test(t) || /commis|petit[- ]?dej/.test(t)) return null;
    if (/dejeuner|\bmidi\b/.test(t)) return 'midi';
    if (/diner|\bsoir\b/.test(t)) return 'soir';
    return null;
  }
  const PAS_UN_CHEF = ['', 'n/a', 'na', 'a remplir', 'benevole', 'benevoles', '-', '?', 'x', 'personne', 'ferme', 'pas de repas'];
  const pasUnChef = v => PAS_UN_CHEF.includes(norme(v));
  const JOURS = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];
  /* Une case d'en-tête de jour : « dim. 01 », « Dimanche 1 », « lun 2 »… → { abr, jour } */
  function jourDe(t) {
    const m = norme(t).match(/^(dim|lun|mar|mer|jeu|ven|sam)[a-z]*\.?\s*(\d{1,2})$/);
    return m ? { abr: m[1], jour: Number(m[2]) } : null;
  }
  const MOIS_NOMS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];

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

  /* Mois de la ROTA : d'abord un titre du type « ROTA MENSUELLE NOVEMBRE 2026 » s'il y en a un,
     sinon le jour de la semaine du 1er et le nombre de jours, en prenant le mois le plus proche d'aujourd'hui. */
  function trouverMois(entetes, lignes, titre) {
    const textes = [titre || ''].concat(lignes.slice(0, 6).map(l => l.join(' ')));
    for (const t of textes) {
      const m = norme(t).match(new RegExp('(' + MOIS_NOMS.join('|') + ')\\s+(20\\d\\d)'));
      if (m) {
        const d = new Date(Number(m[2]), MOIS_NOMS.indexOf(m[1]), 1);
        if (JOURS[d.getDay()] === entetes[0].abr) return d;
      }
    }
    const n = entetes.findIndex((t, k) => k > 0 && t.jour === 1);
    const nbJours = n > 0 ? n : entetes.length;
    const auj = new Date(), cands = [];
    for (let dm = -14; dm <= 14; dm++) {
      const d = new Date(auj.getFullYear(), auj.getMonth() + dm, 1);
      const fin = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      if (JOURS[d.getDay()] === entetes[0].abr && entetes[0].jour === 1 && fin === nbJours) cands.push({ d, ecart: Math.abs(dm) });
    }
    cands.sort((a, b) => a.ecart - b.ecart);
    return cands.length ? cands[0].d : null;
  }

  /* Lignes brutes → { mois, chefs: { 'AAAA-MM-JJ': { midi, soir } }, alertes: [] }.
     La ligne d'en-tête est celle qui a le plus de cases « jour » ; les lignes de mission sont
     trouvées par leur intitulé, dans n'importe quelle colonne et dans n'importe quel ordre. */
  function lireTableau(lignes, titre) {
    let iEnt = -1, cols = [];
    lignes.forEach((l, i) => {
      const c = []; l.forEach((t, k) => { const j = jourDe(t); if (j) c.push(Object.assign({ c: k }, j)); });
      if (c.length > cols.length && c.length >= 3) { iEnt = i; cols = c; }
    });
    if (iEnt < 0) throw new Error('Aucune ligne de jours (« dim. 01 », « lun. 02 »…) dans ce fichier : est-ce bien l’onglet « Tableau Rotation » ?');
    const debut = trouverMois(cols, lignes, titre);
    if (!debut) throw new Error('Impossible de reconnaître le mois de cette ROTA (la première colonne de jour doit être le 1er du mois).');
    let mois = 0, prec = 0;
    cols.forEach(col => { if (col.jour < prec) mois++; prec = col.jour; col.date = iso(new Date(debut.getFullYear(), debut.getMonth() + mois, col.jour)); });
    const colsJour = new Set(cols.map(c => c.c));
    const chefs = {}, alertes = [], vus = { midi: 0, soir: 0 };
    lignes.forEach((l, i) => {
      if (i === iEnt) return;
      let moment = null;
      for (let k = 0; k < l.length && !moment; k++) if (!colsJour.has(k)) moment = momentDe(l[k]);
      if (!moment) return;
      vus[moment]++;
      cols.forEach(col => {
        const nom = String(l[col.c] || '').trim();
        if (pasUnChef(nom)) return;
        const j = (chefs[col.date] = chefs[col.date] || {});
        if (j[moment] && j[moment] !== nom) { alertes.push(col.date + ' ' + moment + ' : deux noms (« ' + j[moment] + ' » et « ' + nom + ' »), le premier est gardé.'); return; }
        j[moment] = nom;
      });
    });
    if (!vus.midi && !vus.soir) throw new Error('Ni chef du déjeuner ni chef du dîner trouvés dans la ROTA (lignes « Chef cuisine du déjeuner / du dîner »).');
    if (!vus.soir) alertes.unshift('Aucune ligne « Chef cuisine du dîner » trouvée.');
    if (!vus.midi) alertes.unshift('Aucune ligne « Chef cuisine du déjeuner » trouvée.');
    if (vus.midi > 1 || vus.soir > 1) alertes.unshift('Plusieurs lignes de chef pour un même service : elles ont été fusionnées.');
    return { mois: debut, chefs, alertes, manque: !vus.soir ? 'dîner' : (!vus.midi ? 'déjeuner' : '') };
  }

  /* Texte d'un fichier : CSV de l'onglet, ou export complet avec des « ## Sheet name: ». */
  function depuisTexte(texte, nomFichier) {
    const marque = '## Sheet name: Tableau Rotation';
    const i = texte.indexOf(marque);
    if (i >= 0) {
      const j = texte.indexOf('## Sheet name:', i + marque.length);
      texte = texte.slice(i + marque.length, j < 0 ? undefined : j);
    }
    return lireTableau(csv(texte), nomFichier);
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
