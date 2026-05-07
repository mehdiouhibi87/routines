/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites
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
 *
 * AUTOMATISATION :
 * → Exécuter setupDailyTrigger() une seule fois pour lancer une recherche automatique chaque matin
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
  { code: '29', nom: 'Finistère',           ville: 'Brest / Quimper'      },
  { code: '22', nom: "Côtes-d'Armor",       ville: 'Saint-Brieuc'         },
  { code: '56', nom: 'Morbihan',            ville: 'Lorient / Vannes'     },
  { code: '35', nom: 'Ille-et-Vilaine',     ville: 'Rennes'               },
  { code: '44', nom: 'Loire-Atlantique',    ville: 'Nantes'               },
  { code: '85', nom: 'Vendée',              ville: 'La Roche-sur-Yon'     },
  { code: '49', nom: 'Maine-et-Loire',      ville: 'Angers'               },
  { code: '72', nom: 'Sarthe',              ville: 'Le Mans'              },
  { code: '53', nom: 'Mayenne',             ville: 'Laval'                },
  { code: '79', nom: 'Deux-Sèvres',         ville: 'Niort'                },
  { code: '86', nom: 'Vienne',              ville: 'Poitiers'             },
  { code: '17', nom: 'Charente-Maritime',   ville: 'La Rochelle / Saintes'},
  { code: '16', nom: 'Charente',            ville: 'Angoulême'            },
  { code: '87', nom: 'Haute-Vienne',        ville: 'Limoges'              },
  { code: '19', nom: 'Corrèze',             ville: 'Brive'                },
  { code: '24', nom: 'Dordogne',            ville: 'Périgueux'            },
  { code: '47', nom: 'Lot-et-Garonne',      ville: 'Agen'                 },
  { code: '33', nom: 'Gironde',             ville: 'Bordeaux'             },
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — RESTAURATION (principal)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur zone restauration',
  'directeur développement restauration',
  'responsable opérations restauration',
  'directeur hôtellerie restauration',
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — SECTEURS TRANSPOSABLES
// ═══════════════════════════════════════════════
const MOTS_CLES_TRANSPOSABLES = [
  'directeur opérations multi-sites',
  'directeur régional réseau',
  'directeur exploitation multi-sites',
  'directeur développement réseau',
  'directeur opérations retail',
  'directeur opérations services',
];

// ═══════════════════════════════════════════════
//  COULEURS
// ═══════════════════════════════════════════════
const COLORS = {
  headerBg:    '#1A73E8',
  headerText:  '#FFFFFF',
  rowEven:     '#F1F3F4',
  rowOdd:      '#FFFFFF',
  newBadge:    '#34A853',
  sheetTab1:   '#1A73E8',
  sheetTab2:   '#F29900',
};

// ═══════════════════════════════════════════════
//  COLONNES
// ═══════════════════════════════════════════════
const HEADERS_ROW = [
  '📌 Titre du poste',
  '🏢 Entreprise',
  '📍 Ville',
  '🗺️ Région / Département',
  '📄 Contrat',
  '💶 Salaire Min (€)',
  '💶 Salaire Max (€)',
  '📅 Publié le',
  '🔗 Voir l\'offre',
  '📝 Description (extrait)',
  '🏷️ Secteur',
  '⭐ Statut',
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
//  REQUÊTE API FRANCE TRAVAIL
// ═══════════════════════════════════════════════
function searchForDept(token, deptCode, motsCles) {
  const url =
    `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search` +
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

// ═══════════════════════════════════════════════
//  FORMATAGE D'UNE FEUILLE
// ═══════════════════════════════════════════════
function setupSheet(sheet) {
  sheet.clearContents();
  sheet.clearFormats();

  const headerRange = sheet.getRange(1, 1, 1, HEADERS_ROW.length);
  headerRange.setValues([HEADERS_ROW]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(COLORS.headerBg);
  headerRange.setFontColor(COLORS.headerText);
  headerRange.setFontSize(11);
  headerRange.setWrap(false);

  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 35);
}

// ═══════════════════════════════════════════════
//  ÉCRITURE DES OFFRES DANS LE SHEET
// ═══════════════════════════════════════════════
function writeJobsToSheet(sheet, jobs, secteurLabel, startRow) {
  if (jobs.length === 0) return startRow;

  const rows = jobs.map((job, i) => {
    const lieu       = job.lieuTravail   || {};
    const entreprise = job.entreprise    || {};
    const salaire    = job.salaire       || {};
    const origine    = job.origineOffre  || {};
    const url        = origine.urlOrigine ||
      `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
    const desc = (job.description || '')
      .replace(/\n+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 350);

    return [
      job.intitule                   || '',
      entreprise.nom                 || 'Non communiqué',
      lieu.libelle                   || '',
      `${job.lieuTravail?.codePostal?.substring(0,2) || ''} – ${lieu.libelle || ''}`,
      job.typeContratLibelle         || job.typeContrat || '',
      salaire.de                     || '',
      salaire.jusqua                 || '',
      (job.dateCreation || '').substring(0, 10),
      url,
      desc + (desc.length >= 350 ? '...' : ''),
      secteurLabel,
      'À candidater',
    ];
  });

  sheet.getRange(startRow, 1, rows.length, HEADERS_ROW.length).setValues(rows);

  // Liens cliquables
  jobs.forEach((job, i) => {
    const origine = job.origineOffre || {};
    const url = origine.urlOrigine ||
      `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
    sheet.getRange(startRow + i, 9)
      .setFormula(`=HYPERLINK("${url}","🔗 Voir l'offre")`);
  });

  // Couleurs alternées
  rows.forEach((_, i) => {
    const bg = (startRow + i) % 2 === 0 ? COLORS.rowEven : COLORS.rowOdd;
    sheet.getRange(startRow + i, 1, 1, HEADERS_ROW.length).setBackground(bg);
  });

  return startRow + rows.length;
}

// ═══════════════════════════════════════════════
//  RECHERCHE PRINCIPALE
// ═══════════════════════════════════════════════
function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Onglet 1 — Restauration
  let sheetResto = ss.getSheetByName('🍽️ Restauration');
  if (!sheetResto) {
    sheetResto = ss.insertSheet('🍽️ Restauration');
    sheetResto.setTabColor(COLORS.sheetTab1);
  }
  setupSheet(sheetResto);

  // Onglet 2 — Secteurs transposables
  let sheetTranspo = ss.getSheetByName('🔀 Secteurs transposables');
  if (!sheetTranspo) {
    sheetTranspo = ss.insertSheet('🔀 Secteurs transposables');
    sheetTranspo.setTabColor(COLORS.sheetTab2);
  }
  setupSheet(sheetTranspo);

  // Authentification
  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur authentification France Travail :\n' + e.message);
    return;
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements...', 'Recherche Emploi', -1);

  const seenIds = new Set();
  const jobsResto = [];
  const jobsTranspo = [];

  // === Restauration ===
  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_RESTAURATION) {
      const results = searchForDept(token, dept.code, terme);
      results.forEach(job => {
        if (!seenIds.has(job.id)) {
          seenIds.add(job.id);
          jobsResto.push(job);
        }
      });
      Utilities.sleep(200);
    }
  }

  // === Secteurs transposables ===
  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_TRANSPOSABLES) {
      const results = searchForDept(token, dept.code, terme);
      results.forEach(job => {
        if (!seenIds.has(job.id)) {
          seenIds.add(job.id);
          jobsTranspo.push(job);
        }
      });
      Utilities.sleep(200);
    }
  }

  // Écriture des résultats
  writeJobsToSheet(sheetResto,   jobsResto,   'Restauration',         2);
  writeJobsToSheet(sheetTranspo, jobsTranspo, 'Secteur transposable', 2);

  // Filtres + redimensionnement
  [sheetResto, sheetTranspo].forEach(sheet => {
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      sheet.getRange(1, 1, lastRow, HEADERS_ROW.length).createFilter();
    }
    for (let c = 1; c <= HEADERS_ROW.length; c++) sheet.autoResizeColumn(c);
    sheet.setColumnWidth(9,  160);  // URL
    sheet.setColumnWidth(10, 420);  // Description
  });

  // Résumé
  const total = jobsResto.length + jobsTranspo.length;
  const msg =
    `✅ Recherche terminée !\n\n` +
    `🍽️  Restauration : ${jobsResto.length} offres\n` +
    `🔀 Secteurs transposables : ${jobsTranspo.length} offres\n` +
    `📊 Total : ${total} offres uniques\n\n` +
    `🗺️  Zone : Brest → Bordeaux (${DEPARTEMENTS.length} départements)\n` +
    `📅 ${new Date().toLocaleDateString('fr-FR')}`;

  SpreadsheetApp.getActive().toast(`✅ ${total} offres trouvées`, 'Recherche Emploi', 15);
  SpreadsheetApp.getUi().alert(msg);
}

// ═══════════════════════════════════════════════
//  DÉCLENCHEUR AUTOMATIQUE QUOTIDIEN
//  → Exécuter UNE SEULE FOIS : setupDailyTrigger()
// ═══════════════════════════════════════════════
function setupDailyTrigger() {
  // Supprime les anciens déclencheurs
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));

  // Nouveau déclencheur : chaque jour à 8h
  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .atHour(8)
    .everyDays(1)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Déclencheur automatique configuré !\n\n' +
    'La recherche se lancera automatiquement chaque matin à 8h00.\n' +
    'Vous n\'avez rien d\'autre à faire.'
  );
}

function removeTriggers() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  SpreadsheetApp.getUi().alert('Déclencheurs supprimés.');
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche maintenant', 'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer la recherche automatique (8h/jour)', 'setupDailyTrigger')
    .addItem('🗑️  Supprimer les déclencheurs', 'removeTriggers')
    .addToUi();
}
