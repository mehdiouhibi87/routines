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
//  MOTS-CLÉS DE RECHERCHE
// ═══════════════════════════════════════════════
const MOTS_CLES = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
  'directeur de secteur restauration collective',
  'directeur développement restauration',
];

// ═══════════════════════════════════════════════
//  OFFRES COLLECTÉES MANUELLEMENT (complément)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  ['Directeur Régional (H/F)', 'Crescendo Restauration', 'Bordeaux (33)', 'Nouvelle-Aquitaine', 'CDI', '48 000-60 000 € + variable 30 000 € + voiture', '2026', 'https://www.bordeaux-emplois.com/emplois/78719614.html', 'Gérer une douzaine de restaurants. 4j terrain/5. Profil école commerce.', 'À candidater'],
  ['Directeur de Restaurant (H/F)', 'POPEYES (Groupe Kerberos)', 'Nantes (44)', 'Pays de la Loire', 'CDI', 'Non communiqué', '21/04/2026', 'https://www.hellowork.com/fr-fr/emplois/75929129.html', '2-3 ans exp. restauration rapide. Gestion P&L, management, excellence opé.', 'À candidater'],
  ['Directeur de Restaurant (H/F)', 'Crescendo Restauration', 'Dordogne (24)', 'Nouvelle-Aquitaine', 'CDI', 'Non communiqué', '2026', 'https://www.hellowork.com/fr-fr/emplois/65044949.html', 'Restauration traditionnelle familiale.', 'À candidater'],
  ['Directeur de Secteur', 'Sodexo', 'Bordeaux (33)', 'Nouvelle-Aquitaine', 'CDI', 'Non communiqué', 'Juin 2026', 'https://www.jobijoba.com/fr/emploi/Sodexo/Bordeaux', 'Restauration collective. Chercher sur site Sodexo directement.', 'À vérifier'],
  ['Directeur Régional / Directeur de Secteur', 'Elior', 'Bretagne (Rennes/Brest)', 'Bretagne', 'CDI', 'Non communiqué', 'Fév 2026', 'https://fr.indeed.com/q-elior-l-bretagne-emplois.html', '25+ offres actives. N°1 restauration collective France.', 'À vérifier'],
  ['Directeur Régional des Opérations', 'ECG Restauration', 'Pays de la Loire / Poitou-Charentes', 'Pays de la Loire', 'CDI', 'Non communiqué', '2026', 'https://fr.indeed.com/q-directeur-regional-grand-ouest-emplois.html', 'Multi-restaurants grand ouest.', 'À vérifier'],
  ["Directeur d'Exploitation Restaurant Étoilé", 'Non communiqué', 'Bretagne', 'Bretagne', 'CDI', 'Non communiqué', '2026', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/', 'Poste direction + développement multi-activités. Cabinet spécialisé CHR.', 'À candidater'],
  ['Directeur des Opérations Restauration (H/F)', 'Groupe +35 000 restaurants', 'Le Mans / Ouest', 'Pays de la Loire', 'CDI', 'Non communiqué', '2026', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html', 'Supervision 3-4 restaurants + accompagnement directeurs.', 'À candidater'],
  ['Directeur de Restaurant - Groupe Familial', 'Groupe familial (via Solvé)', 'Grand Ouest', 'Bretagne / Pays Loire', 'CDI', 'Non communiqué', '2026', 'https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10', '~10 restaurants dans la région. Cabinet Solvé recruteur.', 'À vérifier'],
];

// ═══════════════════════════════════════════════
//  COULEURS
// ═══════════════════════════════════════════════
const COLORS = {
  headerBg:   '#1A73E8',
  headerFg:   '#FFFFFF',
  rowEven:    '#F8F9FA',
  rowOdd:     '#FFFFFF',
  statutColors: {
    'À candidater':       '#FFF3CD',
    'Candidature envoyée':'#D1ECF1',
    'En cours':           '#D4EDDA',
    'Refus':              '#F8D7DA',
    'À vérifier':         '#E2E3E5',
    'Entretien prévu':    '#CCE5FF',
  },
};

// ═══════════════════════════════════════════════
//  AUTHENTIFICATION France Travail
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
//  CRÉATION ONGLET OFFRES
// ═══════════════════════════════════════════════
function creerOngletOffres(ss, allJobs) {
  let sheet = ss.getSheetByName('📋 Offres Emploi');
  if (!sheet) sheet = ss.insertSheet('📋 Offres Emploi');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste', '🏢 Entreprise', '📍 Ville', '🗺️ Région',
    '📄 Contrat', '💶 Salaire', '📅 Publié le', '🔗 Offre', '📝 Description', '✅ Statut',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(COLORS.headerBg);
  headerRange.setFontColor(COLORS.headerFg);
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    for (let i = 0; i < allJobs.length; i++) {
      const bg = i % 2 === 0 ? COLORS.rowEven : COLORS.rowOdd;
      sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);

      // Lien cliquable colonne URL (col 8)
      const jobUrl = allJobs[i][7];
      if (jobUrl && jobUrl.startsWith('http')) {
        sheet.getRange(i + 2, 8).setFormula(`=HYPERLINK("${jobUrl.replace(/"/g, '')}", "Voir l'offre")`);
      }

      // Couleur statut (col 10)
      const statut = allJobs[i][9] || 'À candidater';
      const statutColor = COLORS.statutColors[statut] || '#FFFFFF';
      sheet.getRange(i + 2, 10).setBackground(statutColor);
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 2), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(9, 380);
  sheet.setColumnWidth(10, 160);

  return sheet;
}

// ═══════════════════════════════════════════════
//  CRÉATION ONGLET SUIVI CANDIDATURES
// ═══════════════════════════════════════════════
function creerOngletSuivi(ss) {
  let sheet = ss.getSheetByName('🎯 Suivi Candidatures');
  if (sheet) return; // déjà existant, ne pas écraser
  sheet = ss.insertSheet('🎯 Suivi Candidatures');

  const HEADERS = [
    '📌 Poste', '🏢 Entreprise', '📍 Ville', '📄 Contrat', '💶 Salaire',
    '📅 Date candidature', '✅ Statut', '📞 Contact', '📧 Email contact',
    '🗓️ Relance prévue', '📝 Notes / Compte-rendu',
  ];

  const STATUTS = ['À envoyer', 'Envoyée', 'Accusé réception', 'Entretien téléphonique', 'Entretien présentiel', 'Test / Assessment', 'Offre reçue', 'Refus', 'Abandon'];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(COLORS.headerBg);
  headerRange.setFontColor(COLORS.headerFg);
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  // Validation dropdown pour la colonne Statut (col 7)
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUTS, true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 7, 50, 1).setDataValidation(rule);

  // Ligne exemple
  const exemple = [
    'Directeur Régional', 'Crescendo Restauration', 'Bordeaux (33)', 'CDI',
    '48-60K + variable', new Date().toLocaleDateString('fr-FR'),
    'À envoyer', 'Marie Dupont (RH)', 'rh@crescendo.fr',
    '', 'Poste intéressant - group en croissance',
  ];
  sheet.getRange(2, 1, 1, HEADERS.length).setValues([exemple]);
  sheet.getRange(2, 1, 1, HEADERS.length).setBackground('#FFF3CD');
  sheet.getRange(2, 7).setBackground(COLORS.statutColors['À candidater']);

  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(11, 350);
}

// ═══════════════════════════════════════════════
//  CRÉATION ONGLET PLATEFORMES
// ═══════════════════════════════════════════════
function creerOngletPlateformes(ss) {
  let sheet = ss.getSheetByName('🔗 Plateformes');
  if (sheet) return;
  sheet = ss.insertSheet('🔗 Plateformes');

  const HEADERS = ['Plateforme', 'URL directe', 'Nb offres estimé', 'Spécialité'];
  const DATA = [
    ['LinkedIn', 'https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes', '14-21 actives', 'Cadres, profils expérimentés'],
    ['Hellowork', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html', '374 offres', 'Toutes catégories'],
    ['Indeed (Aquitaine)', 'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant', '400+', 'Volume élevé'],
    ['Indeed (Grand Ouest)', 'https://fr.indeed.com/q-directeur-regional-grand-ouest-emplois.html', '300+', 'Directeurs régionaux'],
    ['APEC', 'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration', 'Variable', 'Cadres uniquement'],
    ['France Travail', 'https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10', 'Variable', 'Toutes catégories'],
    ['Macarons Recrutement', 'https://www.macarons-recrutement.com', 'Cabinet', 'Spécialisé CHR'],
    ['Carrière Restauration', 'https://carriere-restauration.com/', 'Variable', 'Spécialisé restauration'],
    ["L'Hôtellerie-Restauration", 'https://www.lhotellerie-restauration.fr/emplois/direction', 'Variable', 'Spécialisé secteur'],
    ['OuestJob', 'https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html', 'Régional', 'Bretagne / Normandie'],
    ['Bretagne Emploi Tourisme', 'https://bretagne-emploi-tourisme.com/emploi/', 'Régional', 'Tourisme / Restauration Bretagne'],
    ['Jobijoba', 'https://www.jobijoba.com/fr/emploi/Directeur+de+restaurant', '6 182', 'Aggrégateur'],
    ['Optioncarrière', 'https://www.optioncarriere.com/emploi-directeur-regional-restauration.html', 'Variable', 'Directeurs régionaux restauration'],
    ['Welcome to the Jungle', 'https://www.welcometothejungle.com/fr/jobs?query=directeur+restauration&aroundLatLng=47.218371%2C-1.553621', 'Variable', 'Startups / scale-ups'],
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground(COLORS.headerBg);
  headerRange.setFontColor(COLORS.headerFg);

  sheet.getRange(2, 1, DATA.length, HEADERS.length).setValues(DATA);
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(2, 500);
}

// ═══════════════════════════════════════════════
//  FONCTION PRINCIPALE
// ═══════════════════════════════════════════════
function lancerRecherche() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  SpreadsheetApp.getActive().toast('🔍 Connexion à France Travail...', 'Recherche emploi', -1);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n\n' + e.message +
      '\n\nVérifiez CLIENT_ID et CLIENT_SECRET dans le code.');
    return;
  }

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements...', 'Recherche emploi', -1);

  const allRows  = [];
  const seenIds  = new Set();

  // Offres France Travail (API)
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
        const salaireStr = salaire.de && salaire.jusqua
          ? `${salaire.de} – ${salaire.jusqua} €`
          : (salaire.libelle || 'Non communiqué');
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 280);

        allRows.push([
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || dept.nom,
          dept.nom,
          job.typeContratLibelle               || job.typeContrat || '',
          salaireStr,
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 280 ? '...' : ''),
          'À candidater',
        ]);
      }
      Utilities.sleep(150);
    }
  }

  // Offres collectées manuellement (toujours incluses)
  for (const offre of OFFRES_MANUELLES) {
    allRows.push(offre);
  }

  creerOngletOffres(ss, allRows);
  creerOngletSuivi(ss);
  creerOngletPlateformes(ss);

  SpreadsheetApp.getActive().toast(`✅ Terminé ! ${allRows.length} offres.`, 'Recherche emploi', 10);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allRows.length} offres trouvées\n` +
    `   dont ${OFFRES_MANUELLES.length} offres identifiées manuellement\n\n` +
    `📋 Onglets créés :\n` +
    `   • "📋 Offres Emploi" — toutes les offres\n` +
    `   • "🎯 Suivi Candidatures" — tableau de bord\n` +
    `   • "🔗 Plateformes" — liens utiles\n\n` +
    `🗺️ Zones couvertes : Brest → Bordeaux (${DEPARTEMENTS.length} départements)`
  );
}

// ═══════════════════════════════════════════════
//  RELANCER SANS API (offres manuelles seulement)
// ═══════════════════════════════════════════════
function chargerOffresManuelles() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  creerOngletOffres(ss, OFFRES_MANUELLES.map(o => o));
  creerOngletSuivi(ss);
  creerOngletPlateformes(ss);
  SpreadsheetApp.getActive().toast(`✅ ${OFFRES_MANUELLES.length} offres chargées.`, 'Offres manuelles', 5);
}

// ═══════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('🚀 Lancer la recherche complète (API)', 'lancerRecherche')
    .addSeparator()
    .addItem('📂 Charger offres manuelles seulement', 'chargerOffresManuelles')
    .addToUi();
}
