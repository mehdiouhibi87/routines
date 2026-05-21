/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites / Restauration
 * Zone : Brest → Bordeaux  |  18 départements  |  France Travail API v2
 *
 * ── INSTALLATION (5 min) ────────────────────────────────────────────────────
 *  1. Créer un nouveau Google Sheet
 *  2. Extensions > Apps Script  → coller ce code (tout remplacer)
 *  3. Obtenir des identifiants gratuits sur https://francetravail.io :
 *       "Mes applications" → Créer → ajouter l'API "Offres d'emploi v2"
 *       Copier CLIENT_ID et CLIENT_SECRET ci-dessous
 *  4. Enregistrer (Ctrl+S) puis Exécuter > searchAllJobs
 *  5. Autoriser les permissions → attendre ~3 min
 * ────────────────────────────────────────────────────────────────────────────
 */

// ═══════════════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR AVANT D'EXÉCUTER
// ═══════════════════════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════════════════════
//  PÉRIMÈTRE GÉOGRAPHIQUE : Brest → Bordeaux (18 départements)
// ═══════════════════════════════════════════════════════════════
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
  { code: '19', nom: 'Corrèze (Brive-la-Gaillarde)' },
  { code: '24', nom: 'Dordogne (Périgueux)' },
  { code: '47', nom: 'Lot-et-Garonne (Agen)' },
  { code: '33', nom: 'Gironde (Bordeaux)' },
];

// ═══════════════════════════════════════════════════════════════
//  MOTS-CLÉS — Restauration + domaines transposables
// ═══════════════════════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur de zone restauration',
  "directeur d'exploitation hôtellerie",
];

const MOTS_CLES_TRANSPOSABLES = [
  'directeur opérations multi-sites',
  'directeur régional services',
  'directeur exploitation réseau',
];

// ═══════════════════════════════════════════════════════════════
//  OFFRES TROUVÉES MANUELLEMENT (recherche web initiale)
// ═══════════════════════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    'Directeur Régional H/F (Jules & John)',
    entreprise: 'Crescendo Restauration',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.bordeaux-emplois.com/emplois/78719614.html',
    notes:    'Publiée 05/05/2026. ~10 restaurants. Reporting directeur de marque. Statut cadre.',
  },
  {
    titre:    'Directeur des Opérations H/F',
    entreprise: 'Groupe restauration (confidentiel)',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.indeed.com/q-directeur-des-op%C3%A9rations-l-nantes-(44)-emplois.html',
    notes:    'Groupe 3 restaurants ~60 salariés. Structuration des process, qualité, rentabilité.',
  },
  {
    titre:    'Directeur Restauration Multi-Sites H/F',
    entreprise: "Premi'Homme (cabinet recrutement)",
    ville:    'Ouest France',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.linkedin.com/jobs/view/directeur-restauration-multi-sites-h-f-at-premi-homme-3833114890',
    notes:    'Via cabinet spécialisé CHR. Poste multi-sites.',
  },
  {
    titre:    'Directeur de Restaurant H/F (Hôtellerie Luxe)',
    entreprise: 'AARH – Armelle Auguste Recrutement',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.jooble.org/rjdp/-1951936532591704972',
    notes:    'Cabinet expert recrutement directeurs H/R. Hôtellerie luxe Bordeaux.',
  },
  {
    titre:    'Directeur de Restaurant H/F',
    entreprise: 'Popeyes',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.hellowork.com/fr-fr/emplois/75929129.html',
    notes:    '2-3 ans exp. restauration rapide requis. Gestion opérationnelle complète.',
  },
  {
    titre:    'Directeur de site – Restauration Collective (Clinique)',
    entreprise: 'Sodexo',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612',
    notes:    'Rattaché Responsable Régional. 30 personnes. Management restauration collective.',
  },
  {
    titre:    'Directeur Régional / Management Opérationnel (18 postes)',
    entreprise: 'Sodexo',
    ville:    'Région Ouest',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.jobijoba.com/fr/emploi/Directeur+regional_Sodexo',
    notes:    '18 offres Sodexo directeur régional France. Fort recrutement Ouest.',
  },
  {
    titre:    'Directeur / Responsable de site (25+ postes)',
    entreprise: 'Elior Restauration',
    ville:    'Bretagne (multiple)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.indeed.com/q-elior-l-bretagne-emplois.html',
    notes:    '25+ postes Bretagne. Elior = 736 offres actives France. Contacter DRH régionale.',
  },
  {
    titre:    "Directeur d'Exploitation – Restaurant Étoilé & Multi-Activités",
    entreprise: 'Non communiqué',
    ville:    'Bretagne',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/',
    notes:    'Direction + développement multi-activités. Cabinet Macarons Recrutement (spécialisé CHR).',
  },
  {
    titre:    'Directeur des Opérations Restauration H/F',
    entreprise: 'Groupe +35 000 restaurants',
    ville:    'Le Mans / Ouest (72)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html',
    notes:    'Supervision 3-4 restaurants + accompagnement directeurs de site.',
  },
  {
    titre:    'Directeur de Restaurant (21 offres actives)',
    entreprise: 'Divers',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI/CDD',
    salaire:  'NC',
    url:      'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes',
    notes:    '21 postes actifs mai 2026 – LinkedIn agrégateur.',
  },
  {
    titre:    'Directeur de la Restauration (14 offres actives)',
    entreprise: 'Divers',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI/CDD',
    salaire:  'NC',
    url:      'https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes',
    notes:    '14 postes actifs mai 2026 – LinkedIn agrégateur.',
  },
  {
    titre:    'Directeur de Restaurant Aquitaine (400+ offres)',
    entreprise: 'Divers',
    ville:    'Bordeaux / Aquitaine',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI/CDD',
    salaire:  'NC',
    url:      'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant',
    notes:    '400+ offres Aquitaine. Segment très actif.',
  },
  {
    titre:    'Directeur des Opérations Multi-sites',
    entreprise: 'FERRE HOTELS',
    ville:    'Ouest France',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.indeed.com/q-directeur-la-restauration-emplois.html',
    notes:    "Groupe hôtelier multi-sites actif au recrutement. Profil direction d'exploitation.",
  },
  {
    titre:    "Directeur d'Exploitation – Brest",
    entreprise: 'Divers',
    ville:    'Brest (29)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html',
    notes:    'Portail emploi régional OuestJob. Spécialisé Bretagne.',
  },
  {
    titre:    'Directeur Hôtel 3* (composante restauration)',
    entreprise: 'Cabinet Armelle Auguste Recrutement',
    ville:    'Brest (29)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.linkedin.com/jobs/view/directeur-d-h%C3%B4tel-3-brest-bretagne-f-h-at-cabinet-de-recrutement-h%C3%B4tellerie-armelle-auguste-recrutement%C2%AE-managers-et-directeurs-3706010908',
    notes:    'Directeur hôtel 3* avec forte composante restauration. Profil 100% transposable.',
  },
];

// ═══════════════════════════════════════════════════════════════
//  CABINETS DE RECRUTEMENT SPÉCIALISÉS
// ═══════════════════════════════════════════════════════════════
const CABINETS = [
  { nom: 'Armelle Auguste Recrutement (AARH)', specialite: 'Hôtellerie-Restauration', zone: 'France', url: 'https://www.aarh-recrutement-hotellerie.com/', contact: 'Via site web', notes: 'Expert directeurs/managers H&R. Très actif Bordeaux et Bretagne.' },
  { nom: 'Macarons Recrutement', specialite: 'Restauration & CHR', zone: 'Bretagne / National', url: 'https://www.macarons-recrutement.com', contact: 'Via site web', notes: "Cabinet spécialisé restauration gastronomique et collective. Actif en Bretagne." },
  { nom: "Premi'Homme", specialite: 'Hôtellerie-Restauration', zone: 'France', url: 'https://fr.linkedin.com/company/premihomme', contact: 'LinkedIn', notes: 'Recrutement multi-sites restauration confirmé (offre trouvée).' },
  { nom: 'Elevate Conseil', specialite: 'Restauration multi-sites', zone: 'France', url: 'https://fr.linkedin.com/company/elevate-conseil', contact: 'LinkedIn', notes: 'Spécialisé directeurs multi-sites restauration.' },
  { nom: 'Joby Connect', specialite: 'Hôtellerie-Restauration de qualité', zone: 'France / International', url: 'https://recrutement.jobyconnect.com/', contact: 'Via site web', notes: 'Restaurants gastronomiques et groupes. Directeurs de restauration.' },
  { nom: 'Restaff', specialite: 'Hôtellerie-Restauration', zone: 'Nantes / Paris / Bordeaux', url: 'https://www.restaff.fr/', contact: 'Via site web', notes: "Plateforme recrutement 2.0. Présence Nantes et Bordeaux." },
  { nom: 'Michael Page Hôtellerie-Restauration', specialite: 'Cadres H&R', zone: 'France', url: 'https://www.michaelpage.fr/recrutement/hotellerie-restauration-tourisme', contact: 'Via site web', notes: 'Pour postes cadres supérieurs directeur des opérations.' },
  { nom: 'Page Personnel Restauration', specialite: 'Restauration', zone: 'France', url: 'https://www.pagepersonnel.fr/recrutement/restauration', contact: 'Via site web', notes: 'Équipe spécialisée restauration nationale.' },
  { nom: 'ADEIS RH', specialite: 'Généraliste cadres Ouest', zone: 'Brest / Rennes / Nantes / Angers', url: 'https://www.adeis-rh.com/offres-emploi/offres', contact: 'Via site web', notes: 'Cabinet présent sur tout l\'arc Brest-Bordeaux. Bien placé pour la zone.' },
  { nom: 'PHI-RH', specialite: 'Hôtellerie-Restauration', zone: 'France', url: 'https://www.phi-rh.fr/offre-emploi/hotellerie-restauration/', contact: 'Via site web', notes: 'Cabinet recrutement cadres H&R. Postes direction.' },
  { nom: 'Carrière Restauration', specialite: 'Restauration', zone: 'France', url: 'https://carriere-restauration.com/', contact: 'Via site web', notes: 'Plateforme emploi spécialisée restauration.' },
  { nom: "L'Hôtellerie-Restauration", specialite: 'Hôtellerie-Restauration', zone: 'France', url: 'https://www.lhotellerie-restauration.fr/emploi/offre-emploi', contact: 'Portail emploi', notes: 'Référence sectorielle. Postes direction actifs Bretagne, Pays-Loire, Gironde.' },
];

// ═══════════════════════════════════════════════════════════════
//  MENU GOOGLE SHEETS
// ═══════════════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('1. Lancer recherche France Travail (API)', 'searchAllJobs')
    .addSeparator()
    .addItem('2. Importer offres manuelles', 'importManualJobs')
    .addItem('3. Créer onglet Cabinets à contacter', 'createCabinetsSheet')
    .addSeparator()
    .addItem('Tout effacer et recommencer', 'resetAll')
    .addToUi();
}

// ═══════════════════════════════════════════════════════════════
//  1. RECHERCHE AUTOMATIQUE — FRANCE TRAVAIL API
// ═══════════════════════════════════════════════════════════════
function searchAllJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('📋 Offres emploi');
  if (!sheet) sheet = ss.insertSheet('📋 Offres emploi', 0);
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste',
    '🏢 Entreprise',
    '📍 Ville',
    '🗺️ Région',
    '📄 Contrat',
    '💶 Salaire Min (€)',
    '💶 Salaire Max (€)',
    '📅 Publié le',
    '🔗 Voir l\'offre',
    '📝 Description',
    '⭐ Statut',
  ];

  _writeHeaders(sheet, HEADERS);

  let token;
  try {
    token = _getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert(
      '❌ Erreur authentification France Travail\n\n' +
      'Vérifiez CLIENT_ID et CLIENT_SECRET.\n' +
      'Inscription gratuite : https://francetravail.io'
    );
    return;
  }

  const allTerms = [...MOTS_CLES_RESTAURATION, ...MOTS_CLES_TRANSPOSABLES];
  const seenIds  = new Set();
  const rows     = [];

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements…', 'France Travail API', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of allTerms) {
      const jobs = _searchForDept(token, dept.code, terme);
      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const sal  = job.salaire      || {};
        const lieu = job.lieuTravail  || {};
        const org  = job.origineOffre || {};
        const url  = org.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;

        rows.push([
          job.intitule                             || '',
          (job.entreprise || {}).nom               || 'Non communiqué',
          lieu.libelle                             || '',
          dept.nom,
          job.typeContratLibelle                   || '',
          sal.de                                   || '',
          sal.jusqua                               || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          ((job.description || '').replace(/\n/g, ' ').substring(0, 300)),
          '⬜ À traiter',
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);
    _setHyperlinks(sheet, rows, 9, 2);
    _applyRowColors(sheet, rows.length, HEADERS.length);
  }

  _finalizeSheet(sheet, rows.length, HEADERS.length);
  SpreadsheetApp.getActive().toast(`✅ ${rows.length} offres trouvées.`, 'Terminé', 8);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${rows.length} offres trouvées\n` +
    `🗺️ ${DEPARTEMENTS.length} départements couverts (Brest → Bordeaux)\n` +
    `🔍 ${allTerms.length} termes de recherche utilisés\n\n` +
    `Lancez ensuite :\n• "Importer offres manuelles"\n• "Créer onglet Cabinets à contacter"`
  );
}

// ═══════════════════════════════════════════════════════════════
//  2. IMPORT DES OFFRES TROUVÉES MANUELLEMENT
// ═══════════════════════════════════════════════════════════════
function importManualJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('📋 Offres emploi');
  if (!sheet) {
    sheet = ss.insertSheet('📋 Offres emploi', 0);
    const HEADERS = [
      '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
      '📄 Contrat', '💶 Salaire Min (€)', '💶 Salaire Max (€)',
      '📅 Publié le', '🔗 Voir l\'offre', '📝 Description', '⭐ Statut',
    ];
    _writeHeaders(sheet, HEADERS);
  }

  const existing = _getExistingUrls(sheet);
  const rows     = [];
  const today    = Utilities.formatDate(new Date(), 'Europe/Paris', 'dd/MM/yyyy');

  for (const o of OFFRES_MANUELLES) {
    if (existing.has(o.url)) continue;
    rows.push([
      o.titre, o.entreprise, o.ville, o.region,
      o.contrat, '', '', today,
      o.url, o.notes, '⬜ À traiter',
    ]);
  }

  if (rows.length === 0) {
    SpreadsheetApp.getUi().alert('ℹ️ Toutes les offres manuelles sont déjà présentes.');
    return;
  }

  const startRow = sheet.getLastRow() + 1;
  sheet.getRange(startRow, 1, rows.length, 11).setValues(rows);
  _setHyperlinks(sheet, rows, 9, startRow);
  _applyRowColors(sheet, sheet.getLastRow() - 1, 11);
  _finalizeSheet(sheet, sheet.getLastRow() - 1, 11);

  SpreadsheetApp.getUi().alert(`✅ ${rows.length} offres manuelles ajoutées !`);
}

// ═══════════════════════════════════════════════════════════════
//  3. ONGLET CABINETS À CONTACTER
// ═══════════════════════════════════════════════════════════════
function createCabinetsSheet() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('📞 Cabinets à contacter');
  if (sheet) sheet.clearContents();
  else sheet = ss.insertSheet('📞 Cabinets à contacter');

  const HEADERS = [
    '🏢 Cabinet', '🎯 Spécialité', '🗺️ Zone', '🌐 Site web', '📞 Contact', '💡 Notes', '✅ Contacté ?'
  ];
  _writeHeaders(sheet, HEADERS);

  const rows = CABINETS.map(c => [c.nom, c.specialite, c.zone, c.url, c.contact, c.notes, '⬜ Non']);
  sheet.getRange(2, 1, rows.length, HEADERS.length).setValues(rows);

  // Liens cliquables sur la colonne URL
  for (let i = 0; i < rows.length; i++) {
    const url = rows[i][3];
    if (url) {
      sheet.getRange(i + 2, 4).setFormula(`=HYPERLINK("${url}","Ouvrir →")`);
    }
  }

  _applyRowColors(sheet, rows.length, HEADERS.length);

  sheet.setColumnWidth(1, 260);
  sheet.setColumnWidth(2, 180);
  sheet.setColumnWidth(3, 200);
  sheet.setColumnWidth(4, 100);
  sheet.setColumnWidth(5, 120);
  sheet.setColumnWidth(6, 350);
  sheet.setColumnWidth(7, 110);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).createFilter();

  SpreadsheetApp.getUi().alert(`✅ ${rows.length} cabinets listés dans l'onglet "📞 Cabinets à contacter" !`);
}

// ═══════════════════════════════════════════════════════════════
//  REMISE À ZÉRO
// ═══════════════════════════════════════════════════════════════
function resetAll() {
  const ui = SpreadsheetApp.getUi();
  const rep = ui.alert('⚠️ Effacer tous les onglets ?', ui.ButtonSet.YES_NO);
  if (rep !== ui.Button.YES) return;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ['📋 Offres emploi', '📞 Cabinets à contacter'].forEach(name => {
    const s = ss.getSheetByName(name);
    if (s) ss.deleteSheet(s);
  });
  ui.alert('✅ Onglets supprimés. Relancez la recherche.');
}

// ═══════════════════════════════════════════════════════════════
//  FONCTIONS INTERNES
// ═══════════════════════════════════════════════════════════════

function _getToken() {
  const resp = UrlFetchApp.fetch(
    'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire',
    {
      method:      'post',
      contentType: 'application/x-www-form-urlencoded',
      payload: {
        grant_type:    'client_credentials',
        client_id:     CLIENT_ID,
        client_secret: CLIENT_SECRET,
        scope:         'api_offresdemploiv2 o2dsoffre',
      },
      muteHttpExceptions: true,
    }
  );
  const data = JSON.parse(resp.getContentText());
  if (!data.access_token) throw new Error('Token invalide');
  return data.access_token;
}

function _searchForDept(token, deptCode, motsCles) {
  try {
    const url =
      `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search` +
      `?departement=${deptCode}&motsCles=${encodeURIComponent(motsCles)}&range=0-149`;

    const resp = UrlFetchApp.fetch(url, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      muteHttpExceptions: true,
    });

    if (resp.getResponseCode() === 200) {
      return JSON.parse(resp.getContentText()).resultats || [];
    }
    return [];
  } catch (e) {
    Logger.log(`Erreur dept ${deptCode} / "${motsCles}" : ${e}`);
    return [];
  }
}

function _writeHeaders(sheet, headers) {
  const r = sheet.getRange(1, 1, 1, headers.length);
  r.setValues([headers]);
  r.setFontWeight('bold');
  r.setBackground('#1A73E8');
  r.setFontColor('#FFFFFF');
  r.setFontSize(11);
  r.setWrap(false);
  sheet.setFrozenRows(1);
}

function _applyRowColors(sheet, dataRows, cols) {
  for (let i = 0; i < dataRows; i++) {
    sheet.getRange(i + 2, 1, 1, cols)
      .setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
  }
}

function _setHyperlinks(sheet, rows, urlCol, startRow) {
  for (let i = 0; i < rows.length; i++) {
    const url = rows[i][urlCol - 1];
    if (url) {
      sheet.getRange(startRow + i, urlCol)
        .setFormula(`=HYPERLINK("${url.replace(/"/g, '\\"')}","Voir →")`);
    }
  }
}

function _finalizeSheet(sheet, dataRows, cols) {
  if (dataRows < 1) return;
  sheet.getRange(1, 1, dataRows + 1, cols).createFilter();

  // Largeurs colonnes
  sheet.setColumnWidth(1, 260);  // Titre
  sheet.setColumnWidth(2, 180);  // Entreprise
  sheet.setColumnWidth(3, 160);  // Ville
  sheet.setColumnWidth(4, 180);  // Région
  sheet.setColumnWidth(5, 90);   // Contrat
  sheet.setColumnWidth(6, 100);  // Salaire min
  sheet.setColumnWidth(7, 100);  // Salaire max
  sheet.setColumnWidth(8, 100);  // Date
  sheet.setColumnWidth(9, 90);   // Lien
  sheet.setColumnWidth(10, 380); // Description
  if (cols >= 11) sheet.setColumnWidth(11, 120); // Statut

  // Hauteur des lignes
  sheet.setRowHeightsForced(2, dataRows, 22);
}

function _getExistingUrls(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return new Set();
  const values = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  return new Set(values.map(r => r[0]).filter(Boolean));
}
