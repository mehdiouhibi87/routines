/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites
 * Zones: Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants API France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Cliquer sur ▶ Exécuter > lancerRecherche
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
//  MOTS-CLÉS — Restauration (cœur de cible)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
  'directeur de secteur restauration',
  'directeur général restauration',
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — Domaines transposables
// ═══════════════════════════════════════════════
const MOTS_CLES_TRANSPOSABLES = [
  'directeur multi-sites retail',
  'directeur régional grande distribution',
  'directeur opérations services',
  'directeur multi-sites hôtellerie',
  'directeur réseau franchise',
  'directeur exploitation multi-sites',
];

// ═══════════════════════════════════════════════
//  PISTES MANUELLES (sites anti-scraping)
// ═══════════════════════════════════════════════
const PISTES_MANUELLES = [
  {
    plateforme: 'LinkedIn',
    description: 'Directeur des Opérations — France',
    url: 'https://fr.linkedin.com/jobs/directeur-des-operations-emplois',
    nbOffres: '1 000+',
  },
  {
    plateforme: 'LinkedIn',
    description: 'Directeur de Restaurant — Nantes',
    url: 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes',
    nbOffres: '21',
  },
  {
    plateforme: 'LinkedIn',
    description: 'Directeur de Restaurant — Bordeaux',
    url: 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux',
    nbOffres: '50',
  },
  {
    plateforme: 'Hellowork',
    description: 'Directeur des Opérations — Bretagne',
    url: 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html',
    nbOffres: '374',
  },
  {
    plateforme: 'Hellowork',
    description: 'Directeur Régional — Loire-Atlantique',
    url: 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-departement_loire-atlantique-44.html',
    nbOffres: '16',
  },
  {
    plateforme: 'Hellowork',
    description: 'Directeur Régional — Bretagne',
    url: 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_bretagne.html',
    nbOffres: '350+',
  },
  {
    plateforme: 'Hellowork',
    description: 'Directeur Régional — Gironde',
    url: 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-departement_gironde-33.html',
    nbOffres: '17',
  },
  {
    plateforme: 'Indeed',
    description: 'Directeur de Restaurant — Aquitaine',
    url: 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant',
    nbOffres: '400+',
  },
  {
    plateforme: 'APEC',
    description: 'Directeur des Opérations — Restauration (cadres)',
    url: 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration',
    nbOffres: 'Actif',
  },
  {
    plateforme: 'APEC',
    description: 'Directeur Opérationnel Restauration (cadres)',
    url: 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+OPERATIONNEL+RESTAURATION',
    nbOffres: 'Actif',
  },
  {
    plateforme: "L'Hôtellerie-Restauration",
    description: 'Postes de Direction — national',
    url: 'https://www.lhotellerie-restauration.fr/emplois/direction',
    nbOffres: 'Actif',
  },
  {
    plateforme: 'Macarons Recrutement',
    description: 'Cabinet spécialisé CHR — Bretagne',
    url: 'https://www.macarons-recrutement.com',
    nbOffres: 'Actif',
  },
  {
    plateforme: 'Lobster Recrutement',
    description: 'Cabinet spécialisé Hôtellerie-Restauration — Nantes',
    url: 'https://www.lobster-recrutement.com/cabinet/nantes',
    nbOffres: 'Actif',
  },
  {
    plateforme: 'Sodexo',
    description: 'Offres management opérationnel Sodexo',
    url: 'https://sodexo-recrute.talent-soft.com/',
    nbOffres: '13+ management',
  },
  {
    plateforme: 'Elior',
    description: 'Toutes offres Elior France',
    url: 'https://eliorgroup.gestmax.fr/search',
    nbOffres: '703+',
  },
  {
    plateforme: 'Compass Group',
    description: 'Toutes offres Compass Group France',
    url: 'https://recrute.compass-group.fr/fr/annonces',
    nbOffres: '22 en Bretagne',
  },
  {
    plateforme: 'Crescendo Restauration',
    description: 'Recrutement Crescendo (Jules & John)',
    url: 'https://www.crescendo-restauration.fr/recrutement/',
    nbOffres: 'Actif',
  },
  {
    plateforme: 'OuestJob',
    description: 'Directeur exploitation — Brest',
    url: 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html',
    nbOffres: 'Actif',
  },
  {
    plateforme: 'Bretagne Emploi Tourisme',
    description: 'Emplois tourisme / restauration Bretagne',
    url: 'https://bretagne-emploi-tourisme.com/emploi/',
    nbOffres: 'Actif',
  },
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

function lancerRecherche() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ── Onglet 1 : Offres France Travail ──────────────────────────────────────
  let sheetOffres = ss.getSheetByName('🔍 Offres France Travail');
  if (!sheetOffres) sheetOffres = ss.insertSheet('🔍 Offres France Travail');
  sheetOffres.clearContents();
  sheetOffres.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '🎯 Domaine', '📄 Contrat', '💶 Salaire Min (€)', '💶 Salaire Max (€)',
    '📅 Publié le', '🔗 Offre', '📝 Description (extrait)',
  ];

  const hRange = sheetOffres.getRange(1, 1, 1, HEADERS.length);
  hRange.setValues([HEADERS]);
  hRange.setFontWeight('bold');
  hRange.setBackground('#1A73E8');
  hRange.setFontColor('#FFFFFF');
  hRange.setFontSize(11);
  sheetOffres.setFrozenRows(1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur authentification : ' + e.message);
    return;
  }

  const allJobs = [];
  const seenIds = new Set();

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours... patience (~2 min)', 'Recherche emploi', -1);

  // Restauration
  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_RESTAURATION) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);
        allJobs.push(buildRow(job, dept.nom, '🍽️ Restauration'));
      }
      Utilities.sleep(120);
    }
  }

  // Transposables
  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES_TRANSPOSABLES) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);
        allJobs.push(buildRow(job, dept.nom, '🔄 Transposable'));
      }
      Utilities.sleep(120);
    }
  }

  if (allJobs.length > 0) {
    sheetOffres.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][9];
      if (jobUrl) {
        sheetOffres.getRange(i + 2, 10).setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      }
      sheetOffres.getRange(i + 2, 1, 1, HEADERS.length)
        .setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
    }
  }

  sheetOffres.getRange(1, 1, Math.max(sheetOffres.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheetOffres.autoResizeColumn(c);
  sheetOffres.setColumnWidth(11, 450);

  // ── Onglet 2 : Pistes manuelles ───────────────────────────────────────────
  let sheetPistes = ss.getSheetByName('🌐 Pistes manuelles');
  if (!sheetPistes) sheetPistes = ss.insertSheet('🌐 Pistes manuelles');
  sheetPistes.clearContents();
  sheetPistes.clearFormats();

  const HEADERS2 = ['🏷️ Plateforme', '📝 Description', '🔢 Nb offres estimé', '🔗 Lien direct'];
  const h2 = sheetPistes.getRange(1, 1, 1, HEADERS2.length);
  h2.setValues([HEADERS2]);
  h2.setFontWeight('bold');
  h2.setBackground('#34A853');
  h2.setFontColor('#FFFFFF');
  h2.setFontSize(11);
  sheetPistes.setFrozenRows(1);

  const pistesData = PISTES_MANUELLES.map(p => [p.plateforme, p.description, p.nbOffres, p.url]);
  sheetPistes.getRange(2, 1, pistesData.length, HEADERS2.length).setValues(pistesData);

  for (let i = 0; i < PISTES_MANUELLES.length; i++) {
    sheetPistes.getRange(i + 2, 4).setFormula(
      `=HYPERLINK("${PISTES_MANUELLES[i].url}","Ouvrir →")`
    );
    sheetPistes.getRange(i + 2, 1, 1, HEADERS2.length)
      .setBackground(i % 2 === 0 ? '#F0FFF4' : '#FFFFFF');
  }

  for (let c = 1; c <= HEADERS2.length; c++) sheetPistes.autoResizeColumn(c);
  sheetPistes.setColumnWidth(2, 350);

  // ── Résumé final ──────────────────────────────────────────────────────────
  SpreadsheetApp.getActive().toast(`✅ Terminé ! ${allJobs.length} offres + ${PISTES_MANUELLES.length} pistes.`, 'Recherche emploi', 15);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres France Travail trouvées\n` +
    `🌐 ${PISTES_MANUELLES.length} pistes manuelles référencées\n` +
    `🗺️ ${DEPARTEMENTS.length} départements couverts (Brest → Bordeaux)\n` +
    `🍽️ ${MOTS_CLES_RESTAURATION.length} critères restauration\n` +
    `🔄 ${MOTS_CLES_TRANSPOSABLES.length} critères domaines transposables`
  );
}

function buildRow(job, region, domaine) {
  const lieu       = job.lieuTravail  || {};
  const entreprise = job.entreprise   || {};
  const salaire    = job.salaire      || {};
  const origine    = job.origineOffre || {};
  const url        = origine.urlOrigine ||
    `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
  const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

  return [
    job.intitule                || '',
    entreprise.nom              || 'Non communiqué',
    lieu.libelle                || '',
    region,
    domaine,
    job.typeContratLibelle      || job.typeContrat || '',
    salaire.de                  || '',
    salaire.jusqua              || '',
    (job.dateCreation || '').substring(0, 10),
    url,
    description + (description.length >= 350 ? '...' : ''),
  ];
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète', 'lancerRecherche')
    .addToUi();
}
