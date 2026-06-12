/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites / Restauration
 * Zone : Brest → Bordeaux (18 départements)
 *
 * ╔══════════════════════════════════════════════════════╗
 * ║  INSTALLATION EN 5 MIN                               ║
 * ║  1. Ouvrir un nouveau Google Sheet                   ║
 * ║  2. Extensions > Apps Script                         ║
 * ║  3. Coller ce fichier (remplacer le contenu)         ║
 * ║  4. Remplir CLIENT_ID et CLIENT_SECRET ci-dessous    ║
 * ║     → https://francetravail.io  (gratuit)            ║
 * ║     → Mes applications > Créer > API Offres v2       ║
 * ║  5. Enregistrer (Ctrl+S), puis cliquer ▶ searchJobs  ║
 * ╚══════════════════════════════════════════════════════╝
 */

// ══════════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ══════════════════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ══════════════════════════════════════════════════════════
//  DÉPARTEMENTS — Brest → Bordeaux (arc atlantique)
// ══════════════════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Finistère (Brest / Quimper)' },
  { code: '22', nom: "Côtes-d'Armor (Saint-Brieuc)" },
  { code: '56', nom: 'Morbihan (Lorient / Vannes)' },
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

// ══════════════════════════════════════════════════════════
//  MOTS-CLÉS — restauration + domaines transposables
// ══════════════════════════════════════════════════════════
const MOTS_CLES = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur exploitation hôtellerie',
  'responsable opérations restauration',
  'district manager restauration',
  'directeur secteur restauration collective',
  // Domaines transposables :
  'directeur régional retail',
  'directeur opérations services',
];

// ══════════════════════════════════════════════════════════
//  OFFRES TROUVÉES MANUELLEMENT (pré-chargées)
// ══════════════════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    'Directeur Régional (Jules & John)',
    entreprise: 'Crescendo Restauration',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI cadre',
    salaire:  '50 000€ + primes + véhicule',
    type:     'Semi-rapide',
    multiSites: 'OUI',
    url:      'https://www.bordeaux-emplois.com/emplois/78719614.html',
    notes:    'Gestion ~10 restaurants zone sud-ouest. Statut cadre. Bac+5 ou expérience multi-sites.',
  },
  {
    titre:    "Directeur d'Exploitation Restaurant Étoilé",
    entreprise: 'Non communiqué',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'Non communiqué',
    type:     'Gastronomique',
    multiSites: 'OUI',
    url:      'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/',
    notes:    'Cabinet Macarons spécialisé CHR. Direction + développement multi-activités.',
  },
  {
    titre:    'Directeur des Opérations Restauration (H/F)',
    entreprise: 'Groupe +35 000 restaurants',
    ville:    'Le Mans / Ouest',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'Non communiqué',
    type:     'Restauration rapide',
    multiSites: 'OUI',
    url:      'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html',
    notes:    'Supervision 3-4 restaurants + accompagnement des directeurs.',
  },
  {
    titre:    'Directeur de Restaurant (H/F)',
    entreprise: 'IZEE Restaurants',
    ville:    'Brest (29)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'Non communiqué',
    type:     'Rapide fait-maison',
    multiSites: 'NON (évolutif)',
    url:      'https://www.brest-emplois.com/emplois/72716383.html',
    notes:    '14 restaurants fait-maison durables. Primes + mutuelle avantageuse.',
  },
  {
    titre:    'Directeur de Restaurant (H/F)',
    entreprise: 'Breizh Café',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'Non communiqué',
    type:     'Crêperie haut de gamme',
    multiSites: 'NON',
    url:      'https://nousrejoindre.breizhcafe.com/jobs/7118872-directeur-de-restaurant-h-f-cdi',
    notes:    'Enseigne crêperies premium en développement.',
  },
  {
    titre:    'Directeur de Restaurant (H/F)',
    entreprise: 'Armelle Crêpes',
    ville:    'Rennes (35)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'Non communiqué',
    type:     'Gastronomie bretonne',
    multiSites: 'OUI (ouvertures 2026)',
    url:      'https://www.rennes-emplois.com/emplois/76404490.html',
    notes:    "Nouveau réseau fort développement 2026. Gestion HACCP, management, CA.",
  },
  {
    titre:    'Directeur de Restaurant (H/F)',
    entreprise: 'Popeyes France',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'Bonus 10% objectifs',
    type:     'Restauration rapide',
    multiSites: 'NON',
    url:      'https://www.hellowork.com/fr-fr/emplois/75929129.html',
    notes:    'Ouverture Nantes Carré Feydeau. Enseigne US en forte expansion France.',
  },
  {
    titre:    "Directeur d'Exploitation Multi-sites (H/F)",
    entreprise: 'Sodexo',
    ville:    'Nantes / Bordeaux',
    region:   'Pays de la Loire / Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  '~2 500€ brut/mois + 13e mois + RTT',
    type:     'Restauration collective',
    multiSites: 'OUI',
    url:      'https://www.sodexo.fr/carrieres/nous-rejoindre',
    notes:    'Secteurs santé / entreprise / scolaire. Postes direction de secteur multi-sites.',
  },
  {
    titre:    'Directeur de Secteur Multi-sites (H/F)',
    entreprise: 'Elior',
    ville:    'Bretagne / Pays de la Loire',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire:  '~2 500€ brut/mois + 13e mois + RTT',
    type:     'Restauration collective',
    multiSites: 'OUI',
    url:      'https://www.elior.fr/nous-rejoindre/liste-offres-emploi',
    notes:    'N°1 restauration collective France. 2 500 CDI/an. Direction de secteur.',
  },
  {
    titre:    'Directeur de Secteur Multi-sites (H/F)',
    entreprise: 'Compass Group',
    ville:    'Ouest France',
    region:   'Multi-régions',
    contrat:  'CDI',
    salaire:  'Non communiqué',
    type:     'Restauration collective',
    multiSites: 'OUI',
    url:      'https://www.compass-group.fr/fr/rejoindre-compass-group/offres-demploi',
    notes:    'Leader mondial restauration collective. Postes direction multi-sites.',
  },
];

// ══════════════════════════════════════════════════════════
//  COULEURS & STYLE
// ══════════════════════════════════════════════════════════
const COLORS = {
  headerBg:    '#1A73E8',
  headerText:  '#FFFFFF',
  rowOdd:      '#F8F9FA',
  rowEven:     '#FFFFFF',
  sectionBg:   '#E8F0FE',
  green:       '#34A853',
  yellow:      '#FBBC04',
  red:         '#EA4335',
  grey:        '#9AA0A6',
};

// ══════════════════════════════════════════════════════════
//  UTILITAIRES
// ══════════════════════════════════════════════════════════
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
  if (!data.access_token) throw new Error('Token invalide. Vérifiez CLIENT_ID / CLIENT_SECRET.');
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

function styleHeader(range) {
  range
    .setFontWeight('bold')
    .setBackground(COLORS.headerBg)
    .setFontColor(COLORS.headerText)
    .setFontSize(11)
    .setVerticalAlignment('middle')
    .setWrap(true);
}

function getOrCreate(ss, name) {
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

// ══════════════════════════════════════════════════════════
//  ONGLET 1 — OFFRES FRANCE TRAVAIL (API)
// ══════════════════════════════════════════════════════════
function buildApiSheet(ss) {
  const sheet = getOrCreate(ss, '🔍 Offres France Travail');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 Voir l\'offre', '📝 Description (extrait)',
    '✅ Statut candidature',
  ];

  styleHeader(sheet.getRange(1, 1, 1, HEADERS.length));
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur API France Travail : ' + e.message +
      '\n\nPour le contournement : le script charge quand même les offres manuelles.');
    return 0;
  }

  const allJobs = [];
  const seenIds = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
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
          job.intitule                      || '',
          entreprise.nom                    || 'Non communiqué',
          lieu.libelle                      || '',
          dept.nom,
          job.typeContratLibelle            || job.typeContrat || '',
          salaire.de                        || '',
          salaire.jusqua                    || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 300 ? '...' : ''),
          'À contacter',
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const urlVal = allJobs[i][8];
      if (urlVal) {
        sheet.getRange(i + 2, 9).setFormula(`=HYPERLINK("${urlVal}","Voir l'offre")`);
      }
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
        .setBackground(i % 2 === 0 ? COLORS.rowOdd : COLORS.rowEven);
    }

    sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  }

  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 400);
  sheet.setColumnWidth(11, 160);

  return allJobs.length;
}

// ══════════════════════════════════════════════════════════
//  ONGLET 2 — OFFRES IDENTIFIÉES MANUELLEMENT
// ══════════════════════════════════════════════════════════
function buildManualSheet(ss) {
  const sheet = getOrCreate(ss, '📋 Offres identifiées');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire', '🍽️ Type restauration', '🔀 Multi-sites',
    '🔗 Voir l\'offre', '📝 Notes', '✅ Statut candidature', '📞 Contact',
  ];

  styleHeader(sheet.getRange(1, 1, 1, HEADERS.length));
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);

  const rows = OFFRES_MANUELLES.map(o => [
    o.titre, o.entreprise, o.ville, o.region,
    o.contrat, o.salaire, o.type, o.multiSites,
    o.url, o.notes, 'À contacter', '',
  ]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);

    for (let i = 0; i < rows.length; i++) {
      const urlVal = rows[i][8];
      if (urlVal) {
        sheet.getRange(i + 2, 9).setFormula(`=HYPERLINK("${urlVal}","Voir l'offre")`);
      }
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
        .setBackground(i % 2 === 0 ? COLORS.rowOdd : COLORS.rowEven);
    }

    // Colorer la colonne "Multi-sites OUI" en vert clair
    for (let i = 0; i < rows.length; i++) {
      if (String(rows[i][7]).startsWith('OUI')) {
        sheet.getRange(i + 2, 8).setBackground('#E6F4EA').setFontColor('#137333');
      }
    }

    sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  }

  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 350);
  sheet.setColumnWidth(12, 200);

  return rows.length;
}

// ══════════════════════════════════════════════════════════
//  ONGLET 3 — SUIVI DES CANDIDATURES
// ══════════════════════════════════════════════════════════
function buildTrackingSheet(ss) {
  const sheet = getOrCreate(ss, '📊 Suivi candidatures');
  sheet.clearContents();
  sheet.clearFormats();

  // Titre section
  sheet.getRange(1, 1, 1, 9).merge()
    .setValue('📊 SUIVI DES CANDIDATURES — DIRECTEUR DES OPÉRATIONS / MULTI-SITES')
    .setFontWeight('bold')
    .setFontSize(13)
    .setBackground(COLORS.headerBg)
    .setFontColor(COLORS.headerText)
    .setHorizontalAlignment('center');

  const HEADERS = [
    '📌 Poste', '🏢 Entreprise', '📍 Ville', '📅 Date candidature',
    '📋 Statut', '📞 Contact RH', '📝 Notes / Relance', '📎 URL offre', '⭐ Priorité',
  ];

  styleHeader(sheet.getRange(2, 1, 1, HEADERS.length));
  sheet.getRange(2, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(2);

  // Lignes vides pré-formatées pour saisie
  const emptyRows = [];
  for (let i = 0; i < 20; i++) {
    emptyRows.push(['', '', '', '', 'À candidater', '', '', '', '']);
  }
  sheet.getRange(3, 1, 20, HEADERS.length).setValues(emptyRows);

  // Validation de données sur "Statut"
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList([
      'À candidater', 'CV envoyé', 'Relancé',
      'Entretien planifié', 'Entretien passé', 'Offre reçue',
      'Accepté', 'Refusé', 'Abandonné',
    ], true)
    .build();
  sheet.getRange(3, 5, 100, 1).setDataValidation(statusRule);

  // Validation sur "Priorité"
  const priorityRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['⭐⭐⭐ Haute', '⭐⭐ Moyenne', '⭐ Basse'], true)
    .build();
  sheet.getRange(3, 9, 100, 1).setDataValidation(priorityRule);

  // Mise en forme conditionnelle sur le statut
  const statusRange = sheet.getRange('E3:E100');
  const rules = [
    { value: 'Entretien planifié', bg: '#E6F4EA', text: '#137333' },
    { value: 'Offre reçue',        bg: '#FEF7E0', text: '#EA8600' },
    { value: 'Accepté',            bg: '#C6EFCE', text: '#276221' },
    { value: 'Refusé',             bg: '#FFE0E0', text: '#B71C1C' },
    { value: 'CV envoyé',          bg: '#E8F0FE', text: '#1A73E8' },
  ];
  rules.forEach(r => {
    const rule = SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo(r.value)
      .setBackground(r.bg)
      .setFontColor(r.text)
      .setRanges([statusRange])
      .build();
    sheet.setConditionalFormatRules([...sheet.getConditionalFormatRules(), rule]);
  });

  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(7, 300);
  sheet.setColumnWidth(8, 200);
}

// ══════════════════════════════════════════════════════════
//  ONGLET 4 — SITES À SURVEILLER
// ══════════════════════════════════════════════════════════
function buildLinksSheet(ss) {
  const sheet = getOrCreate(ss, '🌐 Sites à surveiller');
  sheet.clearContents();
  sheet.clearFormats();

  sheet.getRange(1, 1, 1, 5).merge()
    .setValue('🌐 PLATEFORMES D\'EMPLOI À CONSULTER RÉGULIÈREMENT')
    .setFontWeight('bold')
    .setFontSize(12)
    .setBackground(COLORS.headerBg)
    .setFontColor(COLORS.headerText)
    .setHorizontalAlignment('center');

  const HEADERS = ['🌐 Plateforme', '🔗 Lien direct', '🎯 Spécialité', '📊 Nb offres estimé', '🗓️ Fréquence conseillée'];
  styleHeader(sheet.getRange(2, 1, 1, HEADERS.length));
  sheet.getRange(2, 1, 1, HEADERS.length).setValues([HEADERS]);

  const sites = [
    ['LinkedIn',               'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes',          'Multi-secteurs cadres',         '50–200 actives',  'Quotidienne'],
    ['LinkedIn (régional)',    'https://fr.linkedin.com/jobs/directeur-regional-emplois',                       'Direction régionale',           '1 000+',          'Quotidienne'],
    ['Indeed Bordeaux',        'https://fr.indeed.com/q-directeur-restaurant-l-bordeaux-(33)-emplois.html',     'Toutes catégories Bordeaux',    '300+',            'Bi-hebdo'],
    ['Indeed Bretagne',        'https://fr.indeed.com/q-directeur-la-restauration-emplois.html',                'Restauration nationale',        '25 000+',         'Hebdo'],
    ['Hellowork',              'https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html', 'Dir. opérations Bretagne', '374',  'Bi-hebdo'],
    ['Macarons Recrutement',   'https://www.macarons-recrutement.com',                                          'Cabinet spécialisé CHR',        'Variable',        'Hebdo'],
    ["L'Hôtellerie-Restauration", 'https://www.lhotellerie-restauration.fr/emplois/direction',                 'Spécialisé secteur',            'Variable',        'Bi-hebdo'],
    ['Carrière Restauration',  'https://www.carriere-restauration.com',                                         'Spécialisé restauration',       'Variable',        'Hebdo'],
    ['APEC',                   'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration', 'Cadres uniquement', 'Variable', 'Bi-hebdo'],
    ['OuestJob',               'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html',   'Portail régional Ouest',        'Variable',        'Hebdo'],
    ['France Travail (API)',   'https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10', 'Toutes offres publiques',      '1 000+',          'Automatique'],
    ['Glassdoor',              'https://www.glassdoor.fr/Emploi/directeur-g%C3%A9n%C3%A9ral-des-op%C3%A9rations-de-restauration-emplois-SRCH_KO0%2C48.htm', 'Dir. général opérations', 'Variable', 'Hebdo'],
    ['Burger King Recrutement','https://emploi.burgerking.fr/',                                                 'BK France uniquement',          'Variable',        'Mensuelle'],
    ['Popeyes France Carrières','https://carriere.popeyesfrance.fr/jobs',                                       'Popeyes France',                'Variable',        'Mensuelle'],
    ['Sodexo Carrières',       'https://www.sodexo.fr/carrieres/nous-rejoindre',                                'Restauration collective',       'Variable',        'Mensuelle'],
    ['Elior Carrières',        'https://www.elior.fr/nous-rejoindre/liste-offres-emploi',                       'Restauration collective',       '2 500/an',        'Mensuelle'],
    ['Compass Group',          'https://www.compass-group.fr/fr/rejoindre-compass-group/offres-demploi',        'Restauration collective',       'Variable',        'Mensuelle'],
  ];

  sheet.getRange(3, 1, sites.length, HEADERS.length).setValues(sites);

  // Liens cliquables sur la colonne URL
  for (let i = 0; i < sites.length; i++) {
    const url = sites[i][1];
    sheet.getRange(i + 3, 2).setFormula(`=HYPERLINK("${url}","Ouvrir")`);
    sheet.getRange(i + 3, 1, 1, HEADERS.length)
      .setBackground(i % 2 === 0 ? COLORS.rowOdd : COLORS.rowEven);
  }

  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(3, 220);
}

// ══════════════════════════════════════════════════════════
//  POINT D'ENTRÉE PRINCIPAL
// ══════════════════════════════════════════════════════════
function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.rename('🔍 Recherche Emploi — Dir. Opérations Restauration');

  SpreadsheetApp.getActive().toast('⚙️ Construction des onglets...', 'Recherche emploi', -1);

  // Onglet offres manuelles (toujours disponible, sans API)
  const nbManual = buildManualSheet(ss);

  // Onglet suivi candidatures
  buildTrackingSheet(ss);

  // Onglet sites à surveiller
  buildLinksSheet(ss);

  // Onglet API France Travail (requiert CLIENT_ID/SECRET)
  let nbApi = 0;
  if (CLIENT_ID !== 'VOTRE_CLIENT_ID') {
    SpreadsheetApp.getActive().toast('🔍 Interrogation France Travail (18 depts × 10 mots-clés)...', 'API', -1);
    nbApi = buildApiSheet(ss);
  } else {
    const apiSheet = getOrCreate(ss, '🔍 Offres France Travail');
    apiSheet.getRange(1, 1).setValue(
      '⚠️ Pour activer cette recherche automatique :\n' +
      '1. Créer un compte sur francetravail.io\n' +
      '2. API "Offres d\'emploi v2" → copier CLIENT_ID et CLIENT_SECRET\n' +
      '3. Coller dans les constantes en haut du script\n' +
      '4. Relancer searchJobs()'
    ).setFontSize(12).setWrap(true);
    apiSheet.setColumnWidth(1, 600);
    apiSheet.setRowHeight(1, 120);
  }

  // Activer l'onglet offres identifiées
  ss.setActiveSheet(ss.getSheetByName('📋 Offres identifiées'));

  const msg = CLIENT_ID === 'VOTRE_CLIENT_ID'
    ? `✅ ${nbManual} offres manuelles chargées.\n\n⚠️ API France Travail non configurée.\nRemplissez CLIENT_ID et CLIENT_SECRET pour activer la recherche automatique.`
    : `✅ Terminé !\n\n📋 ${nbManual} offres identifiées manuellement\n🔍 ${nbApi} offres via France Travail\n\n🗺️ Zones : Brest → Bordeaux (${DEPARTEMENTS.length} départements)`;

  SpreadsheetApp.getUi().alert(msg);
}

// ══════════════════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ══════════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète', 'searchJobs')
    .addSeparator()
    .addItem('📋 Charger offres manuelles seulement', 'buildManualSheetOnly')
    .addToUi();
}

function buildManualSheetOnly() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const n  = buildManualSheet(ss);
  buildTrackingSheet(ss);
  buildLinksSheet(ss);
  ss.setActiveSheet(ss.getSheetByName('📋 Offres identifiées'));
  SpreadsheetApp.getUi().alert(`✅ ${n} offres chargées. Onglet suivi et sites créés.`);
}
