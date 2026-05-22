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
//  OFFRES IDENTIFIÉES MANUELLEMENT (Mai 2026)
//  Ces offres viennent de cabinets privés non
//  couverts par l'API France Travail.
//  Lancez addManuallyCuratedOffers() sans clé API.
// ═══════════════════════════════════════════════
function addManuallyCuratedOffers() {
  const ss        = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = '⭐ Offres Identifiées';
  let   sheet     = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName, 0);
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    'Priorité', 'Titre du Poste', 'Entreprise / Cabinet', 'Ville / Zone',
    'Secteur', 'Contrat', 'Statut', 'Salaire', 'Périmètre Opérationnel',
    'Points Clés', 'Date Publication', 'Source', 'Lien',
    'Statut Candidature', 'Notes'
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontWeight('bold');
  headerRange.setFontSize(10);
  sheet.setFrozenRows(1);

  const OFFRES = [
    [
      '⭐⭐⭐', 'Directeur Régional', 'CRESCENDO RESTAURATION', 'Bordeaux (33)',
      'Restauration commerciale (Jules & John – burgers gourmet)', 'CDI', 'Cadre',
      '50 000 € + jusqu\'à 4 mois de primes',
      '~12 restaurants – Zone Sud (Tarbes, Pau, Dax, St-Jean-de-Luz, Béziers, Agen, Nîmes)',
      'Rattaché directeur de marque – management directeurs de restaurant – déploiement concept – HACCP – RH – performance éco',
      '05/05/2026', 'Bordeaux-Emplois.com',
      'https://www.bordeaux-emplois.com/emplois/78719614.html',
      'À contacter', 'Formations requises : école de commerce / hôtellerie + expérience multi-sites solide'
    ],
    [
      '⭐⭐⭐', 'Directeur d\'Exploitation – Restaurant Étoilé & Expansion Multi-Activités',
      'Macarons Recrutement (client confidentiel)', 'Bretagne',
      'Restauration gastronomique / Multi-activités', 'CDI', 'Cadre forfait',
      'Attractif selon profil + variable performance',
      'Restaurant étoilé Michelin + bistronomique + hébergement + salon de thé + boulangerie + glacier + événementiel',
      'Gestion ops quotidienne tous départements – recrutement équipes – budgets & KPIs – expansion. Anglais requis.',
      '2026', 'Macarons Recrutement (réf. AR2622)',
      'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/',
      'À contacter', 'Contact : Alexandre de Roany – 27 place de la Madeleine 75008 Paris'
    ],
    [
      '⭐⭐⭐', 'Directeur d\'Exploitation – Moulin de Rosmadec (multi-activités)',
      'Macarons Recrutement / Moulin de Rosmadec', 'Bretagne (Finistère)',
      'Restauration gastronomique / Hôtellerie / Multi-activités', 'CDI', 'Cadre forfait',
      'Très attractif selon profil + variable performance',
      'Restaurant gastronomique + bistronomique + hébergement + salon de thé + boulangerie artisanale + glacier + événementiel',
      'Construction écosystème de marque – gestion multi-département – recrutement – budgets & KPIs – pilotage investissements & expansion',
      '2026', 'Macarons Recrutement',
      'https://www.macarons-recrutement.com/directeur-dexploitation-moulin-de-rosmadec-en-bretagne/',
      'À contacter', 'Poste unique – multi-activités complet – fort potentiel développement'
    ],
    [
      '⭐⭐⭐', 'Directeur des Opérations & Asset Management',
      'Younight Hospitality', 'Rennes (35) ou Paris',
      'Hôtellerie (franchises Accor/IHG)', 'CDI', 'Cadre',
      'NC (profil ~10 ans d\'expérience)',
      '~10 hôtels franchisés en France',
      'Pilotage opérationnel groupe hôtelier en croissance – leadership terrain – rigueur & réactivité – anglais exigé',
      '2026', 'Younight Hospitality',
      'https://en.younight-hospitality.com/carrieres',
      'À contacter', 'Transposable depuis restauration – groupe en forte croissance – basé Rennes ou Paris'
    ],
    [
      '⭐⭐', 'Directeur / Directrice Hôtellerie-Restauration',
      'HVLM', 'Bretagne',
      'Hôtellerie-Restauration', 'CDI', 'Cadre (à négocier)',
      'À négocier selon profil',
      'Hôtel + restaurant (unique ou multi)',
      'Gestion ops hôtel & restaurant – management équipes (réception, hébergement, cuisine, salle, maintenance) – gestion financière – HACCP',
      '2026', 'Hellowork / France Travail (réf. 195CFNB)',
      'https://www.hellowork.com/fr-fr/emplois/67902774.html',
      'À contacter', 'Réf. France Travail : 195CFNB'
    ],
    [
      '⭐⭐', 'Directeur de Restaurant',
      'Popeyes France', 'Nantes (44)',
      'Restauration rapide (franchise en forte expansion)', 'CDI', 'Cadre',
      'NC – opportunités évolution & mobilité nationale',
      '1 restaurant (évolution multi-sites rapide)',
      '2-3 ans directeur restauration rapide ou grande distribution requis – management ops – qualité – développement commercial',
      '2026', 'Hellowork',
      'https://www.hellowork.com/fr-fr/emplois/75929129.html',
      'À contacter', 'Tremplin vers multi-sites – groupe en expansion rapide France'
    ],
    [
      '⭐⭐', 'Directeur de Restaurant H/F',
      'Restoria', 'Nantes (44)',
      'Restauration collective / commerciale', 'CDI', 'Cadre',
      '38 000 € brut/an + véhicule de service + mutuelle',
      'Restaurant (1 ou plusieurs sites)',
      'Gestion opérationnelle – management équipe – satisfaction clients – gestion financière',
      '2026', 'Agefiph / France Travail',
      'https://espace-emploi.agefiph.fr/candidat/offres/offre-d-emploi-directeur-de-restaurant-h-f-nantes-pays-de-la-loire-hotellerie-restauration-tourisme-loisirs-cdi-19689428',
      'À contacter', 'Salaire de base correct – possibilités d\'évolution en interne'
    ],
    [
      '⭐⭐⭐', 'Directeur des Opérations Hôtelières H/F',
      'AL-Sélection (groupe familial confidentiel – 12 hôtels Accor/IHG)',
      'National – base Boulogne-Billancourt (déplacements France)',
      'Hôtellerie (franchises Accor / IHG) + foncier immobilier', 'CDI', 'Cadre Dirigeant',
      '80 000 € – 120 000 € brut/an + primes',
      '12 hôtels Accor & IHG + branche foncière immobilière',
      'Direction opérationnelle groupe hôtelier complet – rattaché DG – déplacements fréquents Paris & Province',
      '2026', 'AL-Sélection',
      'https://www.alselection.com/offres/directeur-des-operations-hotelieres-h-f-cdi-91050/',
      'À contacter', '⭐ POSTE PREMIUM – Hors zone Brest-Bordeaux mais rémunération exceptionnelle 80-120K€'
    ],
    [
      '⭐⭐', 'Directeur d\'Hôtel Multi-Sites H/F 3*',
      'AL-Sélection (client confidentiel)', 'France (localisation à préciser)',
      'Hôtellerie multi-sites', 'CDI', 'Cadre',
      'NC',
      'Plusieurs hôtels 3 étoiles',
      'Direction multi-établissements hôteliers – management équipes – performance commerciale & opérationnelle',
      '2026', 'AL-Sélection',
      'https://www.alselection.com/offres/directeur-dhotel-multi-sites-h-f-3-cdi-91044/',
      'À contacter', 'Contacter AL-Sélection pour préciser la localisation exacte'
    ],
    [
      '⭐⭐', 'Directeur Multi-Sites H/F – Région Bordeaux (Retail)',
      'Balibaris', 'Région Bordeaux (33)',
      'Retail / Mode masculine multi-sites (transposable)', 'CDI', 'Cadre',
      'NC',
      'Boutiques Balibaris région Bordeaux',
      'Animation force commerciale terrain – recrutement – coaching équipes – plan d\'action multi-sites – développement compétences. Télétravail partiel autorisé.',
      '2026', 'Welcome to the Jungle',
      'https://www.welcometothejungle.com/fr/companies/balibaris/jobs/directeur-multi-sites-h-f-cdi-region-bordeaux_paris',
      'À contacter', '⚡ HORS RESTAURATION – Transposition multi-sites commerce de détail haut de gamme'
    ],
    [
      '⭐⭐', 'Directeur des Opérations Restauration H/F',
      'Groupe 35 000+ restaurants (confidentiel)', 'Le Mans / Ouest',
      'Restauration commerciale (réseau national)', 'CDI', 'NC',
      'NC',
      'Supervision 3-4 restaurants + accompagnement directeurs de site',
      'Management directeurs de restaurant – déploiement standards opérationnels – développement réseau – performance opérationnelle',
      '2026', 'Talentup',
      'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html',
      'À contacter', 'Profil très recherché pour accompagnement croissance réseau'
    ],
  ];

  sheet.getRange(2, 1, OFFRES.length, HEADERS.length).setValues(OFFRES);

  // Mise en forme
  var widths = [80, 280, 230, 170, 220, 65, 120, 220, 340, 380, 120, 200, 200, 140, 220];
  for (var i = 0; i < widths.length; i++) sheet.setColumnWidth(i + 1, widths[i]);
  for (var r = 2; r <= OFFRES.length + 1; r++) sheet.setRowHeight(r, 90);

  for (var row = 2; row <= OFFRES.length + 1; row++) {
    var bg = (row % 2 === 0) ? '#F8F9FA' : '#FFFFFF';
    sheet.getRange(row, 1, 1, HEADERS.length).setBackground(bg).setVerticalAlignment('top').setWrap(true);
  }

  // Priorité en gras coloré
  sheet.getRange(2, 1, OFFRES.length, 1).setFontWeight('bold').setFontColor('#E65100');
  // Salaire en gras vert
  sheet.getRange(2, 8, OFFRES.length, 1).setFontWeight('bold').setFontColor('#2E7D32');
  // Statut candidature fond jaune
  sheet.getRange(2, 14, OFFRES.length, 1).setBackground('#FFF9C4').setFontWeight('bold');

  // Liens cliquables
  for (var lr = 2; lr <= OFFRES.length + 1; lr++) {
    var linkCell = sheet.getRange(lr, 13);
    var url      = linkCell.getValue();
    if (url && url.toString().startsWith('http')) {
      linkCell.setFormula('=HYPERLINK("' + url + '","Voir l\'offre →")');
      linkCell.setFontColor('#1A73E8').setFontStyle('italic');
    }
  }

  sheet.getRange(1, 1, OFFRES.length + 1, HEADERS.length).createFilter();

  // Onglet tableau de bord
  var dashName = '📊 Tableau de bord';
  var dash     = ss.getSheetByName(dashName);
  if (!dash) dash = ss.insertSheet(dashName, 1);
  dash.clearContents();
  dash.clearFormats();

  dash.getRange('A1').setValue('🎯 Recherche Emploi – Directeur Opérations / Multi-Sites');
  dash.getRange('A1').setFontSize(16).setFontWeight('bold').setFontColor('#1A73E8');
  dash.getRange('A2').setValue('Zone : Brest → Bordeaux | Mise à jour : Mai 2026');
  dash.getRange('A2').setFontColor('#666666');

  var stats = [
    ['', ''],
    ['📌 Offres identifiées manuellement', OFFRES.length],
    ['⭐⭐⭐ Priorité haute', 4],
    ['⭐⭐   Priorité moyenne', 7],
    ['', ''],
    ['🍽️ Restauration commerciale', 3],
    ['🏨 Hôtellerie / Hôtellerie-restauration', 4],
    ['🍔 Restauration rapide', 1],
    ['🥗 Restauration collective', 1],
    ['🛍️ Retail / Multi-sites (transposable)', 1],
    ['', ''],
    ['💶 Fourchette salariale connue', '38K€ → 120K€ brut/an'],
    ['📍 Villes couvertes', 'Brest, Rennes, Nantes, Bordeaux + national'],
    ['', ''],
    ['🔗 Sites à surveiller régulièrement', ''],
    ['  APEC – Dir. Opérations Restauration', 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration'],
    ['  Macarons Recrutement – toutes offres', 'https://www.macarons-recrutement.com/offres-demploi/'],
    ['  AL-Sélection – toutes offres', 'https://www.alselection.com/offres/'],
    ['  L\'Hôtellerie-Restauration – Direction', 'https://www.lhotellerie-restauration.fr/emplois/direction'],
    ['  LinkedIn – Dir. Opérations Rennes', 'https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois-rennes'],
    ['  Indeed – Dir. Opérations Bretagne', 'https://fr.indeed.com/q-directeur-des-operations-l-bretagne-emplois.html'],
    ['  Hellowork – Dir. Exploitation Restauration', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-exploitation-restauration.html'],
    ['  Welcome to the Jungle – Multi-sites Bordeaux', 'https://www.welcometothejungle.com/fr/jobs?query=directeur%20multi-sites'],
  ];

  dash.getRange(3, 1, stats.length, 2).setValues(stats);
  dash.getRange(3, 1, stats.length, 1).setFontWeight('bold');
  dash.setColumnWidth(1, 320);
  dash.setColumnWidth(2, 400);
  dash.setFrozenRows(2);

  SpreadsheetApp.getActive().toast(
    '✅ ' + OFFRES.length + ' offres identifiées chargées !', '🎯 Offres Emploi', 10
  );
  SpreadsheetApp.getUi().alert(
    '✅ Offres identifiées chargées !\n\n' +
    '📋 ' + OFFRES.length + ' offres ajoutées dans l\'onglet "⭐ Offres Identifiées"\n' +
    '📊 Tableau de bord disponible dans "📊 Tableau de bord"\n\n' +
    '💡 Lancez ensuite searchJobs() pour ajouter\n' +
    '   les offres France Travail automatiquement.'
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ (optionnel)
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('⭐ Charger les offres identifiées (sans API)', 'addManuallyCuratedOffers')
    .addSeparator()
    .addItem('🔍 Lancer la recherche France Travail (API requise)', 'searchJobs')
    .addToUi();
}
