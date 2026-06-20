/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Multi-sites / Régional
 * Zones: Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)
 * Sources: France Travail API + offres collectées manuellement
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script
 * 3. Coller ce code (remplacer le contenu existant)
 * 4. Obtenir des identifiants API France Travail (gratuit) :
 *    → https://francetravail.io/data/api → Créer compte → "Mes applications"
 *    → Ajouter l'API "Offres d'emploi v2" → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 5. Cliquer sur ▶ Exécuter > searchJobs
 * 6. Autoriser les permissions requises (Google Sheets + UrlFetch)
 *
 * AUTOMATISATION HEBDOMADAIRE :
 *    → Exécuter > setupWeeklyTrigger pour relancer chaque lundi matin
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
//  MOTS-CLÉS DE RECHERCHE (restauration + transposable)
// ═══════════════════════════════════════════════
const MOTS_CLES = [
  // Restauration — cœur de cible
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur d\'exploitation hôtellerie restauration',
  'responsable opérations restauration',
  'directeur de restaurant groupe',
  'directeur restauration collective',

  // Hôtellerie / Tourisme — transposable
  'directeur opérations hôtellerie',
  'directeur multi-établissements hôtel',

  // Retail / Services — profil transposable
  'directeur régional multi-sites',
  'directeur exploitation multi-sites',
];

// ═══════════════════════════════════════════════
//  OFFRES MANUELLES (juin 2026 — sources vérifiées)
// ═══════════════════════════════════════════════
const OFFRES_MANUELLES = [
  {
    titre:    'Directeur Régional Restauration (Jules & John)',
    entreprise: 'CRESCENDO RESTAURATION',
    ville:    'Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.jobintree.com/emplois/80164573.html',
    source:   'Jobintree',
    note:     'Supervision ~10 restaurants brand Jules & John - management directeurs de site',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur(trice) d\'Exploitation Cuisine Centrale',
    entreprise: 'Sodexo',
    ville:    'Le Bouscat / Bordeaux (33)',
    region:   'Nouvelle-Aquitaine',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.indeed.com/q-directeur-site-sodexo-emplois.html',
    source:   'Indeed',
    note:     'Restauration collective - recrutement actif Bordeaux et Nantes juin 2026',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur de Site / Exploitation',
    entreprise: 'Elior Groupe',
    ville:    'Nantes (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://fr.indeed.com/q-elior-groupe-l-nantes-(44)-emplois.html',
    source:   'Indeed',
    note:     'Elior présent en Bretagne + Pays de la Loire - postes direction de site',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur de Restaurant / Exploitation — Cabinet CHR Bretagne',
    entreprise: 'Macarons Recrutement (cabinet)',
    ville:    'Bretagne (Brest/Rennes)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.macarons-recrutement.com/en/offres-demploi/',
    source:   'Macarons Recrutement',
    note:     'Cabinet spécialisé CHR haut-de-gamme - contacter Alexandre de Roany directement',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur d\'Exploitation / Restaurant (offres via cabinet CHR)',
    entreprise: 'Via RESO 35',
    ville:    'Rennes et agglomération (35)',
    region:   'Bretagne',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/',
    source:   'RESO France',
    note:     'Cabinet recrutement spécialisé CHR Rennes - offres régulièrement renouvelées',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur d\'Exploitation / Restaurant (offres via cabinet CHR)',
    entreprise: 'Via RESO 44',
    ville:    'Nantes et agglomération (44)',
    region:   'Pays de la Loire',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/',
    source:   'RESO France',
    note:     'Cabinet recrutement spécialisé CHR Nantes - offres régulièrement renouvelées',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur des Opérations Restauration (APEC)',
    entreprise: 'Divers',
    ville:    'Bretagne / Pays de la Loire / Nouvelle-Aquitaine',
    region:   'Ouest France',
    contrat:  'CDI',
    salaire:  'NC',
    url:      'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration',
    source:   'APEC',
    note:     'Cadres uniquement - utiliser les filtres géographiques sur APEC pour affiner',
    date:     '2026-06-20',
  },
  {
    titre:    'Directeur Régional (Hôtels + Restaurants + Multi-établissements)',
    entreprise: 'PVG Group',
    ville:    'Ouest France',
    region:   'Bretagne / Pays de la Loire',
    contrat:  'CDI',
    salaire:  '45 000 €/an (moy.)',
    url:      'https://www.lhotellerie-restauration.fr/emploi-directeur-regional',
    source:   'L\'Hôtellerie-Restauration',
    note:     'Groupe multi-établissements : hôtels + restaurants + bowling + casino + cuisine centrale',
    date:     '2026-06-20',
  },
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

function formatDate(isoDate) {
  if (!isoDate) return '';
  return isoDate.substring(0, 10);
}

// ═══════════════════════════════════════════════
//  FONCTION PRINCIPALE — RECHERCHE AUTOMATIQUE
// ═══════════════════════════════════════════════
function searchJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const now   = new Date().toLocaleDateString('fr-FR');

  // ── Onglet 1 : Offres France Travail (auto) ─────────────────────────────
  let sheet = ss.getSheetByName('🤖 France Travail (auto)');
  if (!sheet) sheet = ss.insertSheet('🤖 France Travail (auto)');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre', '🏢 Entreprise', '📍 Ville', '🗺️ Département',
    '📄 Contrat', '💶 Salaire Min', '💶 Salaire Max',
    '📅 Publié le', '🔗 Lien', '📝 Description',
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

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours… patience (~2 min)', 'Recherche emploi', -1);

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
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

        allJobs.push([
          job.intitule                         || '',
          entreprise.nom                       || 'Non communiqué',
          lieu.libelle                         || '',
          dept.nom,
          job.typeContratLibelle               || job.typeContrat || '',
          salaire.de                           || '',
          salaire.jusqua                       || '',
          formatDate(job.dateCreation),
          url,
          description + (description.length >= 350 ? '…' : ''),
        ]);
      }
      Utilities.sleep(150);
    }
  }

  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);
    for (let i = 0; i < allJobs.length; i++) {
      const urlCell = sheet.getRange(i + 2, 9);
      if (allJobs[i][8]) {
        urlCell.setFormula(`=HYPERLINK("${allJobs[i][8]}","Voir")`);
      }
      sheet.getRange(i + 2, 1, 1, HEADERS.length)
        .setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 2), HEADERS.length).createFilter();
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 420);

  // Ajouter une ligne d'info date de mise à jour
  const lastRow = sheet.getLastRow() + 2;
  sheet.getRange(lastRow, 1).setValue(`🕐 Dernière mise à jour : ${now} — ${allJobs.length} offres France Travail`);
  sheet.getRange(lastRow, 1).setFontStyle('italic').setFontColor('#888888');

  // ── Onglet 2 : Offres manuelles / sources externes ──────────────────────
  populateManualSheet(ss, now);

  SpreadsheetApp.getActive().toast(`✅ ${allJobs.length} offres trouvées !`, 'Terminé', 10);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres France Travail\n` +
    `📋 ${OFFRES_MANUELLES.length} offres sources externes\n` +
    `🗺️ Zones : Brest → Bordeaux (${DEPARTEMENTS.length} depts)\n` +
    `🔍 ${MOTS_CLES.length} critères utilisés\n\n` +
    `Vérifiez aussi :\n` +
    `• LinkedIn : directeur restauration Nantes/Brest/Bordeaux\n` +
    `• APEC : filtres cadres restauration\n` +
    `• Macarons Recrutement (CHR haut-de-gamme)\n` +
    `• RESO 35 (Rennes) / RESO 44 (Nantes)`
  );
}

// ═══════════════════════════════════════════════
//  ONGLET OFFRES MANUELLES / SOURCES EXTERNES
// ═══════════════════════════════════════════════
function populateManualSheet(ss, now) {
  let sheet = ss.getSheetByName('🔍 Sources externes');
  if (!sheet) sheet = ss.insertSheet('🔍 Sources externes');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS_M = [
    '📌 Titre', '🏢 Entreprise', '📍 Ville / Zone', '🗺️ Région',
    '📄 Contrat', '💶 Salaire', '🔗 Lien', '📋 Source', '📝 Notes', '📅 Trouvée le',
  ];

  const headerRange = sheet.getRange(1, 1, 1, HEADERS_M.length);
  headerRange.setValues([HEADERS_M]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#0F9D58');
  headerRange.setFontColor('#FFFFFF');
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  const rows = OFFRES_MANUELLES.map(o => [
    o.titre, o.entreprise, o.ville, o.region,
    o.contrat, o.salaire, o.url, o.source, o.note, o.date,
  ]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, HEADERS_M.length).setValues(rows);
    for (let i = 0; i < rows.length; i++) {
      const urlCell = sheet.getRange(i + 2, 7);
      if (rows[i][6]) {
        urlCell.setFormula(`=HYPERLINK("${rows[i][6]}","Voir")`);
      }
      sheet.getRange(i + 2, 1, 1, HEADERS_M.length)
        .setBackground(i % 2 === 0 ? '#F0FFF4' : '#FFFFFF');
    }
  }

  sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 2), HEADERS_M.length).createFilter();
  for (let c = 1; c <= HEADERS_M.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(9, 420);

  const lastRow = sheet.getLastRow() + 2;
  sheet.getRange(lastRow, 1).setValue(`🕐 Mis à jour le : ${now}`);
  sheet.getRange(lastRow, 1).setFontStyle('italic').setFontColor('#888888');
}

// ═══════════════════════════════════════════════
//  TRIGGER AUTOMATIQUE HEBDOMADAIRE (lundi 8h)
// ═══════════════════════════════════════════════
function setupWeeklyTrigger() {
  // Supprimer les anciens triggers
  const triggers = ScriptApp.getProjectTriggers();
  for (const t of triggers) {
    if (t.getHandlerFunction() === 'searchJobs') {
      ScriptApp.deleteTrigger(t);
    }
  }

  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Trigger activé !\nLa recherche se relancera automatiquement chaque lundi à 8h.'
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
    .addItem('🔄 Mettre à jour offres manuelles seulement', 'updateManualOnly')
    .addItem('⏰ Activer relance auto (lundi 8h)', 'setupWeeklyTrigger')
    .addToUi();
}

function updateManualOnly() {
  const ss  = SpreadsheetApp.getActiveSpreadsheet();
  const now = new Date().toLocaleDateString('fr-FR');
  populateManualSheet(ss, now);
  SpreadsheetApp.getActive().toast(`✅ ${OFFRES_MANUELLES.length} offres externes mises à jour`, 'Terminé', 6);
}
