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
 *
 * FONCTIONNALITÉS :
 * - Onglet 1 "Offres France Travail" : recherche automatique via API officielle
 * - Onglet 2 "Offres Manuelles" : offres collectées via recherche web (importables)
 * - Menu personnalisé pour relancer facilement
 * - Filtre auto + couleurs + liens cliquables
 * - Colonne Statut pour suivi candidatures
 */

// ═══════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════
//  DÉPARTEMENTS (Brest → Bordeaux, 18 depts)
// ═══════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Bretagne',          ville: 'Brest / Quimper'        },
  { code: '22', nom: 'Bretagne',          ville: "Saint-Brieuc"           },
  { code: '56', nom: 'Bretagne',          ville: 'Lorient / Vannes'       },
  { code: '35', nom: 'Bretagne',          ville: 'Rennes'                 },
  { code: '44', nom: 'Pays de la Loire',  ville: 'Nantes'                 },
  { code: '85', nom: 'Pays de la Loire',  ville: 'La Roche-sur-Yon'      },
  { code: '49', nom: 'Pays de la Loire',  ville: 'Angers'                 },
  { code: '72', nom: 'Pays de la Loire',  ville: 'Le Mans'                },
  { code: '53', nom: 'Pays de la Loire',  ville: 'Laval'                  },
  { code: '79', nom: 'Nouvelle-Aquitaine', ville: 'Niort'                 },
  { code: '86', nom: 'Nouvelle-Aquitaine', ville: 'Poitiers'              },
  { code: '17', nom: 'Nouvelle-Aquitaine', ville: 'La Rochelle'           },
  { code: '16', nom: 'Nouvelle-Aquitaine', ville: 'Angoulême'             },
  { code: '87', nom: 'Nouvelle-Aquitaine', ville: 'Limoges'               },
  { code: '19', nom: 'Nouvelle-Aquitaine', ville: 'Brive-la-Gaillarde'    },
  { code: '24', nom: 'Nouvelle-Aquitaine', ville: 'Périgueux'             },
  { code: '47', nom: 'Nouvelle-Aquitaine', ville: 'Agen'                  },
  { code: '33', nom: 'Nouvelle-Aquitaine', ville: 'Bordeaux'              },
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS DE RECHERCHE
// ═══════════════════════════════════════════════
const MOTS_CLES = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur hôtellerie restauration',
  'responsable opérations restauration',
  'directeur district restauration',
  'directeur opérations hôtellerie',
  // Domaines transposables (décommenter si besoin)
  // 'directeur opérations retail',
  // 'directeur régional commerce',
  // 'directeur multi-sites services',
];

// ═══════════════════════════════════════════════
//  OFFRES COLLECTÉES MANUELLEMENT (juin 2026)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    "Directeur d'Exploitation Restaurant Étoilé & Multi-Activités",
    entreprise: "Non communiqué (Macarons Recrutement)",
    ville:    "Pont-Aven / Bretagne",
    region:   "Bretagne",
    contrat:  "CDI",
    salaire:  "5 000 - 6 000€/mois",
    source:   "Macarons Recrutement",
    url:      "https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/",
    notes:    "Restaurant étoilé + hébergement + salon de thé + boulangerie. Direction complète.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur des Opérations Restauration H/F",
    entreprise: "Groupe +35 000 restaurants",
    ville:    "Le Mans / Ouest",
    region:   "Pays de la Loire",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Talentup",
    url:      "https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html",
    notes:    "Supervision 3-4 restaurants + accompagnement directeurs. Grand groupe international.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur Régional - Jules & John",
    entreprise: "Crescendo Restauration",
    ville:    "Bordeaux (33)",
    region:   "Nouvelle-Aquitaine",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Bordeaux-Emplois",
    url:      "https://www.bordeaux-emplois.com/emplois/78719614.html",
    notes:    "Responsable ~10 restaurants. Missions CA + RH + gestion. Profil : formation sup + expérience multi-sites.",
    date:     "Mai 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur des Opérations H/F",
    entreprise: "NC (via Cartesio Human Matching)",
    ville:    "Rennes (35)",
    region:   "Bretagne",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Rennes-Emplois / Cartesio",
    url:      "https://www.rennes-emplois.com/emplois/63745620.html",
    notes:    "Cabinet Cartesio = spécialiste recrutement cadres Bretagne. Contact : cartesio.fr",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur de Restaurant H/F",
    entreprise: "Popeyes France",
    ville:    "Nantes (44)",
    region:   "Pays de la Loire",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Hellowork",
    url:      "https://www.hellowork.com/fr-fr/emplois/75929129.html",
    notes:    "Chaîne américaine en forte expansion en France. Poste évolutif vers directeur multi-sites.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur de Restaurant H/F/NG",
    entreprise: "KFC",
    ville:    "Vannes (56)",
    region:   "Bretagne",
    contrat:  "CDI",
    salaire:  "31 214 - 43 900€/an",
    source:   "Indeed",
    url:      "https://fr.indeed.com/viewjob?jk=360b9055b50663ef",
    notes:    "Franchise KFC. Management équipe + gestion centre de profit. Disponibilité immédiate.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur/rice d'unité de gestion - Pôle Restauration Nantes Est",
    entreprise: "CROUS Nantes Pays de la Loire",
    ville:    "Nantes (44300)",
    region:   "Pays de la Loire",
    contrat:  "Fonctionnaire / CDD",
    salaire:  "Grille FPT",
    source:   "Choisir le Service Public",
    url:      "https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/",
    notes:    "Direction restauration universitaire multi-sites. Intéressant pour profil multi-sites.",
    date:     "Juin 2026",
    statut:   "À étudier",
  },
  {
    titre:    "Directeur de Restaurant - Pontivy",
    entreprise: "NC",
    ville:    "Pontivy (56)",
    region:   "Bretagne",
    contrat:  "CDI",
    salaire:  "36 000 - 39 000€/an",
    source:   "Hellowork Bretagne",
    url:      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html",
    notes:    "Restauration commerciale. Potentiel d'évolution vers multi-sites.",
    date:     "Juin 2026",
    statut:   "À explorer",
  },
  {
    titre:    "Directeur de Restaurant - Saint-Malo",
    entreprise: "NC",
    ville:    "Saint-Malo (35)",
    region:   "Bretagne",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Hellowork Bretagne",
    url:      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html",
    notes:    "Restauration commerciale bord de mer. Secteur touristique fort.",
    date:     "Juin 2026",
    statut:   "À explorer",
  },
  {
    titre:    "Chef de Cuisine ou Directeur de Restaurant - Reprise Étoilé Michelin",
    entreprise: "NC (Macarons Recrutement)",
    ville:    "Bretagne",
    region:   "Bretagne",
    contrat:  "CDI / Reprise",
    salaire:  "NC",
    source:   "Macarons Recrutement",
    url:      "https://www.macarons-recrutement.com/chef-de-cuisine-couple-ou-directeur-de-restaurant-reprenez-une-maison-etoilee-michelin-en-bretagne/",
    notes:    "Reprise ou direction maison étoilée Michelin. Opportunité unique haut de gamme.",
    date:     "Juin 2026",
    statut:   "À étudier",
  },
  {
    titre:    "Directeur de Restaurant - Hôtel 5* et Table Étoilée Michelin",
    entreprise: "NC (Macarons Recrutement)",
    ville:    "Pays Basque (64)",
    region:   "Nouvelle-Aquitaine",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Macarons Recrutement",
    url:      "https://www.macarons-recrutement.com/directeur-de-restaurant-hotel-5-et-table-etoilee-michelin-pays-basque/",
    notes:    "Hôtel 5 étoiles + table gastronomique. Poste prestige, haut de gamme.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur des Opérations (Restauration collective - multi-offres)",
    entreprise: "Sodexo",
    ville:    "Bretagne / Bordeaux",
    region:   "Bretagne / Nouvelle-Aquitaine",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Jobijoba",
    url:      "https://www.jobijoba.com/fr/emploi/Directeur+des+operations_Sodexo",
    notes:    "Sodexo = leader restauration collective. Postes direction districts disponibles.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur Restauration (multi-offres Bretagne)",
    entreprise: "Elior",
    ville:    "Bretagne",
    region:   "Bretagne",
    contrat:  "CDI",
    salaire:  "NC",
    source:   "Jobijoba / Elior.fr",
    url:      "https://www.jobijoba.com/fr/emploi/Elior/Bretagne",
    notes:    "25+ offres Elior en Bretagne. Elior = leader restauration collective. Contact DRH direct sur elior.fr.",
    date:     "Juin 2026",
    statut:   "À contacter",
  },
  {
    titre:    "Directeur de Restaurant Aquitaine (400+ offres actives)",
    entreprise: "Divers",
    ville:    "Gironde / Aquitaine",
    region:   "Nouvelle-Aquitaine",
    contrat:  "CDI/CDD",
    salaire:  "NC",
    source:   "Indeed Aquitaine",
    url:      "https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant",
    notes:    "400+ postes actifs. Filtrer par 'directeur opérations' ou 'multi-sites' pour affiner.",
    date:     "Juin 2026",
    statut:   "À explorer",
  },
  {
    titre:    "Directeur de Restaurant Nantes (21 offres actives)",
    entreprise: "Divers",
    ville:    "Nantes et périphérie",
    region:   "Pays de la Loire",
    contrat:  "CDI/CDD",
    salaire:  "NC",
    source:   "LinkedIn",
    url:      "https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes",
    notes:    "21 postes actifs avril 2026. LinkedIn = bon canal direct avec recruteurs.",
    date:     "Juin 2026",
    statut:   "À explorer",
  },
];

// ═══════════════════════════════════════════════
//  COULEURS SELON STATUT
// ═══════════════════════════════════════════════
const STATUT_COULEURS = {
  'À contacter':  '#D4EDDA',   // vert clair
  'À étudier':    '#FFF3CD',   // jaune
  'À explorer':   '#D1ECF1',   // bleu clair
  'Candidature envoyée': '#CCE5FF', // bleu
  'Entretien':    '#E2D9F3',   // violet
  'Refusé':       '#F8D7DA',   // rouge clair
  'Non retenu':   '#F8D7DA',
};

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
//  RECHERCHE PAR DÉPARTEMENT
// ═══════════════════════════════════════════════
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

// ═══════════════════════════════════════════════
//  INITIALISER UN ONGLET (en-têtes + format)
// ═══════════════════════════════════════════════
function initSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  sheet.clearContents();
  sheet.clearFormats();

  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);
  return sheet;
}

// ═══════════════════════════════════════════════
//  COLORIER LIGNE SELON STATUT
// ═══════════════════════════════════════════════
function colorRow(sheet, rowNum, statut, numCols) {
  const bg = STATUT_COULEURS[statut] || (rowNum % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
  sheet.getRange(rowNum, 1, 1, numCols).setBackground(bg);
}

// ═══════════════════════════════════════════════
//  ONGLET 1 : OFFRES FRANCE TRAVAIL (API)
// ═══════════════════════════════════════════════
function searchJobsFranceTravail() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min (€)', '💶 Salaire Max (€)',
    '📅 Publié le', '🔗 Voir l\'offre', '📝 Description (extrait)', '✅ Statut',
  ];

  const sheet = initSheet(ss, 'Offres France Travail', HEADERS);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur auth : ' + e.message);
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

        const lieu      = job.lieuTravail  || {};
        const entreprise = job.entreprise  || {};
        const salaire   = job.salaire      || {};
        const origine   = job.origineOffre || {};
        const jobUrl    = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const desc      = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule              || '',
          entreprise.nom            || 'Non communiqué',
          lieu.libelle              || '',
          dept.region || dept.nom,
          job.typeContratLibelle    || job.typeContrat || '',
          salaire.de                || '',
          salaire.jusqua            || '',
          (job.dateCreation || '').substring(0, 10),
          jobUrl,
          desc + (desc.length >= 300 ? '...' : ''),
          'À contacter',
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const urlCell = sheet.getRange(i + 2, 9);
      const jobUrl  = allJobs[i][8];
      if (jobUrl) urlCell.setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);
      colorRow(sheet, i + 2, allJobs[i][10], HEADERS.length);
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 400);

  return allJobs.length;
}

// ═══════════════════════════════════════════════
//  ONGLET 2 : OFFRES MANUELLES (pré-remplies)
// ═══════════════════════════════════════════════
function loadOffresManuelles() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville / Zone', '🗺️ Région',
    '📄 Contrat', '💶 Salaire estimé', '🔗 Source', '🔗 URL Offre',
    '📝 Notes', '📅 Date trouvée', '✅ Statut',
  ];

  const sheet = initSheet(ss, 'Offres Collectées Web', HEADERS);

  const rows = OFFRES_MANUELLES.map(o => [
    o.titre, o.entreprise, o.ville, o.region,
    o.contrat, o.salaire, o.source, o.url,
    o.notes, o.date, o.statut,
  ]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);

    for (let i = 0; i < rows.length; i++) {
      const urlCell = sheet.getRange(i + 2, 8);
      if (rows[i][7]) urlCell.setFormula(`=HYPERLINK("${rows[i][7]}","Voir l'offre")`);
      colorRow(sheet, i + 2, rows[i][10], HEADERS.length);
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(9, 400);

  return rows.length;
}

// ═══════════════════════════════════════════════
//  POINT D'ENTRÉE PRINCIPAL
// ═══════════════════════════════════════════════
function searchJobs() {
  SpreadsheetApp.getActive().toast('🔍 Chargement des offres collectées...', 'Recherche emploi', -1);
  const nManuel = loadOffresManuelles();

  SpreadsheetApp.getActive().toast('🔍 Recherche France Travail en cours... (1-2 min)', 'Recherche emploi', -1);
  let nAuto = 0;
  try {
    nAuto = searchJobsFranceTravail();
  } catch (e) {
    Logger.log('France Travail error: ' + e.message);
    SpreadsheetApp.getActive().toast(
      '⚠️ France Travail ignoré (credentials manquants). Offres web chargées.',
      'Attention', 8
    );
  }

  // Onglet d'accueil
  let home = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Accueil');
  if (!home) home = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Accueil', 0);
  home.clearContents();
  home.getRange('A1').setValue('🗂️ Recherche Emploi — Directeur des Opérations / Multi-sites');
  home.getRange('A1').setFontSize(16).setFontWeight('bold');
  home.getRange('A3').setValue(`✅ ${nManuel} offres web chargées dans l'onglet "Offres Collectées Web"`);
  home.getRange('A4').setValue(`✅ ${nAuto} offres France Travail dans l'onglet "Offres France Travail"`);
  home.getRange('A6').setValue('📌 Légende couleurs Statut :');
  home.getRange('A7').setValue('• Vert = À contacter');
  home.getRange('A7').setBackground('#D4EDDA');
  home.getRange('A8').setValue('• Jaune = À étudier');
  home.getRange('A8').setBackground('#FFF3CD');
  home.getRange('A9').setValue('• Bleu clair = À explorer');
  home.getRange('A9').setBackground('#D1ECF1');
  home.getRange('A10').setValue('• Bleu = Candidature envoyée');
  home.getRange('A10').setBackground('#CCE5FF');
  home.getRange('A11').setValue('• Violet = Entretien planifié');
  home.getRange('A11').setBackground('#E2D9F3');
  home.autoResizeColumn(1);

  SpreadsheetApp.getActive().toast(
    `✅ ${nManuel + nAuto} offres chargées !`,
    'Terminé', 10
  );

  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📋 ${nManuel} offres collectées sur le web (onglet "Offres Collectées Web")\n` +
    `🔎 ${nAuto} offres France Travail (onglet "Offres France Travail")\n\n` +
    `🗺️ Zones couvertes : Brest → Bordeaux (18 départements)\n` +
    `📌 Modifiez la colonne Statut pour suivre vos candidatures`
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète', 'searchJobs')
    .addSeparator()
    .addItem('📋 Offres web uniquement', 'loadOffresManuelles')
    .addItem('🔎 France Travail uniquement', 'searchJobsFranceTravail')
    .addToUi();
}
