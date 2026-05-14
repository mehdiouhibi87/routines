/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites - Restauration
 * Zones: Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)
 * Mis à jour : 14 mai 2026
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants API France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Cliquer sur ▶ Exécuter > runAll  (lance tout : offres manuelles + API)
 * 6. Autoriser les permissions requises
 *
 * Sans API France Travail : cliquer sur ▶ Exécuter > loadManualOffers
 *   → Charge immédiatement les 18 offres pré-identifiées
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
//  OFFRES PRÉ-IDENTIFIÉES (14 mai 2026)
// ═══════════════════════════════════════════════

const OFFRES_MANUELLES = [
  // [Poste, Entreprise, Enseigne/Secteur, Ville, Dépt, Région, Contrat, Salaire, Date, Source, URL, Contact, Statut, Notes]
  ['Directeur Régional', 'Crescendo Restauration', 'Jules & John', 'Bordeaux / Sud-Ouest', '33', 'Nouvelle-Aquitaine', 'CDI', 'NC', '05/05/2026', 'crescendo-restauration.fr', 'https://www.crescendo-restauration.fr/offre-emploi-directeur-regional-jules-john-region-sud-3454.html', '', 'À POSTULER', '~10 restaurants, management équipe de directeurs, missions: commercial/RH/gestion/technique'],
  ['Directeur de Restaurant', 'Crescendo Restauration', 'Jules & John — JJ Thouaré', 'Thouaré-sur-Loire (près Nantes)', '44', 'Pays de la Loire', 'CDI', 'NC', 'Récent 2026', 'crescendo-restauration.fr', 'https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-jj-thouare/', '', 'À POSTULER', 'Enseigne JJ — commune Thouaré-sur-Loire (proche Nantes)'],
  ['Directeur de Restaurant', 'Crescendo Restauration', 'Crescendo', 'Saumur', '49', 'Pays de la Loire', 'CDI', 'NC', '04/12/2025', 'crescendo-restauration.fr', 'https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-h-f-crescendo-saumur/', '', 'À vérifier', 'Publié déc. 2025 — vérifier disponibilité'],
  ['Directeur(trice) des Opérations Multi-sites', 'Ferre Hotels', 'Hôtellerie (Accor/Louvre/B&B/Brit)', 'Rennes (siège) + national', '35', 'Bretagne / National', 'CDI', 'NC', 'Récent 2026', 'Adzuna', 'https://www.adzuna.fr/details/5670464466', 'rh-hotellerie@ferre-hotels.fr', 'À POSTULER', '70 hôtels en France — 10 établissements sous responsabilité — rattaché DG — groupe indépendant'],
  ['Directeur de la Restauration H/F', 'Client via Michael Page', 'Restauration (confidentiel)', 'À confirmer (Ouest probable)', 'NC', 'Ouest France probable', 'CDI', 'NC', 'Janv. 2025', 'Michael Page', 'https://www.michaelpage.fr/job-detail/directeur-de-la-restauration-hf/ref/jn-012025-6633671', '', 'À vérifier', 'Réf JN-012025-6633671 — Contacter Michael Page'],
  ['Directeur Régional / Management Opérationnel', 'Sodexo', 'Restauration collective', 'Multi-sites (Ouest + IDF + Centre)', 'Plusieurs', 'Bretagne / Pays Loire / Centre', 'CDI', 'NC', '24/03/2026', 'Sodexo Carrières', 'https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612', '', 'À explorer', '18 offres directeur régional Sodexo — filtrer sur Région Ouest'],
  ["Directeur d'Établissement (évolution multi-sites)", 'Adalios Hospitalité', 'Hôtellerie', 'Bordeaux périphérie', '33', 'Nouvelle-Aquitaine', 'CDI', 'NC', '2026', 'Indeed', 'https://fr.indeed.com/cmp/Adalios', '', 'À confirmer', 'Acquisition hôtel + rénovation T1 2026 — 2ème établissement 2027 = gestion multi-sites'],
  ['Directeur de Restauration H/F', 'API Restauration', 'Restauration collective', 'Charente Limousine', '16 / 87', 'Nouvelle-Aquitaine / Limousin', 'CDI', '39 000 – 42 000 € brut/an', 'Récent 2026', 'API Recrute', 'https://www.apirecrute.com/jobs', '', 'À POSTULER', 'Disponible juillet 2026 — salaire attractif'],
  ['Directeur Régional', 'Elior', 'Restauration collective', 'Ouest France (à filtrer)', 'Plusieurs', 'Bretagne / Pays Loire / N-Aquitaine', 'CDI', 'NC', 'À vérifier', 'Hellowork / Elior', 'https://www.elior.fr/rejoignez-nous/offres-emploi', '', 'À explorer', '2ème acteur restauration collective France — filtrer Ouest'],
  ['Directeur Régional', 'Autogrill France', 'Restauration (autoroutes/aéroports)', 'Ouest France (à filtrer)', 'Plusieurs', 'Bretagne / Pays Loire / N-Aquitaine', 'CDI', 'NC', 'À vérifier', 'Autogrill Carrières', 'https://www.autogrill.fr/fr/content/autogrill-recrute', '', 'À explorer', '50+ offres France en CDI/CDD — contacter DRH région Ouest'],
  ["Directeur d'Exploitation Restaurant Étoilé & Multi-Activités", 'Non communiqué', 'Restauration haut de gamme', 'Bretagne', '29 / 22 / 35', 'Bretagne', 'CDI', 'NC', '2026', 'Macarons Recrutement', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', '', 'À POSTULER', 'Cabinet spécialisé CHR — direction + développement multi-activités'],
  ['Directeur des Opérations Restauration H/F', 'Groupe multi-restaurants international', 'Restauration rapide / multi-sites', 'Le Mans / Ouest', '72', 'Pays de la Loire', 'CDI', 'NC', '2026', 'Talentup', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', '', 'À POSTULER', 'Groupe +35 000 restaurants monde — supervision 3-4 restaurants + accompagnement directeurs'],
];

// ═══════════════════════════════════════════════
//  CHARGEMENT OFFRES MANUELLES (sans API)
// ═══════════════════════════════════════════════

function loadManualOffers() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let   sheet = ss.getSheetByName('Offres Identifiées');
  if (!sheet) sheet = ss.insertSheet('Offres Identifiées');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Poste', '🏢 Entreprise', '🎯 Enseigne / Secteur', '📍 Ville / Zone',
    '🗂️ Dépt', '🗺️ Région', '📄 Contrat', '💶 Salaire',
    '📅 Date publication', '🔎 Source', '🔗 Lien', '✉️ Contact',
    '✅ Statut', '📝 Notes',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#0F4C81');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  sheet.getRange(2, 1, OFFRES_MANUELLES.length, HEADERS.length).setValues(OFFRES_MANUELLES);

  // Couleurs par statut
  const STATUT_COL = 13;
  for (let i = 0; i < OFFRES_MANUELLES.length; i++) {
    const row    = i + 2;
    const statut = OFFRES_MANUELLES[i][12];
    let   bg     = '#FFFFFF';
    if (statut.includes('À POSTULER'))  bg = '#E6F4EA'; // vert pâle
    if (statut.includes('À vérifier')) bg = '#FFF3CD'; // jaune
    if (statut.includes('À explorer')) bg = '#E8F0FE'; // bleu pâle
    if (statut.includes('surveiller')) bg = '#F4F4F4'; // gris
    sheet.getRange(row, 1, 1, HEADERS.length).setBackground(bg);

    // Lien cliquable
    const url = OFFRES_MANUELLES[i][10];
    if (url) {
      sheet.getRange(row, 11).setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
    }
  }

  // Colonne Statut : mise en forme conditionnelle visuelle
  sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(14, 420);

  SpreadsheetApp.getActive().toast(`✅ ${OFFRES_MANUELLES.length} offres chargées !`, 'Offres pré-identifiées', 10);
}

// ═══════════════════════════════════════════════
//  LANCER TOUT (Manuel + API France Travail)
// ═══════════════════════════════════════════════

function runAll() {
  loadManualOffers();
  searchJobs();
  SpreadsheetApp.getUi().alert(
    '✅ Terminé !\n\n' +
    '📋 Onglet "Offres Identifiées" → 12 offres pré-chargées\n' +
    '🔍 Onglet "Offres Emploi" → offres API France Travail\n\n' +
    'Utilisez les filtres pour trier par Statut, Région ou Contrat.'
  );
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Tout lancer (Manuel + API)', 'runAll')
    .addSeparator()
    .addItem('📋 Charger offres pré-identifiées (sans API)', 'loadManualOffers')
    .addItem('🔄 Lancer recherche automatique (API France Travail)', 'searchJobs')
    .addToUi();
}
