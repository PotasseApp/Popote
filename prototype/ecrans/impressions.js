/* Popote — Impressions (étape 8).
 *   #/impressions              choix de ce qu'on imprime + vignette de la page
 *   #/impressions/apercu       toutes les pages en A4, prêtes pour « Imprimer / Enregistrer en PDF »
 *   #/impressions/fiche/<slug> une seule fiche (depuis la fiche recette)
 * Les quantités se calculent sur la semaine travaillée : quantité par personne × couverts du service
 * (lignes T sur tous, S sur les végétariens = total − VSG, G sur les VSG). Couverts absents = « inconnu ».
 */
(function () {
  'use strict';
  const slug = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const MOMENTS = [['midi', 'déjeuner'], ['soir', 'dîner']];
  const nb = (v, d) => Number(v).toLocaleString('fr-FR', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const auj = () => new Date().toLocaleDateString('fr-FR', { weekday: 'short', day: '2-digit', month: '2-digit' });

  /* ---------- calculs ---------- */
  function parPersonne(q, u) {
    if ((u === 'gousse' || u === 'pièce') && q < 1) return `1 ${u} / ${Math.round(1 / q)} pers.`;
    return nb(q, 2) + ' ' + (u === 'pièce' && q > 1 ? 'pièces' : u === 'gousse' && q > 1 ? 'gousses' : u);
  }
  function quantite(q, u, n) {
    if (n == null) return null;
    if (n === 0) return '—';
    const t = q * n;
    if (u === 'g') return t >= 1000 ? nb(t / 1000, 2) + ' kg' : nb(Math.round(t), 0) + ' g';
    if (u === 'ml') return t >= 1000 ? nb(t / 1000, 2) + ' L' : nb(Math.round(t), 0) + ' ml';
    const k = Math.ceil(t - 1e-9);
    return k + ' ' + (k > 1 ? u + 's' : u);
  }
  function allergenesDe(f, version) {
    const set = new Set();
    f.ing.forEach(l => { if (l[4] && (l[3] === 'T' || l[3] === version)) l[4].split(',').forEach(a => set.add(a.trim())); });
    const ordre = Popote.D.allergenes || [];
    return [...set].sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b));
  }

  /* Toutes les recettes du menu de la semaine : une fiche par recette et par service. */
  function fichesSemaine(sem, P) {
    const longs = P.joursLongs(sem), out = [];
    for (let i = 0; i < 7; i++) MOMENTS.forEach(([m, lib]) => {
      const x = sem.menu[m][i]; if (!x) return;
      const l = [['entrée', x[0]], ['plat', x[1]]];
      l.forEach(([role, nom]) => { if (nom) out.push({ nom, m, i, role, service: `${longs[i]} · ${lib}`, cle: `${sem.num}-${i}-${m}-${role}` }); });
    });
    return out;
  }
  function selection(e, sem, P) {
    const toutes = fichesSemaine(sem, P);
    if (e.mode === 'jour') return toutes.filter(f => f.i === e.jour);
    if (e.mode === 'choisir') return toutes.filter(f => e.choisies[f.cle]);
    return toutes;
  }

  /* ---------- pages A4 ---------- */
  const STYLE = `<style>
    @page{size:A4 portrait;margin:0}
    .feuille{width:210mm;height:297mm;box-sizing:border-box;padding:11mm 13mm;background:var(--carte);color:#2B1D17;font-size:10.5pt;line-height:1.3;display:flex;flex-direction:column;gap:3.2mm;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.14);-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .feuille .vertical{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap}
    .feuille.paysage{width:297mm;height:210mm;padding:10mm 12mm}
    .feuille h1{font-family:var(--titre);font-size:24pt;line-height:1.05;margin:0}
    .feuille .tb{border-collapse:collapse;width:100%}
    .feuille .tb th,.feuille .tb td{border-bottom:.3mm solid #D9CBBE;padding:1.1mm 2mm;text-align:left;vertical-align:top}
    .feuille .tb thead th{border-bottom:.6mm solid #2B1D17;font-size:8.5pt;text-transform:uppercase;letter-spacing:.03em}
    .feuille .nb{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
    .feuille .pastille{border:.4mm solid #2B1D17;border-radius:1mm;padding:.3mm 1.6mm;font-weight:700;font-size:9pt}
    .feuille .alerte{background:#FCEDEB;color:#B42318;border:.4mm solid #B42318;border-radius:1.5mm;padding:1.6mm 3mm;font-weight:700;font-size:9.5pt}
    .feuille .inconnu{color:#B42318;font-weight:700}
    .pages{display:flex;flex-direction:column;align-items:center;gap:18px}
    @media print{
      .ecran{padding:0!important;gap:0!important;max-width:none!important}
      .pages{gap:0;display:block}
      .pages .defile{overflow:visible}
      .feuille{box-shadow:none;break-after:page;page-break-after:always}
      .pages>.defile:last-child .feuille{break-after:auto;page-break-after:auto}
      .toast{display:none}
    }
  </style>`;

  function pageFiche(x, sem, P, hygiene) {
    const h = P.h, f = P.fiche(x.nom);
    const c = x.m ? P.couverts(sem, x.m, x.i) : null;
    const chef = x.m ? sem.chefs[x.m][x.i] : '';
    const nStd = c ? c.std : null, nVsg = c ? c.vsg : null;
    const tousAll = f ? [...new Set(allergenesDe(f, 'S').concat(allergenesDe(f, 'G')))].sort((p, q) => (P.D.allergenes || []).indexOf(p) - (P.D.allergenes || []).indexOf(q)) : [];
    const tete = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:5mm;padding-bottom:3mm;border-bottom:1mm solid #2B1D17">
        <div style="display:flex;flex-direction:column;gap:1mm;min-width:0">
          <span style="font-size:9.5pt;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#7E3424">${h(x.service || 'Hors menu')}${x.role ? ' · ' + h(x.role) : ''}</span>
          <h1>${h(x.nom)}</h1>
          ${f ? `<div style="display:flex;flex-wrap:wrap;gap:1.5mm 2mm;align-items:center"><b>Allergènes :</b>${tousAll.length ? tousAll.map(a => `<span class="pastille">${h(a)}</span>`).join('') : '<span>aucun</span>'}</div>` : ''}
        </div>
        <div style="border:.8mm solid #2B1D17;border-radius:2mm;padding:2mm 3mm;display:grid;grid-template-columns:auto auto;align-items:center;column-gap:3mm;flex:none">
          ${c ? `<span style="grid-row:span 3;font-family:var(--titre);font-weight:700;font-size:32pt;line-height:1">${c.total}</span>
            <span style="font-size:12pt;font-weight:700">couverts</span>
            <span style="font-size:12pt;font-weight:700">${nStd == null ? '<span class="inconnu">VSG inconnu</span>' : `${nStd} std · ${nVsg} VSG`}</span>`
            : `<span style="grid-row:span 3;font-family:var(--titre);font-weight:700;font-size:20pt" class="inconnu">?</span><span style="font-size:11pt;font-weight:700" class="inconnu">couverts inconnus</span><span style="font-size:8.5pt">à saisir dans Repas et chefs</span>`}
          <span style="font-size:12pt;font-weight:700">Chef : ${chef ? h(chef) : (x.m ? '<span class="inconnu">manquant</span>' : '—')}</span>
        </div>
      </div>`;
    if (!f) return `<article class="feuille">${tete}<div class="alerte">Fiche absente de la bibliothèque : pas d'ingrédients ni d'allergènes à imprimer.</div></article>`;

    /* Salade et œufs : une seule fois par service, sur la fiche du plat. */
    const acc = x.m && x.role && x.role.toLowerCase() === 'plat' ? P.accompagnements(sem, x.m, x.i) : {};
    const oeufs = acc.oeufs !== undefined ? `<div style="border:.6mm solid #7E3424;border-radius:2mm;padding:2mm 3.5mm"><b style="color:#7E3424">Pour le petit-déjeuner de demain :</b> ${acc.oeufs == null ? '<span class="inconnu">œufs durs : végétariens inconnus</span>' : `<b>${acc.oeufs}</b> œufs durs`}</div>` : '';
    const sansVsg = f.ing.some(l => l[3] === 'S') && !f.ing.some(l => l[3] === 'G');
    const cell = (v, gras) => v == null ? '<td class="nb"><span class="inconnu">inconnu</span></td>' : `<td class="nb" style="${gras && v !== '—' ? 'font-weight:700' : 'color:#7A6A62'}">${h(v)}</td>`;
    const lignes = f.ing.map(l => {
      const [nom, q, u, base] = l;
      const std = base === 'G' ? '—' : quantite(q, u, nStd);
      const vsg = base === 'S' ? '—' : quantite(q, u, nVsg);
      return `<tr><th scope="row" style="font-weight:600">${h(nom)}${base === 'G' ? ' <span style="font-size:8pt;color:#7E3424;font-weight:700">VSG</span>' : ''}</th><td class="nb">${h(parPersonne(q, u))}</td>${cell(std, base !== 'G')}${cell(vsg, base !== 'S')}</tr>`;
    }).join('');

    return `<article class="feuille" aria-label="Fiche ${h(x.nom)}">
      ${tete}
      ${f.valide ? '' : '<div class="alerte">Recette en brouillon : allergènes ou quantités pas encore vérifiés par le responsable recettes.</div>'}
      ${sansVsg ? '<div class="alerte">Aucune ligne VSG dans cette recette : prévoir à part la version VSG pour les végétaliens sans gluten.</div>' : ''}
${oeufs}
      <table class="tb" style="font-size:12pt">
        <thead><tr><th scope="col" style="width:46%;font-size:10pt">Ingrédient</th><th scope="col" class="nb" style="width:18%;font-size:10pt">Par personne</th>
          <th scope="col" class="nb" style="width:18%;font-size:10pt">Standard (${nStd == null ? '?' : nStd})</th><th scope="col" class="nb" style="width:18%;font-size:10pt">VSG (${nVsg == null ? '?' : nVsg})</th></tr></thead>
        <tbody>${lignes}</tbody>
      </table>
      ${acc.salade !== undefined ? `<div style="border:.5mm solid #2B1D17;border-radius:2mm;padding:2mm 3.5mm"><b>Accompagnement :</b> ${acc.salade == null ? '<span class="inconnu">salades vertes : couverts inconnus</span>' : `<b>${acc.salade}</b> salade${acc.salade > 1 ? 's' : ''} verte${acc.salade > 1 ? 's' : ''}`} <span style="color:#7A6A62">(1 pour 12 personnes)</span></div>` : ''}
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:6mm;row-gap:1.5mm">
        ${f.phases.map((p, i) => `<span><b>${i + 1}.</b> ${h(p)}</span>`).join('')}
      </div>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:2.5mm">
        <div style="border:.5mm solid #2B1D17;border-radius:2mm;padding:2mm 3.5mm;min-height:26mm;display:flex;flex-direction:column;gap:5mm;background:repeating-linear-gradient(#fff 0 6.5mm,#CFC3B8 6.5mm 6.8mm)"><b style="background:#fff;align-self:flex-start;padding-right:2mm">Retour cuisinier :</b></div>
        ${hygiene ? `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:2mm 4mm;border-top:.6mm solid #2B1D17;padding-top:2mm">
          <span>Plat témoin ☐</span><span>T° à cœur : ___ °C</span><span>Sortie four : ___ h ___</span><span>Refroid. : ______</span><span>Initiales : ____</span></div>` : ''}
      </div>
    </article>`;
  }

  /* Menu affiché : A4 paysage, jours en colonnes, déjeuner et dîner en lignes. */
  function pageMenu(sem, P) {
    const h = P.h, jours = P.joursLongs(sem);
    const cellule = x => !x ? '<span class="inconnu">à compléter</span>'
      : `<span style="font-size:12pt">${h(x[0] || '…')}</span><br><br><b style="font-size:13.5pt">${h(x[1] || '…')}</b>`;
    return `<article class="feuille paysage" aria-label="Menu de la semaine">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:2mm;border-bottom:1mm solid #2B1D17;padding-bottom:3mm">
        <h1>Menu de la semaine</h1><span style="font-size:12pt;font-weight:600">${h(sem.num)} · du ${h(jours[0])} au ${h(jours[6])}</span>
      </div>
      <table class="tb" style="table-layout:fixed;font-size:11pt">
        <thead><tr><th style="width:24mm"></th>${jours.map(j => `<th style="font-family:var(--titre);font-size:12pt;text-transform:none;letter-spacing:0">${h(j)}</th>`).join('')}</tr></thead>
        <tbody>${[['midi', 'Déjeuner'], ['soir', 'Dîner']].map(([m, lib]) => `<tr style="height:58mm"><th scope="row" style="font-family:var(--titre);font-size:12pt">${lib}</th>${sem.menu[m].map(x => `<td>${cellule(x)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p style="margin:auto 0 0;font-size:10pt">Cuisine 100 % végétarienne. À chaque service : une version végétalienne sans gluten (VSG). Allergènes : voir le tableau affiché ou demander en cuisine.</p>
    </article>`;
  }

  /* Tableau des allergènes, sur le modèle du fichier semaine : une ligne par plat, groupées par jour,
     croix si l'allergène est présent (version standard ou VSG), vinaigrette en fin de tableau. */
  const VINAIGRETTE = ['Moutarde', 'Sulfites'];
  function pagesAllergenes(sem, P) {
    const h = P.h, A = P.D.allergenes || [];
    const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    const dateLongue = i => { const d = new Date(sem.debut + 'T12:00:00'); d.setDate(d.getDate() + i); return JOURS[d.getDay()].toLowerCase() + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()]; };
    const nomJour = i => { const d = new Date(sem.debut + 'T12:00:00'); d.setDate(d.getDate() + i); return JOURS[d.getDay()]; };
    const lignes = [];
    for (let i = 0; i < 7; i++) {
      const plats = [];
      ['midi', 'soir'].forEach(m => (sem.menu[m][i] || []).forEach(n => { if (n) plats.push(n); }));
      plats.forEach((nom, k) => {
        const f = P.fiche(nom);
        const pres = f ? new Set(allergenesDe(f, 'S').concat(allergenesDe(f, 'G'))) : null;
        lignes.push({ jour: k === 0 ? nomJour(i) : '', premier: k === 0, nom, pres, nonValide: f && !f.valide });
      });
    }
    lignes.push({ jour: '', premier: true, nom: 'Vinaigrette', pres: new Set(VINAIGRETTE) });
    const fin = new Date(sem.debut + 'T12:00:00'); fin.setDate(fin.getDate() + 6);
    const PAR_PAGE = 30, pages = [];
    for (let k = 0; k < lignes.length; k += PAR_PAGE) pages.push(lignes.slice(k, k + PAR_PAGE));
    return pages.map((bloc, n) => `<article class="feuille paysage" aria-label="Tableau des allergènes" style="padding:8mm 10mm;gap:2mm">
      <div style="text-align:center;display:flex;flex-direction:column;gap:.6mm">
        <h1 style="font-size:15pt;line-height:1.15">Tableau* d'information sur la présence d'allergènes (INCO)<br><span style="font-size:12pt">à destination des personnes ayant des allergies ou des intolérances alimentaires</span></h1>
        <span style="font-size:9pt;font-style:italic">Selon le Règlement UE N°1169/2011</span>
        <span style="font-size:11pt;font-weight:700">Menus du ${h(dateLongue(0))} au ${h(dateLongue(6))} ${fin.getFullYear()}${pages.length > 1 ? ` · page ${n + 1}/${pages.length}` : ''}</span>
      </div>
      <table style="border-collapse:collapse;width:100%;table-layout:fixed;font-size:8pt">
        <thead>
          <tr><th rowspan="2" style="width:20mm;border:.3mm solid #2B1D17"></th><th rowspan="2" style="width:72mm;border:.3mm solid #2B1D17;text-align:left;padding:1mm 2mm;vertical-align:bottom">Produits et Plats du menu du jour</th>
            <th colspan="${A.length}" style="border:.3mm solid #2B1D17;padding:1mm;background:#9F4431;color:#fff">Liste des 14 allergènes à déclaration obligatoire</th></tr>
          <tr>${A.map(a => `<th style="border:.3mm solid #2B1D17;font-size:6.4pt;line-height:1.1;padding:1mm .3mm;text-align:center;overflow-wrap:anywhere;vertical-align:middle;background:#F7F1E8">${h(a)}</th>`).join('')}</tr>
        </thead>
        <tbody>${bloc.map(x => `<tr style="${x.premier ? 'border-top:.6mm solid #2B1D17' : ''}">
          <th scope="row" style="border-left:.3mm solid #2B1D17;border-right:.3mm solid #2B1D17;text-align:left;padding:.35mm 1.5mm;font-weight:700">${h(x.jour)}</th>
          <td style="border:.3mm solid #B9A99C;padding:.35mm 2mm;${x.nom === 'Vinaigrette' ? 'font-style:italic;' : ''}">${h(x.nom)}${x.nonValide ? ' <span class="inconnu">(à vérifier)</span>' : ''}${!x.pres ? ' <span class="inconnu">(fiche absente)</span>' : ''}</td>
          ${A.map(a => `<td style="border:.3mm solid #B9A99C;text-align:center;font-weight:700;font-size:9pt">${x.pres && x.pres.has(a) ? 'X' : ''}</td>`).join('')}
        </tr>`).join('')}</tbody>
      </table>
      <div style="margin-top:auto;display:flex;flex-direction:column;gap:1mm;font-size:7.8pt;line-height:1.25">
        <span>* Tableau réalisé à partir des matières premières intentionnellement mises en œuvre dans nos recettes. Des allergènes majeurs étant manipulés dans l'établissement, nous ne pouvons pas garantir l'absence de traces dans l'ensemble de nos préparations.</span>
        <span style="font-weight:700">En cas d'allergie ou d'intolérance avérée à l'un ou l'autre des produits indiqués ci-dessus, n'hésitez pas à vous rapprocher des Responsables de la Restauration pour toute question.</span>
      </div>
    </article>`);
  }

  /* Liste ordonnée des pages à imprimer. */
  function pages(e, sem, P) {
    const out = [];
    if (e.cases.menu) out.push({ titre: 'Menu affiché', html: pageMenu(sem, P), paysage: true });
    if (e.cases.allergenes) pagesAllergenes(sem, P).forEach((html, k, t) => out.push({ titre: 'Allergènes' + (t.length > 1 ? ` ${k + 1}/${t.length}` : ''), html, paysage: true }));
    if (e.cases.fiches) selection(e, sem, P).forEach(x => out.push({ titre: `${x.nom} · ${x.service}`, html: pageFiche(x, sem, P, e.cases.hygiene) }));
    return out;
  }

  const vignette = (p, largeur) => {
    const s = largeur / (p.paysage ? 1123 : 794);
    return `<div style="width:${largeur}px;height:${Math.round((p.paysage ? 794 : 1123) * s)}px;overflow:hidden;border:1px solid var(--trait-fort);background:#fff">
      <div style="transform:scale(${s});transform-origin:0 0;width:${p.paysage ? 1123 : 794}px;pointer-events:none">${p.html}</div></div>`;
  };

  const ligneCase = (cle, coche, titre, detail) => `<label style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--trait)">
      <input type="checkbox" data-change="cocher" data-cle="${cle}"${coche ? ' checked' : ''} style="margin-top:3px"><span style="display:flex;flex-direction:column"><b>${titre}</b><span style="font-size:13px;color:var(--gris)">${detail}</span></span></label>`;
  const pastille = (on, action, lib, extra) => `<button type="button" data-action="${action}" ${extra || ''} aria-pressed="${on}" style="border:1.5px solid ${on ? 'var(--safran-fonce)' : 'var(--trait-fort)'};background:${on ? 'var(--safran)' : 'var(--carte)'};color:var(--encre);border-radius:999px;padding:7px 14px;font-weight:${on ? 600 : 400};cursor:pointer">${lib}</button>`;

  function vueApercu(e, P, liste, retour) {
    const sem = P.semaine();
    const sansCouverts = liste.length && liste.some(p => /couverts inconnus/.test(p.html));
    return `${STYLE}
      <div class="tete pas-imprimer" style="align-items:center">
        <div style="display:flex;flex-direction:column;gap:2px">
          <a href="${retour}" style="font-size:13px;color:var(--gris)">← Retour</a>
          <h1>Aperçu · ${liste.length} page${liste.length > 1 ? 's' : ''}</h1>
          <span class="muet">Semaine ${P.h(sem.num)} · ${P.h(sem.dates)} — menu et allergènes en paysage, fiches en portrait.</span>
        </div>
        <div class="actions">
          <label style="display:flex;gap:8px;align-items:center;font-size:13px"><input type="checkbox" data-change="cocher" data-cle="hygiene"${e.cases.hygiene ? ' checked' : ''}> Ligne hygiène</label>
          <button type="button" class="btn btn-accent" style="padding:12px 18px" data-action="telecharger"${liste.length ? '' : ' disabled'}>Télécharger le PDF</button>
        </div>
      </div>
      ${sansCouverts ? '<div class="carte pas-imprimer" style="background:var(--rouge-fond);color:var(--rouge);font-weight:600">Certains services n’ont pas de nombre de repas : leurs quantités sont marquées « inconnu ». <a href="#/repas" style="color:inherit">Saisir les repas</a></div>' : ''}
      ${liste.length ? `<div class="pages">${liste.map(p => `<div class="defile" style="max-width:100%">${p.html}</div>`).join('')}</div>` : '<div class="carte muet">Rien à imprimer : choisis au moins un document.</div>'}`;
  }

  /* PDF fabriqué dans le navigateur (html2canvas + jsPDF, prototype/lib, chargés au premier usage).
     Chaque page garde son orientation : menu et allergènes en paysage, fiches en portrait. */
  const chargerScript = src => new Promise((ok, ko) => {
    if (document.querySelector(`script[src="${src}"]`)) return ok();
    const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error('chargement ' + src)); document.head.appendChild(s);
  });
  async function telechargerPDF(liste, nomFichier) {
    await chargerScript('prototype/lib/html2canvas.min.js');
    await chargerScript('prototype/lib/jspdf.umd.min.js');
    const zone = document.createElement('div');
    zone.setAttribute('aria-hidden', 'true');
    zone.style.cssText = 'position: fixed; left: -12000px; top: 0; width: 1123px; background: #fff';
    zone.innerHTML = STYLE + liste.map(p => `<div>${p.html}</div>`).join('');
    document.body.appendChild(zone);
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const feuilles = [...zone.querySelectorAll('.feuille')];
      let pdf = null;
      for (const f of feuilles) {
        const paysage = f.classList.contains('paysage');
        f.style.boxShadow = 'none';
        const toile = await window.html2canvas(f, { scale: 2, backgroundColor: '#ffffff', logging: false });
        const o = paysage ? 'landscape' : 'portrait';
        if (!pdf) pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: o }); else pdf.addPage('a4', o);
        pdf.addImage(toile.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, paysage ? 297 : 210, paysage ? 210 : 297);
      }
      pdf.save(nomFichier);
      return feuilles.length;
    } finally { zone.remove(); }
  }

  /* Pour les autres écrans (ex. « Valider et imprimer » du Menu). */
  Popote.imprimables = { STYLE, pageMenu, pagesAllergenes, pageFiche, fichesSemaine, telechargerPDF, allergenesDe };

  Popote.ecran('impressions', {
    titre: 'Impressions',
    nav: 'menu',
    etat: () => ({ cases: { menu: true, allergenes: true, fiches: true, hygiene: true }, mode: 'toutes', jour: 0, choisies: {}, page: 0 }),
    rendu(e, P, param) {
      const sem = P.semaine();
      if (param === 'apercu') return vueApercu(e, P, pages(e, sem, P), '#/menu');
      if (param && param.startsWith('fiche')) {
        const s = param.split('/')[1] || slug(Object.keys(window.POPOTE_FICHES || {})[0] || '');
        const x = fichesSemaine(sem, P).find(f => slug(f.nom) === s)
          || { nom: Object.keys(window.POPOTE_FICHES || {}).find(n => slug(n) === s) || s, service: '', role: '' };
        return vueApercu(e, P, [{ html: pageFiche(x, sem, P, e.cases.hygiene) }], '#/recette/' + s);
      }

      const toutes = fichesSemaine(sem, P);
      const liste = pages(e, sem, P);
      if (e.page >= liste.length) e.page = Math.max(0, liste.length - 1);
      const courante = liste[e.page];

      const sousChoix = !e.cases.fiches ? '' : e.mode === 'jour'
        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;padding-left:30px" role="group" aria-label="Jour à imprimer">${P.jours(sem).map((j, i) => pastille(i === e.jour, 'jour', P.h(j), `data-i="${i}"`)).join('')}</div>`
        : e.mode === 'choisir'
          ? `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 16px;padding-left:30px;max-height:260px;overflow:auto">${toutes.map(f => `<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px"><input type="checkbox" data-change="choisir" data-cle="${P.h(f.cle)}"${e.choisies[f.cle] ? ' checked' : ''}><span><b>${P.h(f.nom)}</b><br><span class="muet">${P.h(f.service)} · ${P.h(f.role)}</span></span></label>`).join('')}</div>`
          : '';

      return `
      <div class="tete" style="align-items:center">
        <h1>Impressions · semaine ${P.h(sem.num)}</h1>
        <a class="btn btn-accent" style="padding:12px 18px" href="#/impressions/apercu">Aperçu et PDF (${liste.length} page${liste.length > 1 ? 's' : ''})</a>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start">
        <section class="carte" style="flex:999 1 520px;min-width:0;padding:20px;display:flex;flex-direction:column;gap:14px">
          <h2>Que veux-tu imprimer ?</h2>
          ${ligneCase('menu', e.cases.menu, 'Menu affiché', '1 page A4 paysage, pour la salle')}
          ${ligneCase('allergenes', e.cases.allergenes, 'Tableau des allergènes', 'A4 paysage : chaque recette servie × 14 allergènes, version standard (S) et VSG (V)')}
          <div style="display:flex;flex-direction:column;gap:8px;padding:10px 0">
            <label style="display:flex;gap:12px;align-items:flex-start"><input type="checkbox" data-change="cocher" data-cle="fiches"${e.cases.fiches ? ' checked' : ''} style="margin-top:3px"><span style="display:flex;flex-direction:column"><b>Fiches cuisine</b><span style="font-size:13px;color:var(--gris)">une recette par page, quantités calculées sur les couverts du service</span></span></label>
            ${e.cases.fiches ? `<div role="group" aria-label="Quelles fiches" style="display:flex;flex-wrap:wrap;gap:8px;padding-left:30px">
              ${pastille(e.mode === 'toutes', 'mode', `Toutes (${toutes.length})`, 'data-m="toutes"')}
              ${pastille(e.mode === 'jour', 'mode', 'Par jour', 'data-m="jour"')}
              ${pastille(e.mode === 'choisir', 'mode', 'Choisir les recettes', 'data-m="choisir"')}
            </div>
            ${sousChoix}
            <label style="display:flex;gap:10px;align-items:center;padding-left:30px;font-size:13px"><input type="checkbox" data-change="cocher" data-cle="hygiene"${e.cases.hygiene ? ' checked' : ''}>Ajouter la ligne hygiène (plat témoin, T°, refroidissement, initiales)</label>` : ''}
          </div>
        </section>

        <section style="flex:1 1 320px;min-width:0;display:flex;flex-direction:column;gap:10px">
          <h2>Page ${liste.length ? e.page + 1 : 0} / ${liste.length}${courante ? ' · ' + P.h(courante.titre) : ''}</h2>
          ${courante ? STYLE + vignette(courante, 320) : '<div class="carte muet" style="max-width:320px">Rien à imprimer.</div>'}
          <div class="actions">
            <button type="button" class="btn" data-action="page" data-d="-1"${e.page === 0 ? ' disabled' : ''}>← Précédente</button>
            <button type="button" class="btn" data-action="page" data-d="1"${e.page >= liste.length - 1 ? ' disabled' : ''}>Suivante →</button>
          </div>
        </section>
      </div>

      <section style="background:var(--ardoise);color:#EDE3D8;border-radius:8px;padding:20px;display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center">
        <div style="flex:999 1 420px;min-width:0;display:flex;flex-direction:column;gap:4px">
          <h2 style="color:#fff">Dossier de secours</h2>
          <span>Généré automatiquement à chaque validation du menu et enregistré sur le Drive : menu, tableau des allergènes, fiches des 14 services, en un seul PDF. Si Popote tombe, la semaine se tient avec ce dossier.</span>
          <span style="font-size:13px;color:#D9CBBE">Dans ce prototype : l'aperçu ci-dessus produit le même PDF (tout coché, « Toutes »).</span>
        </div>
      </section>`;
    },
    actions: {
      cocher(e, d, el) { e.cases[d.cle] = el.checked; e.page = 0; },
      mode(e, d) { e.mode = d.m; e.page = 0; },
      jour(e, d) { e.jour = +d.i; e.page = 0; },
      choisir(e, d, el) { if (el.checked) e.choisies[d.cle] = true; else delete e.choisies[d.cle]; e.page = 0; },
      page(e, d) { e.page = Math.max(0, e.page + Number(d.d)); },
      telecharger(e, d, el, ev, P) {
        const sem = P.semaine(), param = location.hash.split('/').slice(2).join('/');
        const liste = param.startsWith('fiche') ? [...document.querySelectorAll('.pages .feuille')].map(f => ({ html: f.outerHTML })) : pages(e, sem, P);
        P.message('Préparation du PDF…');
        telechargerPDF(liste, 'Impressions ' + sem.num.replace('/', '-') + '.pdf')
          .then(n => P.message('PDF téléchargé (' + n + ' page' + (n > 1 ? 's' : '') + ').'))
          .catch(err => { console.error(err); P.message('Le PDF n’a pas pu être fabriqué : essaie Ctrl+P puis « Enregistrer au format PDF ».'); });
        return false;
      }
    }
  });
})();
