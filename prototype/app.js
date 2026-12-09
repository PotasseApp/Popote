/* Popote — socle du prototype : navigation, état, rendu, événements.
 *
 * Chaque écran s'enregistre ainsi (fichier prototype/ecrans/<id>.js) :
 *
 *   Popote.ecran('menu', {
 *     titre: 'Menu',                        // titre de l'onglet du navigateur
 *     nav: 'menu',                          // entrée du menu latéral à surligner (défaut : id)
 *     formes: [['grille', 'Grille'], ['liste', 'Liste']],   // facultatif : choix « Affichage »
 *     sansNav: false,                       // true = écran plein (appli téléphone)
 *     etat: () => ({ ... }),                // état initial propre à l'écran
 *     rendu: (e, P, param) => '<html>',     // e = état de l'écran, P = Popote, param = suite de l'adresse
 *     actions: { nom(e, data, el, ev, P) { ...; } }   // déclenchées par data-action="nom"
 *   });
 *
 * Dans le HTML rendu :
 *   data-action="nom"            → clic (ou envoi de formulaire)
 *   data-change="nom"            → changement d'un champ (input/select)
 *   data-x="…" (n'importe quel data-*) → transmis dans `data` à l'action
 *   href="#/recette/lasagnes"    → navigation
 * Après chaque action l'écran est redessiné (sauf si l'action renvoie false).
 * Toujours échapper le texte variable avec P.h(…).
 */
(function () {
  'use strict';
  const CLE = 'popote-demo-v3'; /* v3 : vraies recettes (09/12/2026) */
  const ecrans = {};
  let etat = null;

  /* ---------- semaines (vendredi → jeudi) ---------- */
  const JC = ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'];
  const JL = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  const MC = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const jourN = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d; };
  const isoDe = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const vide7 = v => Array.from({ length: 7 }, () => (typeof v === 'function' ? v() : v));
  const copie = o => JSON.parse(JSON.stringify(o));

  function datesTexte(debut) {
    const a = jourN(debut, 0), b = jourN(debut, 6);
    return a.getMonth() === b.getMonth() ? `${a.getDate()} → ${b.getDate()} ${MC[b.getMonth()]}` : `${a.getDate()} ${MC[a.getMonth()]} → ${b.getDate()} ${MC[b.getMonth()]}`;
  }
  function nouvelleSemaine(num, debut) {
    return { num, debut, cree: false, etat: 'vide', fait: 0, themes: vide7(''), menu: { midi: vide7(null), soir: vide7(null) },
      chefs: { midi: vide7(''), soir: vide7('') }, repas: { pd: vide7(null), midi: vide7(null), soir: vide7(null) } };
  }
  /* Nombres de repas fictifs, stables d'une ouverture à l'autre. */
  function repasFictifs(graine, nbJours) {
    return ['pd', 'midi', 'soir'].reduce((o, m, k) => {
      o[m] = vide7(null).map((x, i) => i < nbJours ? { total: 42 + ((graine + i * 7 + k * 5) % 17), vsg: 5 + ((graine + i + k) % 3) } : null);
      return o;
    }, {});
  }
  function semainesInitiales() {
    const D = window.POPOTE_DONNEES || {};
    const menu = D.menu || { midi: vide7(null), soir: vide7(null) };
    const decale = (t, n) => t.slice(n).concat(t.slice(0, n));
    const s50 = nouvelleSemaine('50/26', '2026-12-11'), s51 = nouvelleSemaine('51/26', '2026-12-18'),
      s52 = nouvelleSemaine('52/26', '2026-12-25'), s01 = nouvelleSemaine('01/27', '2027-01-01');
    Object.assign(s50, { etat: 'service', fait: 7, menu: { midi: decale(copie(menu.midi), 3), soir: decale(copie(menu.soir), 3) },
      chefs: { midi: vide7('Prénom'), soir: vide7('Prénom') }, repas: repasFictifs(3, 7) });
    Object.assign(s51, { etat: 'prepa', fait: 3, themes: copie(D.themes || vide7('')), menu: copie(menu), chefs: copie(D.chefs || s51.chefs), repas: repasFictifs(8, 7) });
    s51.repas.soir[6] = null; /* jeudi soir absent du PDF KBS : « inconnu » */
    Object.assign(s52, { etat: 'menu', fait: 2, menu: { midi: copie(menu.midi), soir: copie(menu.soir).map((x, i) => i < 2 ? x : null) }, repas: repasFictifs(5, 3) });
    return [s50, s51, s52, s01];
  }

  function etatInitial() {
    return { semaine: (window.POPOTE_DONNEES || {}).semaineParDefaut || '51/26', semaines: semainesInitiales(), menusTypes: menusTypesInitiaux(), formes: {}, ecrans: {} };
  }
  /* Menus types de la démo : construits à partir du menu de la 51/26 (décalé d'un jour à l'autre). */
  function menusTypesInitiaux() {
    const D = window.POPOTE_DONNEES || {}, m = D.menu || { midi: [], soir: [] };
    const dec = (t, n) => t.slice(n).concat(t.slice(0, n));
    const fait = (n, detail) => ({ detail, midi: dec(copie(m.midi), n), soir: dec(copie(m.soir), n) });
    return { 'Automne 1': fait(2, 'octobre 2026'), 'Hiver 1': fait(0, 'décembre 2026'), 'Hiver 2': fait(4, 'janvier 2026'),
      'Pic 100 couverts': fait(1, 'Célébration · plats faciles à grande échelle'), 'Printemps 1': fait(5, 'avril 2026') };
  }
  function charger() {
    try { const t = localStorage.getItem(CLE); etat = t ? JSON.parse(t) : etatInitial(); }
    catch (e) { etat = etatInitial(); }
    if (!Array.isArray(etat.semaines) || !etat.semaines.length) etat.semaines = semainesInitiales();
    if (!etat.menusTypes || typeof etat.menusTypes !== 'object') etat.menusTypes = menusTypesInitiaux();
    /* Plus de « repas complet » : l'ancienne case devient entrée à choisir + plat. */
    etat.semaines.forEach(s => { s.repas = s.repas || {}; if (!s.repas.pd) s.repas.pd = vide7(null); });
    etat.semaines.forEach(s => ['midi', 'soir'].forEach(m => ((s.menu || {})[m] || []).forEach((x, i, l) => { if (x && x[0] === 'Repas complet') l[i] = ['', x[1]]; })));
  }
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* navigation privée */ } }

  const P = {
    D: window.POPOTE_DONNEES || {},
    ecran(id, def) { ecrans[id] = def; },
    h(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    nombre(v, dec) {
      if (v == null || v === '' || Number.isNaN(v)) return '<span class="inconnu">inconnu</span>';
      return Number(v).toLocaleString('fr-FR', { maximumFractionDigits: dec == null ? 2 : dec });
    },
    /* Semaines enregistrées (dans ce navigateur), de la plus ancienne à la plus récente. Les archivées sont cachées sauf si tout. */
    semaines(tout) {
      return etat.semaines.filter(s => tout || !s.archivee).sort((a, b) => a.debut.localeCompare(b.debut))
        .map(s => Object.assign(s, { dates: datesTexte(s.debut) }));
    },
    /* Menus types : nom → { detail, midi[7], soir[7] } (chaque case : [entrée, plat] ou null). */
    menusTypes() { return etat.menusTypes; },
    nomsMenusTypes() { return Object.keys(etat.menusTypes).sort((a, b) => a.localeCompare(b, 'fr', { numeric: true })); },
    /* Remplace tout le menu de la semaine par le menu type (rien n'arrive « validé »). */
    chargerMenuType(nom) {
      const t = etat.menusTypes[nom], s = P.semaine(); if (!t) return false;
      s.menu = { midi: copie(t.midi), soir: copie(t.soir) };
      if (s.etat === 'vide' || s.etat === 'prepa') s.etat = 'menu';
      sauver(); return true;
    },
    /* Enregistre le menu de la semaine comme menu type (nouveau ou remplace un existant). */
    enregistrerMenuType(nom) {
      const s = P.semaine(), ancien = etat.menusTypes[nom];
      etat.menusTypes[nom] = { detail: 'enregistré depuis la semaine ' + s.num, midi: copie(s.menu.midi), soir: copie(s.menu.soir) };
      sauver(); return !!ancien;
    },
    semainesArchivees() { return P.semaines(true).filter(s => s.archivee); },
    /* Archive (ou désarchive) une semaine : elle disparaît des cartes et du sélecteur, sans être effacée. */
    archiverSemaine(num, oui) {
      const s = etat.semaines.find(x => x.num === num); if (!s) return false;
      if (oui && P.semaines().length <= 1) return false;
      s.archivee = !!oui;
      if (oui && etat.semaine === num) etat.semaine = P.semaines().slice(-1)[0].num;
      sauver(); return true;
    },
    semaine() { const l = P.semaines(); return l.find(s => s.num === etat.semaine) || l[l.length - 1]; },
    choisirSemaine(num) { etat.semaine = num; sauver(); rendre(); },
    jours(s) { return vide7(0).map((x, i) => { const d = jourN((s || P.semaine()).debut, i); return JC[d.getDay()] + ' ' + d.getDate(); }); },
    joursLongs(s) { return vide7(0).map((x, i) => { const d = jourN((s || P.semaine()).debut, i); return JL[d.getDay()] + ' ' + d.getDate() + ' ' + MC[d.getMonth()]; }); },
    /* Les 3 semaines suivant la dernière, pas encore créées. */
    semainesACreer() {
      const l = P.semaines(true), der = l[l.length - 1], out = [];
      let num = der.num, debut = der.debut;
      for (let k = 0; k < 3; k++) {
        const d = jourN(debut, 7), dAvant = jourN(debut, 0);
        const n = d.getFullYear() !== dAvant.getFullYear() ? 1 : parseInt(num, 10) + 1;
        num = String(n).padStart(2, '0') + '/' + String(d.getFullYear()).slice(2); debut = isoDe(d);
        out.push({ num, debut, dates: datesTexte(debut) });
      }
      return out;
    },
    /* Crée la semaine ; copie le menu de la semaine en cours (celle du sélecteur) si demandé. Rien n'arrive « validé ». */
    creerSemaine(num, debut, copierMenu) {
      if (etat.semaines.some(s => s.num === num)) return null;
      const s = nouvelleSemaine(num, debut);
      s.cree = true; s.fait = 1;
      const source = P.semaine();
      if (copierMenu && source) { s.menu = copie(source.menu); s.themes = vide7(''); }
      s.etat = s.menu.midi.concat(s.menu.soir).some(Boolean) ? 'menu' : 'vide';
      etat.semaines.push(s); etat.semaine = num; sauver();
      return s;
    },
    supprimerSemaine(num) {
      if (P.semaines().length <= 1 && P.semaines().some(s => s.num === num)) return false;
      etat.semaines = etat.semaines.filter(s => s.num !== num);
      if (etat.semaine === num) etat.semaine = P.semaines().slice(-1)[0].num;
      sauver(); return true;
    },
    /* Couverts d'un service : { total, vsg, std } ou null si inconnu (jamais de zéro silencieux). */
    /* Petit-déjeuner du jour i de la semaine s (i = 7 → vendredi de la semaine suivante), marge comprise. */
    petitDej(s, i) {
      s = s || P.semaine();
      let sem = s, k = i;
      if (i > 6) {
        const d = new Date(s.debut + 'T12:00:00'); d.setDate(d.getDate() + 7);
        const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        sem = etat.semaines.find(x => x.debut === iso); k = 0;
        if (!sem) return null;
      }
      const r = ((sem.repas || {}).pd || [])[k];
      if (!r || r.total == null || r.total === '') return null;
      const kk = 1 + P.marge(s) / 100, haut = n => Math.ceil(n * kk - 1e-9);
      const total = haut(Number(r.total)), vsg = r.vsg == null || r.vsg === '' ? null : haut(Number(r.vsg));
      return { total, vsg, std: vsg == null ? null : total - vsg, brut: Number(r.total) };
    },
    /* Marge de sécurité de la semaine, en % (0 = aucune). */
    marge(s) { const m = (s || P.semaine()).marge; return m && m.mode === 'pct' && Number(m.pct) > 0 ? Number(m.pct) : 0; },
    /* Couverts PRÉVUS d'un service, marge comprise (arrondi au-dessus) : c'est ce que calculent les fiches et les besoins.
       brut = chiffres KBS saisis. null si inconnu (jamais de zéro silencieux). */
    couverts(s, moment, i) {
      s = s || P.semaine();
      const r = (s.repas[moment] || [])[i];
      if (!r || r.total == null || r.total === '') return null;
      const k = 1 + P.marge(s) / 100, haut = n => Math.ceil(n * k - 1e-9);
      const tB = Number(r.total), vB = r.vsg == null || r.vsg === '' ? null : Number(r.vsg);
      const total = haut(tB), vsg = vB == null ? null : haut(vB);
      return { total, vsg, std: vsg == null ? null : total - vsg, brut: { total: tB, vsg: vB } };
    },
    /* Accompagnements ajoutés automatiquement (R3) :
       salade verte 1 pour 12 couverts (arrondi au-dessus), un service par jour en alternance (vendredi soir, samedi midi…) ;
       œufs durs pour le petit-déjeuner du lendemain : 0,7 par végétarien, à chaque dîner. null = couverts inconnus. */
    accompagnements(s, moment, i) {
      const c = P.couverts(s || P.semaine(), moment, i), out = {};
      if ((i % 2 === 0) === (moment === 'soir')) out.salade = c ? Math.ceil(c.total / 12) : null;
      /* Œufs durs : 0,7 par personne au petit-déjeuner du LENDEMAIN (hors VSG), d'après le vrai nombre KBS. */
      if (moment === 'soir') { const pd = P.petitDej(s || P.semaine(), i + 1); out.oeufs = pd && pd.std != null ? Math.ceil(pd.std * 0.7 - 1e-9) : null; }
      return out;
    },
    fiche(nom) { return (window.POPOTE_FICHES || {})[nom] || null; },
    /* Recettes validées pour un rôle (Entrée / Plat). */
    recettesValidees(role) {
      const F = window.POPOTE_FICHES || {};
      return Object.keys(F).filter(n => F[n].valide && (!role || F[n].type === role || (role === 'Plat' && F[n].type === 'Repas complet'))).sort((a, b) => a.localeCompare(b, 'fr'));
    },
    forme(id) {
      const def = ecrans[id]; if (!def || !def.formes) return null;
      return etat.formes[id] || def.formes[0][0];
    },
    etatEcran(id) {
      const def = ecrans[id] && ecrans[id].etat ? ecrans[id].etat() : {};
      /* État enregistré par une version plus ancienne : on complète les champs nouveaux. */
      etat.ecrans[id] = Object.assign(def, etat.ecrans[id] || {});
      return etat.ecrans[id];
    },
    aller(chemin) { location.hash = '#/' + chemin; },
    message(txt) {
      const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = txt;
      document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
    },
    rendre: () => rendre(),
    sauver: () => sauver(),
    demarrer
  };
  window.Popote = P;

  function route() {
    const brut = (location.hash || '').replace(/^#\/?/, '');
    const [id, ...reste] = brut.split('/');
    return { id: ecrans[id] ? id : 'semaine', param: decodeURIComponent(reste.join('/')) };
  }

  /* Menu latéral : liens de la semaine, puis deux menus dépliants. La page Semaines s'ouvre par le logo. */
  const MENU = [
    ['', [['menu', 'Menu'], ['repas', 'Repas et chefs'], ['besoins', 'Besoins'], ['commandes', 'Commandes']]],
    ['Bibliothèque', [['recettes', 'Recettes'], ['ingredients', 'Ingrédients'], ['menus-types', 'Menus types']]],
    ['Système', [['sante', 'Santé du système'], ['maintenance', 'Maintenance / Dev']]]
  ];
  const CHEVRON = o => `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${o ? 'M6 9l6 6 6-6' : 'M9 6l6 6-6 6'}"/></svg>`;

  function rendreNav(actif) {
    const nav = document.getElementById('nav');
    const cur = P.semaine().num;
    const sem = P.semaines().map(s => `<option value="${P.h(s.num)}"${s.num === cur ? ' selected' : ''}>${P.h(s.num)}</option>`).join('');
    etat.navOuverts = etat.navOuverts || {};
    const lien0 = i => `<a class="lien${i[0] === actif ? ' actif' : ''}" href="#/${i[0]}"${i[0] === actif ? ' aria-current="page"' : ''}>${i[1]}</a>`;
    /* « + » encadré à côté de Menu : ouvre la page Semaines pour créer une nouvelle semaine. */
    const lien = i => i[0] !== 'menu' ? lien0(i) : `<div class="ligne-menu">${lien0(i)}<a class="plus-semaine" href="#/semaine" title="Créer une nouvelle semaine" aria-label="Créer une nouvelle semaine"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></a></div>`;
    const groupes = MENU.map((g, k) => {
      if (!g[0]) return g[1].map(lien).join('');
      const choisi = etat.navOuverts[g[0]];
      const ouvert = choisi != null ? choisi : g[1].some(i => i[0] === actif);
      return `<button type="button" class="depliant" data-global="depliant" data-groupe="${P.h(g[0])}" aria-expanded="${ouvert}" aria-controls="groupe-${k}"><span>${g[0]}</span>${CHEVRON(ouvert)}</button>
        <div id="groupe-${k}" class="groupe-liens"${ouvert ? '' : ' hidden'}>${g[1].map(lien).join('')}</div>`;
    }).join('');
    nav.innerHTML = `
      <div class="tete-nav">
        <a class="logo" href="#/semaine" aria-label="Popote — page Semaines"><img src="prototype/img/logo-popote.png" alt="Popote" width="160" height="54"></a>
        <button type="button" class="burger" data-global="burger" aria-expanded="${nav.classList.contains('ouvert')}">Menu</button>
        <div class="choix-semaine">
          <label for="semaine-choisie">Semaine</label>
          <select id="semaine-choisie" data-global="semaine">${sem}</select>
        </div>
      </div>
      <div class="liens">
        ${groupes}
        <div class="pied" title="Utilisateur connecté"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Utilisateur"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>responsable restauration</div>
      </div>`;
  }

  function rendreForme(id) {
    const barre = document.getElementById('barre-forme');
    const def = ecrans[id];
    if (!def.formes) { barre.hidden = true; barre.innerHTML = ''; return; }
    const f = P.forme(id);
    barre.hidden = false;
    barre.innerHTML = `<span>Affichage</span><div class="seg" role="group" aria-label="Affichage">${def.formes.map(o =>
      `<button type="button" data-global="forme" data-valeur="${P.h(o[0])}" aria-pressed="${o[0] === f}">${P.h(o[1])}</button>`).join('')}</div>`;
  }

  let dernierId = null;
  function rendre() {
    const { id, param } = route();
    const def = ecrans[id];
    document.getElementById('app').classList.toggle('plein', !!def.sansNav);
    rendreNav(def.nav || id);
    rendreForme(id);
    const main = document.getElementById('ecran');
    let html;
    try { html = def.rendu(P.etatEcran(id), P, param); }
    catch (err) { console.error(err); html = `<div class="carte"><h1>Écran indisponible</h1><p class="muet">${P.h(err.message)}</p></div>`; }
    const actif = document.activeElement && main.contains(document.activeElement) ? document.activeElement.id : '';
    main.innerHTML = html;
    if (actif && dernierId === id) { const el = document.getElementById(actif); if (el) el.focus({ preventScroll: true }); }
    document.title = (def.titre || 'Popote') + ' — Popote';
    if (dernierId !== id) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); dernierId = id; }
  }

  function trouverAction(ev, attr) {
    const el = ev.target.closest('[' + attr + ']');
    if (!el || !document.getElementById('app').contains(el)) return null;
    return el;
  }

  function lancer(el, nom, ev) {
    const { id } = route();
    const def = ecrans[id];
    const fn = def.actions && def.actions[nom];
    if (!fn) { console.warn('Action inconnue', id, nom); return; }
    const r = fn(P.etatEcran(id), Object.assign({}, el.dataset, { valeur: el.value, coche: el.checked }), el, ev, P);
    sauver();
    if (r !== false) rendre();
  }

  function global(el, ev) {
    const g = el.dataset.global;
    if (g === 'burger') { document.getElementById('nav').classList.toggle('ouvert'); el.setAttribute('aria-expanded', document.getElementById('nav').classList.contains('ouvert')); return; }
    if (g === 'reinit') { etat = etatInitial(); sauver(); P.message('Démo remise à zéro'); rendre(); return; }
    if (g === 'forme') { etat.formes[route().id] = el.dataset.valeur; sauver(); rendre(); return; }
    if (g === 'depliant') { const n = el.dataset.groupe; etat.navOuverts = etat.navOuverts || {}; etat.navOuverts[n] = el.getAttribute('aria-expanded') !== 'true'; sauver(); rendre(); return; }
  }

  function demarrer() {
    charger();
    P.D = window.POPOTE_DONNEES || {};
    document.addEventListener('click', ev => {
      const g = trouverAction(ev, 'data-global');
      if (g && g.tagName !== 'SELECT') { ev.preventDefault(); global(g, ev); return; }
      const el = trouverAction(ev, 'data-action');
      if (el && el.tagName !== 'SELECT' && el.tagName !== 'FORM') { ev.preventDefault(); lancer(el, el.dataset.action, ev); }
    });
    document.addEventListener('submit', ev => {
      const f = ev.target.closest('form[data-action]'); if (!f) return;
      ev.preventDefault(); lancer(f, f.dataset.action, ev);
    });
    document.addEventListener('change', ev => {
      if (ev.target.dataset.global === 'semaine') { P.choisirSemaine(ev.target.value); return; }
      const el = trouverAction(ev, 'data-change'); if (el) lancer(el, el.dataset.change, ev);
    });
    window.addEventListener('hashchange', () => { document.getElementById('nav').classList.remove('ouvert'); rendre(); });
    const ecranChargement = document.getElementById('chargement');
    if (!location.hash || location.hash === '#' || location.hash === '#/') {
      /* Ouverture de l'appli : semaine qui contient aujourd'hui (sinon celle déjà choisie), puis son menu. */
      const auj = isoDe(new Date());
      const enCours = P.semaines().find(s => s.debut <= auj && auj <= isoDe(jourN(s.debut, 6)));
      if (enCours) { etat.semaine = enCours.num; sauver(); }
      history.replaceState(null, '', '#/menu');
    }
    rendre();
    if (ecranChargement) {
      setTimeout(() => {
        ecranChargement.classList.add('fin');
        setTimeout(() => ecranChargement.remove(), 700);
      }, 1400);
    }
  }
})();
