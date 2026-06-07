/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites / Restauration
 * Zone : Brest → Bordeaux | 18 départements | Secteurs transposables inclus
 *
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  INSTALLATION (5 min, gratuit)                               ║
 * ║  1. Créer un nouveau Google Sheet                            ║
 * ║  2. Extensions > Apps Script > coller ce fichier entier      ║
 * ║  3. S'inscrire sur francetravail.io > Mes applications       ║
 * ║     → Ajouter "Offres d'emploi v2" → copier les clés        ║
 * ║  4. Remplir CLIENT_ID et CLIENT_SECRET ci-dessous            ║
 * ║  5. Lancer : searchJobs (ou via menu 🔍 Recherche Emploi)    ║
 * ║  6. Pour automatiser : setupDailyTrigger()                   ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

// ═══════════════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR AVANT D'EXÉCUTER
// ═══════════════════════════════════════════════════════════════

const CLIENT_ID     = 'VOTRE_CLIENT_ID';      // depuis francetravail.io
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';  // depuis francetravail.io

// ═══════════════════════════════════════════════════════════════
//  DÉPARTEMENTS — Brest → Bordeaux
// ═══════════════════════════════════════════════════════════════

const DEPARTEMENTS = [
  { code: '29', nom: 'Finistère',         ville: 'Brest / Quimper'       },
  { code: '22', nom: "Côtes-d'Armor",     ville: 'Saint-Brieuc'          },
  { code: '56', nom: 'Morbihan',          ville: 'Lorient / Vannes'      },
  { code: '35', nom: 'Ille-et-Vilaine',   ville: 'Rennes'                },
  { code: '44', nom: 'Loire-Atlantique',  ville: 'Nantes'                },
  { code: '85', nom: 'Vendée',            ville: 'La Roche-sur-Yon'      },
  { code: '49', nom: 'Maine-et-Loire',    ville: 'Angers'                },
  { code: '72', nom: 'Sarthe',            ville: 'Le Mans'               },
  { code: '53', nom: 'Mayenne',           ville: 'Laval'                 },
  { code: '79', nom: 'Deux-Sèvres',       ville: 'Niort'                 },
  { code: '86', nom: 'Vienne',            ville: 'Poitiers'              },
  { code: '17', nom: 'Charente-Maritime', ville: 'La Rochelle'           },
  { code: '16', nom: 'Charente',          ville: 'Angoulême'             },
  { code: '87', nom: 'Haute-Vienne',      ville: 'Limoges'               },
  { code: '19', nom: 'Corrèze',           ville: 'Brive'                 },
  { code: '24', nom: 'Dordogne',          ville: 'Périgueux'             },
  { code: '47', nom: 'Lot-et-Garonne',    ville: 'Agen'                  },
  { code: '33', nom: 'Gironde',           ville: 'Bordeaux'              },
];

// ═══════════════════════════════════════════════════════════════
//  MOTS-CLÉS — Restauration + secteurs transposables
// ═══════════════════════════════════════════════════════════════

const MOTS_CLES_RESTAURATION = [
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  "directeur d'exploitation hôtellerie restauration",
  'responsable opérations restauration',
  'directeur zone restauration',
  'directeur secteur restauration collective',
];

const MOTS_CLES_TRANSPOSABLES = [
  'directeur régional retail commerce',
  'directeur opérations multi-sites services',
  "directeur d'exploitation hôtellerie",
  'directeur régional loisirs tourisme',
  'directeur opérations santé services personne',
];

// Mettre à false pour ne chercher qu'en restauration
const INCLURE_SECTEURS_TRANSPOSABLES = true;

// ═══════════════════════════════════════════════════════════════
//  COULEURS — Personnalisables
// ═══════════════════════════════════════════════════════════════

const COULEUR_HEADER      = '#1A73E8';
const COULEUR_HEADER_FONT = '#FFFFFF';
const COULEUR_LIGNE_PAIRE = '#F0F4FF';
const COULEUR_LIGNE_IMPAIRE = '#FFFFFF';

// ═══════════════════════════════════════════════════════════════
//  AUTHENTIFICATION FRANCE TRAVAIL
// ═══════════════════════════════════════════════════════════════

function getToken_() {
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
    throw new Error(
      'Token invalide. Vérifiez CLIENT_ID et CLIENT_SECRET.\n' +
      'Réponse API : ' + JSON.stringify(data)
    );
  }
  return data.access_token;
}

// ═══════════════════════════════════════════════════════════════
//  RECHERCHE PAR DÉPARTEMENT + MOT-CLÉ
// ═══════════════════════════════════════════════════════════════

function searchForDept_(token, deptCode, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    `?departement=${deptCode}` +
    `&motsCles=${encodeURIComponent(motsCles)}` +
    `&typeContrat=CDI,CDD` +
    `&range=0-149`;

  const response = UrlFetchApp.fetch(url, {
    method:  'get',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    muteHttpExceptions: true,
  });

  if (response.getResponseCode() === 200) {
    const body = JSON.parse(response.getContentText());
    return body.resultats || [];
  }
  return [];
}

// ═══════════════════════════════════════════════════════════════
//  CRÉATION / FORMATAGE DE L'ONGLET OFFRES
// ═══════════════════════════════════════════════════════════════

function prepareSheet_(ss, sheetName) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clearContents();
    sheet.clearFormats();
  }
  return sheet;
}

function setHeaders_(sheet, headers) {
  const range = sheet.getRange(1, 1, 1, headers.length);
  range.setValues([headers]);
  range.setFontWeight('bold');
  range.setBackground(COULEUR_HEADER);
  range.setFontColor(COULEUR_HEADER_FONT);
  range.setFontSize(11);
  range.setHorizontalAlignment('center');
  sheet.setFrozenRows(1);
}

// ═══════════════════════════════════════════════════════════════
//  MAIN — Recherche et export dans Google Sheet
// ═══════════════════════════════════════════════════════════════

function searchJobs() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ── Authentification ──────────────────────────────────────────
  let token;
  try {
    token = getToken_();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n\n' + e.message);
    return;
  }

  // ── Préparer l'onglet principal ───────────────────────────────
  const sheet = prepareSheet_(ss, '🔍 Offres Emploi');
  const HEADERS = [
    '📌 Titre du poste',
    '🏢 Entreprise',
    '📍 Ville',
    '🗺️ Département',
    '📄 Contrat',
    '💶 Salaire Min (€)',
    '💶 Salaire Max (€)',
    '📅 Publié le',
    '🔗 Voir l\'offre',
    '📝 Description',
    '🏷️ Secteur',
  ];
  setHeaders_(sheet, HEADERS);

  const allJobs = [];
  const seenIds = new Set();

  ss.toast('🔍 Connexion API France Travail…', 'Recherche en cours', -1);

  // ── Boucle restauration ───────────────────────────────────────
  const allTermes = [
    ...MOTS_CLES_RESTAURATION.map(t => ({ terme: t, secteur: '🍽️ Restauration' })),
    ...(INCLURE_SECTEURS_TRANSPOSABLES
      ? MOTS_CLES_TRANSPOSABLES.map(t => ({ terme: t, secteur: '🔄 Transposable' }))
      : []),
  ];

  for (const dept of DEPARTEMENTS) {
    ss.toast(
      `📍 ${dept.nom} (${dept.code}) — ${dept.ville}`,
      `🔍 Scan en cours… (${DEPARTEMENTS.indexOf(dept) + 1}/${DEPARTEMENTS.length})`,
      -1
    );

    for (const { terme, secteur } of allTermes) {
      const jobs = searchForDept_(token, dept.code, terme);

      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu       = job.lieuTravail  || {};
        const entreprise = job.entreprise   || {};
        const salaire    = job.salaire      || {};
        const origine    = job.origineOffre || {};

        const url = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;

        const description = (job.description || '')
          .replace(/\r?\n/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .substring(0, 350);

        allJobs.push([
          job.intitule            || '',
          entreprise.nom          || 'Non communiqué',
          lieu.libelle            || '',
          `${dept.nom} (${dept.code}) — ${dept.ville}`,
          job.typeContratLibelle  || job.typeContrat || '',
          salaire.de              || '',
          salaire.jusqua          || '',
          (job.dateCreation || '').substring(0, 10),
          url,
          description + (description.length >= 350 ? '…' : ''),
          secteur,
        ]);
      }

      Utilities.sleep(200); // évite le rate-limiting
    }
  }

  // ── Écriture des données ──────────────────────────────────────
  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, HEADERS.length).setValues(allJobs);

    // Liens cliquables sur la colonne URL (col 9)
    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][8];
      if (jobUrl) {
        sheet.getRange(i + 2, 9).setFormula(`=HYPERLINK("${jobUrl.replace(/"/g, '\\"')}","Voir l'offre →")`);
      }
    }

    // Couleurs alternées + mise en forme
    for (let i = 0; i < allJobs.length; i++) {
      const bg = i % 2 === 0 ? COULEUR_LIGNE_PAIRE : COULEUR_LIGNE_IMPAIRE;
      sheet.getRange(i + 2, 1, 1, HEADERS.length).setBackground(bg);
    }

    // Colorer les secteurs (col 11)
    for (let i = 0; i < allJobs.length; i++) {
      const secteurCell = sheet.getRange(i + 2, 11);
      if (allJobs[i][10] === '🔄 Transposable') {
        secteurCell.setBackground('#FFF3E0').setFontColor('#E65100');
      } else {
        secteurCell.setBackground('#E8F5E9').setFontColor('#2E7D32');
      }
    }
  }

  // ── Filtre + mise en page ─────────────────────────────────────
  if (sheet.getLastRow() > 1) {
    sheet.getRange(1, 1, sheet.getLastRow(), HEADERS.length).createFilter();
  }
  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(10, 450); // Description plus large
  sheet.setColumnWidth(9, 140);  // URL

  // ── Métadonnées ───────────────────────────────────────────────
  addMetadata_(ss, allJobs.length);

  // ── Résultat ──────────────────────────────────────────────────
  ss.toast(`✅ ${allJobs.length} offres trouvées !`, 'Recherche terminée', 10);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres trouvées\n` +
    `🗺️  ${DEPARTEMENTS.length} départements scannés (Brest → Bordeaux)\n` +
    `🔍 ${allTermes.length} critères de recherche\n\n` +
    `💡 Utilise les filtres (▼) pour trier par ville, salaire ou date.`
  );
}

// ═══════════════════════════════════════════════════════════════
//  ONGLET MÉTADONNÉES / TABLEAU DE BORD
// ═══════════════════════════════════════════════════════════════

function addMetadata_(ss, nbOffres) {
  const sheet = prepareSheet_(ss, '📊 Tableau de bord');

  const now = new Date();
  const data = [
    ['🔍 Recherche Emploi — Directeur des Opérations / Multi-sites', ''],
    ['', ''],
    ['Dernière mise à jour',      Utilities.formatDate(now, 'Europe/Paris', 'dd/MM/yyyy HH:mm')],
    ['Offres trouvées',           nbOffres],
    ['Zone géographique',         'Brest → Bordeaux'],
    ['Départements scannés',      DEPARTEMENTS.length],
    ['Critères restauration',     MOTS_CLES_RESTAURATION.length],
    ['Critères transposables',    INCLURE_SECTEURS_TRANSPOSABLES ? MOTS_CLES_TRANSPOSABLES.length : 0],
    ['', ''],
    ['📌 LIENS DIRECTS PLATEFORMES', ''],
    ['LinkedIn — Dir. restaurant Nantes',    'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes'],
    ['LinkedIn — Dir. restaurant Bordeaux',  'https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux'],
    ['LinkedIn — Dir. opérations France',    'https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois'],
    ['Hellowork — Dir. restaurant Bretagne', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html'],
    ['Hellowork — Dir. restaurant Bordeaux', 'https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-ville_bordeaux-33000.html'],
    ['Indeed — Dir. restaurant Aquitaine',   'https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant'],
    ['Indeed — Dir. restaurant Nantes',      'https://fr.indeed.com/q-directeur-de-restaurant-l-nantes-(44)-emplois.html'],
    ['APEC — Dir. opérations restauration',  'https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration'],
    ['France Travail — Dir. restaurant',     'https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10'],
    ['Welcome to the Jungle — Hôtellerie Bretagne', 'https://www.welcometothejungle.com/fr/pages/emploi-cdi-hotellerie-restauration-bretagne'],
    ['Welcome to the Jungle — Hôtellerie Gironde',  'https://www.welcometothejungle.com/fr/pages/emploi-hotellerie-restauration-gironde'],
    ['Macarons Recrutement (cabinet spé. CHR)',      'https://www.macarons-recrutement.com'],
    ['Carrière Restauration',                        'https://www.carriere-restauration.com/Res/home'],
    ['', ''],
    ['📌 GROUPES RECRUTEURS ACTIFS', ''],
    ['Elior (restauration collective)',  'https://www.elior.fr/rejoignez-nous/offres-emploi'],
    ['Sodexo France',                   'https://sodexo-recrute.talent-soft.com/'],
    ['Compass Group France',            'https://recrute.compass-group.fr/fr/annonces'],
    ['Bertrand Hospitality',            'https://recrutement.bertrand-hospitality.com/fr/annonces'],
    ['Burger King France',              'https://emploi.burgerking.fr/'],
    ['McDonald\'s France',              'https://www.mcdonalds-recrute.fr/offres-emploi-mcdonalds'],
    ['KFC France',                      'https://kfcrecrute.postule.fr/'],
    ['', ''],
    ['📌 MOTS-CLÉS POUR TA CANDIDATURE', ''],
    ['Management multi-sites',          'Supervision de plusieurs établissements simultanément'],
    ['Pilotage P&L',                    'Résultats financiers, CA, marges, budget'],
    ['Développement commercial',        'Ouverture de sites, croissance réseau'],
    ['Animation d\'équipes',            'Encadrement de directeurs de site, formation'],
    ['Optimisation opérationnelle',     'Process, standards qualité, audits'],
    ['Transposable',                    'Retail, hôtellerie, services, santé, fitness'],
  ];

  sheet.getRange(1, 1, data.length, 2).setValues(data);
  sheet.getRange(1, 1).setFontWeight('bold').setFontSize(14).setFontColor('#1A73E8');
  sheet.getRange(10, 1).setFontWeight('bold').setBackground('#E8F0FE');
  sheet.getRange(25, 1).setFontWeight('bold').setBackground('#E8F0FE');
  sheet.getRange(36, 1).setFontWeight('bold').setBackground('#E8F0FE');
  sheet.getRange(42, 1).setFontWeight('bold').setBackground('#E8F0FE');

  // Liens cliquables dans la col B
  const linksRows = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 26, 27, 28, 29, 30, 31, 32];
  for (const r of linksRows) {
    const val = sheet.getRange(r, 2).getValue();
    if (val && val.toString().startsWith('http')) {
      sheet.getRange(r, 2).setFormula(`=HYPERLINK("${val}","Ouvrir →")`);
    }
  }

  for (let c = 1; c <= 2; c++) sheet.autoResizeColumn(c);
  sheet.setColumnWidth(2, 350);
}

// ═══════════════════════════════════════════════════════════════
//  TRIGGER AUTOMATIQUE QUOTIDIEN
// ═══════════════════════════════════════════════════════════════

function setupDailyTrigger() {
  // Supprimer les anciens triggers
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'searchJobs')
    .forEach(t => ScriptApp.deleteTrigger(t));

  // Créer un trigger à 8h chaque matin
  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Trigger créé !\n\n' +
    'La recherche se relancera automatiquement chaque matin à 8h.\n' +
    'Tu recevras les nouvelles offres sans rien faire.'
  );
}

function removeDailyTrigger() {
  const removed = ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'searchJobs');
  removed.forEach(t => ScriptApp.deleteTrigger(t));
  SpreadsheetApp.getUi().alert(`✅ ${removed.length} trigger(s) supprimé(s).`);
}

// ═══════════════════════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════════════════════

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche maintenant',    'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer mise à jour quotidienne (8h)', 'setupDailyTrigger')
    .addItem('⏹ Désactiver mise à jour automatique',   'removeDailyTrigger')
    .addToUi();
}
