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
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
  'directeur général restauration',
  'directeur réseau restauration',
];

const MOTS_CLES_TRANSPOSABLE = [
  'directeur régional retail',
  'directeur opérations multi-sites',
  'directeur exploitation multi-sites',
  'directeur régional distribution',
  'directeur opérations services',
  'directeur exploitation tourisme',
];

// Pour la compatibilité avec le code existant
const MOTS_CLES = MOTS_CLES_RESTAURATION;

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
  sheet.clearContents();
  sheet.clearFormats();

  // En-têtes
  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 URL Offre', '📝 Description (extrait)',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);

  // Gel de la ligne d'en-tête
  sheet.setFrozenRows(1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification : ' + e.message);
    return;
  }

  const allJobs  = [];
  const seenIds  = new Set();
  let   rowIndex = 2;

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours... patience', 'Recherche emploi', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu      = job.lieuTravail       || {};
        const entreprise = job.entreprise       || {};
        const salaire   = job.salaire           || {};
        const origine   = job.origineOffre      || {};
        const region    = dept.nom;
        const url       = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        const row = [
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || '',
          region,
          job.typeContratLibelle               || job.typeContrat || '',
          salaire.de                           || '',
          salaire.jusqua                       || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 300 ? '...' : ''),
        ];

        allJobs.push(row);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    // Lien cliquable sur la colonne URL
    for (let i = 0; i < allJobs.length; i++) {
      const urlCell = sheet.getRange(i + 2, 9);
      const jobUrl  = allJobs[i][8];
      if (jobUrl) {
        urlCell.setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
    }

    // Couleurs alternées
    for (let i = 0; i < allJobs.length; i++) {
      const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
      sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);
    }
  }

  // Filtre + redimensionnement
  sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 400); // Description plus large

  SpreadsheetApp.getActive().toast(`✅ Terminé ! ${allJobs.length} offres trouvées.`, 'Recherche emploi', 10);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres trouvées\n` +
    `🗺️ Zones : Brest → Bordeaux (${DEPARTEMENTS.length} départements)\n` +
    `🔍 ${MOTS_CLES.length} critères de recherche utilisés`
  );
}

// ═══════════════════════════════════════════════
//  ONGLET OFFRES PRIORITAIRES (identifiées manuellement)
// ═══════════════════════════════════════════════
function addManualOffers() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('🎯 Offres Prioritaires');
  if (!sheet) sheet = ss.insertSheet('🎯 Offres Prioritaires');
  sheet.clearContents();
  sheet.clearFormats();

  const headers = [
    '📌 Poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '⭐ Priorité', '🔗 Lien', '📝 Notes',
  ];
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#0F9D58');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  const offers = [
    ['Directeur Régional (Jules & John)', 'CRESCENDO RESTAURATION', 'Bordeaux (33)', 'Nouvelle-Aquitaine', 'CDI', '⭐⭐⭐ TOP', 'https://www.bordeaux-emplois.com/emplois/78719614.html', '~10 restaurants. Management directeurs + rentabilité. Poste terrain.'],
    ['Directeur des Opérations Restauration', 'Groupe international', 'Le Mans / Ouest', 'Pays de la Loire', 'CDI', '⭐⭐⭐ TOP', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', 'Supervision 3-4 restaurants. Accompagnement directeurs.'],
    ['Directeur Exploitation Restaurant Étoilé', 'Non communiqué (CHR)', 'Bretagne', 'Bretagne', 'CDI', '⭐⭐⭐ TOP', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', 'Expansion multi-activités. Cabinet Macarons Recrutement.'],
    ['Management Opérationnel (x17 postes)', 'SODEXO', 'Ouest France', 'Multi-régions', 'CDI', '⭐⭐⭐ TOP', 'https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612', 'Leader restauration collective. Fort package. Régions cibles couvertes.'],
    ['Directeur Régional Restauration Collective', 'ELIOR', 'Bretagne / Pays Loire', 'Multi-régions', 'CDI', '⭐⭐⭐ TOP', 'https://elior-coll.profils.org/', 'N°1 restauration collective France. 800+ postes.'],
    ['Responsable Régional Bretagne/PDL/Normandie', 'Non communiqué', 'Bretagne + Pays de Loire', 'Multi-régions', 'CDI', '⭐⭐⭐ TOP', 'https://cadres.apec.fr/offres-emploi-cadres/0_0_0_161672377W__________offre-d-emploi-responsable-regional-e-bretagne-pays-de-loire-et-normandie-h-f-.html', 'Périmètre parfait pour le profil. Via APEC.'],
    ['Directeur de Restaurant', 'POPEYES', 'Nantes (44)', 'Pays de la Loire', 'CDI', '⭐⭐ BON', 'https://www.hellowork.com/fr-fr/emplois/75929129.html', '2/3 ans expérience restauration rapide ou GD.'],
    ['Directeur de Restaurant', 'BURGER KING', 'Pessac (33)', 'Nouvelle-Aquitaine', 'CDI', '⭐⭐ BON', 'https://emploi.burgerking.fr/', 'Tremplin vers poste régional.'],
  ];

  sheet.getRange(2, 1, offers.length, headers.length).setValues(offers);

  for (let i = 0; i < offers.length; i++) {
    const url = offers[i][6];
    if (url) {
      sheet.getRange(i + 2, 7).setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
    }
    const bg = i % 2 === 0 ? '#E8F5E9' : '#FFFFFF';
    sheet.getRange(i + 2, 1, 1, headers.length).setBackground(bg);
  }

  sheet.getRange(1, 1, sheet.getLastRow(), headers.length).createFilter();
  for (let c = 1; c <= headers.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(8, 350);

  SpreadsheetApp.getActive().toast(`✅ ${offers.length} offres prioritaires ajoutées !`, 'Offres Prioritaires', 8);
}

// ═══════════════════════════════════════════════
//  RECHERCHE POSTES TRANSPOSABLES
// ═══════════════════════════════════════════════
function searchTransposableJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('🔄 Postes Transposables');
  if (!sheet) sheet = ss.insertSheet('🔄 Postes Transposables');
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
  headerRange.setBackground('#FF6D00');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification : ' + e.message);
    return;
  }

  const allJobs = [];
  const seenIds = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_TRANSPOSABLE) {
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
          job.intitule                  || '',
          entreprise.nom                || 'Non communiqué',
          lieu.libelle                  || '',
          dept.nom,
          job.typeContratLibelle        || job.typeContrat || '',
          salaire.de                    || '',
          salaire.jusqua                || '',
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
      if (allJobs[i][8]) urlCell.setFormula(`=HYPERLINK("${allJobs[i][8]}","Voir l'offre")`);
      sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(i % 2 === 0 ? '#FFF3E0' : '#FFFFFF');
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 400);

  SpreadsheetApp.getActive().toast(`✅ ${allJobs.length} postes transposables trouvés.`, 'Recherche', 10);
}

// ═══════════════════════════════════════════════
//  TOUT LANCER D'UN COUP
// ═══════════════════════════════════════════════
function searchAll() {
  addManualOffers();
  searchJobs();
  searchTransposableJobs();
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Tout lancer (recommandé)', 'searchAll')
    .addSeparator()
    .addItem('⭐ Offres prioritaires (sans API)', 'addManualOffers')
    .addItem('🍽️ Restauration (France Travail API)', 'searchJobs')
    .addItem('🔄 Postes transposables (France Travail API)', 'searchTransposableJobs')
    .addToUi();
}
