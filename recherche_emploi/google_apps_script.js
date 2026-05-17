/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites
 * Zones : Brest → Bordeaux | Restauration & secteurs transposables
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Exécuter > searchJobs  (ou utiliser le menu "🔍 Recherche Emploi")
 * 6. Autoriser les permissions demandées
 */

// ═══════════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR OBLIGATOIREMENT
// ═══════════════════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';

// ═══════════════════════════════════════════════════════════
//  DÉPARTEMENTS — Brest → Bordeaux (façade atlantique)
// ═══════════════════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Finistère',          ville: 'Brest / Quimper'     },
  { code: '22', nom: "Côtes-d'Armor",      ville: 'Saint-Brieuc'        },
  { code: '56', nom: 'Morbihan',           ville: 'Lorient / Vannes'    },
  { code: '35', nom: 'Ille-et-Vilaine',    ville: 'Rennes'              },
  { code: '44', nom: 'Loire-Atlantique',   ville: 'Nantes'              },
  { code: '85', nom: 'Vendée',             ville: 'La Roche-sur-Yon'   },
  { code: '49', nom: 'Maine-et-Loire',     ville: 'Angers'              },
  { code: '72', nom: 'Sarthe',             ville: 'Le Mans'             },
  { code: '53', nom: 'Mayenne',            ville: 'Laval'               },
  { code: '79', nom: 'Deux-Sèvres',        ville: 'Niort'               },
  { code: '86', nom: 'Vienne',             ville: 'Poitiers'            },
  { code: '17', nom: 'Charente-Maritime',  ville: 'La Rochelle'         },
  { code: '16', nom: 'Charente',           ville: 'Angoulême'           },
  { code: '87', nom: 'Haute-Vienne',       ville: 'Limoges'             },
  { code: '19', nom: 'Corrèze',            ville: 'Brive'               },
  { code: '24', nom: 'Dordogne',           ville: 'Périgueux'           },
  { code: '47', nom: 'Lot-et-Garonne',     ville: 'Agen'                },
  { code: '33', nom: 'Gironde',            ville: 'Bordeaux'            },
];

// ═══════════════════════════════════════════════════════════
//  MOTS-CLÉS (restauration + secteurs transposables)
// ═══════════════════════════════════════════════════════════
const MOTS_CLES = [
  // — Restauration cœur de cible —
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur secteur restauration collective',
  'responsable opérations restauration',
  'directeur développement restauration',
  // — Hôtellerie / Tourisme —
  "directeur d'exploitation hôtellerie",
  'directeur multi-sites hôtellerie',
  'directeur des opérations hôtel',
  // — Retail / Grande distribution —
  'directeur régional grande distribution',
  'directeur opérations retail',
  'directeur multi-magasins',
  // — Services à la personne / Santé —
  'directeur opérations services à la personne',
  'directeur multi-sites services',
  // — Générique cadre dirigeant —
  'directeur des opérations',
  'directeur multi-sites CDI',
];

// ═══════════════════════════════════════════════════════════
//  COLONNES DU SHEET "Offres Emploi"
// ═══════════════════════════════════════════════════════════
const HEADERS = [
  'Statut',
  'Titre du poste',
  'Entreprise',
  'Ville',
  'Département',
  'Contrat',
  'Salaire Min (€)',
  'Salaire Max (€)',
  'Publié le',
  'Lien',
  'Description (extrait)',
  'Source',
  'ID Offre',
];

const STATUS_OPTIONS = ['🆕 Nouveau', '⭐ Intéressant', '📬 Candidaté', '📞 En cours', '❌ Non retenu', '✅ Retenu'];

// ═══════════════════════════════════════════════════════════
//  AUTHENTIFICATION France Travail
// ═══════════════════════════════════════════════════════════
function getToken_() {
  const url = 'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire';
  const res = UrlFetchApp.fetch(url, {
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

  const data = JSON.parse(res.getContentText());
  if (!data.access_token) {
    throw new Error(
      'Authentification échouée.\n\n' +
      'Vérifiez CLIENT_ID et CLIENT_SECRET.\n' +
      'Inscription gratuite sur : https://francetravail.io/data/api'
    );
  }
  return data.access_token;
}

// ═══════════════════════════════════════════════════════════
//  RECHERCHE PAR DÉPARTEMENT + MOT-CLÉ
// ═══════════════════════════════════════════════════════════
function searchDept_(token, deptCode, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    `?departement=${deptCode}` +
    `&motsCles=${encodeURIComponent(motsCles)}` +
    '&typeContrat=CDI' +
    '&range=0-149';

  const res = UrlFetchApp.fetch(url, {
    method:  'get',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    muteHttpExceptions: true,
  });

  if (res.getResponseCode() === 200) {
    return JSON.parse(res.getContentText()).resultats || [];
  }
  return [];
}

// ═══════════════════════════════════════════════════════════
//  FONCTION PRINCIPALE — Lancer la recherche
// ═══════════════════════════════════════════════════════════
function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // — Feuille principale —
  let sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet) {
    sheet = ss.insertSheet('Offres Emploi');
  } else {
    // Conserver les statuts déjà remplis manuellement
    preserveStatuses_(sheet);
  }
  sheet.clearContents();
  sheet.clearFormats();

  // — En-têtes —
  const hRange = sheet.getRange(1, 1, 1, HEADERS.length);
  hRange.setValues([HEADERS]);
  hRange.setFontWeight('bold');
  hRange.setBackground('#1A73E8');
  hRange.setFontColor('#FFFFFF');
  hRange.setFontSize(11);
  sheet.setFrozenRows(1);

  // — Authentification —
  let token;
  try {
    token = getToken_();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur\n\n' + e.message);
    return;
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements...', 'Recherche emploi', -1);

  const allRows  = [];
  const seenIds  = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const jobs = searchDept_(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail   || {};
        const entreprise = job.entreprise    || {};
        const salaire    = job.salaire       || {};
        const origine    = job.origineOffre  || {};
        const jobUrl     = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const desc       = (job.description || '').replace(/\n/g, ' ').substring(0, 350);
        const salMin     = salaire.de        ? `${salaire.de} ${salaire.unite || ''}`.trim() : '';
        const salMax     = salaire.jusqua    ? `${salaire.jusqua} ${salaire.unite || ''}`.trim() : '';
        const statut     = savedStatuses_[job.id] || '🆕 Nouveau';

        allRows.push([
          statut,
          job.intitule                          || '',
          entreprise.nom                        || 'Non communiqué',
          lieu.libelle                          || dept.ville,
          `${dept.code} — ${dept.nom}`,
          job.typeContratLibelle                || 'CDI',
          salMin,
          salMax,
          (job.dateCreation || '').substring(0, 10),
          jobUrl,
          desc + (desc.length >= 350 ? '…' : ''),
          'France Travail',
          job.id,
        ]);
      }
      Utilities.sleep(120);
    }
  }

  // — Écriture des données —
  if (allRows.length > 0) {
    sheet.getRange(2, 1, allRows.length, HEADERS.length).setValues(allRows);

    // Liens cliquables
    for (let i = 0; i < allRows.length; i++) {
      const jobUrl = allRows[i][9];
      if (jobUrl) {
        sheet.getRange(i + 2, 10).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
    }

    // Validation de liste sur la colonne "Statut"
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(STATUS_OPTIONS, true)
      .build();
    sheet.getRange(2, 1, allRows.length, 1).setDataValidation(statusRule);

    // Couleurs alternées
    for (let i = 0; i < allRows.length; i++) {
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
        .setBackground(i % 2 === 0 ? '#F1F3F4' : '#FFFFFF');
    }

    // Mise en gras du titre
    sheet.getRange(2, 2, allRows.length, 1).setFontWeight('bold');
  }

  // — Mise en forme finale —
  const dataRange = sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length);
  dataRange.createFilter();
  sheet.autoResizeColumns(1, HEADERS.length);
  sheet.setColumnWidth(11, 420); // Description
  sheet.setColumnWidth(10, 120); // Lien
  sheet.setColumnWidth(1,  140); // Statut

  // — Mise à jour feuille Stats —
  updateStats_(ss, allRows);

  SpreadsheetApp.getActive().toast(
    `✅ ${allRows.length} offres CDI trouvées sur 18 départements.`,
    'Recherche emploi', 15
  );
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allRows.length} offres CDI trouvées\n` +
    `🗺️ Zone : Brest → Bordeaux (${DEPARTEMENTS.length} dép.)\n` +
    `🔍 ${MOTS_CLES.length} critères utilisés\n\n` +
    `💡 Utilisez la colonne "Statut" pour suivre vos candidatures.`
  );
}

// ═══════════════════════════════════════════════════════════
//  FEUILLE STATISTIQUES
// ═══════════════════════════════════════════════════════════
function updateStats_(ss, allRows) {
  let statsSheet = ss.getSheetByName('📊 Stats');
  if (!statsSheet) statsSheet = ss.insertSheet('📊 Stats');
  statsSheet.clearContents();
  statsSheet.clearFormats();

  const countByRegion = {};
  const countByStatus = {};

  for (const row of allRows) {
    const region = row[4]; // Département
    const status = row[0]; // Statut
    countByRegion[region] = (countByRegion[region] || 0) + 1;
    countByStatus[status] = (countByStatus[status] || 0) + 1;
  }

  statsSheet.getRange('A1').setValue('📊 Statistiques — Recherche Emploi');
  statsSheet.getRange('A1').setFontSize(14).setFontWeight('bold').setBackground('#1A73E8').setFontColor('#FFFFFF');

  statsSheet.getRange('A3').setValue('Département').setFontWeight('bold');
  statsSheet.getRange('B3').setValue('Nb offres').setFontWeight('bold');
  let row = 4;
  const sortedRegions = Object.entries(countByRegion).sort((a, b) => b[1] - a[1]);
  for (const [region, count] of sortedRegions) {
    statsSheet.getRange(row, 1).setValue(region);
    statsSheet.getRange(row, 2).setValue(count);
    row++;
  }

  statsSheet.getRange('D3').setValue('Statut').setFontWeight('bold');
  statsSheet.getRange('E3').setValue('Nb').setFontWeight('bold');
  let sRow = 4;
  for (const [status, count] of Object.entries(countByStatus)) {
    statsSheet.getRange(sRow, 4).setValue(status);
    statsSheet.getRange(sRow, 5).setValue(count);
    sRow++;
  }

  statsSheet.autoResizeColumns(1, 5);

  const lastRow = Math.max(row, sRow);
  statsSheet.getRange(`A3:B${lastRow}`)
    .setBackground('#E8F0FE');
  statsSheet.getRange(`D3:E${lastRow}`)
    .setBackground('#FEF3E2');
}

// ═══════════════════════════════════════════════════════════
//  CONSERVATION DES STATUTS entre les mises à jour
// ═══════════════════════════════════════════════════════════
let savedStatuses_ = {};

function preserveStatuses_(sheet) {
  savedStatuses_ = {};
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const data = sheet.getRange(2, 1, lastRow - 1, 13).getValues();
  for (const row of data) {
    const id     = row[12]; // colonne ID Offre
    const status = row[0];  // colonne Statut
    if (id && status && status !== '🆕 Nouveau') {
      savedStatuses_[id] = status;
    }
  }
}

// ═══════════════════════════════════════════════════════════
//  MISE À JOUR LÉGÈRE (sans écraser les statuts)
// ═══════════════════════════════════════════════════════════
function refreshJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Offres Emploi');
  if (sheet) preserveStatuses_(sheet);
  searchJobs();
}

// ═══════════════════════════════════════════════════════════
//  EXPORTER EN CSV (dans Drive)
// ═══════════════════════════════════════════════════════════
function exportCSV() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet || sheet.getLastRow() < 2) {
    SpreadsheetApp.getUi().alert('Aucune donnée à exporter. Lancez d\'abord la recherche.');
    return;
  }

  const data = sheet.getDataRange().getValues();
  const csv  = data.map(row =>
    row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
  ).join('\n');

  const fileName = `Offres_Emploi_${new Date().toISOString().substring(0, 10)}.csv`;
  DriveApp.createFile(fileName, csv, MimeType.CSV);
  SpreadsheetApp.getUi().alert(`✅ Exporté : "${fileName}" dans votre Google Drive.`);
}

// ═══════════════════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète',  'searchJobs')
    .addItem('🔄 Rafraîchir (garder les statuts)', 'refreshJobs')
    .addSeparator()
    .addItem('📥 Exporter en CSV (Drive)',        'exportCSV')
    .addToUi();
}
