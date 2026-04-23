/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites
 * Zones : Brest → Bordeaux | Secteur : Restauration + domaines transposables
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants API France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Cliquer sur ▶ Exécuter > searchJobs
 * 6. Autoriser les permissions
 * 7. (Optionnel) ▶ Exécuter > setupWeeklyTrigger pour automatiser chaque lundi
 */

// ═══════════════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════════════════════
//  DÉPARTEMENTS — Brest → Bordeaux (18 dép.)
// ═══════════════════════════════════════════════════════════════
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

// ═══════════════════════════════════════════════════════════════
//  MOTS-CLÉS — Restauration (onglet principal)
// ═══════════════════════════════════════════════════════════════
const MOTS_CLES_RESTAU = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur exploitation hôtellerie',
  'directeur de secteur restauration collective',
  'responsable opérations restauration',
  'directeur réseau restauration',
];

// ═══════════════════════════════════════════════════════════════
//  MOTS-CLÉS — Secteurs transposables (2ème onglet)
// ═══════════════════════════════════════════════════════════════
const MOTS_CLES_AUTRES = [
  'directeur régional retail',
  'directeur opérations commerce',
  'directeur multi-sites services',
  'directeur exploitation réseau',
  'directeur régional hôtellerie tourisme',
  'directeur opérations services à la personne',
  'directeur exploitation franchise',
  'directeur régional grande distribution',
];

// ═══════════════════════════════════════════════════════════════
//  AUTHENTIFICATION FRANCE TRAVAIL
// ═══════════════════════════════════════════════════════════════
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

// ═══════════════════════════════════════════════════════════════
//  RECHERCHE PAR DÉPARTEMENT + MOT-CLÉ
// ═══════════════════════════════════════════════════════════════
function searchForDept(token, deptCode, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    `?departement=${deptCode}&motsCles=${encodeURIComponent(motsCles)}&range=0-149`;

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

// ═══════════════════════════════════════════════════════════════
//  FORMATAGE D'UNE LIGNE
// ═══════════════════════════════════════════════════════════════
function formatRow(job, deptNom) {
  const lieu       = job.lieuTravail  || {};
  const entreprise = job.entreprise   || {};
  const salaire    = job.salaire      || {};
  const origine    = job.origineOffre || {};
  const url        = origine.urlOrigine ||
    `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
  const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

  return [
    job.intitule                                    || '',
    entreprise.nom                                  || 'Non communiqué',
    lieu.libelle                                    || '',
    deptNom,
    job.typeContratLibelle || job.typeContrat        || '',
    salaire.de                                      || '',
    salaire.jusqua                                  || '',
    (job.dateCreation || '').substring(0, 10),
    url,
    description + (description.length >= 350 ? '...' : ''),
  ];
}

// ═══════════════════════════════════════════════════════════════
//  MISE EN FORME D'UN ONGLET
// ═══════════════════════════════════════════════════════════════
function setupSheet(sheet) {
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région / Dép.',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 Lien', '📝 Description (extrait)',
  ];

  const h = sheet.getRange(1, 1, 1, HEADERS.length);
  h.setValues([HEADERS]);
  h.setFontWeight('bold');
  h.setBackground('#1A73E8');
  h.setFontColor('#FFFFFF');
  h.setFontSize(11);
  sheet.setFrozenRows(1);
}

function writeRows(sheet, rows, headerCount) {
  if (rows.length === 0) return;

  sheet.getRange(2, 1, rows.length, headerCount).setValues(rows);

  // Liens cliquables
  for (let i = 0; i < rows.length; i++) {
    const jobUrl = rows[i][8];
    if (jobUrl) {
      sheet.getRange(i + 2, 9).setFormula(
        `=HYPERLINK("${jobUrl.replace(/"/g, '""')}","Voir l'offre")`
      );
    }
    // Couleurs alternées
    const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
    sheet.getRange(i + 2, 1, 1, headerCount).setBackground(bg);
  }

  // Filtre + auto-redimensionnement
  sheet.getRange(1, 1, sheet.getLastRow(), headerCount).createFilter();
  for (let c = 1; c <= headerCount; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 420);
}

// ═══════════════════════════════════════════════════════════════
//  COLLECTE DES OFFRES
// ═══════════════════════════════════════════════════════════════
function collectJobs(token, motsCles) {
  const allJobs = [];
  const seenIds = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of motsCles) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);
        allJobs.push(formatRow(job, dept.nom));
      }
      Utilities.sleep(200);
    }
  }
  return allJobs;
}

// ═══════════════════════════════════════════════════════════════
//  ENTRÉE PRINCIPALE
// ═══════════════════════════════════════════════════════════════
function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const HEADER_COUNT = 10;

  // ── Onglet 1 : Restauration ──────────────────────────────────
  let sheetRestau = ss.getSheetByName('🍽️ Restauration');
  if (!sheetRestau) sheetRestau = ss.insertSheet('🍽️ Restauration');
  setupSheet(sheetRestau);

  // ── Onglet 2 : Autres secteurs ───────────────────────────────
  let sheetAutres = ss.getSheetByName('🔄 Autres Secteurs');
  if (!sheetAutres) sheetAutres = ss.insertSheet('🔄 Autres Secteurs');
  setupSheet(sheetAutres);

  // ── Authentification ─────────────────────────────────────────
  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n' + e.message);
    return;
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche Restauration en cours…', 'Recherche emploi', -1);
  const jobsRestau = collectJobs(token, MOTS_CLES_RESTAU);
  writeRows(sheetRestau, jobsRestau, HEADER_COUNT);

  SpreadsheetApp.getActive().toast('🔄 Recherche Autres Secteurs…', 'Recherche emploi', -1);
  const jobsAutres = collectJobs(token, MOTS_CLES_AUTRES);
  writeRows(sheetAutres, jobsAutres, HEADER_COUNT);

  // ── Mise à jour de la date ───────────────────────────────────
  let sheetLog = ss.getSheetByName('📋 Journal');
  if (!sheetLog) sheetLog = ss.insertSheet('📋 Journal');
  sheetLog.appendRow([
    new Date().toLocaleString('fr-FR'),
    jobsRestau.length + ' offres restauration',
    jobsAutres.length + ' offres autres secteurs',
  ]);

  SpreadsheetApp.getActive().toast(
    `✅ ${jobsRestau.length} offres restauration | ${jobsAutres.length} autres secteurs`,
    'Terminé !', 15
  );
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `🍽️  ${jobsRestau.length} offres — Restauration\n` +
    `🔄  ${jobsAutres.length} offres — Autres secteurs transposables\n` +
    `🗺️  ${DEPARTEMENTS.length} départements couverts (Brest → Bordeaux)\n\n` +
    `Dernière mise à jour : ${new Date().toLocaleString('fr-FR')}`
  );
}

// ═══════════════════════════════════════════════════════════════
//  AUTOMATISATION HEBDOMADAIRE (lundi matin)
// ═══════════════════════════════════════════════════════════════
function setupWeeklyTrigger() {
  // Supprime les anciens triggers pour éviter les doublons
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Automatisation configurée !\n\nLa recherche se lancera automatiquement chaque lundi à 8h.'
  );
}

function removeWeeklyTrigger() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  SpreadsheetApp.getUi().alert('🛑 Automatisation désactivée.');
}

// ═══════════════════════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche maintenant', 'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer relance hebdo (lundi 8h)', 'setupWeeklyTrigger')
    .addItem('🛑 Désactiver la relance auto', 'removeWeeklyTrigger')
    .addToUi();
}
