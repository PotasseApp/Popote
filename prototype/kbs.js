/* Popote — lecture du PDF KBS « Nombre de repas entre deux dates », dans le navigateur.
 *
 * On ne lit pas le texte dans l'ordre (il change selon l'outil) : on lit la POSITION de chaque
 * nombre sur la page. Chaque colonne de jour (« VEN.11/12 ») porte 12 nombres, de haut en bas :
 * 3 services × 4 lignes (total, végétarien, végétarien sans gluten, végétalien sans gluten).
 * L'ordre des services est vérifié avec les trois totaux du pied de page (« Nombre total de
 * déjeuners : 552 ») : si aucun ordre ne retombe pile sur les trois, l'import est REFUSÉ.
 * Mieux vaut pas de chiffres que de faux chiffres (même règle que l'ancien script Apps Script).
 *
 * VSG = végétarien sans gluten + végétalien sans gluten (doublon KBS fusionné, comme avant).
 * Rien n'est envoyé : le PDF est lu dans ce navigateur.
 */
(function () {
  const MOIS = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];
  const norme = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  /* items : [{ x, y, t }] (y vers le haut, comme dans un PDF). */
  function analyser(items) {
    const texte = items.map(i => i.t).join(' ');
    /* Colonnes de jours */
    const jours = [];
    items.forEach(i => {
      const m = norme(i.t).match(/^(lun|mar|mer|jeu|ven|sam|dim)\.?\s*(\d{1,2})\/(\d{1,2})$/);
      if (m) jours.push({ x: i.x + (i.w || 0) / 2, y: i.y, j: +m[2], m: +m[3] });
    });
    if (jours.length < 1) throw new Error('Ce PDF ne ressemble pas à l’export KBS « Nombre de repas entre deux dates » : aucune colonne de jour (« VEN.11/12 »).');
    jours.sort((a, b) => a.x - b.x);
    const yEntete = Math.min(...jours.map(j => j.y));
    /* Année : celle de la première date du titre (« entre le vendredi 11 décembre 2026 »). */
    const mt = norme(texte).match(new RegExp('(\\d{1,2}) (' + MOIS.join('|') + ') (20\\d\\d)'));
    let annee = mt ? +mt[3] : new Date().getFullYear();
    let precMois = jours[0].m;
    jours.forEach(j => { if (j.m < precMois) annee++; precMois = j.m; j.iso = iso(new Date(annee, j.m - 1, j.j)); });
    /* Totaux du pied de page */
    const totaux = {};
    const libs = [['pd', /total de petit-?dejeuners?/], ['midi', /total de dejeuners?/], ['soir', /total de diners?/]];
    items.forEach(i => {
      const t = norme(i.t);
      libs.forEach(([cle, rx]) => {
        if (!rx.test(t) || (cle === 'midi' && /petit/.test(t))) return;
        const dans = t.match(/(\d+)\s*$/);
        if (dans) { totaux[cle] = +dans[1]; return; }
        const voisin = items.filter(k => /^\d+$/.test(k.t.trim()) && Math.abs(k.y - i.y) < 4 && k.x > i.x).sort((a, b) => a.x - b.x)[0];
        if (voisin) totaux[cle] = +voisin.t;
      });
    });
    const yPied = Math.max(-1e9, ...items.filter(i => /nombre total de|^entre le/.test(norme(i.t))).map(i => i.y));
    /* Nombres du tableau, rangés dans la colonne de jour la plus proche */
    const ecart = jours.length > 1 ? (jours[jours.length - 1].x - jours[0].x) / (jours.length - 1) : 40;
    const colonnes = jours.map(() => []);
    items.forEach(i => {
      if (!/^\d+$/.test(i.t.trim()) || i.y >= yEntete || i.y <= yPied) return;
      const cx = i.x + (i.w || 0) / 2;
      let best = -1, d = Infinity;
      jours.forEach((j, k) => { const e = Math.abs(j.x - cx); if (e < d) { d = e; best = k; } });
      if (best >= 0 && d < ecart * 0.45) colonnes[best].push(i);
    });
    const valeurs = colonnes.map((c, k) => {
      if (c.length !== 12) throw new Error('Colonne ' + jours[k].iso.split('-').reverse().slice(0, 2).join('/') + ' : ' + c.length + ' nombres au lieu de 12. Format KBS inattendu, rien n’a été importé.');
      return c.sort((a, b) => b.y - a.y).map(i => +i.t);
    });
    /* Ordre des services : celui qui retombe sur les trois totaux. */
    const nb = Object.keys(totaux).length;
    if (nb < 2) throw new Error('Totaux du pied de page (« Nombre total de déjeuners : … ») introuvables : import refusé par prudence.');
    const somme = g => valeurs.reduce((s, v) => s + v[g * 4], 0);
    const ordres = [['pd', 'midi', 'soir'], ['midi', 'soir', 'pd'], ['pd', 'soir', 'midi'], ['midi', 'pd', 'soir'], ['soir', 'midi', 'pd'], ['soir', 'pd', 'midi']];
    const ordre = ordres.find(o => o.every((cle, g) => totaux[cle] == null || somme(g) === totaux[cle]));
    if (!ordre) throw new Error('Les chiffres ne retombent pas sur les totaux du pied de page (' + ['pd', 'midi', 'soir'].map(c => totaux[c]).join(' / ') + ') : rien n’a été importé.');
    const parJour = {};
    jours.forEach((j, k) => {
      const v = valeurs[k], out = {};
      ordre.forEach((cle, g) => { const b = g * 4; out[cle] = { total: v[b], vege: v[b + 1], vsg: v[b + 2] + v[b + 3] }; });
      parJour[j.iso] = out;
    });
    return { jours: parJour, debut: jours[0].iso, fin: jours[jours.length - 1].iso, totaux };
  }

  /* Lecture d'un fichier PDF avec pdf.js (chargé à la demande). */
  async function lireFichier(fichier) {
    const pdfjs = await import(new URL('prototype/lib/pdfjs/pdf.min.mjs', document.baseURI).href);
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('prototype/lib/pdfjs/pdf.worker.min.mjs', document.baseURI).href;
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await fichier.arrayBuffer()) }).promise;
    const items = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p), tc = await page.getTextContent();
      tc.items.forEach(i => { if (i.str && i.str.trim()) items.push({ x: i.transform[4], y: i.transform[5] - (p - 1) * 10000, w: i.width, t: i.str.trim() }); });
    }
    return analyser(items);
  }

  /* Range les repas lus dans les semaines de Popote qui couvrent ces dates. */
  function appliquer(P, res) {
    let n = 0;
    P.semaines(true).forEach(s => {
      for (let i = 0; i < 7; i++) {
        const d = new Date(s.debut + 'T12:00:00'); d.setDate(d.getDate() + i);
        const j = res.jours[iso(d)]; if (!j) continue;
        if (!s.repas.pd) s.repas.pd = Array(7).fill(null);
        ['pd', 'midi', 'soir'].forEach(m => { if (j[m]) { s.repas[m][i] = { total: j[m].total, vsg: j[m].vsg }; if (m !== 'pd') n++; } });
      }
    });
    P.sauver();
    return n;
  }

  window.Popote = window.Popote || {};
  window.Popote.kbs = { analyser, lireFichier, appliquer };
})();
