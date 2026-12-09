/* Popote — Commandes (étapes 5 à 7b) : liste des fournisseurs à gauche, fenêtre du fournisseur choisi à droite. */
(function () {
  const DRIVE = [['Pain burger sans gluten — 2 paquets', true], ['Tortillas sans gluten — 3 paquets', true], ['Levure chimique — 4 sachets', false]];
  const SMS = 'Bonjour Madame Ledru,\npour la livraison du vendredi 18/12 :\n- Epinards 7,1 kg\n- Pommes de terre 10,5 kg\n- Poireaux 6 kg\nMerci ! Prénom — Centre de Méditation Kadampa';
  /* Ingrédients des Besoins rattachés à aucun fournisseur. */
  const SANS = [['Fécule de maïs', '1,2 kg'], ['Tahini', '0,9 kg'], ['Pignons de pin', '0,3 kg'], ['Abricots secs', '0,8 kg']];
  const QR = '<svg width="112" height="112" viewBox="0 0 21 21" role="img" aria-label="QR code SMS à scanner" style="background: var(--carte); border: 1px solid var(--trait)"><rect x="1" y="1" width="6" height="6" fill="none" stroke="#2B1D17"/><rect x="3" y="3" width="2" height="2" fill="#2B1D17"/><rect x="14" y="1" width="6" height="6" fill="none" stroke="#2B1D17"/><rect x="16" y="3" width="2" height="2" fill="#2B1D17"/><rect x="1" y="14" width="6" height="6" fill="none" stroke="#2B1D17"/><rect x="3" y="16" width="2" height="2" fill="#2B1D17"/><path d="M9 2h2v2H9zM10 6h2v2h-2zM9 9h3v1H9zM13 9h2v3h-2zM16 10h3v2h-3zM9 12h2v3H9zM12 14h3v2h-3zM16 14h2v4h-2zM10 17h4v2h-4zM18 18h2v2h-2z" fill="#2B1D17"/></svg>';

  const chip = (txt, fond, coul) => `<span style="background: ${fond}; color: ${coul}; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap">${txt}</span>`;
  const section = contenu => `<section style="background: var(--carte); border-radius: 8px; padding: 18px 20px; display: flex; flex-direction: column; gap: 12px">${contenu}</section>`;
  const entete = (titre, badge) => `<div style="display: flex; justify-content: space-between; align-items: center; gap: 8px"><h2>${titre}</h2>${badge}</div>`;

  /* Cadencier Fruits & Légumes Hyper U : même présentation que la feuille du fichier semaine, envoyée en PDF au magasin. */
  const CAD = () => window.POPOTE_CADENCIER || [];
  function lignesCadencier(e) {
    const out = [];
    CAD().forEach((sec, si) => {
      out.push({ titre: sec.titre });
      sec.lignes.forEach((l, li) => { const cle = si + '-' + li; out.push({ cle, des: l[0], cond: l[1], q: e.cadQ[cle] != null ? e.cadQ[cle] : l[2], ing: l[3] }); });
    });
    return out;
  }
  function pagesCadencier(e, P) {
    const h = P.h, toutes = lignesCadencier(e), PAR_PAGE = [52, 64], pages = [];
    let k = 0, n = 0;
    while (k < toutes.length) { const t = PAR_PAGE[Math.min(n, 1)]; pages.push(toutes.slice(k, k + t)); k += t; n++; }
    const sem = P.semaine();
    const livr = new Date(sem.debut + 'T12:00:00'); livr.setDate(livr.getDate() - 1);
    const dateLivr = livr.toLocaleDateString('fr-FR');
    const td = 'border:.25mm solid #B9A99C;padding:.45mm 1.5mm';
    return pages.map((bloc, i) => `<article class="feuille" aria-label="Cadencier Hyper U" style="padding:9mm 12mm;gap:2mm;font-size:8.6pt">
      ${i === 0 ? `<div style="display:flex;justify-content:space-between;gap:6mm;align-items:flex-start">
        <div style="display:flex;flex-direction:column;gap:1mm">
          <b style="font-size:14pt;font-family:var(--titre)">Fiche de Commande</b>
          <span style="font-size:8pt">(en fonction des saisons certains fruits et légumes ne seront pas disponibles)</span>
          <span style="margin-top:2mm">À envoyer à l'adresse mail suivante : <b>[adresse du rayon fruits et légumes]</b></span>
        </div>
        <div style="display:grid;grid-template-columns:auto auto;gap:.6mm 3mm;border:.4mm solid #2B1D17;padding:2mm 3mm;flex:none">
          <b style="grid-column:span 2">Centre de Méditation Kadampa</b>
          <span>Tél. :</span><span>[téléphone]</span>
          <span>Contact :</span><span>[responsable restauration]</span>
          <span>N° compte :</span><span>[n° client]</span>
          <span>Livraison pour le :</span><b>${h(dateLivr)}</b>
          <span>Heure :</span><b>10h30</b>
        </div>
      </div>` : `<span style="font-size:8pt;color:#5A4A41">Fiche de commande Hyper U · suite (page ${i + 1}/${pages.length})</span>`}
      <table style="border-collapse:collapse;width:100%;table-layout:fixed">
        <thead><tr><th style="${td};width:52%;text-align:left">Désignation Produits</th><th style="${td};width:26%;text-align:left">Conditionnement</th><th style="${td};width:22%;text-align:right">Quantité</th></tr></thead>
        <tbody>${bloc.map(l => l.titre ? `<tr><td colspan="3" style="${td};background:#9F4431;color:#fff;font-weight:700;font-size:9.5pt">${h(l.titre)}</td></tr>`
          : `<tr><td style="${td};${l.q ? 'font-weight:700' : ''}">${h(l.des)}</td><td style="${td}">${h(l.cond)}</td><td style="${td};text-align:right;font-weight:700;${l.q ? 'background:#FDF3DC' : ''}">${h(l.q)}</td></tr>`).join('')}</tbody>
      </table>
    </article>`);
  }

  Popote.ecran('commandes', {
    titre: 'Commandes',
    etat: () => ({ cadQ: {}, choisi: 'drive', drive: DRIVE.map(d => d[1]), smsCopie: false, gmail: false, ventile: {}, choix: {}, retenir: true, ajoutes: [], nouveau: '' }),
    actions: {
      choisir(e, d) { e.choisi = d.id; },
      ouvrir(e) { e.choisi = 'nouveau'; e.nouveau = ''; },
      nom(e, d) { e.nouveau = d.valeur; },
      creer(e, d, el, ev, P) {
        const nom = e.nouveau.trim();
        if (!nom) { P.message('Donne un nom au fournisseur.'); return; }
        const id = 'f' + (e.ajoutes.length + 1);
        e.ajoutes.push({ id, nom }); e.choisi = id; e.nouveau = '';
        P.message('Fournisseur « ' + nom + ' » ajouté (démo).');
      },
      cocher(e, d) { e.drive[Number(d.i)] = d.coche; },
      pdf(e, d, el, ev, P) { P.message('Démo : la ' + d.quoi + ' serait téléchargée en PDF.'); return false; },
      copier(e, d, el, ev, P) {
        try { navigator.clipboard && navigator.clipboard.writeText(SMS); } catch (err) { /* sans presse-papiers */ }
        e.smsCopie = true; P.message('Texte du SMS copié : colle-le dans un SMS à Mme Ledru.');
      },
      cadQ(e, d, el) { e.cadQ[d.cle] = el.value.trim(); return false; },
      cadPDF(e, d, el, ev, P) {
        const I = Popote.imprimables;
        if (!I || !I.telechargerPDF) { P.message('Téléchargement indisponible.'); return false; }
        P.message('Préparation du PDF du cadencier…');
        I.telechargerPDF(pagesCadencier(e, P).map(html => ({ html })), 'Cadencier Hyper U ' + P.semaine().num.replace('/', '-') + '.pdf')
          .then(n => P.message('Cadencier téléchargé en PDF (' + n + ' pages) : à joindre au mail du magasin.'))
          .catch(() => P.message('Le PDF n’a pas pu être créé.'));
        return false;
      },
      gmail(e, d, el, ev, P) { e.gmail = true; P.message('Démo : le brouillon Gmail serait créé, à relire puis envoyer soi-même.'); },
      fourn(e, d) { e.choix[d.nom] = d.valeur; },
      retenir(e, d) { e.retenir = d.coche; },
      ventiler(e, d, el, ev, P) {
        const faits = SANS.filter(([n]) => !e.ventile[n] && e.choix[n] && e.choix[n] !== 'Choisir…');
        if (!faits.length) { P.message('Choisis un fournisseur pour au moins un ingrédient.'); return; }
        faits.forEach(([n]) => { e.ventile[n] = e.choix[n]; });
        P.message(faits.length + ' ingrédient(s) ventilé(s)' + (e.retenir ? ', fournisseur retenu pour les prochaines semaines.' : '.'));
      }
    },
    rendu(e, P) {
      const h = P.h;
      const neutre = t => chip(t, '#F1E9DF', '#4A3A32');
      const restants = SANS.filter(([n]) => !e.ventile[n]);
      const ajout = (nom, n) => Object.values(e.ventile).filter(f => f === nom).length;

      const liste = [
        ['drive', 'Drive Hyper U', 'étape 5 · ' + (3 + ajout('Drive Hyper U')) + ' lignes', 'Passée', 'var(--vert)'],
        ['ledru', 'Mme Ledru', 'étape 6 · SMS', e.smsCopie ? 'Copié' : 'À envoyer', e.smsCopie ? 'var(--vert)' : 'var(--orange)'],
        ['cadencier', 'Cadencier Hyper U', 'étape 7 · ' + (lignesCadencier(e).filter(x => x.des && x.q).length + ajout('Cadencier Hyper U')) + ' produits', e.gmail ? 'Brouillon créé' : 'Brouillon', e.gmail ? 'var(--vert)' : '#4A3A32'],
        ['promocash', 'Promocash', (6 + ajout('Promocash')) + ' lignes · à la main', 'À faire', '#4A3A32'],
        ['biocoop', 'Biocoop', (2 + ajout('Biocoop')) + ' lignes', 'À faire', '#4A3A32'],
        ...e.ajoutes.map(f => [f.id, f.nom, (ajout(f.nom)) + ' ligne(s)', 'Nouveau', '#4A3A32']),
        ['sans', 'Sans fournisseur', restants.length ? restants.length + ' ingrédients non ventilés' : 'tout est ventilé', restants.length ? 'À ventiler' : 'Vide', restants.length ? 'var(--orange)' : 'var(--vert)']
      ];
      const nomsFourn = liste.filter(l => l[0] !== 'sans').map(l => l[1]);

      const nav = `<nav aria-label="Fournisseurs de la semaine" style="background: var(--carte); border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 4px">
        ${liste.map(([id, nom, detail, statut, coul]) => {
          const on = e.choisi === id;
          return `<button type="button" data-action="choisir" data-id="${id}" aria-pressed="${on}" style="display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%; min-height: 52px; padding: 8px 12px; border: 1px solid ${on ? 'var(--safran-fonce)' : 'transparent'}; border-radius: 6px; background: ${on ? 'var(--safran)' : 'transparent'}; color: var(--encre); font: inherit; text-align: left; cursor: pointer">
            <span style="display: flex; flex-direction: column"><b>${h(nom)}</b><span style="font-size: 12px; ${on ? '' : 'color: var(--gris)'}">${h(detail)}</span></span>
            <span style="font-size: 12px; font-weight: 700; white-space: nowrap; ${on ? '' : 'color: ' + coul}">${h(statut)}</span>
          </button>`;
        }).join('')}
      </nav>`;

      const panneaux = {
        drive: () => section(entete('5 · Drive Hyper U', chip('Passée · jeu. 21:05', 'var(--vert-fond)', 'var(--vert)')) + `
          <div style="display: flex; flex-direction: column; gap: 4px">${DRIVE.map((l, i) =>
            `<label style="display: flex; gap: 8px; align-items: center"><input type="checkbox" data-change="cocher" data-i="${i}"${e.drive[i] ? ' checked' : ''}> ${h(l[0])}</label>`).join('')}</div>
          <div class="actions"><button type="button" class="btn btn-sombre" data-action="pdf" data-quoi="liste Drive">Télécharger la liste PDF</button></div>`),
        ledru: () => section(entete('6 · Mme Ledru', e.smsCopie ? chip('Texte copié', 'var(--vert-fond)', 'var(--vert)') : chip('À envoyer', '#FDE7D3', 'var(--orange)')) + `
          <div style="display: flex; gap: 16px; align-items: flex-start; flex-wrap: wrap">
            <div style="flex: 1 1 220px; min-width: 0; background: var(--fond); border-radius: 8px; padding: 12px; font-size: 13px; white-space: pre-line">${h(SMS)}</div>
            <div style="flex: 0 0 120px; display: flex; flex-direction: column; align-items: center; gap: 6px">${QR}<span style="font-size: 12px; color: var(--gris); text-align: center">Scanner pour ouvrir le SMS</span></div>
          </div>
          <div class="actions"><button type="button" class="btn btn-sombre" data-action="copier">Copier le texte</button><span style="font-size: 12px; color: var(--gris)">2 SMS (caractères simples)</span></div>`),
        cadencier: () => {
          const l = lignesCadencier(e), rempli = l.filter(x => x.des && x.q);
          return section(entete('7 · Cadencier Hyper U', e.gmail ? chip('Brouillon créé · à envoyer', 'var(--vert-fond)', 'var(--vert)') : neutre(rempli.length + ' produits'))
          + `<span style="font-size:13px;color:var(--gris)">Fiche de commande fruits et légumes, comme dans le fichier semaine. Les quantités viennent de la liste de courses ; tu peux les corriger avant d'envoyer le PDF.</span>
          <div style="max-height: 460px; overflow: auto; border: 1px solid var(--trait); border-radius: 6px">
            <table class="t" style="margin: 0">
              <thead style="position: sticky; top: 0; background: var(--carte); z-index: 1"><tr><th scope="col" style="width: 44%">Désignation produits</th><th scope="col" style="width: 22%">Conditionnement</th><th scope="col" class="nb" style="width: 16%">Quantité</th><th scope="col" style="width: 18%">Ingrédient</th></tr></thead>
              <tbody>${l.map(x => x.titre ? `<tr><th colspan="4" scope="rowgroup" style="background: var(--terre); color: #fff; font-weight: 700">${h(x.titre)}</th></tr>`
                : `<tr><th scope="row" style="font-weight: ${x.q ? 700 : 500}">${h(x.des)}</th><td>${h(x.cond)}</td><td class="nb"><input aria-label="Quantité ${h(x.des)}" value="${h(x.q)}" data-change="cadQ" data-cle="${x.cle}" style="width: 84px; padding: 4px 6px; border: 1px solid #D9CBBE; border-radius: 6px; text-align: right; ${x.q ? 'background: var(--safran-pale); font-weight: 700' : 'background: #fff'}"></td><td class="muet" style="font-size: 12px">${h(x.ing)}</td></tr>`).join('')}</tbody>
            </table>
          </div>
          <div class="actions"><button type="button" class="btn btn-accent" data-action="cadPDF">Télécharger le PDF</button><button type="button" class="btn btn-sombre" data-action="gmail">Créer le brouillon Gmail</button></div>`);
        },
        promocash: () => simple('Promocash', (6 + ajout('Promocash')) + ' lignes · bon PDF · commande à la main'),
        biocoop: () => simple('Biocoop', (2 + ajout('Biocoop')) + ' lignes · bon PDF'),
        sans: () => section(entete('Sans fournisseur', restants.length ? chip(restants.length + ' à ventiler', '#FDE7D3', 'var(--orange)') : chip('Tout est ventilé', 'var(--vert-fond)', 'var(--vert)')) + (restants.length ? `
          <span style="font-size: 13px; color: var(--gris)">Ces ingrédients ne partent dans aucune commande tant qu'on ne leur a pas choisi un fournisseur.</span>
          <table class="t">
            <thead><tr><th scope="col" style="width: 40%">Ingrédient</th><th scope="col" class="nb" style="width: 18%">Quantité</th><th scope="col" style="width: 42%">Fournisseur</th></tr></thead>
            <tbody>${restants.map(([n, q]) => `<tr><th scope="row" style="font-weight: 600">${h(n)}</th><td class="nb">${h(q)}</td><td><select class="saisie" aria-label="Fournisseur pour ${h(n)}" data-change="fourn" data-nom="${h(n)}" style="width: 100%; background: #FFFFFF; border-color: #D9CBBE"><option>Choisir…</option>${nomsFourn.map(f => `<option${e.choix[n] === f ? ' selected' : ''}>${h(f)}</option>`).join('')}</select></td></tr>`).join('')}</tbody>
          </table>
          <label style="display: flex; gap: 8px; align-items: center; font-size: 13px"><input type="checkbox" data-change="retenir"${e.retenir ? ' checked' : ''}> Retenir ce fournisseur pour les prochaines semaines</label>
          <div class="actions" style="justify-content: flex-end"><button type="button" class="btn btn-accent" data-action="ventiler">Ventiler</button></div>`
          : `<span style="font-size: 13px; color: var(--gris)">Tous les ingrédients ont un fournisseur.</span>`)),
        nouveau: () => section(entete('Nouveau fournisseur', neutre('À nommer')) + `
          <div class="champ"><label for="nouveau-fourn">Nom du fournisseur</label>
            <input id="nouveau-fourn" placeholder="Nom du fournisseur" value="${h(e.nouveau)}" data-change="nom"></div>
          <div class="actions"><button type="button" class="btn btn-accent" data-action="creer">Ajouter</button><button type="button" class="btn" data-action="choisir" data-id="drive">Annuler</button></div>`)
      };
      function simple(nom, detail) {
        return section(entete(h(nom), neutre('À faire')) + `<span style="font-size: 13px; color: var(--gris)">${h(detail)}</span>
          <div class="actions"><button type="button" class="btn btn-sombre" data-action="pdf" data-quoi="commande ${h(nom)}">Bon PDF</button></div>`);
      }
      const ajoute = e.ajoutes.find(f => f.id === e.choisi);
      const droite = ajoute ? section(entete(h(ajoute.nom), neutre('Nouveau')) + `<span style="font-size: 13px; color: var(--gris)">${ajout(ajoute.nom) ? ajout(ajoute.nom) + ' ligne(s) ventilée(s)' : 'Aucune ligne pour l’instant : ventile-lui des ingrédients depuis « Sans fournisseur ».'}</span>
          <div class="actions"><button type="button" class="btn btn-sombre" data-action="pdf" data-quoi="liste ${h(ajoute.nom)}">Télécharger la liste PDF</button></div>`)
        : (panneaux[e.choisi] || panneaux.drive)();

      return `
      <div class="tete en-ligne" style="align-items: center">
        <h1 style="white-space: nowrap">Commandes</h1>
        <div class="actions" style="justify-content: flex-end; flex-wrap: nowrap; flex: none">
          <a class="btn" href="#/fournisseurs">Gérer les fournisseurs</a>
          <button type="button" class="btn btn-accent" data-action="ouvrir">Ajouter un fournisseur</button>
        </div>
      </div>
      <div class="grille-cmd" style="display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 16px; align-items: start">
        ${nav}
        <div style="min-width: 0">${droite}</div>
      </div>
      <style>@media (max-width: 760px){ .grille-cmd{ grid-template-columns: minmax(0, 1fr) !important; } }</style>`;
    }
  });
})();
