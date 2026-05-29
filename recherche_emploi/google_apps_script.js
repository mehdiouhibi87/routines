/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites - Restauration
 * Zones: Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants API France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Cliquer sur ▶ Exécuter > lancerRecherche
 * 6. Autoriser les permissions requises
 *
 * SANS API France Travail : les offres trouvées manuellement seront quand même ajoutées.
 */

// ═══════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════
//  DÉPARTEMENTS (Brest → Bordeaux)
// ═══════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Bretagne - Finistère (Brest/Quimper)' },
  { code: '22', nom: "Bretagne - Côtes-d'Armor (Saint-Brieuc)" },
  { code: '56', nom: 'Bretagne - Morbihan (Lorient/Vannes)' },
  { code: '35', nom: 'Bretagne - Ille-et-Vilaine (Rennes)' },
  { code: '44', nom: 'Pays de la Loire - Loire-Atlantique (Nantes)' },
  { code: '85', nom: 'Pays de la Loire - Vendée (La Roche-sur-Yon)' },
  { code: '49', nom: 'Pays de la Loire - Maine-et-Loire (Angers)' },
  { code: '72', nom: 'Pays de la Loire - Sarthe (Le Mans)' },
  { code: '53', nom: 'Pays de la Loire - Mayenne (Laval)' },
  { code: '79', nom: 'Nouvelle-Aquitaine - Deux-Sèvres (Niort)' },
  { code: '86', nom: 'Nouvelle-Aquitaine - Vienne (Poitiers)' },
  { code: '17', nom: 'Nouvelle-Aquitaine - Charente-Maritime (La Rochelle)' },
  { code: '16', nom: 'Nouvelle-Aquitaine - Charente (Angoulême)' },
  { code: '87', nom: 'Nouvelle-Aquitaine - Haute-Vienne (Limoges)' },
  { code: '19', nom: 'Nouvelle-Aquitaine - Corrèze (Brive)' },
  { code: '24', nom: 'Nouvelle-Aquitaine - Dordogne (Périgueux)' },
  { code: '47', nom: 'Nouvelle-Aquitaine - Lot-et-Garonne (Agen)' },
  { code: '33', nom: 'Nouvelle-Aquitaine - Gironde (Bordeaux)' },
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS DE RECHERCHE
//  (modifier selon vos besoins - lignes décommentées = actives)
// ═══════════════════════════════════════════════
const MOTS_CLES = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
  // 'directeur régional retail',         // ← décommenter pour élargir hors restauration
  // 'directeur exploitation services',   // ← transposable autres secteurs
  // 'directeur opérations multi-sites',  // ← tous secteurs
];

// ═══════════════════════════════════════════════
//  OFFRES TROUVÉES MANUELLEMENT (Mai 2026)
//  Enrichissent le Google Sheet même sans API
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:      "Directeur Régional (Enseigne Jules & John)",
    entreprise: "Crescendo Restauration",
    ville:      "Bordeaux (33)",
    region:     "Nouvelle-Aquitaine - Gironde",
    contrat:    "CDI Cadre",
    salaire:    "NC",
    publie:     "Mai 2026",
    url:        "https://www.bordeaux-emplois.com/emplois/78719614.html",
    description: "Manage ~10 restaurants de l'enseigne Jules & John. P&L, management directeurs, développement CA, HACCP, recrutement. Formation sup. ou hôtelière + expérience multi-sites exigée."
  },
  {
    titre:      "Directeur(trice) Unité de Gestion - Pôle Restauration",
    entreprise: "CROUS de Nantes Pays de la Loire",
    ville:      "Nantes (44)",
    region:     "Pays de la Loire",
    contrat:    "CDI secteur public",
    salaire:    "Grille FP",
    publie:     "2026",
    url:        "https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/",
    description: "Gestion matérielle, administrative et financière de 3 restaurants universitaires + 3 cafétérias. Management équipes. Réf: 2026-2157034."
  },
  {
    titre:      "Directeur des Opérations H/F",
    entreprise: "Confidentiel",
    ville:      "Nantes (44)",
    region:     "Pays de la Loire",
    contrat:    "CDI",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://candidat.francetravail.fr/offres/recherche/detail/207QPMF",
    description: "Directeur des Opérations en restauration multi-sites. Réf France Travail: 207QPMF."
  },
  {
    titre:      "Directeur Multisite H/F",
    entreprise: "Groupe Beaumarly",
    ville:      "Paris / Régions",
    region:     "National",
    contrat:    "CDI Cadre",
    salaire:    "NC",
    publie:     "Déc 2025",
    url:        "https://beaumarly.teamtailor.com/jobs/6910616-directeur-multisite-h-f",
    description: "Piloter plusieurs établissements haut de gamme. 27 établissements (hôtels + restaurants). Groupe Beaumarly + Hôtel Amour. Siège Paris - opérations en régions."
  },
  {
    titre:      "Directeur d'Exploitation & Expansion Multi-Activités",
    entreprise: "Cabinet Macarons Recrutement (confidentiel)",
    ville:      "Bretagne",
    region:     "Bretagne",
    contrat:    "CDI",
    salaire:    "NC",
    publie:     "2025-2026",
    url:        "https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/",
    description: "Direction d'un restaurant étoilé + développement multi-activités en Bretagne. Cabinet spécialisé CHR. Profil développement très recherché."
  },
  {
    titre:      "Directeur Général - Hôtel 4 étoiles",
    entreprise: "Best Western Plus Les Rives du Ter",
    ville:      "Larmor-Plage (56)",
    region:     "Bretagne - Morbihan",
    contrat:    "CDI",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://fr.indeed.com/q-direction-h%C3%B4tel-l-bretagne-emplois.html",
    description: "Direction générale hôtel 4* avec restauration, près de Lorient. Management équipes pluridisciplinaires, gestion budgétaire, développement commercial."
  },
  {
    titre:      "Directeur d'Exploitation - Comité de Direction",
    entreprise: "Casino Circus Carnac",
    ville:      "Carnac (56)",
    region:     "Bretagne - Morbihan",
    contrat:    "CDI",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://fr.indeed.com/q-direction-h%C3%B4tel-l-bretagne-emplois.html",
    description: "Supervision exploitation jeux + restauration + loisirs. Gestion et développement relation clients. Management opérationnel des équipes. Profil polyvalent et développement."
  },
  {
    titre:      "Directeur des Opérations - Restauration collective",
    entreprise: "Sodexo France",
    ville:      "Bretagne / Pays de la Loire",
    region:     "Bretagne / PDL",
    contrat:    "CDI Cadre",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://sodexo-recrute.talent-soft.com/",
    description: "Pilotage portefeuille multi-sites restauration collective. Leader mondial. Candidature spontanée ou offres actives sur site officiel."
  },
  {
    titre:      "Directeur(trice) de Secteur - Restauration Collective",
    entreprise: "Elior Group",
    ville:      "Nantes / Rennes / Bordeaux",
    region:     "Multiple",
    contrat:    "CDI Cadre",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://www.elior.fr/rejoignez-nous/offres-emploi",
    description: "Pilotage multi-sites restauration collective. 133 000 employés - 11 pays. Nombreux postes direction de secteur France Ouest."
  },
  {
    titre:      "Directeur(trice) Régional(e) - Restauration rapide",
    entreprise: "KFC France (AmRest)",
    ville:      "Bretagne / Pays de la Loire",
    region:     "Bretagne / PDL",
    contrat:    "CDI Cadre",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://kfcrecrute.postule.fr/",
    description: "Management de directeurs de restaurants. Supervision opérationnelle, résultats P&L, formation, développement réseau. 400+ restaurants France."
  },
  {
    titre:      "Directeur des Opérations HRT - Cadre confirmé",
    entreprise: "Michael Page (cabinet mandaté)",
    ville:      "Ouest France",
    region:     "Multiple",
    contrat:    "CDI Cadre",
    salaire:    "NC",
    publie:     "2026",
    url:        "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme",
    description: "Cabinet de recrutement spécialisé HRT. Postes cadres confirmés multi-sites. Contacter consultant Michael Page spécialisé restauration."
  },
];

// ═══════════════════════════════════════════════
//  EN-TÊTES DES COLONNES
// ═══════════════════════════════════════════════
const EN_TETES_OFFRES = [
  '📌 Titre du poste',
  '🏢 Entreprise',
  '📍 Ville',
  '🗺️ Région',
  '📄 Contrat',
  '💶 Salaire',
  '📅 Publié le',
  '🔗 Offre',
  '📝 Description',
  '🔖 Source',
  '✅ Statut candidature',
  '💬 Notes perso',
];

const STATUTS = ['À contacter', 'Contacté', 'En attente', 'Entretien planifié', 'Entretien passé', 'Offre reçue', 'Non retenu', 'Abandonné'];

// ═══════════════════════════════════════════════
//  POINT D'ENTRÉE PRINCIPAL
// ═══════════════════════════════════════════════
function lancerRecherche() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const sheetOffres = getOrCreateSheet(ss, '🔍 Offres Emploi');
  const sheetStats  = getOrCreateSheet(ss, '📊 Dashboard');

  // 1. Offres manuelles
  const lignesManuelles = OFFRES_MANUELLES.map(o => [
    o.titre, o.entreprise, o.ville, o.region, o.contrat, o.salaire,
    o.publie, o.url, o.description, 'Recherche manuelle',
    'À contacter', '',
  ]);

  // 2. Offres France Travail (si credentials configurés)
  let lignesFT = [];
  let tokenValide = false;
  if (CLIENT_ID !== 'VOTRE_CLIENT_ID') {
    try {
      const token = getToken();
      lignesFT = fetchOffresFT(token);
      tokenValide = true;
    } catch (e) {
      Logger.log('France Travail: ' + e.message);
    }
  }

  const toutesLignes = [...lignesManuelles, ...lignesFT];

  // 3. Écriture dans la feuille
  ecrireOffres(sheetOffres, toutesLignes);

  // 4. Dashboard
  ecrireDashboard(sheetStats, toutesLignes);

  // 5. Résumé
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📋 ${lignesManuelles.length} offres issues de la recherche manuelle (Mai 2026)\n` +
    `🤖 ${lignesFT.length} offres récupérées via API France Travail ${tokenValide ? '✅' : '(API non configurée)'}\n\n` +
    `📊 Total : ${toutesLignes.length} offres\n` +
    `🗺️ Zone : Brest → Bordeaux (${DEPARTEMENTS.length} départements)\n\n` +
    (tokenValide ? '' : `⚙️ Pour activer l'API France Travail :\nMenu > 🔍 Recherche Emploi > Configurer API France Travail`)
  );
}

// ═══════════════════════════════════════════════
//  ÉCRITURE DE LA FEUILLE OFFRES
// ═══════════════════════════════════════════════
function ecrireOffres(sheet, lignes) {
  sheet.clearContents();
  sheet.clearFormats();

  const nCols = EN_TETES_OFFRES.length;

  // En-tête
  const hrng = sheet.getRange(1, 1, 1, nCols);
  hrng.setValues([EN_TETES_OFFRES]);
  hrng.setFontWeight('bold')
      .setBackground('#1A73E8')
      .setFontColor('#FFFFFF')
      .setFontSize(11)
      .setHorizontalAlignment('center');
  sheet.setFrozenRows(1);

  if (lignes.length === 0) return;

  // Données
  sheet.getRange(2, 1, lignes.length, nCols).setValues(lignes);

  // Couleurs alternées + lien cliquable
  for (let i = 0; i < lignes.length; i++) {
    const row = i + 2;
    const bg  = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
    sheet.getRange(row, 1, 1, nCols).setBackground(bg);

    const url = lignes[i][7];
    if (url && url.startsWith('http')) {
      sheet.getRange(row, 8).setFormula(`=HYPERLINK("${url}","🔗 Voir l'offre")`);
    }
  }

  // Validation dropdown "Statut candidature" (col 11)
  const statusRng = sheet.getRange(2, 11, lignes.length, 1);
  statusRng.setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUTS, true)
      .build()
  );
  statusRng.setBackground('#E8F5E9');

  // Filtres + redimensionnement
  sheet.getRange(1, 1, sheet.getLastRow(), nCols).createFilter();
  [1,2,3,4,5,6,7,8,9,10,11,12].forEach(c => sheet.autoResizeColumn(c));
  sheet.setColumnWidth(9, 420);  // Description
  sheet.setColumnWidth(12, 200); // Notes perso
}

// ═══════════════════════════════════════════════
//  API FRANCE TRAVAIL
// ═══════════════════════════════════════════════
function getToken() {
  const url  = 'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire';
  const resp = UrlFetchApp.fetch(url, {
    method:      'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: {
      grant_type:    'client_credentials',
      client_id:     CLIENT_ID,
      client_secret: CLIENT_SECRET,
      scope:         'api_offresdemploiv2 o2dsoffre',
    },
    muteHttpExceptions: true,
  });

  const data = JSON.parse(resp.getContentText());
  if (!data.access_token) throw new Error('Token invalide. Vérifiez CLIENT_ID / CLIENT_SECRET.');
  return data.access_token;
}

function fetchOffresFT(token) {
  const seenIds = new Set();
  const lignes  = [];

  SpreadsheetApp.getActive().toast('🤖 Interrogation de l\'API France Travail...', 'Recherche', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const url =
        `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search` +
        `?departement=${dept.code}&motsCles=${encodeURIComponent(terme)}&range=0-149`;

      const resp = UrlFetchApp.fetch(url, {
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
        muteHttpExceptions: true,
      });

      const code = resp.getResponseCode();
      if (code !== 200 && code !== 206) { Utilities.sleep(200); continue; }

      const resultats = JSON.parse(resp.getContentText()).resultats || [];
      for (const job of resultats) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu      = job.lieuTravail    || {};
        const ent       = job.entreprise     || {};
        const sal       = job.salaire        || {};
        const ori       = job.origineOffre   || {};
        const jobUrl    = ori.urlOrigine     ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const desc      = (job.description  || '').replace(/\n/g, ' ').substring(0, 400);
        const salLabel  = sal.libelle        || (sal.de ? `${sal.de}€ - ${sal.jusqua || '?'}€` : 'NC');

        lignes.push([
          job.intitule                          || '',
          ent.nom                               || 'Non communiqué',
          lieu.libelle                          || '',
          dept.nom,
          job.typeContratLibelle || job.typeContrat || '',
          salLabel,
          (job.dateCreation || '').substring(0, 10),
          jobUrl,
          desc + (desc.length >= 400 ? '...' : ''),
          'France Travail API',
          'À contacter',
          '',
        ]);
      }
      Utilities.sleep(150); // anti rate-limit
    }
  }
  return lignes;
}

// ═══════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════
function ecrireDashboard(sheet, lignes) {
  sheet.clearContents();
  sheet.clearFormats();

  sheet.getRange('A1').setValue('📊 DASHBOARD — Recherche Emploi Directeur Opérations / Multi-sites')
    .setFontSize(13).setFontWeight('bold')
    .setBackground('#1A73E8').setFontColor('#FFFFFF');
  sheet.getRange('A1:F1').merge();

  sheet.getRange('A2').setValue(`Généré le : ${new Date().toLocaleDateString('fr-FR')}  |  Zone : Brest → Bordeaux  |  Total : ${lignes.length} offres`)
    .setFontStyle('italic').setBackground('#E8F0FE');
  sheet.getRange('A2:F2').merge();

  // Comptage par région
  const parRegion = {};
  const parStatut = {};
  const parContrat = {};
  lignes.forEach(r => {
    const reg  = (r[3] || 'NC').split(' - ')[0];
    const stat = r[10] || 'NC';
    const cont = (r[4] || 'NC').split(' ')[0];
    parRegion[reg]   = (parRegion[reg]   || 0) + 1;
    parStatut[stat]  = (parStatut[stat]  || 0) + 1;
    parContrat[cont] = (parContrat[cont] || 0) + 1;
  });

  let row = 4;
  const entetes = [['🗺️ Région', 'Nb offres'], ['✅ Statut candidature', 'Nb'], ['📄 Contrat', 'Nb']];
  const datas   = [
    Object.entries(parRegion).sort((a, b) => b[1] - a[1]),
    Object.entries(parStatut).sort((a, b) => b[1] - a[1]),
    Object.entries(parContrat).sort((a, b) => b[1] - a[1]),
  ];
  const cols    = [1, 3, 5];

  for (let t = 0; t < 3; t++) {
    const col = cols[t];
    sheet.getRange(row, col, 1, 2).setValues([entetes[t]])
      .setFontWeight('bold').setBackground('#E8F0FE');
    datas[t].forEach((entry, i) => {
      sheet.getRange(row + 1 + i, col).setValue(entry[0]);
      sheet.getRange(row + 1 + i, col + 1).setValue(entry[1]);
    });
  }

  // Conseils transposabilité
  const rowTips = row + Math.max(...datas.map(d => d.length)) + 3;
  sheet.getRange(rowTips, 1).setValue('💡 Profil transposable hors restauration :')
    .setFontWeight('bold').setBackground('#FFF3E0');
  sheet.getRange(rowTips, 1, 1, 6).merge();

  const tips = [
    ['Directeur régional — Retail / Grande distribution', 'Ajout : directeur régional retail'],
    ['Directeur des opérations — Hôtellerie / Tourisme',  'Ajout : directeur opérations hôtellerie'],
    ['Directeur multi-sites — Coiffure / Beauté / Fitness','Ajout : directeur multi-sites services'],
    ['Directeur d\'exploitation — Santé / Services à la personne','Ajout : directeur exploitation santé'],
  ];
  tips.forEach((tip, i) => {
    sheet.getRange(rowTips + 1 + i, 1).setValue('• ' + tip[0]);
    sheet.getRange(rowTips + 1 + i, 1, 1, 4).merge();
    sheet.getRange(rowTips + 1 + i, 5).setValue('→ MOTS_CLES : ' + tip[1]).setFontStyle('italic');
    sheet.getRange(rowTips + 1 + i, 5, 1, 2).merge();
  });

  [1, 2, 3, 4, 5, 6].forEach(c => sheet.autoResizeColumn(c));
}

// ═══════════════════════════════════════════════
//  UTILITAIRES
// ═══════════════════════════════════════════════
function getOrCreateSheet(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  return sheet;
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer / Actualiser la recherche', 'lancerRecherche')
    .addSeparator()
    .addItem('⚙️  Configurer API France Travail',    'afficherAideAPI')
    .addToUi();
}

function afficherAideAPI() {
  const html = HtmlService.createHtmlOutput(`
    <style>body{font-family:Arial,sans-serif;padding:15px;font-size:13px;}
    h2{color:#1A73E8;} code{background:#f0f0f0;padding:2px 5px;border-radius:3px;}
    ol li{margin-bottom:8px;} a{color:#1A73E8;}</style>
    <h2>⚙️ Configurer l'API France Travail</h2>
    <p>L'API est <strong>gratuite</strong> et permet de récupérer les offres en temps réel.</p>
    <ol>
      <li>Aller sur <a href="https://francetravail.io/data/api" target="_blank">francetravail.io/data/api</a></li>
      <li>Créer un compte (gratuit)</li>
      <li><strong>Mes Applications</strong> → <strong>Créer une application</strong></li>
      <li>Ajouter l'API : <strong>"Offres d'emploi v2"</strong></li>
      <li>Copier le <code>CLIENT_ID</code> et <code>CLIENT_SECRET</code></li>
      <li>Dans ce script, remplacer :<br>
        <code>const CLIENT_ID = 'VOTRE_CLIENT_ID';</code><br>
        <code>const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';</code>
      </li>
      <li>Relancer <strong>"Lancer la recherche"</strong></li>
    </ol>
    <p>✅ Sans API, les <strong>${OFFRES_MANUELLES.length} offres trouvées manuellement</strong> (Mai 2026) sont quand même chargées.</p>
  `).setWidth(520).setHeight(380);
  SpreadsheetApp.getUi().showModalDialog(html, '⚙️ Configuration API France Travail');
}
