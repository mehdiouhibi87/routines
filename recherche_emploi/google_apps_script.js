/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites
 * Zones: Brest → Bordeaux (18 départements)
 * Secteurs: Restauration + secteurs transposables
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
 * 7. (Optionnel) Exécuter setupDailyTrigger() pour une recherche automatique chaque matin
 */

// ═══════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════
//  DÉPARTEMENTS (Brest → Bordeaux, 18 dépts)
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
//  MOTS-CLÉS RESTAURATION (cœur de métier)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur exploitation hôtellerie',
  'responsable opérations restauration',
  'directeur restauration collective',
  'directeur réseau restauration',
  'directeur développement restauration',
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS SECTEURS TRANSPOSABLES
// ═══════════════════════════════════════════════
const MOTS_CLES_TRANSPOSABLES = [
  'directeur régional retail',
  'directeur régional grande distribution',
  'directeur opérations multi-sites',
  'directeur exploitation multi-sites',
  'directeur régional hôtellerie',
  'directeur régional tourisme',
  'directeur opérations services',
  'directeur réseau points de vente',
  'directeur développement réseau',
  'directeur régional franchise',
  'directeur régional fitness',
  'directeur régional services à la personne',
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
    throw new Error('Token invalide. Vérifiez CLIENT_ID et CLIENT_SECRET sur francetravail.io');
  }
  return data.access_token;
}

function searchForDept(token, dept, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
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

function buildRows(jobs, dept, seenIds) {
  const rows = [];
  for (const job of jobs) {
    if (seenIds.has(job.id)) continue;
    seenIds.add(job.id);

    const lieu       = job.lieuTravail  || {};
    const entreprise = job.entreprise   || {};
    const salaire    = job.salaire      || {};
    const origine    = job.origineOffre || {};
    const url        = origine.urlOrigine ||
      `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
    const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

    rows.push([
      job.intitule                         || '',
      entreprise.nom                       || 'Non communiqué',
      lieu.libelle                         || '',
      dept.nom,
      job.typeContratLibelle               || job.typeContrat || '',
      salaire.de                           || '',
      salaire.jusqua                       || '',
      (job.dateCreation || '').substring(0, 10),
      url,
      description + (description.length >= 350 ? '...' : ''),
    ]);
  }
  return rows;
}

function writeSheet(ss, sheetName, rows, headerColor) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName);
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 Voir l\'offre', '📝 Description (extrait)',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(headerColor);
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);

    for (let i = 0; i < rows.length; i++) {
      const urlCell = sheet.getRange(i + 2, 9);
      const jobUrl  = rows[i][8];
      if (jobUrl) {
        urlCell.setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
      const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
      sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 420);

  return rows.length;
}

function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let token;

  SpreadsheetApp.getActive().toast('🔑 Authentification...', 'Recherche emploi', -1);
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n' + e.message);
    return;
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours (restauration)...', 'Recherche emploi', -1);

  const seenResto  = new Set();
  const rowsResto  = [];
  const seenTrans  = new Set();
  const rowsTrans  = [];

  // — Restauration
  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_RESTAURATION) {
      const jobs = searchForDept(token, dept.code, terme);
      rowsResto.push(...buildRows(jobs, dept, seenResto));
      Utilities.sleep(120);
    }
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours (secteurs transposables)...', 'Recherche emploi', -1);

  // — Transposables
  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_TRANSPOSABLES) {
      const jobs = searchForDept(token, dept.code, terme);
      // On exclut les doublons déjà dans la feuille restauration
      rowsTrans.push(...buildRows(jobs, dept, new Set([...seenResto, ...seenTrans])));
      seenTrans.add(...(buildRows(jobs, dept, seenTrans).map(() => null))); // keep seenTrans updated
      Utilities.sleep(120);
    }
  }

  const nResto = writeSheet(ss, '🍽️ Restauration', rowsResto, '#1A73E8');
  const nTrans = writeSheet(ss, '🔄 Secteurs Transposables', rowsTrans, '#34A853');

  // Feuille récap
  writeRecap(ss, nResto, nTrans);

  SpreadsheetApp.getActive().toast(
    `✅ ${nResto} offres restauration · ${nTrans} offres transposables`,
    'Recherche emploi', 15
  );
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `🍽️  ${nResto} offres — Restauration\n` +
    `🔄  ${nTrans} offres — Secteurs transposables\n\n` +
    `🗺️  ${DEPARTEMENTS.length} départements couverts (Brest → Bordeaux)\n` +
    `🔍  ${MOTS_CLES_RESTAURATION.length + MOTS_CLES_TRANSPOSABLES.length} critères de recherche`
  );
}

function writeRecap(ss, nResto, nTrans) {
  let sheet = ss.getSheetByName('📊 Récapitulatif');
  if (!sheet) sheet = ss.insertSheet('📊 Récapitulatif');
  sheet.clearContents();
  sheet.clearFormats();

  const now = new Date().toLocaleString('fr-FR');
  const data = [
    ['📊 RÉCAPITULATIF RECHERCHE EMPLOI', ''],
    ['', ''],
    ['Dernière mise à jour', now],
    ['Zone géographique', 'Brest → Bordeaux (18 départements)'],
    ['', ''],
    ['FEUILLE', 'NOMBRE D\'OFFRES'],
    ['🍽️ Restauration', nResto],
    ['🔄 Secteurs Transposables', nTrans],
    ['TOTAL', nResto + nTrans],
    ['', ''],
    ['SITES À CONSULTER MANUELLEMENT', 'LIEN'],
    ['LinkedIn — Directeur restauration Nantes', 'https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes'],
    ['Indeed — Aquitaine Directeur Restaurant', 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant'],
    ['Hellowork — Directeur opérations Bretagne', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html'],
    ['APEC — Directeur opérations restauration', 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration'],
    ['Macarons Recrutement (spécialisé CHR)', 'https://www.macarons-recrutement.com'],
    ['RESO 44 (cabinet CHR Nantes)', 'https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/'],
    ['L\'Hôtellerie-Restauration — Direction', 'https://www.lhotellerie-restauration.fr/emplois/direction'],
    ['Carrière Restauration', 'https://www.carriere-restauration.com'],
    ['Elior — Offres direction', 'https://www.elior.fr/nous-rejoindre/liste-offres-emploi'],
    ['Crescendo Restauration', 'https://www.crescendo-restauration.fr/recrutement/'],
    ['OuestJob — Brest direction', 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html'],
    ['Bretagne Emploi Tourisme', 'https://bretagne-emploi-tourisme.com/emploi/'],
  ];

  sheet.getRange(1, 1, data.length, 2).setValues(data);

  // Mise en forme
  sheet.getRange(1, 1, 1, 2).merge().setFontWeight('bold').setFontSize(14).setBackground('#1A73E8').setFontColor('#FFFFFF');
  sheet.getRange(6, 1, 1, 2).setFontWeight('bold').setBackground('#34A853').setFontColor('#FFFFFF');
  sheet.getRange(11, 1, 1, 2).setFontWeight('bold').setBackground('#FBBC04').setFontColor('#000000');
  sheet.getRange(9, 1, 1, 2).setFontWeight('bold');

  // Liens cliquables
  for (let i = 12; i <= data.length; i++) {
    const val = data[i - 1][1];
    if (val && val.startsWith('http')) {
      sheet.getRange(i, 2).setFormula(`=HYPERLINK("${val}","Ouvrir")`);
    }
  }

  sheet.autoResizeColumn(1);
  sheet.setColumnWidth(2, 120);
  ss.setActiveSheet(sheet);
}

// ═══════════════════════════════════════════════
//  DÉCLENCHEUR AUTOMATIQUE QUOTIDIEN
// ═══════════════════════════════════════════════

/**
 * Lance une recherche automatique chaque matin à 8h.
 * Exécuter cette fonction UNE SEULE FOIS pour activer.
 * Pour désactiver : Extensions > Apps Script > Déclencheurs > supprimer.
 */
function setupDailyTrigger() {
  // Supprimer les triggers existants pour éviter les doublons
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'searchJobs')
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Déclencheur activé !\n\n' +
    'La recherche se lancera automatiquement chaque matin à 8h.\n\n' +
    'Pour désactiver : Extensions > Apps Script > Déclencheurs'
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche maintenant', 'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer recherche quotidienne (8h)', 'setupDailyTrigger')
    .addToUi();
}
