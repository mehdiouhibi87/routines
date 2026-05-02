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
//  MOTS-CLÉS — RESTAURATION (onglet principal)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur réseau restauration',
  'directeur de restaurant multi-sites',
  'directeur d\'enseignes restauration',
  'directeur hôtellerie restauration',
  'chef de secteur restauration',
  'responsable opérations restauration',
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — PROFIL TRANSPOSABLE (2ème onglet)
// ═══════════════════════════════════════════════
const MOTS_CLES_TRANSPOSABLE = [
  'directeur régional retail',
  'directeur multi-sites commerce',
  'directeur opérations hôtellerie',
  'directeur exploitation services',
  'directeur régional distribution',
  'directeur multi-sites santé beauté',
  'directeur opérations tourisme',
  'directeur réseau franchise',
  'directeur régional services à la personne',
];

// ═══════════════════════════════════════════════
//  FONCTIONS UTILITAIRES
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

function buildSheet(ss, sheetName, token, motsCles, labelCouleur) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName);
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 URL Offre', '📝 Description (extrait)',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(labelCouleur);
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  const allJobs = [];
  const seenIds = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of motsCles) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail   || {};
        const entreprise = job.entreprise    || {};
        const salaire    = job.salaire       || {};
        const origine    = job.origineOffre  || {};
        const url        = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || '',
          dept.nom,
          job.typeContratLibelle               || job.typeContrat || '',
          salaire.de                           || '',
          salaire.jusqua                       || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 300 ? '...' : ''),
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const urlCell = sheet.getRange(i + 2, 9);
      const jobUrl  = allJobs[i][8];
      if (jobUrl) urlCell.setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
           .setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
    }
  }

  sheet.getRange(1, 1, sheet.getLastRow() || 1, HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 400);

  return allJobs.length;
}

function updateTimestamp(ss, countRestau, countTranspo) {
  let infoSheet = ss.getSheetByName('ℹ️ Infos');
  if (!infoSheet) infoSheet = ss.insertSheet('ℹ️ Infos');
  infoSheet.clearContents();

  const now = new Date();
  const dateStr = Utilities.formatDate(now, Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm');

  const data = [
    ['🔍 Dernière mise à jour', dateStr],
    ['📊 Offres restauration trouvées', countRestau],
    ['📊 Offres profil transposable trouvées', countTranspo],
    ['🗺️ Zone couverte', 'Brest → Bordeaux (18 départements)'],
    ['', ''],
    ['💡 Sites à consulter manuellement', ''],
    ['LinkedIn Nantes', 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes'],
    ['Hellowork Bretagne', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant.html'],
    ['Indeed Aquitaine', 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant'],
    ['APEC cadres', 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration'],
    ['Elior Careers', 'https://www.eliorgroup.com/fr/carriere/offres-d-emploi/directeur-de-restaurant-multi-sites-hf'],
    ['KFC Carrières', 'https://kfcrecrute.postule.fr/'],
    ["L'Hôtellerie-Restauration", 'https://www.lhotellerie-restauration.fr/emplois/direction'],
    ['Macarons Recrutement (CHR)', 'https://www.macarons-recrutement.com'],
    ['RESO 44 Nantes', 'https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/'],
    ['RESO 35 Rennes', 'https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/'],
    ['OuestJob Brest', 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html'],
  ];

  infoSheet.getRange(1, 1, data.length, 2).setValues(data);
  infoSheet.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#34A853').setFontColor('#FFFFFF');
  infoSheet.autoResizeColumn(1);
  infoSheet.autoResizeColumn(2);
}

// ═══════════════════════════════════════════════
//  FONCTION PRINCIPALE
// ═══════════════════════════════════════════════

function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification : ' + e.message);
    return;
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche restauration en cours...', 'Recherche emploi', -1);
  const countRestau = buildSheet(ss, '🍽️ Restauration', token, MOTS_CLES_RESTAURATION, '#1A73E8');

  SpreadsheetApp.getActive().toast('🔄 Recherche profils transposables...', 'Recherche emploi', -1);
  const countTranspo = buildSheet(ss, '🔀 Profil Transposable', token, MOTS_CLES_TRANSPOSABLE, '#E67E22');

  updateTimestamp(ss, countRestau, countTranspo);

  SpreadsheetApp.getActive().toast(`✅ Terminé ! ${countRestau + countTranspo} offres trouvées.`, 'Recherche emploi', 10);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `🍽️  Restauration : ${countRestau} offres\n` +
    `🔀 Transposable  : ${countTranspo} offres\n` +
    `🗺️  Zone : Brest → Bordeaux (${DEPARTEMENTS.length} départements)\n\n` +
    `Consultez aussi l'onglet "ℹ️ Infos" pour les liens manuels.`
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète', 'searchJobs')
    .addToUi();
}
