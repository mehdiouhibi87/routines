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
  // Secteurs transposables (décommentez pour élargir) :
  // 'directeur régional retail',
  // 'directeur multi-sites services',
  // 'directeur exploitation fitness',
];

// Statuts disponibles dans la colonne "Ma candidature"
const STATUTS = ['À postuler', 'Postulé', 'Entretien', 'Refusé', 'Offre reçue', 'Abandonné'];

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

function searchJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet) sheet = ss.insertSheet('Offres Emploi');

  // Sauvegarder les statuts existants avant de vider la feuille
  const savedStatuses = {};
  if (sheet.getLastRow() > 1) {
    const existingData = sheet.getRange(2, 1, sheet.getLastRow() - 1, 11).getValues();
    for (const row of existingData) {
      const jobId = row[10]; // colonne ID interne
      const statut = row[9]; // colonne Ma candidature
      if (jobId && statut && statut !== 'À postuler' && statut !== '') {
        savedStatuses[jobId] = statut;
      }
    }
  }

  sheet.clearContents();
  sheet.clearFormats();
  sheet.clearNotes();

  // En-têtes
  const HEADERS = [
    '📌 Titre du poste',
    '🏢 Entreprise',
    '📍 Ville',
    '🗺️ Région',
    '📄 Contrat',
    '💶 Salaire',
    '📅 Publié le',
    '🔗 Voir l\'offre',
    '📝 Description (extrait)',
    '✅ Ma candidature',
    '_id',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);
  sheet.hideColumns(11); // Masquer la colonne ID interne

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification : ' + e.message);
    return;
  }

  const allJobs = [];
  const seenIds = new Set();

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements...', 'Recherche emploi', -1);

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

        let salaireTexte = '';
        if (salaire.de && salaire.jusqua) {
          salaireTexte = `${salaire.de}€ - ${salaire.jusqua}€`;
        } else if (salaire.libelle) {
          salaireTexte = salaire.libelle;
        }

        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);
        const statut      = savedStatuses[job.id] || 'À postuler';

        allJobs.push([
          job.intitule                || '',
          entreprise.nom              || 'Non communiqué',
          lieu.libelle                || '',
          dept.nom,
          job.typeContratLibelle      || job.typeContrat || '',
          salaireTexte,
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 350 ? '...' : ''),
          statut,
          job.id,
        ]);
      }
      Utilities.sleep(150); // respecter les limites de l'API
    }
  }

  if (allJobs.length === 0) {
    SpreadsheetApp.getActive().toast('⚠️ Aucune offre trouvée.', 'Recherche emploi', 5);
    return;
  }

  // Écriture des données
  sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

  // Liens cliquables (colonne 8)
  for (let i = 0; i < allJobs.length; i++) {
    const jobUrl = allJobs[i][7];
    if (jobUrl) {
      sheet.getRange(i + 2, 8).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
    }
  }

  // Validation de la colonne Statut (colonne 10)
  const statutRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUTS, true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 10, allJobs.length, 1).setDataValidation(statutRule);

  // Couleurs conditionnelles sur la colonne Statut
  applyStatusColors(sheet, allJobs.length);

  // Couleurs alternées sur les lignes
  for (let i = 0; i < allJobs.length; i++) {
    const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
    sheet.getRange(i + 2, 1, 1, 10).setBackground(bg);
  }

  // Mise en page finale
  sheet.getRange(1, 1, sheet.getLastRow(), 10).createFilter();
  for (let c = 1; c <= 10; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(1, 280);  // Titre
  sheet.setColumnWidth(9, 450);  // Description
  sheet.setColumnWidth(10, 150); // Statut

  // Statistiques dans un onglet dédié
  updateStats(ss, allJobs);

  const derniereMaj = Utilities.formatDate(new Date(), 'Europe/Paris', 'dd/MM/yyyy HH:mm');
  SpreadsheetApp.getActive().toast(`✅ ${allJobs.length} offres trouvées. Mise à jour : ${derniereMaj}`, 'Terminé', 10);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres trouvées\n` +
    `🗺️ 18 départements couverts (Brest → Bordeaux)\n` +
    `🔍 ${MOTS_CLES.length} critères utilisés\n` +
    `📅 Mise à jour : ${derniereMaj}`
  );
}

function applyStatusColors(sheet, nbRows) {
  const colorMap = {
    'À postuler'  : '#E8F5E9', // vert pâle
    'Postulé'     : '#E3F2FD', // bleu pâle
    'Entretien'   : '#FFF8E1', // jaune pâle
    'Offre reçue' : '#F3E5F5', // violet pâle
    'Refusé'      : '#FFEBEE', // rouge pâle
    'Abandonné'   : '#ECEFF1', // gris pâle
  };
  for (let i = 0; i < nbRows; i++) {
    const cell = sheet.getRange(i + 2, 10);
    const val  = cell.getValue();
    if (colorMap[val]) cell.setBackground(colorMap[val]);
  }
}

function updateStats(ss, allJobs) {
  let statsSheet = ss.getSheetByName('📊 Stats');
  if (!statsSheet) statsSheet = ss.insertSheet('📊 Stats');
  statsSheet.clearContents();
  statsSheet.clearFormats();

  const regionCount = {};
  const contratCount = {};
  for (const job of allJobs) {
    const region  = job[3] || 'Autre';
    const contrat = job[4] || 'Autre';
    regionCount[region]  = (regionCount[region]  || 0) + 1;
    contratCount[contrat] = (contratCount[contrat] || 0) + 1;
  }

  const now = Utilities.formatDate(new Date(), 'Europe/Paris', 'dd/MM/yyyy HH:mm');

  statsSheet.getRange('A1').setValue('📊 Statistiques de recherche');
  statsSheet.getRange('A1').setFontWeight('bold').setFontSize(14);
  statsSheet.getRange('A2').setValue(`Dernière mise à jour : ${now}`);
  statsSheet.getRange('A3').setValue(`Total offres trouvées : ${allJobs.length}`);
  statsSheet.getRange('A3').setFontWeight('bold');

  statsSheet.getRange('A5').setValue('Par région').setFontWeight('bold');
  statsSheet.getRange('B5').setValue('Nb offres').setFontWeight('bold');
  let r = 6;
  for (const [region, count] of Object.entries(regionCount).sort((a, b) => b[1] - a[1])) {
    statsSheet.getRange(r, 1).setValue(region);
    statsSheet.getRange(r, 2).setValue(count);
    r++;
  }

  r += 1;
  statsSheet.getRange(r, 1).setValue('Par type de contrat').setFontWeight('bold');
  statsSheet.getRange(r, 2).setValue('Nb offres').setFontWeight('bold');
  r++;
  for (const [contrat, count] of Object.entries(contratCount).sort((a, b) => b[1] - a[1])) {
    statsSheet.getRange(r, 1).setValue(contrat);
    statsSheet.getRange(r, 2).setValue(count);
    r++;
  }

  for (let c = 1; c <= 2; c++) statsSheet.autoResizeColumn(c);
}

// ═══════════════════════════════════════════════
//  MISE À JOUR AUTOMATIQUE QUOTIDIENNE
// ═══════════════════════════════════════════════

/**
 * Lance la recherche tous les matins à 7h (heure de Paris).
 * Exécuter UNE SEULE FOIS depuis le menu "Recherche Emploi > Activer alerte quotidienne".
 */
function setupDailyTrigger() {
  // Supprimer les anciens triggers pour éviter les doublons
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'searchJobs')
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .atHour(7)
    .everyDays(1)
    .inTimezone('Europe/Paris')
    .create();

  SpreadsheetApp.getUi().alert('✅ Alerte quotidienne activée !\nLa recherche se lancera automatiquement chaque matin à 7h.');
}

function disableDailyTrigger() {
  const removed = ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'searchJobs');
  removed.forEach(t => ScriptApp.deleteTrigger(t));
  SpreadsheetApp.getUi().alert(`🔕 ${removed.length} alerte(s) désactivée(s).`);
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche maintenant',       'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer alerte quotidienne (7h/jour)', 'setupDailyTrigger')
    .addItem('🔕 Désactiver l\'alerte quotidienne',     'disableDailyTrigger')
    .addToUi();
}
