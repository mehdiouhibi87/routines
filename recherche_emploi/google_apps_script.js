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
  { code: '29', nom: 'Finistère (Brest/Quimper)',          region: 'Bretagne' },
  { code: '22', nom: "Côtes-d'Armor (Saint-Brieuc)",       region: 'Bretagne' },
  { code: '56', nom: 'Morbihan (Lorient/Vannes)',           region: 'Bretagne' },
  { code: '35', nom: 'Ille-et-Vilaine (Rennes)',            region: 'Bretagne' },
  { code: '44', nom: 'Loire-Atlantique (Nantes)',           region: 'Pays de la Loire' },
  { code: '85', nom: 'Vendée (La Roche-sur-Yon)',           region: 'Pays de la Loire' },
  { code: '49', nom: 'Maine-et-Loire (Angers)',             region: 'Pays de la Loire' },
  { code: '72', nom: 'Sarthe (Le Mans)',                    region: 'Pays de la Loire' },
  { code: '53', nom: 'Mayenne (Laval)',                     region: 'Pays de la Loire' },
  { code: '79', nom: 'Deux-Sèvres (Niort)',                 region: 'Nouvelle-Aquitaine' },
  { code: '86', nom: 'Vienne (Poitiers)',                   region: 'Nouvelle-Aquitaine' },
  { code: '17', nom: 'Charente-Maritime (La Rochelle)',     region: 'Nouvelle-Aquitaine' },
  { code: '16', nom: 'Charente (Angoulême)',                region: 'Nouvelle-Aquitaine' },
  { code: '87', nom: 'Haute-Vienne (Limoges)',              region: 'Nouvelle-Aquitaine' },
  { code: '19', nom: 'Corrèze (Brive)',                     region: 'Nouvelle-Aquitaine' },
  { code: '24', nom: 'Dordogne (Périgueux)',                region: 'Nouvelle-Aquitaine' },
  { code: '47', nom: 'Lot-et-Garonne (Agen)',              region: 'Nouvelle-Aquitaine' },
  { code: '33', nom: 'Gironde (Bordeaux)',                  region: 'Nouvelle-Aquitaine' },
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
  'directeur de restaurant',
  'area manager restauration',
  'directeur secteur restauration collective',
  'responsable multi-restaurants',
];

// ═══════════════════════════════════════════════
//  OFFRES MANUELLES (collectées hors API)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    "Directeur d'Exploitation Restaurant Étoilé & Multi-Activités",
    entreprise: 'Non communiqué',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/',
    notes:    'Direction + développement multi-activités — cabinet Macarons Recrutement',
  },
  {
    titre:    'Directeur des Opérations Restauration (H/F)',
    entreprise: 'Groupe +35 000 restaurants',
    ville:    'Le Mans / Ouest France',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html',
    notes:    'Supervision 3-4 restaurants + accompagnement directeurs — Talentup',
  },
  {
    titre:    'Directeur des Opérations (H/F)',
    entreprise: 'Non communiqué',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://candidat.francetravail.fr/offres/recherche/detail/207QPMF',
    notes:    'Offre France Travail réf. 207QPMF — vérifier disponibilité',
  },
  {
    titre:    'Directeur de Restaurant (H/F) — CDI',
    entreprise: 'Breizh Café',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://nousrejoindre.breizhcafe.com/jobs/7118872-directeur-de-restaurant-h-f-cdi',
    notes:    'Groupe de crêperies haut de gamme, plusieurs établissements',
  },
  {
    titre:    'Directeur de Restaurant — Popeyes',
    entreprise: 'Popeyes',
    ville:    'Vannes (56)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://fr.indeed.com/q-directeur-restaurant-popeyes-emplois.html',
    notes:    "Directeur de restaurant franchise — possibilité d'évolution multi-sites",
  },
  {
    titre:    'Directeur de Restaurant — Popeyes',
    entreprise: 'Popeyes',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://www.hellowork.com/fr-fr/emplois/75929129.html',
    notes:    'CDI Directeur de restaurant Nantes — HelloWork réf. 75929129',
  },
  {
    titre:    'Directeur Régional Restauration (x15 offres)',
    entreprise: 'Divers',
    ville:    'Nouvelle-Aquitaine',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI/CDD',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://www.optioncarriere.com/emploi-directeur-regional-restauration/nouvelle-aquitaine-24102.html',
    notes:    '15 offres actives Nouvelle-Aquitaine — OptionCarrière',
  },
  {
    titre:    'Directeur des Opérations (x60 offres)',
    entreprise: 'Divers',
    ville:    'Rennes / Bretagne',
    region:   'Bretagne',
    contrat:  'CDI/CDD',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois-rennes',
    notes:    '60 offres actives sur LinkedIn — inclut hors restauration',
  },
  {
    titre:    'Directeur des Opérations (x15 offres)',
    entreprise: 'Divers',
    ville:    'Nouvelle-Aquitaine',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI/CDD',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois-garos',
    notes:    '15 offres actives sur LinkedIn Nouvelle-Aquitaine',
  },
  {
    titre:    "Directeur d'Exploitation Brest (CDI/CDD/Intérim)",
    entreprise: 'Divers',
    ville:    'Brest (29)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html',
    notes:    'Portail OuestJob — spécialisé emploi Bretagne/Pays de la Loire',
  },
  {
    titre:    'Directeur de Restaurant Aquitaine (+400 offres)',
    entreprise: 'Divers',
    ville:    'Aquitaine',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI/CDD',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-01',
    url:      'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant',
    notes:    '+400 postes recensés début 2026 — Indeed Aquitaine',
  },
  {
    titre:    'Directeur Restauration Collective Bretagne (divers)',
    entreprise: 'Divers',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://fr.jobeka.com/emplois-directeur-restauration-collective',
    notes:    '+16 000 offres France dont Bretagne — Jobeka',
  },
  {
    titre:    'Directeur des Opérations Multi-sites',
    entreprise: 'FERRÉ HÔTELS',
    ville:    'Ouest France',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '',
    salaire_max: '',
    date:     '2026-04',
    url:      'https://fr.indeed.com/q-directeur-la-restauration-emplois.html',
    notes:    'Groupe hôtelier multi-sites — actif au recrutement',
  },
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

function setupSheet(ss, sheetName, headers, headerColor) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName);
  sheet.clearContents();
  sheet.clearFormats();

  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(headerColor || '#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  return sheet;
}

function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ── Onglet 1 : Offres France Travail (API) ──────────────────────────────
  const API_HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 Offre', '📝 Description (extrait)', '✅ Statut',
  ];
  const apiSheet = setupSheet(ss, '📡 France Travail (API)', API_HEADERS, '#1A73E8');

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur authentification France Travail :\n' + e.message +
      '\n\nLes offres manuelles seront quand même chargées dans l\'onglet "Offres Manuelles".');
    buildManualSheet(ss);
    return;
  }

  const allJobs  = [];
  const seenIds  = new Set();

  SpreadsheetApp.getActive().toast('🔍 Recherche API France Travail...', 'Recherche emploi', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail    || {};
        const entreprise = job.entreprise     || {};
        const salaire    = job.salaire        || {};
        const origine    = job.origineOffre   || {};
        const jobUrl     = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || '',
          dept.region,
          job.typeContratLibelle               || job.typeContrat || '',
          salaire.de                           || '',
          salaire.jusqua                       || '',
          (job.dateCreation || '').substring(0, 10),
          jobUrl,
          description + (description.length >= 300 ? '…' : ''),
          'À contacter',
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    apiSheet.getRange(2, 1, allJobs.length, API_HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][8];
      if (jobUrl) {
        apiSheet.getRange(i + 2, 9).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
      apiSheet.getRange(i + 2, 1, 1, API_HEADERS.length)
        .setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
    }
  }

  apiSheet.getRange(1, 1, Math.max(apiSheet.getLastRow(), 1), API_HEADERS.length).createFilter();
  for (let c = 1; c <= API_HEADERS.length; c++) apiSheet.autoResizeColumn(c);
  apiSheet.setColumnWidth(10, 380);

  // ── Onglet 2 : Offres manuelles / web ───────────────────────────────────
  buildManualSheet(ss);

  SpreadsheetApp.getActive().toast(
    `✅ ${allJobs.length} offres API + ${OFFRES_MANUELLES.length} offres manuelles.`,
    'Recherche terminée', 10
  );
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📡 ${allJobs.length} offres France Travail (API)\n` +
    `📋 ${OFFRES_MANUELLES.length} offres collectées manuellement\n\n` +
    `🗺️ ${DEPARTEMENTS.length} départements couverts (Brest → Bordeaux)\n` +
    `🔍 ${MOTS_CLES.length} critères de recherche`
  );
}

function buildManualSheet(ss) {
  const MAN_HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 Offre', '📝 Notes', '✅ Statut',
  ];
  const manSheet = setupSheet(ss, '📋 Offres Manuelles', MAN_HEADERS, '#0F9D58');

  const rows = OFFRES_MANUELLES.map(o => [
    o.titre, o.entreprise, o.ville, o.region,
    o.contrat, o.salaire_min, o.salaire_max,
    o.date, o.url, o.notes, 'À contacter',
  ]);

  manSheet.getRange(2, 1, rows.length, MAN_HEADERS.length).setValues(rows);

  for (let i = 0; i < rows.length; i++) {
    const jobUrl = rows[i][8];
    if (jobUrl) {
      manSheet.getRange(i + 2, 9).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
    }
    manSheet.getRange(i + 2, 1, 1, MAN_HEADERS.length)
      .setBackground(i % 2 === 0 ? '#F1FAF5' : '#FFFFFF');
  }

  manSheet.getRange(1, 1, Math.max(manSheet.getLastRow(), 1), MAN_HEADERS.length).createFilter();
  for (let c = 1; c <= MAN_HEADERS.length; c++) manSheet.autoResizeColumn(c);
  manSheet.setColumnWidth(9, 120);
  manSheet.setColumnWidth(10, 380);
}

// Lance uniquement les offres manuelles (sans token API)
function loadManualOffersOnly() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  buildManualSheet(ss);
  SpreadsheetApp.getActive().toast(
    `✅ ${OFFRES_MANUELLES.length} offres manuelles chargées.`, 'Offres manuelles', 8
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète (API + manuelles)', 'searchJobs')
    .addSeparator()
    .addItem('📋 Charger offres manuelles seulement (sans API)', 'loadManualOffersOnly')
    .addToUi();
}
