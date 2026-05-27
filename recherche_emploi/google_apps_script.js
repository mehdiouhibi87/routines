/**
 * ╔══════════════════════════════════════════════════════════════════════════╗
 * ║  RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites              ║
 * ║  Zone : Brest → Bordeaux   |   Secteur : Restauration & transposable    ║
 * ╚══════════════════════════════════════════════════════════════════════════╝
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir les identifiants API France Travail (GRATUIT) :
 *    → https://francetravail.io/data/api
 *    → Se créer un compte → "Mes applications" → "Créer une application"
 *    → Ajouter l'API : "Offres d'emploi v2"
 *    → Copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Cliquer sur ▶ Exécuter → lancer()
 * 6. Autoriser les permissions → Attendre ~3 min
 *
 * RÉSULTAT : 3 onglets remplis automatiquement :
 *   📋 "Offres API"          → offres fraîches via France Travail
 *   📌 "Offres Manuelles"    → offres trouvées lors de la veille initiale
 *   🏢 "Cabinets"            → cabinets de recrutement spécialisés
 */

// ═══════════════════════════════════════════════════════════
//  ⚙️  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════════════════
//  🗺️  DÉPARTEMENTS — Brest → Bordeaux (18 depts)
// ═══════════════════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Finistère',          ville: 'Brest / Quimper'    },
  { code: '22', nom: "Côtes-d'Armor",      ville: 'Saint-Brieuc'       },
  { code: '56', nom: 'Morbihan',           ville: 'Lorient / Vannes'   },
  { code: '35', nom: 'Ille-et-Vilaine',    ville: 'Rennes / Saint-Malo'},
  { code: '44', nom: 'Loire-Atlantique',   ville: 'Nantes'             },
  { code: '85', nom: 'Vendée',             ville: 'La Roche-sur-Yon'   },
  { code: '49', nom: 'Maine-et-Loire',     ville: 'Angers'             },
  { code: '72', nom: 'Sarthe',             ville: 'Le Mans'            },
  { code: '53', nom: 'Mayenne',            ville: 'Laval'              },
  { code: '79', nom: 'Deux-Sèvres',        ville: 'Niort'              },
  { code: '86', nom: 'Vienne',             ville: 'Poitiers'           },
  { code: '17', nom: 'Charente-Maritime',  ville: 'La Rochelle'        },
  { code: '16', nom: 'Charente',           ville: 'Angoulême'          },
  { code: '87', nom: 'Haute-Vienne',       ville: 'Limoges'            },
  { code: '19', nom: 'Corrèze',            ville: 'Brive-la-Gaillarde' },
  { code: '24', nom: 'Dordogne',           ville: 'Périgueux'          },
  { code: '47', nom: 'Lot-et-Garonne',     ville: 'Agen'               },
  { code: '33', nom: 'Gironde',            ville: 'Bordeaux'           },
];

// ═══════════════════════════════════════════════════════════
//  🔍  MOTS-CLÉS (restauration + domaines transposables)
// ═══════════════════════════════════════════════════════════
const MOTS_CLES = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'responsable opérations restauration',
  "directeur d'exploitation hôtellerie",
  'directeur régional hôtellerie',
  'directeur multi-sites',           // tous secteurs transposables
  'directeur opérations multi-sites',
];

// ═══════════════════════════════════════════════════════════
//  📌  OFFRES TROUVÉES MANUELLEMENT (veille initiale)
// ═══════════════════════════════════════════════════════════
const OFFRES_MANUELLES = [
  ['Directeur Régional (H/F)',              'CRESCENDO RESTAURATION',          'Bordeaux (33)',         'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://www.bordeaux-emplois.com/emplois/78719614.html',    "Pilotage ~10 restaurants | Statut cadre | Bac+5 ou expérience hôtellerie | Management directeurs"],
  ['Directeur de Restaurant (Dordogne)',    'CRESCENDO RESTAURATION',          'Dordogne (24)',         'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://www.hellowork.com/fr-fr/emplois/65044949.html',      "Réseau Crescendo présent dans tout l'Ouest"],
  ['Directeur Restaurant — 14 restaurants','IZEE Restaurants',                 'Brest (29)',            'Bretagne',           'CDI', 'NC', 'https://www.brest-emplois.com/emplois/72716383.html',       "14 restaurants | Expansion Finistère → toute la Bretagne | Fort potentiel opérations"],
  ['Directeur Restauration Multi Sites',   'Via Premi Homme (Cabinet)',        'Tours (37)',            'Centre-Val-de-Loire','CDI', 'NC', 'https://www.hellowork.com/fr-fr/emplois/46539468.html',      "~30 collab | Multi-sites | Contacter cabinet pour mobilité Ouest"],
  ['Directeur des Opérations Restauration','Via LeaderIA (Cabinet)',           'National / Paris',      'National',           'CDI', 'NC', 'https://leaderia.com/offres-emploi/job/354-SC/',             "Groupe +35k restaurants | Recherche nationale | Postuler cabinet"],
  ['Directeur de Région (H/F)',            'Via BFI Partners (Cabinet)',       'Bordeaux (33)',         'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://www.bordeaux-emplois.com/emplois/69827116.html',     "Contacter cabinet BFI Partners"],
  ['Directeur de Restaurant (CDI)',        'Via Artus Intérim',                'Bordeaux (33)',         'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://www.bordeaux-emplois.com/emplois/60699940.html',     "Via agence intérim — poste définitif"],
  ['Directeur Régional RHF — Sud-Ouest',  'Confidentiel',                     'Blanquefort (33)',      'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://fr.indeed.com/q-directeur-r%C3%A9gional-l-pessac-(33)-emplois.html', "Restauration Hors Foyer | Multi-sites | Périmètre régional"],
  ["Directeur d'Exploitation CHR + Multi","Non communiqué",                   'Bretagne',              'Bretagne',           'CDI', 'NC', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', "Restaurant étoilé + expansion multi-activités | Cabinet Macarons (spécialisé CHR Bretagne)"],
  ['Directeur des Opérations Restauration','Groupe national (35k restaurants)','Le Mans / Ouest (72)', 'Pays de la Loire',   'CDI', 'NC', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', "Supervision 3-4 restaurants | Accompagnement directeurs | Profil développement"],
  ['Directeur Restaurant — 21 offres',    'Divers groupes',                   'Nantes (44)',           'Pays de la Loire',   'CDI', 'NC', 'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes',     "21 postes LinkedIn actifs — filtrer par contrat"],
  ['Directeur Restauration — 14 offres',  'Divers groupes',                   'Nantes (44)',           'Pays de la Loire',   'CDI', 'NC', 'https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes', "14 postes LinkedIn actifs"],
  ['Directeur des Opérations Multi-sites','FERRÉ HOTELS',                     'Ouest France',          'Bretagne / Pays-Loire','CDI','NC', 'https://fr.indeed.com/q-directeur-la-restauration-emplois.html',          "Groupe hôtelier multi-sites | Hôtels + restaurants"],
  ['Directeur Restaurant Aquitaine 400+', 'Divers',                           'Aquitaine (33/24/47)',  'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant',          "Aggregat Indeed — filtrer CDI + postes direction"],
  ['Dir. Unité Gestion Pôle Restauration','CROUS Nantes Pays de la Loire',    'Nantes (44)',           'Pays de la Loire',   'CDI', 'NC', 'https://choisirleservicepublic.gouv.fr/offre-emploi/-directeur-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2025-2055868/', "3 restaurants universitaires + cafétérias | Profil management public possible"],
  ["Directeur d'Exploitation — Brest",    'Divers',                           'Brest (29)',            'Bretagne',           'CDI', 'NC', 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html', "Portail OuestJob — plusieurs offres simultanées"],
];

// ═══════════════════════════════════════════════════════════
//  🏢  CABINETS DE RECRUTEMENT SPÉCIALISÉS
// ═══════════════════════════════════════════════════════════
const CABINETS = [
  ['Lobster Recrutement',       'Hôtellerie-Restauration-Tourisme',  'Nantes (+ Paris)',   'https://www.lobster-recrutement.com/cabinet/nantes', "⭐ N°1 CHR en France | Recrute directeurs exploitation + multi-sites | Très actif Grand Ouest"],
  ['Hunteo',                    'Multi-secteurs — Management',        'Pays-Loire / Bretagne','http://www.hunteo.fr/offres-emplois/',             "Présent Bretagne + Pays-de-Loire | Spécialisé postes management"],
  ['Signature Hospitality',     'Hôtellerie-Restauration',           'National (Paris)',   'https://signature-hospitality.fr',                   "Spécialisé CHR | Directeurs opérations + directeurs réseau | Missions confidentielles"],
  ['Michael Page — Pôle HRT',   'Hôtellerie-Restauration-Tourisme',  'National',           'https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations', "Grands groupes | Salaires 50-100k€ | Offres directeur des opérations"],
  ['Hart Recrutement',          'Multi-secteurs dont Restauration',   'Nantes',             'https://hart-recrutement.com/nos-agences/nantes/',   "Nantes + périphérie | Postes direction"],
  ['LeaderIA',                  'Restauration exclusivement',        'Paris / National',   'https://leaderia.com',                               "100% restauration | Directeur opérations + directeur réseau | Offres confidentielles"],
  ['Macarons Recrutement',      'CHR (Café-Hôtel-Restaurant)',        'Bretagne',           'https://www.macarons-recrutement.com',               "Spécialisé CHR Bretagne | Offre active Directeur Exploitation multi-activités"],
  ['Armelle Auguste Recrutement','Hôtellerie-Restauration',          'Nantes',             'Via LinkedIn',                                       "Spécialisé Nantes | Directeurs et managers restauration"],
  ['Hexagon Recrutement',       'Multi-secteurs dont Restauration',   'Nantes + Lille',    'Via LinkedIn',                                       "Implanté Nantes depuis 2019 | Postes de direction"],
  ['BFI Partners',              'Direction — Multi-secteurs',         'Bordeaux',           'https://www.bordeaux-emplois.com/emplois/69827116.html', "Bordeaux | Offre Directeur de Région active"],
  ['Premi Homme',               'Management — Multi-secteurs',        'National',           'https://www.hellowork.com/fr-fr/emplois/46539468.html', "Offre Directeur Multi Sites restauration active (Tours → postes régionaux possibles)"],
];

// ═══════════════════════════════════════════════════════════
//  🚀  FONCTION PRINCIPALE
// ═══════════════════════════════════════════════════════════
function lancer() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Obtenir le token d'abord (échoue tôt si mauvais identifiants)
  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur API France Travail :\n' + e.message +
      '\n\nVérifiez CLIENT_ID et CLIENT_SECRET dans le script.\n' +
      'Inscription gratuite sur https://francetravail.io/data/api');
    return;
  }

  SpreadsheetApp.getActive().toast('⏳ Étape 1/3 — Recherche API France Travail en cours...', 'Recherche Emploi', -1);
  buildSheetAPI(ss, token);

  SpreadsheetApp.getActive().toast('⏳ Étape 2/3 — Insertion offres manuelles...', 'Recherche Emploi', -1);
  buildSheetManuelles(ss);

  SpreadsheetApp.getActive().toast('⏳ Étape 3/3 — Cabinets de recrutement...', 'Recherche Emploi', -1);
  buildSheetCabinets(ss);

  SpreadsheetApp.getActive().toast('✅ Terminé !', 'Recherche Emploi', 8);
  SpreadsheetApp.getUi().alert(
    '✅ Google Sheet mis à jour !\n\n' +
    '📋 Onglet "Offres API"        → offres fraîches France Travail\n' +
    '📌 Onglet "Offres Manuelles"  → offres trouvées lors de la veille\n' +
    '🏢 Onglet "Cabinets"          → cabinets spécialisés à contacter\n\n' +
    '💡 Utilisez les filtres (▾) pour trier par région, contrat, etc.'
  );
}

// ─────────────────────────────────────────────────────────────
//  ONGLET 1 — OFFRES VIA API FRANCE TRAVAIL
// ─────────────────────────────────────────────────────────────
function buildSheetAPI(ss, token) {
  let sheet = ss.getSheetByName('📋 Offres API');
  if (!sheet) sheet = ss.insertSheet('📋 Offres API');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Département', '📄 Contrat',
    '💶 Salaire Min (€)', '💶 Salaire Max (€)', '📅 Publié le', '🔗 Lien offre',
    '📝 Description (extrait 400c)',
  ];

  setHeader(sheet, HEADERS, '#1565C0');
  sheet.setFrozenRows(1);

  const allJobs = [];
  const seenIds = new Set();

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const jobs = searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail    || {};
        const entreprise = job.entreprise     || {};
        const salaire    = job.salaire        || {};
        const origine    = job.origineOffre   || {};
        const url        = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const desc       = (job.description || '').replace(/\n/g, ' ').substring(0, 400);

        allJobs.push([
          job.intitule                    || '',
          entreprise.nom                  || 'Non communiqué',
          lieu.libelle                    || (dept.ville),
          `${dept.code} — ${dept.nom}`,
          job.typeContratLibelle          || job.typeContrat || '',
          salaire.de                      || '',
          salaire.jusqua                  || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          desc + (desc.length >= 400 ? '…' : ''),
        ]);
      }
      Utilities.sleep(120);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);
    hyperlinkColumn(sheet, allJobs, 9, 2);   // colonne URL = index 9
    zebraStripes(sheet, allJobs.length, HEADERS.length, 2, '#EBF5FB', '#FFFFFF');
  }

  finaliseSheet(sheet, HEADERS.length, 10, 450);
  SpreadsheetApp.getActive().toast(`✅ ${allJobs.length} offres API ajoutées`, 'Étape 1/3', 5);
}

// ─────────────────────────────────────────────────────────────
//  ONGLET 2 — OFFRES MANUELLES (veille initiale)
// ─────────────────────────────────────────────────────────────
function buildSheetManuelles(ss) {
  let sheet = ss.getSheetByName('📌 Offres Manuelles');
  if (!sheet) sheet = ss.insertSheet('📌 Offres Manuelles');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région', '📄 Contrat',
    '💶 Salaire', '🔗 Lien offre', '📝 Notes / Profil',
  ];

  setHeader(sheet, HEADERS, '#2E7D32');
  sheet.setFrozenRows(1);

  if (OFFRES_MANUELLES.length > 0) {
    sheet.getRange(2, 1, OFFRES_MANUELLES.length, HEADERS.length).setValues(OFFRES_MANUELLES);
    hyperlinkColumn(sheet, OFFRES_MANUELLES, 7, 2);  // colonne URL = index 7
    zebraStripes(sheet, OFFRES_MANUELLES.length, HEADERS.length, 2, '#E8F5E9', '#FFFFFF');
  }

  finaliseSheet(sheet, HEADERS.length, 8, 500);
}

// ─────────────────────────────────────────────────────────────
//  ONGLET 3 — CABINETS DE RECRUTEMENT
// ─────────────────────────────────────────────────────────────
function buildSheetCabinets(ss) {
  let sheet = ss.getSheetByName('🏢 Cabinets');
  if (!sheet) sheet = ss.insertSheet('🏢 Cabinets');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '🏢 Cabinet', '🎯 Spécialité', '📍 Localisation', '🔗 Site Web / Lien', '📝 Notes',
  ];

  setHeader(sheet, HEADERS, '#6A1B9A');
  sheet.setFrozenRows(1);

  if (CABINETS.length > 0) {
    sheet.getRange(2, 1, CABINETS.length, HEADERS.length).setValues(CABINETS);
    hyperlinkColumn(sheet, CABINETS, 4, 2);  // colonne URL = index 4
    zebraStripes(sheet, CABINETS.length, HEADERS.length, 2, '#F3E5F5', '#FFFFFF');
  }

  finaliseSheet(sheet, HEADERS.length, 5, 600);
}

// ═══════════════════════════════════════════════════════════
//  🔧  FONCTIONS UTILITAIRES
// ═══════════════════════════════════════════════════════════

function getToken() {
  const url = 'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire';
  const resp = UrlFetchApp.fetch(url, {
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
  const data = JSON.parse(resp.getContentText());
  if (!data.access_token) throw new Error('Token invalide — réponse : ' + resp.getContentText());
  return data.access_token;
}

function searchForDept(token, deptCode, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    `?departement=${deptCode}&motsCles=${encodeURIComponent(motsCles)}&range=0-149`;
  try {
    const resp = UrlFetchApp.fetch(url, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      muteHttpExceptions: true,
    });
    if (resp.getResponseCode() === 200)
      return JSON.parse(resp.getContentText()).resultats || [];
  } catch (e) { /* ignore erreurs réseau transitoires */ }
  return [];
}

function setHeader(sheet, headers, bgColor) {
  const range = sheet.getRange(1, 1, 1, headers.length);
  range.setValues([headers]);
  range.setFontWeight('bold');
  range.setBackground(bgColor);
  range.setFontColor('#FFFFFF');
  range.setFontSize(11);
  range.setVerticalAlignment('middle');
  sheet.setRowHeight(1, 32);
}

function hyperlinkColumn(sheet, data, urlColIndex, startRow) {
  for (let i = 0; i < data.length; i++) {
    const urlVal = data[i][urlColIndex - 1];
    if (urlVal && urlVal.startsWith('http')) {
      sheet.getRange(startRow + i, urlColIndex)
           .setFormula(`=HYPERLINK("${urlVal.replace(/"/g, '')}","🔗 Voir l'offre")`);
    }
  }
}

function zebraStripes(sheet, rowCount, colCount, startRow, color1, color2) {
  for (let i = 0; i < rowCount; i++) {
    sheet.getRange(startRow + i, 1, 1, colCount)
         .setBackground(i % 2 === 0 ? color1 : color2);
  }
}

function finaliseSheet(sheet, colCount, lastWideCol, wideColWidth) {
  const lastRow = Math.max(sheet.getLastRow(), 2);
  try {
    sheet.getRange(1, 1, lastRow, colCount).createFilter();
  } catch (e) { /* filtre déjà existant */ }
  for (let c = 1; c <= colCount; c++) sheet.autoResizeColumn(c);
  if (lastWideCol) sheet.setColumnWidth(lastWideCol, wideColWidth);
}

// ═══════════════════════════════════════════════════════════
//  📋  MENU PERSONNALISÉ (apparaît à l'ouverture du sheet)
// ═══════════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche complète', 'lancer')
    .addSeparator()
    .addItem('📋 Actualiser offres API seulement', 'lancerAPIonly')
    .addItem('📌 Mettre à jour offres manuelles', 'lancerManuelles')
    .addItem('🏢 Mettre à jour cabinets', 'lancerCabinets')
    .addToUi();
}

function lancerAPIonly() {
  const token = getToken();
  buildSheetAPI(SpreadsheetApp.getActiveSpreadsheet(), token);
}
function lancerManuelles() {
  buildSheetManuelles(SpreadsheetApp.getActiveSpreadsheet());
}
function lancerCabinets() {
  buildSheetCabinets(SpreadsheetApp.getActiveSpreadsheet());
}
