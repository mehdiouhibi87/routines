/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites / Restauration
 * Zone : Brest → Bordeaux (18 départements)
 * Secteurs : Restauration + transposables (hôtellerie, retail, services)
 *
 * ── INSTALLATION (5 min) ──────────────────────────────────────────────────
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script → coller ce code (remplacer le contenu)
 * 3. Obtenir identifiants GRATUITS sur https://francetravail.io/data/api
 *    → Mon espace > Mes applications > Créer une application
 *    → Ajouter l'API "Offres d'emploi v2"
 *    → Copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 4. Cliquer sur ▶ Exécuter > searchJobs (ou utiliser le menu 🔍)
 * 5. Autoriser les permissions → attendre ~2-3 min
 * ─────────────────────────────────────────────────────────────────────────
 */

// ═══════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════
//  DÉPARTEMENTS (Brest → Bordeaux, 18 dép.)
// ═══════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Finistère',         ville: 'Brest/Quimper'       },
  { code: '22', nom: "Côtes-d'Armor",     ville: 'Saint-Brieuc'        },
  { code: '56', nom: 'Morbihan',          ville: 'Lorient/Vannes'      },
  { code: '35', nom: 'Ille-et-Vilaine',   ville: 'Rennes'              },
  { code: '44', nom: 'Loire-Atlantique',  ville: 'Nantes'              },
  { code: '85', nom: 'Vendée',            ville: 'La Roche-sur-Yon'    },
  { code: '49', nom: 'Maine-et-Loire',    ville: 'Angers'              },
  { code: '72', nom: 'Sarthe',            ville: 'Le Mans'             },
  { code: '53', nom: 'Mayenne',           ville: 'Laval'               },
  { code: '79', nom: 'Deux-Sèvres',       ville: 'Niort'               },
  { code: '86', nom: 'Vienne',            ville: 'Poitiers'            },
  { code: '17', nom: 'Charente-Maritime', ville: 'La Rochelle'         },
  { code: '16', nom: 'Charente',          ville: 'Angoulême'           },
  { code: '87', nom: 'Haute-Vienne',      ville: 'Limoges'             },
  { code: '19', nom: 'Corrèze',           ville: 'Brive'               },
  { code: '24', nom: 'Dordogne',          ville: 'Périgueux'           },
  { code: '47', nom: 'Lot-et-Garonne',    ville: 'Agen'                },
  { code: '33', nom: 'Gironde',           ville: 'Bordeaux'            },
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — Restauration (prioritaire)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur exploitation hôtellerie restauration',
  'responsable opérations restauration',
  'directeur de la restauration',
  'directeur F&B',
  'area manager restauration',
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — Secteurs transposables
// ═══════════════════════════════════════════════
const MOTS_CLES_TRANSPOSABLES = [
  'directeur des opérations multi-sites',
  'directeur régional retail',
  'directeur exploitation services',
  'directeur multi-sites',
  'area manager',
  'directeur opérationnel réseau',
];

// ═══════════════════════════════════════════════
//  OFFRES MANUELLES (collectées par veille)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    'Directeur Régional (Jules & John) — ~10 restaurants',
    entreprise: 'Crescendo Restauration',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI — Statut Cadre',
    salaire_min: '', salaire_max: '',
    date:     '2026-05',
    url:      'https://www.bordeaux-emplois.com/emplois/78719614.html',
    description: 'Rattaché directeur d\'enseigne. Pilotage rentabilité, management directeurs, CA, HACCP, recrutement formation. Expérience multi-sites exigée.',
  },
  {
    titre:    'Directeur/Directrice Unité de Gestion — Pôle Restauration',
    entreprise: 'CROUS Nantes Pays de la Loire',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'Fonction publique',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/',
    description: '3 restaurants univ. + 3 cafétérias — 2500-3000 repas/jour. Gestion matérielle, administrative et financière. Réf. 2026-2157034.',
  },
  {
    titre:    'Directeur des Opérations Restauration',
    entreprise: 'Groupe Kolibri',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://www.groupe-kolibri.com/',
    description: '170 collaborateurs. Multi-concepts : Bouillon Liberté, Bouillon Gloriette, Loco Loca, Eat Square, La Cantine, Le Labo. Contact : recrutement@groupe-kolibri.com',
  },
  {
    titre:    'Directeur de Restaurant',
    entreprise: 'KFC',
    ville:    'Vannes (56)',
    region:   'Bretagne',
    contrat:  'CDI — 39h',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-departement_morbihan-56.html',
    description: 'Statut cadre. Avantages : mutuelle, repas, véhicule, indemnité trajet. Gestion équipe + exploitation restaurant.',
  },
  {
    titre:    'Directeur Hôtel-Restaurant 4★',
    entreprise: 'Non communiqué',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026-04',
    url:      'https://www.lhotellerie-restauration.fr/emploi/gironde-33',
    description: 'Direction complète hôtel + restauration. Management équipe pluridisciplinaire.',
  },
  {
    titre:    'Directeur des Opérations / Exploitation',
    entreprise: 'Groupe restauration (développement)',
    ville:    'Ouest France (mobilité)',
    region:   'National',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026-05-15',
    url:      'https://www.lhotellerie-restauration.fr/emploi-directeur-regional',
    description: 'Groupe en fort développement 2026-2027. Pilotage multi-sites. Poste basé ou avec mobilité ouest.',
  },
  {
    titre:    "Directeur d'Exploitation Restaurant Étoilé & Expansion Multi-Activités",
    entreprise: 'Non communiqué',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/',
    description: 'Direction + développement multi-activités. Cabinet spécialisé CHR Macarons Recrutement.',
  },
  {
    titre:    'Directeur des Opérations Restauration (H/F)',
    entreprise: 'Groupe +35 000 restaurants',
    ville:    'Le Mans / Ouest',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html',
    description: 'Supervision 3-4 restaurants + accompagnement directeurs de site.',
  },
  {
    titre:    'Directeur Multi-Établissements Hôteliers',
    entreprise: 'Groupe PVG',
    ville:    'Ouest France',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://fr.indeed.com/q-directeur-la-restauration-emplois.html',
    description: 'Multi-sites : hôtels, chalets, restaurants, résidences tourisme, bowling, casino. Profil polyvalent direction.',
  },
  {
    titre:    "Directeur d'Exploitation — Directeur Secteur",
    entreprise: 'Sodexo',
    ville:    'Gironde / Bretagne',
    region:   'Nouvelle-Aquitaine / Bretagne',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612',
    description: 'Restauration collective. 13 offres management opérationnel actives. Gestion contrats scolaires/entreprises.',
  },
  {
    titre:    'Directeur des Opérations (multi-sites)',
    entreprise: 'Compass Group France',
    ville:    'Loire / Gironde',
    region:   'Pays de la Loire / Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire_min: '', salaire_max: '',
    date:     '2026',
    url:      'https://recrute.compass-group.fr/fr/annonces',
    description: '22 offres Bretagne, 300+ France. Restauration collective. Gestion de secteur multi-sites.',
  },
];

// ═══════════════════════════════════════════════
//  COULEURS & STYLES
// ═══════════════════════════════════════════════
const COLORS = {
  header:     '#1A73E8',
  headerText: '#FFFFFF',
  rowEven:    '#F8F9FA',
  rowOdd:     '#FFFFFF',
  manuelle:   '#FFF3E0',  // orange clair = offre manuelle
  auto:       '#E8F5E9',  // vert clair = offre API
};

// ═══════════════════════════════════════════════
//  TOKEN FRANCE TRAVAIL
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
    throw new Error('Token invalide — vérifiez CLIENT_ID et CLIENT_SECRET sur francetravail.io');
  }
  return data.access_token;
}

// ═══════════════════════════════════════════════
//  RECHERCHE PAR DÉPARTEMENT
// ═══════════════════════════════════════════════
function searchForDept(token, deptCode, motsCles) {
  const url =
    `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search` +
    `?departement=${deptCode}&motsCles=${encodeURIComponent(motsCles)}&range=0-149`;

  try {
    const response = UrlFetchApp.fetch(url, {
      method:  'get',
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      muteHttpExceptions: true,
    });
    if (response.getResponseCode() === 200) {
      return JSON.parse(response.getContentText()).resultats || [];
    }
  } catch (e) { /* ignore */ }
  return [];
}

// ═══════════════════════════════════════════════
//  CRÉATION EN-TÊTES
// ═══════════════════════════════════════════════
function createHeaders(sheet, headers) {
  const range = sheet.getRange(1, 1, 1, headers.length);
  range.setValues([headers]);
  range.setFontWeight('bold');
  range.setBackground(COLORS.header);
  range.setFontColor(COLORS.headerText);
  range.setFontSize(11);
  range.setVerticalAlignment('middle');
  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 30);
}

// ═══════════════════════════════════════════════
//  FEUILLE 1 — OFFRES IDENTIFIÉES (manuelles)
// ═══════════════════════════════════════════════
function buildSheetManuelles(ss) {
  let sheet = ss.getSheetByName('✅ Offres Identifiées');
  if (!sheet) sheet = ss.insertSheet('✅ Offres Identifiées');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire', '📅 Publié le', '🔗 Offre', '📝 Description',
  ];

  createHeaders(sheet, HEADERS);

  OFFRES_MANUELLES.forEach((o, i) => {
    const row = i + 2;
    sheet.getRange(row, 1).setValue(o.titre);
    sheet.getRange(row, 2).setValue(o.entreprise);
    sheet.getRange(row, 3).setValue(o.ville);
    sheet.getRange(row, 4).setValue(o.region);
    sheet.getRange(row, 5).setValue(o.contrat);
    sheet.getRange(row, 6).setValue(o.salaire_min && o.salaire_max ? `${o.salaire_min}–${o.salaire_max}€` : 'N/C');
    sheet.getRange(row, 7).setValue(o.date);
    if (o.url) {
      sheet.getRange(row, 8).setFormula(`=HYPERLINK("${o.url}","Voir l'offre")`);
    }
    sheet.getRange(row, 9).setValue(o.description);
    sheet.getRange(row, 1, 1, HEADERS.length).setBackground(i % 2 === 0 ? COLORS.rowEven : COLORS.rowOdd);
  });

  sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(9, 420);
  sheet.setColumnWidth(1, 300);

  return sheet;
}

// ═══════════════════════════════════════════════
//  FEUILLE 2 — OFFRES API FRANCE TRAVAIL
// ═══════════════════════════════════════════════
function buildSheetAPI(ss, mots, label, color) {
  let sheet = ss.getSheetByName(label);
  if (!sheet) sheet = ss.insertSheet(label);
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Département',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 URL', '📝 Description (extrait)',
  ];

  createHeaders(sheet, HEADERS);

  let token;
  try {
    token = getToken();
  } catch (e) {
    sheet.getRange(2, 1).setValue('⚠️ Erreur API : ' + e.message);
    return 0;
  }

  const allJobs = [];
  const seenIds = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of mots) {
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
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

        allJobs.push([
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || '',
          dept.nom + ' (' + dept.code + ')',
          job.typeContratLibelle               || job.typeContrat || '',
          salaire.de                           || '',
          salaire.jusqua                       || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 350 ? '…' : ''),
        ]);
      }
      Utilities.sleep(120);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const urlCell = sheet.getRange(i + 2, 9);
      if (allJobs[i][8]) {
        urlCell.setFormula(`=HYPERLINK("${allJobs[i][8]}","Voir l'offre")`);
      }
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
           .setBackground(i % 2 === 0 ? COLORS.rowEven : COLORS.rowOdd);
    }

    sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
    for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
    sheet.setColumnWidth(10, 420);
  }

  return allJobs.length;
}

// ═══════════════════════════════════════════════
//  FEUILLE 3 — GUIDE PLATEFORMES À CONSULTER
// ═══════════════════════════════════════════════
function buildSheetGuide(ss) {
  let sheet = ss.getSheetByName('📋 Plateformes & Cabinets');
  if (!sheet) sheet = ss.insertSheet('📋 Plateformes & Cabinets');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = ['Plateforme / Cabinet', 'Type', 'Offres estimées', 'Zone', 'Lien direct'];
  createHeaders(sheet, HEADERS);

  const DATA = [
    ['LinkedIn — Directeur restaurant Nantes',   'Job board généraliste', '21 offres actives',   'Nantes (44)',         'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes'],
    ['LinkedIn — Directeur restaurant Bordeaux',  'Job board généraliste', '50 offres actives',   'Bordeaux (33)',       'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux'],
    ['LinkedIn — Directeur restauration Rennes',  'Job board généraliste', '25+ offres',          'Rennes (35)',         'https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm'],
    ['Indeed — Directeur Bretagne',               'Job board généraliste', '100+ offres',         'Bretagne',            'https://fr.indeed.com/q-directeur-l-bretagne-emplois.html'],
    ['Indeed — Directeur Aquitaine',              'Job board généraliste', '400+ offres',         'Nouvelle-Aquitaine',  'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant'],
    ['Hellowork — Dir. Nouvelle-Aquitaine',       'Job board généraliste', '200+ offres',         'Nouvelle-Aquitaine',  'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_nouvelle-aquitaine.html'],
    ['Hellowork — Dir. Bretagne',                 'Job board généraliste', '374 offres',          'Bretagne',            'https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html'],
    ['APEC — Directeur opérations restauration',  'Cadres uniquement',     'Postes cadres',       'France / Ouest',      'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration'],
    ["L'Hôtellerie-Restauration — Direction",     'Spécialisé CHR',        'Postes spécialisés',  'National + Ouest',    'https://www.lhotellerie-restauration.fr/emplois/direction'],
    ['Macarons Recrutement',                      'Cabinet CHR',           'Offres exclusives',   'Bretagne',            'https://www.macarons-recrutement.com'],
    ['Michael Page — Hôtellerie-Restauration',    'Cabinet cadres',        'Missions cadres',     'Nantes / Bordeaux',   'https://www.michaelpage.fr/recrutement/hotellerie-restauration-tourisme'],
    ['RESO 35 — Rennes',                          'Cabinet CHR régional',  'Réseau ouest',        'Bretagne',            'https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/'],
    ['Hospitali-T',                               'Cabinet CHR',           'Dir. multi-sites',    'National',            'https://hospitali-t.fr/recrutement-chr/'],
    ['Axemploi — Nantes',                         'Cabinet CHR',           'Postes cadres',       'Pays de la Loire',    'https://www.axemploi.fr/hotellerie-restauration-et-tourisme.html'],
    ['Linking Talents — Bretagne / PDL',          'Cabinet généraliste',   'Recrutement cadres',  'Bretagne / PDL',      'https://www.linkingtalents.fr/groupe/france/bretagne/'],
    ['Carrière Restauration',                     'Spécialisé CHR',        'Multi-sources',       'National + Ouest',    'https://www.carriere-restauration.com/'],
    ['OuestJob — Brest',                          'Portail régional',      'Offres locales',      'Bretagne',            'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html'],
    ['Elior France — Carrières',                  'Recrutement direct',    '703 offres France',   'Bretagne / PDL',      'https://www.elior.fr/nous-rejoindre/liste-offres-emploi'],
    ['Compass Group France — Carrières',          'Recrutement direct',    '300+ offres France',  'Loire / Gironde',     'https://recrute.compass-group.fr/fr/annonces'],
    ['Sodexo — Management Opérationnel',          'Recrutement direct',    '13 offres mgmt',      'Gironde / Bretagne',  'https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612'],
  ];

  DATA.forEach((row, i) => {
    for (let c = 0; c < 4; c++) {
      sheet.getRange(i + 2, c + 1).setValue(row[c]);
    }
    if (row[4]) {
      sheet.getRange(i + 2, 5).setFormula(`=HYPERLINK("${row[4]}","Ouvrir →")`);
    }
    sheet.getRange(i + 2, 1, 1, 5).setBackground(i % 2 === 0 ? COLORS.rowEven : COLORS.rowOdd);
  });

  for (let c = 1; c <= 5; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(1, 300);
}

// ═══════════════════════════════════════════════
//  POINT D'ENTRÉE PRINCIPAL
// ═══════════════════════════════════════════════
function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  SpreadsheetApp.getActive().toast('Étape 1/4 — Chargement des offres identifiées…', '🔍 Recherche', -1);
  buildSheetManuelles(ss);

  SpreadsheetApp.getActive().toast('Étape 2/4 — Recherche API restauration (peut prendre 2 min)…', '🔍 Recherche', -1);
  const nbRestauration = buildSheetAPI(ss, MOTS_CLES_RESTAURATION, '🍽️ API — Restauration', COLORS.auto);

  SpreadsheetApp.getActive().toast('Étape 3/4 — Recherche API secteurs transposables…', '🔍 Recherche', -1);
  const nbTransposable = buildSheetAPI(ss, MOTS_CLES_TRANSPOSABLES, '🔄 API — Transposable', COLORS.auto);

  SpreadsheetApp.getActive().toast('Étape 4/4 — Génération du guide plateformes…', '🔍 Recherche', -1);
  buildSheetGuide(ss);

  // Activer la première feuille
  ss.getSheetByName('✅ Offres Identifiées').activate();

  const total = OFFRES_MANUELLES.length + nbRestauration + nbTransposable;
  SpreadsheetApp.getActive().toast(`✅ Terminé ! ${total} offres trouvées.`, 'Recherche emploi', 15);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📌 ${OFFRES_MANUELLES.length} offres identifiées manuellement\n` +
    `🍽️ ${nbRestauration} offres API restauration\n` +
    `🔄 ${nbTransposable} offres API secteurs transposables\n\n` +
    `📊 Total : ${total} offres\n` +
    `🗺️ Zone : Brest → Bordeaux (${DEPARTEMENTS.length} départements)\n\n` +
    `💡 Consultez aussi l'onglet "📋 Plateformes & Cabinets" pour les sites non-automatisables.`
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
    .addItem('📌 Offres identifiées seulement', 'buildSheetManuellesOnly')
    .addItem('📋 Guide plateformes seulement', 'buildSheetGuideOnly')
    .addToUi();
}

function buildSheetManuellesOnly() {
  buildSheetManuelles(SpreadsheetApp.getActiveSpreadsheet());
  SpreadsheetApp.getActive().toast(`✅ ${OFFRES_MANUELLES.length} offres chargées.`, 'Offres identifiées', 5);
}

function buildSheetGuideOnly() {
  buildSheetGuide(SpreadsheetApp.getActiveSpreadsheet());
  SpreadsheetApp.getActive().toast('✅ Guide plateformes généré.', 'Guide', 5);
}
