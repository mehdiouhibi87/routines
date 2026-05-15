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
//  DÉPARTEMENTS (Brest → Bordeaux — 18 depts)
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
//  (restauration + domaines transposables)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur zone restauration',
  'directeur réseau restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
];

const MOTS_CLES_TRANSPOSABLES = [
  'directeur opérations multi-sites',
  'directeur régional retail',
  'directeur zone commerce',
  'directeur multi-sites services',
  'directeur exploitation réseau',
];

// Changer à false pour ne chercher que la restauration
const INCLURE_TRANSPOSABLE = true;

// ═══════════════════════════════════════════════
//  OFFRES MANUELLES (collectées via recherche web)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    "Directeur d'Exploitation Restaurant Étoilé & Expansion Multi-Activités",
    entreprise: 'Non communiqué',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  '',
    source:   'Macarons Recrutement',
    url:      'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/',
    notes:    'Direction + développement multi-activités (restaurant étoilé, annexes, hébergement)',
  },
  {
    titre:    'Directeur des Opérations Restauration (H/F)',
    entreprise: 'Groupe +35 000 restaurants',
    ville:    'Le Mans / Ouest',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  '',
    source:   'Talentup',
    url:      'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html',
    notes:    'Supervision 3–4 restaurants + accompagnement des directeurs de site',
  },
  {
    titre:    'Directeur des Opérations (H/F) — Restauration',
    entreprise: 'Cabinet Michael Page',
    ville:    'France Ouest',
    region:   'National / Ouest',
    contrat:  'CDI',
    salaire:  '',
    source:   'Michael Page',
    url:      'https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations',
    notes:    'Cabinet recrutement — postuler directement sur Michael Page',
  },
  {
    titre:    'Directeur de Restaurant H/F',
    entreprise: 'Les Fils à Maman',
    ville:    'Angers',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  '',
    source:   'Welcome to the Jungle',
    url:      'https://www.welcometothejungle.com/fr/companies/les-fils-a-maman/jobs/directeur-de-restaurant_montpellier',
    notes:    'Groupe restauration bistronomique — évolution possible multi-sites',
  },
  {
    titre:    'Directeur des Opérations — Groupe Food',
    entreprise: 'Yam Food',
    ville:    'Paris (national)',
    region:   'National',
    contrat:  'CDI',
    salaire:  '',
    source:   'Welcome to the Jungle',
    url:      'https://www.welcometothejungle.com/fr/companies/yam-food/jobs/directeur-des-operations_paris',
    notes:    'Hors zone géographique — profil directement transposable',
  },
  {
    titre:    'Directeur Régional Multi-sites (transposable)',
    entreprise: 'CDG Conseil',
    ville:    'Nantes / Pays de la Loire',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  '',
    source:   'LinkedIn',
    url:      'https://fr.linkedin.com/jobs/view/directeur-r%C3%A9gional-multi-sites-ehpad-h-f-ouest-france-at-cdg-conseil-3610122661',
    notes:    'Secteur santé/EHPAD — management multi-sites identique à la restauration',
  },
  {
    titre:    'Directeur Région Ouest (x offres APEC)',
    entreprise: 'Divers',
    ville:    'Ouest France',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire:  '',
    source:   'APEC',
    url:      'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+REGION+OUEST',
    notes:    'Cadres confirmés — filtrer par secteur restauration/hôtellerie',
  },
  {
    titre:    'Directeur Régional Sud-Ouest (x offres APEC)',
    entreprise: 'Divers',
    ville:    'Bordeaux / Nouvelle-Aquitaine',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  '',
    source:   'APEC',
    url:      'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+REGIONAL+Sud+Ouest',
    notes:    'Cadres confirmés — filtrer par secteur restauration/hôtellerie',
  },
  {
    titre:    'Directeur des Opérations Restauration (Nouvelle-Aquitaine)',
    entreprise: 'Divers',
    ville:    'Nouvelle-Aquitaine',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  '',
    source:   "L'Hôtellerie-Restauration",
    url:      'https://www.lhotellerie-restauration.fr/emploi-directeur-regional/nouvelle-aquitaine',
    notes:    'Site spécialisé restauration — actualisation quotidienne',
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
    throw new Error('Token invalide. Vérifiez CLIENT_ID et CLIENT_SECRET.\nDétail : ' + response.getContentText());
  }
  return data.access_token;
}

function searchForDept(token, dept, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    '?departement=' + dept +
    '&motsCles=' + encodeURIComponent(motsCles) +
    '&range=0-149';

  const response = UrlFetchApp.fetch(url, {
    method:  'get',
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
    muteHttpExceptions: true,
  });

  if (response.getResponseCode() === 200) {
    const body = JSON.parse(response.getContentText());
    return body.resultats || [];
  }
  return [];
}

function styleSheet(sheet, nbRows, nbCols) {
  const headerRange = sheet.getRange(1, 1, 1, nbCols);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  for (let i = 0; i < nbRows; i++) {
    const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
    sheet.getRange(i + 2, 1, 1, nbCols).setBackground(bg);
  }

  sheet.getRange(1, 1, sheet.getLastRow(), nbCols).createFilter();
  for (let c = 1; c <= nbCols; c++) sheet.autoResizeColumn(c);
}

// ─── Feuille 1 : résultats France Travail API ───────────────────────────────

function searchJobs() {
  const ss   = SpreadsheetApp.getActiveSpreadsheet();
  let sheet  = ss.getSheetByName('📋 France Travail API');
  if (!sheet) sheet = ss.insertSheet('📋 France Travail API');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste',
    '🏢 Entreprise',
    '📍 Ville',
    '🗺️ Région',
    '📄 Contrat',
    '💶 Salaire Min (€)',
    '💶 Salaire Max (€)',
    '📅 Publié le',
    '🔗 Lien offre',
    '📝 Description (extrait)',
  ];

  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n' + e.message);
    return;
  }

  const allMotsCles = INCLURE_TRANSPOSABLE
    ? MOTS_CLES_RESTAURATION.concat(MOTS_CLES_TRANSPOSABLES)
    : MOTS_CLES_RESTAURATION;

  const allJobs = [];
  const seenIds = new Set();

  SpreadsheetApp.getActive().toast('🔍 Interrogation de l\'API France Travail...', 'En cours', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of allMotsCles) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail  || {};
        const entreprise = job.entreprise   || {};
        const salaire    = job.salaire      || {};
        const origine    = job.origineOffre || {};
        const url        = origine.urlOrigine ||
          ('https://candidat.francetravail.fr/offres/recherche/detail/' + job.id);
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
          description + (description.length >= 300 ? '…' : ''),
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);
    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][8];
      if (jobUrl) {
        sheet.getRange(i + 2, 9).setFormula('=HYPERLINK("' + jobUrl + '","Voir l\'offre")');
      }
    }
    styleSheet(sheet, allJobs.length, HEADERS.length);
    sheet.setColumnWidth(10, 420);
  }

  SpreadsheetApp.getActive().toast('✅ ' + allJobs.length + ' offres trouvées !', 'Terminé', 10);
  SpreadsheetApp.getUi().alert(
    '✅ Recherche terminée !\n\n' +
    '📊 ' + allJobs.length + ' offres trouvées\n' +
    '🗺️ Zones : Brest → Bordeaux (' + DEPARTEMENTS.length + ' départements)\n' +
    '🔍 ' + allMotsCles.length + ' critères de recherche\n\n' +
    'Consultez la feuille "📋 France Travail API"'
  );
}

// ─── Feuille 2 : offres collectées manuellement ─────────────────────────────

function loadManualJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('🔎 Offres Manuelles');
  if (!sheet) sheet = ss.insertSheet('🔎 Offres Manuelles');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste',
    '🏢 Entreprise',
    '📍 Ville / Zone',
    '🗺️ Région',
    '📄 Contrat',
    '💶 Salaire',
    '📡 Source',
    '🔗 URL',
    '📝 Notes',
  ];

  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

  const rows = OFFRES_MANUELLES.map(o => [
    o.titre, o.entreprise, o.ville, o.region,
    o.contrat, o.salaire, o.source, o.url, o.notes,
  ]);

  sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);

  for (let i = 0; i < rows.length; i++) {
    const jobUrl = rows[i][7];
    if (jobUrl) {
      sheet.getRange(i + 2, 8).setFormula('=HYPERLINK("' + jobUrl + '","Voir l\'offre")');
    }
  }

  styleSheet(sheet, rows.length, HEADERS.length);
  sheet.setColumnWidth(9, 380);

  SpreadsheetApp.getActive().toast('✅ ' + rows.length + ' offres manuelles chargées !', 'Offres manuelles', 8);
}

// ─── Feuille 3 : plateformes à surveiller ───────────────────────────────────

function loadPlatforms() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('🌐 Plateformes à surveiller');
  if (!sheet) sheet = ss.insertSheet('🌐 Plateformes à surveiller');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = ['🌐 Plateforme', '🔗 Lien direct recherche', '📊 Nb offres estimé', '🎯 Spécialité'];
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);

  const platforms = [
    ['LinkedIn',                   'https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois',                            '10–20 nouvelles/mois',    'Cadres — réseau professionnel'],
    ['APEC',                       'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration', 'Variable', 'Cadres confirmés uniquement'],
    ['Hellowork — Dir. Operations','https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html',                   '250+ offres France',      'Généraliste cadres'],
    ['Indeed — Dir. Restaurant',   'https://fr.indeed.com/q-directeur-la-restauration-emplois.html',                               '25 000+ France',          'Toutes catégories'],
    ['Macarons Recrutement',       'https://www.macarons-recrutement.com',                                                          'Cabinet spécialisé',      'Restauration gastronomique'],
    ["L'Hôtellerie-Restauration",  'https://www.lhotellerie-restauration.fr/emplois/direction',                                    'Quotidien',               'Spécialisé secteur'],
    ['Welcome to the Jungle',      'https://www.welcometothejungle.com/fr/pages/emploi-directeur-de-restaurant',                   'Variable',                'Entreprises qualitatives'],
    ['Carrière Restauration',      'https://carriere-restauration.com/',                                                            'Variable',                'Spécialisé restauration'],
    ['OuestJob',                   'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html',                   'Régional',                'Ouest France spécialisé'],
    ['Michael Page',               'https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations',                               'Cabinet premium',         'Cadres dirigeants'],
    ['Glassdoor',                  'https://www.glassdoor.fr/Emploi/directeur-des-op%C3%A9rations-emplois-SRCH_KO0,24.htm',       '368+ offres France',      'Avis + salaires visibles'],
    ['RESO France (Nantes)',       'https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/',                    'Régional',                'Recrutement CHR Nantes'],
    ['Bretagne Emploi Tourisme',   'https://bretagne-emploi-tourisme.com/emploi/',                                                  'Régional',                'Bretagne — tourisme/restau'],
    ['Tourisme Espaces',           'https://www.tourisme-espaces.com/emplois-stage/offres-emplois-tourisme.html',                  'Variable',                'Tourisme + hôtellerie'],
  ];

  sheet.getRange(2, 1, platforms.length, HEADERS.length).setValues(platforms);

  for (let i = 0; i < platforms.length; i++) {
    const url = platforms[i][1];
    sheet.getRange(i + 2, 2).setFormula('=HYPERLINK("' + url + '","Accéder")');
  }

  styleSheet(sheet, platforms.length, HEADERS.length);
  SpreadsheetApp.getActive().toast('✅ Plateformes chargées !', 'Plateformes', 5);
}

// ─── Tout en une fois ────────────────────────────────────────────────────────

function runAll() {
  loadManualJobs();
  loadPlatforms();
  searchJobs(); // lance l'API France Travail en dernier (plus long)
}

// ═══════════════════════════════════════════════
//  MENU GOOGLE SHEETS
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Tout lancer (API + manuelles + plateformes)', 'runAll')
    .addSeparator()
    .addItem('📋 Offres France Travail (API)', 'searchJobs')
    .addItem('🔎 Charger offres manuelles', 'loadManualJobs')
    .addItem('🌐 Plateformes à surveiller', 'loadPlatforms')
    .addToUi();
}
