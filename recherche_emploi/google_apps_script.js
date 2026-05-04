/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites
 * Zones: Brest → Bordeaux (18 départements, Bretagne + PDL + Nouvelle-Aquitaine)
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script → coller ce code (remplacer tout)
 * 3. Obtenir des identifiants API France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 4. ▶ Exécuter > searchJobs
 * 5. Autoriser les permissions (1 seule fois)
 *
 * AUTOMATISATION HEBDOMADAIRE :
 * 6. ▶ Exécuter > setupWeeklyTrigger  (lance la recherche chaque lundi matin)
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
//  MOTS-CLÉS — Restauration + domaines transposables
// ═══════════════════════════════════════════════
const MOTS_CLES = [
  // Restauration (cœur de cible)
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur hôtellerie restauration',
  'responsable opérations restauration',
  'animateur réseau restauration',
  // Hôtellerie & tourisme (transposable)
  'directeur exploitation hôtellerie',
  'directeur opérations hôtels',
  'directeur régional hôtellerie',
  // Retail / grande distribution (transposable)
  'directeur régional commerce',
  'directeur opérations réseau',
  'directeur multi-sites commerce',
  // Services / fitness / beauté (transposable)
  'directeur opérations services',
  'directeur réseau franchises',
];

// ═══════════════════════════════════════════════
//  AUTHENTIFICATION FRANCE TRAVAIL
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

// ═══════════════════════════════════════════════
//  RECHERCHE PAR DÉPARTEMENT + MOT-CLÉ
// ═══════════════════════════════════════════════
function searchForDept(token, dept, motsCles, retries) {
  if (retries === undefined) retries = 3;
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    '?departement=' + dept +
    '&motsCles=' + encodeURIComponent(motsCles) +
    '&range=0-149';

  for (let attempt = 0; attempt < retries; attempt++) {
    const response = UrlFetchApp.fetch(url, {
      method:  'get',
      headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
      muteHttpExceptions: true,
    });

    const code = response.getResponseCode();
    if (code === 200) {
      const parsed = JSON.parse(response.getContentText());
      return parsed.resultats || [];
    }
    if (code === 429) {
      // Rate limit — attendre avant de réessayer
      Utilities.sleep(2000 * (attempt + 1));
      continue;
    }
    if (code === 401) {
      throw new Error('Token expiré ou invalide (401).');
    }
    // Autre erreur non critique — on continue
    return [];
  }
  return [];
}

// ═══════════════════════════════════════════════
//  FONCTION PRINCIPALE
// ═══════════════════════════════════════════════
function searchJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet) sheet = ss.insertSheet('Offres Emploi');

  // Archiver l'ancienne feuille si elle contient des données
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    const archiveName = 'Archivé ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy');
    sheet.copyTo(ss).setName(archiveName);
  }
  sheet.clearContents();
  sheet.clearFormats();

  // En-têtes
  const HEADERS = [
    'Titre du poste', 'Entreprise', 'Ville', 'Département',
    'Contrat', 'Salaire Min (€)', 'Salaire Max (€)',
    'Publié le', 'Voir l\'offre', 'Description (extrait)',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('Erreur authentification : ' + e.message);
    return;
  }

  const allJobs = [];
  const seenIds = new Set();

  SpreadsheetApp.getActive().toast('Recherche en cours... (' + DEPARTEMENTS.length + ' départements x ' + MOTS_CLES.length + ' termes)', 'Recherche emploi', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      let jobs;
      try {
        jobs = searchForDept(token, dept.code, terme);
      } catch (e) {
        Logger.log('Erreur dept ' + dept.code + ' / "' + terme + '" : ' + e.message);
        continue;
      }

      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail   || {};
        const entreprise = job.entreprise    || {};
        const salaire    = job.salaire       || {};
        const origine    = job.origineOffre  || {};
        const url        = origine.urlOrigine ||
          'https://candidat.francetravail.fr/offres/recherche/detail/' + job.id;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

        allJobs.push([
          job.intitule                            || '',
          entreprise.nom                          || 'Non communiqué',
          lieu.libelle                            || '',
          dept.nom,
          job.typeContratLibelle || job.typeContrat || '',
          salaire.de                              || '',
          salaire.jusqua                          || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 350 ? '...' : ''),
        ]);
      }
      Utilities.sleep(200);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][8];
      if (jobUrl) {
        sheet.getRange(i + 2, 9).setFormula('=HYPERLINK("' + jobUrl + '","Voir")');
      }
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
        .setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
    }
  }

  // Filtre + redimensionnement
  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 420);

  // Cellule "Dernière mise à jour"
  const infoCell = sheet.getRange(sheet.getLastRow() + 2, 1);
  infoCell.setValue('Dernière recherche : ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm'));
  infoCell.setFontStyle('italic');
  infoCell.setFontColor('#888888');

  SpreadsheetApp.getActive().toast('Terminé ! ' + allJobs.length + ' offres trouvées.', 'Recherche emploi', 10);
  SpreadsheetApp.getUi().alert(
    'Recherche terminée !\n\n' +
    allJobs.length + ' offres trouvées\n' +
    DEPARTEMENTS.length + ' départements couverts (Brest → Bordeaux)\n' +
    MOTS_CLES.length + ' critères de recherche utilisés\n\n' +
    'Conseil : activez les filtres sur la colonne "Contrat" pour ne garder que les CDI.'
  );
}

// ═══════════════════════════════════════════════
//  DÉCLENCHEUR HEBDOMADAIRE (optionnel)
// ═══════════════════════════════════════════════
function setupWeeklyTrigger() {
  // Supprime les anciens déclencheurs searchJobs pour éviter les doublons
  ScriptApp.getProjectTriggers()
    .filter(function(t) { return t.getHandlerFunction() === 'searchJobs'; })
    .forEach(function(t) { ScriptApp.deleteTrigger(t); });

  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert('Déclencheur créé : la recherche se lancera automatiquement chaque lundi à 8h.');
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Recherche Emploi')
    .addItem('Lancer la recherche maintenant', 'searchJobs')
    .addSeparator()
    .addItem('Activer la recherche automatique (lundi 8h)', 'setupWeeklyTrigger')
    .addToUi();
}
