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
  'directeur exploitation hôtellerie',
  'responsable opérations restauration',
  'directeur réseau restauration',
  'directeur de secteur restauration',
  'superviseur multi-sites restauration',
  'directeur opérations hôtellerie',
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
//  OFFRES MANUELLES (trouvées lors du scraping initial)
// ═══════════════════════════════════════════════

const OFFRES_MANUELLES = [
  ['Directeur Régional (Jules & John)', 'CRESCENDO RESTAURATION', 'Bordeaux (33)', 'Nouvelle-Aquitaine', 'CDI', 'Non communiqué', 'https://www.bordeaux-emplois.com/emplois/78719614.html', 'Gestion ~10 restaurants enseigne Jules & John. Manager directeurs de restaurant. Exp restauration chaîne souhaitée.'],
  ['Directeur des Opérations Restauration (H/F)', 'Groupe franchisé +35 000 restaurants (confidentiel)', 'Le Mans / Région Ouest', 'Pays de la Loire', 'CDI', 'Non communiqué', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', 'Supervision 3-4 restaurants. Via Vidal Associates.'],
  ['Directeur de Restaurant (H/F)', 'POPEYES', 'Nantes (44)', 'Pays de la Loire', 'CDI', 'Non communiqué', 'https://www.hellowork.com/fr-fr/emplois/75929129.html', '2-3 ans exp restauration rapide requis. Évolution nationale possible.'],
  ['Directeur de Restaurant (H/F)', 'POKAWA', 'Nantes (44)', 'Pays de la Loire', 'CDI', '2 085 € brut/mois + primes', 'https://www.nantes-emplois.com/emplois/66694067.html', 'Avantages : mutuelle Alan, Gymlib, Swile CE, accès salaire à la demande.'],
  ['Directeur Régional (H/F)', 'POKAWA', 'Ouest France (à confirmer)', 'Pays de la Loire / Bretagne', 'CDI', 'Non communiqué', 'https://careers.flatchr.io/vacancy/vq1xlpraowa96zem-directeur-regional-cdi/', 'Chaîne food en forte croissance. Confirmer localisation.'],
  ['Directeur de Restaurant (H/F)', 'BREIZH CAFÉ', 'France (multiples sites)', 'Bretagne', 'CDI', 'Non communiqué', 'https://nousrejoindre.breizhcafe.com/jobs/7151229-directeur-de-restaurant-h-f-cdi', '25 restaurants, 250 collab. 50% transport pris en charge.'],
  ['Directeur Adjoint de Restaurant (H/F)', 'BREIZH CAFÉ', 'France (multiples sites)', 'Bretagne', 'CDI', 'Non communiqué', 'https://nousrejoindre.breizhcafe.com/jobs/7507027-directeur-adjoint-de-restaurant-h-f-cdi', 'Tremplin vers directeur. Forte culture terroir breton.'],
  ['Directeur de Restaurant — groupe familial 10 restaurants', 'Cabinet SOLVÉ (client confidentiel)', 'Rennes (35)', 'Bretagne', 'CDI', 'Non communiqué', 'https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10', 'Groupe familial indépendant 10 restaurants dans la région.'],
  ['Directeur restauration rapide', 'LOBSTER RECRUTEMENT (client confidentiel)', 'Loire-Atlantique (Nantes/St-Nazaire/La Baule/Pornic)', 'Pays de la Loire', 'CDI', 'Non communiqué', 'https://www.lobster-recrutement.com/cabinet/nantes', 'Cabinet CHR spécialisé. Concept restauration rapide qualité.'],
  ["Directeur d'Exploitation Restaurant Étoilé & Multi-Activités", 'Non communiqué', 'Bretagne', 'Bretagne', 'CDI', 'Non communiqué', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', 'Poste direction + développement multi-activités. Cabinet Macarons.'],
  ['Directeur de Restaurant (H/F)', 'DEL ARTE (Groupe Le Duff)', 'Bretagne & Pays de la Loire', 'Bretagne / Pays de la Loire', 'CDI', 'Non communiqué', 'https://www.jobijoba.com/fr/emploi/Directeur+de+restaurant_Del+Arte', 'Chaîne italienne +200 restaurants France (Groupe Le Duff).'],
  ['Directeur de Restaurant (H/F)', 'FLUNCH', 'Gironde & Morbihan', 'Nouvelle-Aquitaine / Bretagne', 'CDI', 'Non communiqué', 'https://www.jobijoba.com/fr/emploi/Flunch/Gironde', 'Recrutement actif Gironde et Morbihan. Enseigne en transformation.'],
  ['Directeur des Opérations Multi-sites (H/F)', 'FERRÉ HOTELS (groupe hôtelier)', 'Ouest France', 'Bretagne / Pays de la Loire', 'CDI', 'Non communiqué', 'https://fr.indeed.com/q-directeur-la-restauration-emplois.html', '10 établissements. Rattaché DG. Pilotage performance globale.'],
  ['Directeur Régional — recrutement cadres restauration', 'ALPHÉA CONSEIL (client confidentiel)', 'Bretagne (Saint-Brieuc / Vannes)', 'Bretagne', 'CDI', 'Non communiqué', 'https://www.alphea-conseil.fr/offres-d-emploi.html', 'Cabinet recrutement cadres Bretagne. 2 agences. Contacter directement.'],
];

function loadManualJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('Offres Manuelles');
  if (!sheet) sheet = ss.insertSheet('Offres Manuelles');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville / Zone', '🗺️ Région',
    '📄 Contrat', '💶 Salaire', '🔗 URL Offre', '📝 Notes',
    '✅ Statut',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#0F9D58');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  for (let i = 0; i < OFFRES_MANUELLES.length; i++) {
    const row   = [...OFFRES_MANUELLES[i], 'À postuler'];
    const range = sheet.getRange(i + 2, 1, 1, HEADERS.length);
    range.setValues([row]);

    const urlCell = sheet.getRange(i + 2, 7);
    const jobUrl  = OFFRES_MANUELLES[i][6];
    if (jobUrl) urlCell.setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);

    const bg = i % 2 === 0 ? '#E8F5E9' : '#FFFFFF';
    range.setBackground(bg);
  }

  sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(8, 350);

  // Validation dropdown Statut
  const statutRange = sheet.getRange(2, 9, OFFRES_MANUELLES.length, 1);
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['À postuler', 'Candidature envoyée', 'Entretien planifié', 'Refusé', 'Offre reçue'], true)
    .build();
  statutRange.setDataValidation(rule);

  SpreadsheetApp.getActive().toast(`✅ ${OFFRES_MANUELLES.length} offres manuelles chargées !`, 'Offres manuelles', 8);
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ (optionnel)
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🤖 Recherche automatique (France Travail)', 'searchJobs')
    .addSeparator()
    .addItem('📋 Charger offres trouvées manuellement', 'loadManualJobs')
    .addToUi();
}
