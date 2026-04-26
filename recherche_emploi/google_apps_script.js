/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites
 * Zones : Brest → Bordeaux (18 départements)
 * Secteurs : Restauration + transposable (hôtellerie, retail, services)
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants API France Travail GRATUITS :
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
//  DÉPARTEMENTS (Brest → Bordeaux, côte Atlantique)
// ═══════════════════════════════════════════════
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

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — Restauration (cœur de cible)
// ═══════════════════════════════════════════════
const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur exploitation hôtellerie',
  'responsable opérations restauration',
  'directeur restauration collective',
  'directeur F&B',
];

// ═══════════════════════════════════════════════
//  MOTS-CLÉS — Secteurs transposables
//  (même profil management / multi-sites / développement)
// ═══════════════════════════════════════════════
const MOTS_CLES_TRANSPOSABLES = [
  'directeur régional retail',
  'directeur opérations grande distribution',
  'directeur multi-sites services',
  'directeur exploitation services à la personne',
  'directeur opérations hôtellerie tourisme',
  'directeur régional franchise',
];

// Combiner tous les mots-clés
const TOUS_MOTS_CLES = [...MOTS_CLES_RESTAURATION, ...MOTS_CLES_TRANSPOSABLES];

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

function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ── Onglet principal : offres France Travail ──────────────────────────────
  let sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet) sheet = ss.insertSheet('Offres Emploi');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🏷️ Secteur', '🔗 URL Offre', '📝 Description (extrait)',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#1A73E8');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur authentification : ' + e.message);
    return;
  }

  const allJobs = [];
  const seenIds = new Set();

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements...', 'Veuillez patienter', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of TOUS_MOTS_CLES) {
      const secteur = MOTS_CLES_RESTAURATION.includes(terme) ? '🍽️ Restauration' : '🔄 Transposable';
      const jobs    = searchForDept(token, dept.code, terme);

      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu      = job.lieuTravail  || {};
        const entreprise = job.entreprise  || {};
        const salaire   = job.salaire      || {};
        const origine   = job.origineOffre || {};
        const url       = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 300);

        allJobs.push([
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || '',
          dept.nom,
          job.typeContratLibelle               || job.typeContrat || '',
          salaire.de                           || '',
          salaire.jusqua                       || '',
          (job.dateCreation || '').substring(0, 10),
          secteur,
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
      const urlCell = sheet.getRange(i + 2, 10);
      const jobUrl  = allJobs[i][9];
      if (jobUrl) urlCell.setFormula(`=HYPERLINK("${jobUrl}","Voir l'offre")`);

      const bg = i % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
      sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(11, 400);

  // ── Onglet 2 : offres collectées manuellement ────────────────────────────
  importManualOffers(ss);

  // ── Onglet 3 : sites à surveiller ────────────────────────────────────────
  buildWatchlistSheet(ss);

  SpreadsheetApp.getActive().toast(
    `✅ ${allJobs.length} offres France Travail + onglets bonus ajoutés !`,
    'Terminé', 10
  );
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres France Travail\n` +
    `🗺️ ${DEPARTEMENTS.length} départements (Brest → Bordeaux)\n` +
    `🔍 ${TOUS_MOTS_CLES.length} critères (restauration + secteurs transposables)\n\n` +
    `Consultez aussi l'onglet "À Surveiller" pour les sites hors France Travail.`
  );
}

// ── Import des offres collectées manuellement ─────────────────────────────
function importManualOffers(ss) {
  let sheet = ss.getSheetByName('Offres Manuelles');
  if (!sheet) sheet = ss.insertSheet('Offres Manuelles');
  sheet.clearContents();
  sheet.clearFormats();

  const data = [
    ['📌 Titre', '🏢 Entreprise', '📍 Zone', '🗺️ Région', '📄 Contrat', '💶 Salaire', '🔗 Lien', '📝 Notes'],
    ['Directeur Exploitation Restaurant Étoilé & Expansion Multi', 'NC', 'Bretagne', 'Bretagne', 'CDI', 'NC', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', 'Cabinet spécialisé CHR — direction + développement multi-activités'],
    ['Directeur des Opérations Restauration (H/F)', 'Groupe +35k restaurants', 'Le Mans / Ouest', 'Pays de la Loire', 'CDI', 'NC', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', 'Supervision 3-4 restaurants + accompagnement directeurs'],
    ['Directeur des Opérations Multi-sites (10 établissements)', 'FERRE HOTELS', 'Rennes / Ouest France', 'Bretagne / PDL', 'CDI', 'NC', 'https://www.adzuna.fr/details/5670464466', 'N°1 groupe hôtelier indépendant FR — franchisé ACCOR (Novotel Mercure Ibis)'],
    ['Directeur de restaurant multi-sites', 'Elior Group', 'Grand Ouest', 'Pays de la Loire', 'CDI', 'NC', 'https://www.eliorgroup.com/fr/carriere/offres-d-emploi/directeur-de-restaurant-multi-sites-hf', 'Restauration collective — performance + fidélisation client'],
    ['Directeur de Restaurant — Flunch Bordeaux', 'Flunch (groupe Mulliez)', 'Bordeaux', 'Nouvelle-Aquitaine', 'CDI', 'NC', 'https://fr.indeed.com/q-directeur-restaurant-l-bordeaux-(33)-emplois.html', 'Rattaché Direction Régionale Opérations — objectif CA + satisfaction'],
    ['Directeur d'hôtel CDI — réseau Accor', 'FERRE HOTELS', 'Rennes', 'Bretagne', 'CDI', 'NC', 'https://www.rennes-emplois.com/emplois/63731445.html', 'Hôtel franchisé ACCOR — poste direction complète'],
    ['Directeur des Opérations (H/F)', 'BGE Pays de la Loire', 'Trélazé (Angers)', 'Pays de la Loire', 'CDI', 'NC', 'https://www.bge-paysdelaloire.com/offre-emploi-directeur-directrice-operations/', 'Réseau accompagnement entrepreneurs — profil management transposable'],
  ];

  sheet.getRange(1, 1, data.length, data[0].length).setValues(data);
  sheet.getRange(1, 1, 1, data[0].length).setFontWeight('bold').setBackground('#34A853').setFontColor('#FFFFFF');
  sheet.setFrozenRows(1);
  for (let c = 1; c <= data[0].length; c++) sheet.autoResizeColumn(c);

  for (let i = 1; i < data.length; i++) {
    const urlCell = sheet.getRange(i + 1, 7);
    urlCell.setFormula(`=HYPERLINK("${data[i][6]}","Voir l'offre")`);
    sheet.getRange(i + 1, 1, 1, data[0].length).setBackground(i % 2 === 0 ? '#F6FEF9' : '#FFFFFF');
  }

  sheet.getRange(1, 1, data.length, data[0].length).createFilter();
}

// ── Onglet liste des sites à surveiller ──────────────────────────────────
function buildWatchlistSheet(ss) {
  let sheet = ss.getSheetByName('À Surveiller');
  if (!sheet) sheet = ss.insertSheet('À Surveiller');
  sheet.clearContents();
  sheet.clearFormats();

  const data = [
    ['🌐 Plateforme', '🔗 Lien direct (filtré)', '📊 Volume estimé', '💡 Conseil'],
    ['LinkedIn — Dir. restauration Nantes', 'https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes', '14–21 actives', 'Activer alerte LinkedIn pour notifications'],
    ['LinkedIn — 1000 Dir. des Opérations FR', 'https://fr.linkedin.com/jobs/directeur-des-operations-emplois', '~1 000', 'Filtrer par "Bretagne" / "Pays de la Loire" / "Nouvelle-Aquitaine"'],
    ['Hellowork — Dir. opérations Bretagne', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html', '374 offres', 'Filtrer par CDI + cadre'],
    ['Indeed — Dir. restaurant Aquitaine', 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant', '400+', 'Créer une alerte email Indeed'],
    ['APEC — Dir. opérations restauration', 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration', 'Cadres uniquement', 'Idéal pour votre niveau — créer profil APEC'],
    ['Michael Page — Dir. des Opérations', 'https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations', 'Variable', 'Cabinet chasseur de têtes — envoyer CV spontané'],
    ['Macarons Recrutement (spé. CHR)', 'https://www.macarons-recrutement.com', 'Spécialisé', 'Cabinet 100% restauration/hôtellerie — contact direct recommandé'],
    ['L'Hôtellerie-Restauration — Direction', 'https://www.lhotellerie-restauration.fr/emplois/direction', 'Spécialisé', 'Référence du secteur — postes direction exclusivement'],
    ['Carrière Restauration', 'https://carriere-restauration.com/', '15 000+ offres', 'Filtrer par région + poste cadre'],
    ['RESO France (Rennes) — 250+ offres', 'https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/', '250+', 'Agence spécialisée CHR Bretagne — contact direct'],
    ['Breizh Recrutement CHR (Rennes)', 'https://recrutementchr.com/', 'Régional', 'Agence CHR locale Bretagne'],
    ['OuestJob — Dir. exploitation Brest', 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html', 'Régional', 'Portail emploi Ouest France'],
    ['Bretagne Emploi Tourisme', 'https://bretagne-emploi-tourisme.com/emploi/', 'Régional', 'Spécialisé tourisme / CHR Bretagne'],
    ['Glassdoor — Dir. Opérations Bordeaux', 'https://www.glassdoor.fr/Emploi/directeur-g%C3%A9n%C3%A9ral-des-op%C3%A9rations-de-restauration-emplois-SRCH_KO0%2C48.htm', 'Variable', 'Aussi infos salaires et culture entreprise'],
    ['Hellowork — Dir. restaurant Nouvelle-Aquitaine', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_nouvelle-aquitaine.html', '208 offres', 'Filtrer par taille entreprise / multi-sites'],
  ];

  sheet.getRange(1, 1, data.length, data[0].length).setValues(data);
  sheet.getRange(1, 1, 1, data[0].length).setFontWeight('bold').setBackground('#FF6D00').setFontColor('#FFFFFF');
  sheet.setFrozenRows(1);
  for (let c = 1; c <= data[0].length; c++) sheet.autoResizeColumn(c);

  for (let i = 1; i < data.length; i++) {
    const urlCell = sheet.getRange(i + 1, 2);
    urlCell.setFormula(`=HYPERLINK("${data[i][1]}","Ouvrir")`);
    sheet.getRange(i + 1, 1, 1, data[0].length).setBackground(i % 2 === 0 ? '#FFF3E0' : '#FFFFFF');
  }
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ (se charge à l'ouverture du sheet)
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche complète', 'searchJobs')
    .addSeparator()
    .addItem('📋 Recharger offres manuelles seulement', 'reloadManualOnly')
    .addToUi();
}

function reloadManualOnly() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  importManualOffers(ss);
  buildWatchlistSheet(ss);
  SpreadsheetApp.getActive().toast('✅ Onglets "Offres Manuelles" et "À Surveiller" mis à jour.', '', 5);
}
