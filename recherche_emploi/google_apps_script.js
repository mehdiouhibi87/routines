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
  'directeur d\'exploitation hôtellerie',
  'responsable opérations restauration',
  'directeur de restaurant',
  'directeur restauration collective',
  'responsable secteur restauration collective',
  'directeur multi-établissements',
];

// ═══════════════════════════════════════════════
//  CODES ROME (optionnel — affine la recherche)
//  G1404 = Conception et mise en oeuvre politique culinaire
//  G1402 = Management d'hôtel-restaurant
//  N1301 = Direction d'établissement d'hébergement
// ═══════════════════════════════════════════════
const CODES_ROME = ['G1404', 'G1402', 'N1301'];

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

function searchForDept(token, dept, motsCles, codeRome) {
  let qs = `departement=${dept}&range=0-149`;
  if (motsCles) qs += `&motsCles=${encodeURIComponent(motsCles)}`;
  if (codeRome) qs += `&codeROME=${codeRome}`;

  const url = `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search?${qs}`;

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
    // Recherche par mots-clés
    for (const terme of MOTS_CLES) {
      const jobs = searchForDept(token, dept.code, terme, null);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail   || {};
        const entreprise = job.entreprise    || {};
        const salaire    = job.salaire       || {};
        const origine    = job.origineOffre  || {};
        const region     = dept.nom;
        const url        = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule                     || '',
          entreprise.nom                   || 'Non communiqué',
          lieu.libelle                     || '',
          region,
          job.typeContratLibelle           || job.typeContrat || '',
          salaire.de                       || '',
          salaire.jusqua                   || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 300 ? '...' : ''),
        ]);
      }
      Utilities.sleep(150);
    }

    // Recherche par code ROME (sans mots-clés pour couvrir plus large)
    for (const rome of CODES_ROME) {
      const jobs = searchForDept(token, dept.code, null, rome);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail   || {};
        const entreprise = job.entreprise    || {};
        const salaire    = job.salaire       || {};
        const origine    = job.origineOffre  || {};
        const region     = dept.nom;
        const url        = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule                     || '',
          entreprise.nom                   || 'Non communiqué',
          lieu.libelle                     || '',
          region,
          job.typeContratLibelle           || job.typeContrat || '',
          salaire.de                       || '',
          salaire.jusqua                   || '',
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
//  MENU PERSONNALISÉ (optionnel)
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('Lancer la recherche', 'searchJobs')
    .addToUi();
}
