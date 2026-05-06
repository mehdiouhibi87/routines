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
 * 5. Cliquer sur ▶ Exécuter > searchJobs
 * 6. Autoriser les permissions requises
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
  { code: '29', nom: 'Finistère (Brest/Quimper)' },
  { code: '22', nom: "Côtes-d'Armor (Saint-Brieuc)" },
  { code: '56', nom: 'Morbihan (Lorient/Vannes)' },
  { code: '35', nom: 'Ille-et-Vilaine (Rennes)' },
  { code: '44', nom: 'Loire-Atlantique (Nantes)' },
  { code: '85', nom: 'Vendée (La Roche-sur-Yon)' },
  { code: '49', nom: 'Maine-et-Loire (Angers)' },
  { code: '72', nom: 'Sarthe (Le Mans)' },
  { code: '53', nom: 'Mayenne (Laval)' },
  { code: '79', nom: 'Deux-Sèvres (Niort)' },
  { code: '86', nom: 'Vienne (Poitiers)' },
  { code: '17', nom: 'Charente-Maritime (La Rochelle)' },
  { code: '16', nom: 'Charente (Angoulême)' },
  { code: '87', nom: 'Haute-Vienne (Limoges)' },
  { code: '19', nom: 'Corrèze (Brive)' },
  { code: '24', nom: 'Dordogne (Périgueux)' },
  { code: '47', nom: 'Lot-et-Garonne (Agen)' },
  { code: '33', nom: 'Gironde (Bordeaux)' },
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS DE RECHERCHE
// ═══════════════════════════════════════════════
const MOTS_CLES = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
  'directeur restauration collective',
  'directeur régional hôtellerie',
];

// ═══════════════════════════════════════════════
//  OFFRES COLLECTÉES MANUELLEMENT (toujours affichées)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  ['Directeur d\'Exploitation Restaurant Étoilé & Multi-Activités', 'Non communiqué', 'Pont-Aven / Finistère', 'Bretagne', 'CDI', '', '', '2026-05-06', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', 'Direction + développement multi-activités (gastronomique + hébergement + tea room + boulangerie)'],
  ['Directeur d\'Exploitation Moulin de Rosmadec', 'Non communiqué', 'Pont-Aven', 'Bretagne', 'CDI', '', '', '2026-05-06', 'https://www.macarons-recrutement.com/directeur-dexploitation-moulin-de-rosmadec-en-bretagne/', 'Logement pendant période d\'essai. Salaire attractif + bonus.'],
  ['Directeur d\'Exploitation Hôtel 4* Bord de Mer', 'Non communiqué', 'Côte Atlantique', 'Pays de la Loire', 'CDI', '', '', '2026-05-06', 'https://www.macarons-recrutement.com/directeur-dexploitation-hotel-4-bord-de-mer-pays-de-la-loire/', 'Montée en gamme — hébergement + restaurant + spa + événements'],
  ['Directeur de Restaurant Hôtel 5* & Table Étoilée Michelin', 'Non communiqué', 'Pays Basque (Bordeaux Sud)', 'Nouvelle-Aquitaine', 'CDI', '5000', '5700', '2026-05-06', 'https://www.macarons-recrutement.com/directeur-de-restaurant-hotel-5-et-table-etoilee-michelin-pays-basque/', 'Logement individuel inclus. Disponible immédiatement.'],
  ['Directeur des Opérations Restauration (H/F)', 'Groupe +35 000 restaurants', 'Ouest France / Le Mans zone', 'Pays de la Loire', 'CDI', '', '', '2026-04-01', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', 'Supervision 3-4 restaurants + accompagnement directeurs de site'],
  ['Directeur des Opérations Multi-sites', 'Ferré Hôtels', 'Ouest France', 'Bretagne / Pays de la Loire', 'CDI', '', '', '2026-03-01', 'https://fr.indeed.com/q-directeur-la-restauration-emplois.html', 'Réseau hôtelier indépendant multi-sites'],
  ['Directeur de Restaurant (x28 offres)', 'Divers enseignes', 'Rennes', 'Bretagne', 'CDI/CDD', '', '', '2026-05-06', 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-rennes', '28 postes actifs sur LinkedIn — mai 2026'],
  ['Directeur de Restaurant (x50 offres)', 'Divers enseignes', 'Bordeaux', 'Nouvelle-Aquitaine', 'CDI/CDD', '', '', '2026-05-06', 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux', '50 postes actifs sur LinkedIn — mai 2026'],
  ['Directeur de Restaurant (x21 offres)', 'Divers enseignes', 'Nantes', 'Pays de la Loire', 'CDI/CDD', '', '', '2026-05-06', 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes', '21 postes actifs sur LinkedIn — mai 2026'],
  ['Directeur Régional — Sodexo (x18 offres)', 'Sodexo', 'Ouest France', 'Bretagne / Nouvelle-Aquitaine', 'CDI Cadre', '', '', '2026-05-06', 'https://www.jobijoba.com/fr/emploi/Directeur+regional_Sodexo', '18 offres directeur régional Sodexo — dont postes Ouest'],
  ['Directeur Régional / Opérations — Elior', 'Elior', 'Ouest France', 'Bretagne / Pays de la Loire', 'CDI Cadre', '', '', '2026-05-06', 'https://www.elior.fr/nous-rejoindre/liste-offres-emploi', 'Leader restau. collective — 3500 restaurants France'],
  ['Directeur Opérations — Groupe SEG Holding', 'SEG Holding (O\'Tacos / G La Dalle / Black&White Burger)', 'Nantes Métropole', 'Pays de la Loire', 'CDI', '', '', '2026-02-05', 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes', 'Développement actif métropole nantaise'],
  ['Directeur Régional — Groupe Barrière', 'Groupe Barrière (Casino La Baule)', 'Loire-Atlantique', 'Pays de la Loire', 'CDI Cadre', '', '', '2026-05-06', 'https://www.jobijoba.com/fr/emploi/Barriere/Loire-atlantique', 'Hôtel-casino multi-activités — profil direction opérations'],
  ['Directeur d\'Exploitation Brest / Finistère', 'Divers', 'Brest', 'Bretagne', 'CDI', '', '', '2026-05-06', 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html', 'Portail emploi spécialisé Ouest France — filtrer restauration'],
  ['Directeur de Restaurant Aquitaine (+400 offres)', 'Divers enseignes', 'Aquitaine / Bordeaux', 'Nouvelle-Aquitaine', 'CDI/CDD', '', '', '2026-01-14', 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant', '400+ postes Indeed — janvier 2026'],
];

// ═══════════════════════════════════════════════
//  FONCTIONS PRINCIPALES
// ═══════════════════════════════════════════════

function getToken() {
  const url = 'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire';
  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: {
      grant_type:    'client_credentials',
      client_id:     CLIENT_ID,
      client_secret: CLIENT_SECRET,
      scope:         'api_offresdemploiv2 o2dsoffre',
    },
    muteHttpExceptions: true,
  });

  const data = JSON.parse(response.getContentText());
  if (!data.access_token) {
    throw new Error('Token invalide. Vérifiez CLIENT_ID et CLIENT_SECRET.');
  }
  return data.access_token;
}

function searchForDept(token, dept, motsCles) {
  const url =
    `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search` +
    `?departement=${dept}&motsCles=${encodeURIComponent(motsCles)}&range=0-149`;

  const response = UrlFetchApp.fetch(url, {
    method:  'get',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    muteHttpExceptions: true,
  });

  if (response.getResponseCode() === 200) {
    return JSON.parse(response.getContentText()).resultats || [];
  }
  return [];
}

function applySheetFormatting(sheet, numRows, numCols) {
  const headerRange = sheet.getRange(1, 1, 1, numCols);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  for (let i = 0; i < numRows; i++) {
    const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
    sheet.getRange(i + 2, 1, 1, numCols).setBackground(bg);
  }

  sheet.getRange(1, 1, sheet.getLastRow(), numCols).createFilter();
  for (let c = 1; c <= numCols; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 400);
}

function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ── Onglet 1 : France Travail (API) ──────────────────────────────────────
  let sheetApi = ss.getSheetByName('France Travail — API');
  if (!sheetApi) sheetApi = ss.insertSheet('France Travail — API');
  sheetApi.clearContents();
  sheetApi.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min (€)', '💶 Salaire Max (€)',
    '📅 Publié le', '🔗 URL Offre', '📝 Description (extrait)',
  ];

  sheetApi.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification : ' + e.message);
    return;
  }

  const allJobs = [];
  const seenIds = new Set();

  SpreadsheetApp.getActive().toast('🔍 Recherche France Travail en cours...', 'Recherche emploi', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail  || {};
        const entreprise = job.entreprise   || {};
        const salaire    = job.salaire      || {};
        const origine    = job.origineOffre || {};
        const url        = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule                   || '',
          entreprise.nom                 || 'Non communiqué',
          lieu.libelle                   || '',
          dept.nom,
          job.typeContratLibelle         || job.typeContrat || '',
          salaire.de                     || '',
          salaire.jusqua                 || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 300 ? '...' : ''),
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheetApi.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);
    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][8];
      if (jobUrl) {
        sheetApi.getRange(i + 2, 9).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
    }
  }

  applySheetFormatting(sheetApi, allJobs.length, HEADERS.length);

  // ── Onglet 2 : Offres collectées manuellement ────────────────────────────
  let sheetManuel = ss.getSheetByName('Offres Collectées');
  if (!sheetManuel) sheetManuel = ss.insertSheet('Offres Collectées');
  sheetManuel.clearContents();
  sheetManuel.clearFormats();

  sheetManuel.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

  if (OFFRES_MANUELLES.length > 0) {
    sheetManuel.getRange(2, 1, OFFRES_MANUELLES.length, HEADERS.length).setValues(OFFRES_MANUELLES);
    for (let i = 0; i < OFFRES_MANUELLES.length; i++) {
      const jobUrl = OFFRES_MANUELLES[i][8];
      if (jobUrl) {
        sheetManuel.getRange(i + 2, 9).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
    }
  }

  applySheetFormatting(sheetManuel, OFFRES_MANUELLES.length, HEADERS.length);

  // ── Résumé ───────────────────────────────────────────────────────────────
  SpreadsheetApp.getActive().toast(
    `✅ Terminé ! ${allJobs.length} offres API + ${OFFRES_MANUELLES.length} offres collectées`,
    'Recherche emploi', 10
  );
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres France Travail (API)\n` +
    `📋 ${OFFRES_MANUELLES.length} offres collectées manuellement\n\n` +
    `🗺️ Zones : Brest → Bordeaux (${DEPARTEMENTS.length} départements)\n` +
    `🔍 ${MOTS_CLES.length} critères de recherche utilisés\n\n` +
    `→ Onglet "France Travail — API" : offres temps réel\n` +
    `→ Onglet "Offres Collectées" : offres premium / cabinets`
  );
}

// ── Charger uniquement les offres manuelles (sans API) ────────────────────
function loadManualJobsOnly() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('Offres Collectées');
  if (!sheet) sheet = ss.insertSheet('Offres Collectées');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min (€)', '💶 Salaire Max (€)',
    '📅 Publié le', '🔗 URL Offre', '📝 Description (extrait)',
  ];

  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

  if (OFFRES_MANUELLES.length > 0) {
    sheet.getRange(2, 1, OFFRES_MANUELLES.length, HEADERS.length).setValues(OFFRES_MANUELLES);
    for (let i = 0; i < OFFRES_MANUELLES.length; i++) {
      const jobUrl = OFFRES_MANUELLES[i][8];
      if (jobUrl) {
        sheet.getRange(i + 2, 9).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
    }
  }

  applySheetFormatting(sheet, OFFRES_MANUELLES.length, HEADERS.length);
  SpreadsheetApp.getActive().toast(
    `✅ ${OFFRES_MANUELLES.length} offres chargées dans "Offres Collectées"`,
    'Chargement terminé', 8
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Recherche complète (API + offres collectées)', 'searchJobs')
    .addSeparator()
    .addItem('📋 Charger offres collectées uniquement (sans API)', 'loadManualJobsOnly')
    .addToUi();
}
