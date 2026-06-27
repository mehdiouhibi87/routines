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
//  OFFRES PRÉ-COLLECTÉES (sans API requise)
// ═══════════════════════════════════════════════

function loadManualOffers() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('Offres Pré-collectées');
  if (!sheet) sheet = ss.insertSheet('Offres Pré-collectées');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville / Zone', '🗺️ Région',
    '📄 Contrat', '💶 Salaire estimé', '🔗 Source', '📝 Notes',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#34A853');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  const OFFRES = [
    ["Directeur d'Exploitation Restaurant Étoilé & Multi-Activités","Non communiqué","Bretagne","Bretagne","CDI","Non communiqué","Macarons Recrutement","Poste direction + dev multi-activités — macarons-recrutement.com"],
    ["Directeur des Opérations Restauration (H/F)","Groupe +35 000 restaurants","Le Mans / Ouest","Pays de la Loire","CDI","Non communiqué","Talentup","Supervision 3-4 restaurants + accompagnement directeurs — talentup.com"],
    ["Directeur Régional — Jules & John","Crescendo Restauration","Bordeaux (33)","Nouvelle-Aquitaine","CDI Cadre","Non communiqué","Jobintree","~10 restaurants bistronomie. Publié juin 2026 — jobintree.com/emplois/80164573"],
    ["Directeur de Secteur (~15 restaurants)","Restoria","Carquefou / Nantes (44)","Pays de la Loire","CDI Cadre","38 000€/an + variable + voiture","Agefiph","Restauration collective Grand Ouest. + PC + tél + repas + mutuelle"],
    ["Directeur de Site (H/F)","Elior","Niort (79)","Nouvelle-Aquitaine","CDI","Non communiqué","Elior.fr","Publié 24/06/2026. Leader restauration collective. Postes aussi en Bretagne"],
    ["Directeur Régional Bretagne F/H","À confirmer","Rennes (35)","Bretagne","CDI","Non communiqué","APEC","Réf 176634890W — apec.fr. Entreprise confidentielle. Hôtellerie/restauration"],
    ["Directeur de Restaurant","Popeyes France","Nantes (44)","Pays de la Loire","CDI","25-27 000€ + bonus 10%","Hellowork","Fast food américain. Réf HW 75929129 — hellowork.com/emplois/75929129"],
    ["Responsable de Secteur Restauration Collective","Mairie de Poitiers","Poitiers (86)","Nouvelle-Aquitaine","Fonctionnaire / CDD","Grille FPT","Emploi-territorial.fr","FPT — emploi-territorial.fr/offre/o086260427000188"],
    ["Directeur(trice) Restauration Collective","Mairie de Bergerac","Bergerac (24)","Nouvelle-Aquitaine","Fonctionnaire Cat.A / CDI","Grille FPT","Emploi-territorial.fr","FPT catégorie A — emploi-territorial.fr/offre/o024230701136534"],
    ["Directeur de la Restauration Collective","Commune de Saint-Médard-en-Jalles","Saint-Médard-en-Jalles (33)","Nouvelle-Aquitaine","Fonctionnaire","Grille FPT","Emploi-territorial.fr","Banlieue Bordeaux — emploi-territorial.fr/details_offre/o033240801001586"],
    ["Directeur de Site (multi-secteurs)","Sodexo","Bretagne / Loire-Atlantique","Bretagne / Pays de la Loire","CDI","Non communiqué","Indeed / Jobijoba","Plusieurs postes actifs Ille-et-Vilaine et Loire-Atlantique 2026"],
    ["Chef de Secteur / Responsable de Secteur","Elior","Bretagne / Poitou","Bretagne / Nouvelle-Aquitaine","CDI","Non communiqué","Indeed / APEC","Voir eliorgroup.gestmax.fr. Actif recrutement Bretagne 2026"],
    ["Responsable de Secteur","API Restauration","Ouest France","Multiple","CDI","Non communiqué","apirecrute.com","#4 France restauration collective. 1 200 sites. Voir apirecrute.com/jobs"],
    ["Directeur de Restaurant / District","McDonald's France","Bordeaux / Bretagne / Pays Loire","Multiple","CDI","Variable + avantages","carrieres.mcdonalds.fr","90% directeurs promus en interne. 1 540 restaurants France"],
    ["Directeur Régional / Directeur des Opérations (28+ offres)","Divers","Nouvelle-Aquitaine","Nouvelle-Aquitaine","CDI","Non communiqué","Hellowork","hellowork.com — directeur-des-operations-region_nouvelle-aquitaine"],
    ["Directeur des Opérations (374+ offres)","Divers","Bretagne","Bretagne","CDI","Non communiqué","Hellowork","hellowork.com — directeur-des-operations-region_bretagne"],
    ["Directeur Multi-sites Restauration (700+ offres)","Divers","France Ouest","Multiple","CDI","Non communiqué","Indeed","indeed.fr — directeur-multi-site-restauration. Filtrer par région"],
    ["Directeur d'Exploitation","Divers","Brest (29)","Bretagne","CDI","Non communiqué","OuestJob","ouestjob.com — spécialisé ouest France"],
    ["Directeur Opérationnel Restauration (1 000+ offres)","Divers","France Ouest","Multiple","CDI","Non communiqué","Indeed","indeed.fr/q-directeur-op%C3%A9rationnel-restauration-emplois.html"],
  ];

  sheet.getRange(2, 1, OFFRES.length, HEADERS.length).setValues(OFFRES);

  for (let i = 0; i < OFFRES.length; i++) {
    const bg = i % 2 === 0 ? '#F6FEF9' : '#FFFFFF';
    sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);
  }

  sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(8, 380);

  SpreadsheetApp.getUi().alert(
    `✅ ${OFFRES.length} offres pré-collectées chargées !\n\n` +
    `Ces offres proviennent d'une recherche manuelle (juin 2026)\n` +
    `sur Indeed, Hellowork, APEC, Agefiph, Elior, Restoria, etc.\n\n` +
    `Lancez aussi "Recherche API France Travail" pour les offres en temps réel.`
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Recherche API France Travail (temps réel)', 'searchJobs')
    .addSeparator()
    .addItem('📋 Charger les offres pré-collectées (sans API)', 'loadManualOffers')
    .addToUi();
}
