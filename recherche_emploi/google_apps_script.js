/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites
 * Zones : Brest → Bordeaux (18 départements)
 * Sources : API France Travail (officielle, gratuite)
 *
 * INSTALLATION (5 min) :
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script > coller ce code
 * 3. Créer des identifiants API France Travail GRATUITS :
 *    → https://francetravail.io/data/api
 *    → "Offres d'emploi v2" → Créer une application
 *    → Copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 4. Cliquer sur ▶ Exécuter > searchJobs
 */

// ════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR OBLIGATOIREMENT
// ════════════════════════════════════════════════════
const CLIENT_ID     = 'VOTRE_CLIENT_ID';
const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';

// ════════════════════════════════════════════════════
//  DÉPARTEMENTS — Brest → Bordeaux (18 dépts)
// ════════════════════════════════════════════════════
const DEPARTEMENTS = [
  { code: '29', nom: 'Finistère',        ville: 'Brest / Quimper'      },
  { code: '22', nom: "Côtes-d'Armor",    ville: 'Saint-Brieuc'         },
  { code: '56', nom: 'Morbihan',         ville: 'Lorient / Vannes'     },
  { code: '35', nom: 'Ille-et-Vilaine',  ville: 'Rennes'               },
  { code: '44', nom: 'Loire-Atlantique', ville: 'Nantes'               },
  { code: '85', nom: 'Vendée',           ville: 'La Roche-sur-Yon'     },
  { code: '49', nom: 'Maine-et-Loire',   ville: 'Angers'               },
  { code: '72', nom: 'Sarthe',           ville: 'Le Mans'              },
  { code: '53', nom: 'Mayenne',          ville: 'Laval'                },
  { code: '79', nom: 'Deux-Sèvres',      ville: 'Niort'                },
  { code: '86', nom: 'Vienne',           ville: 'Poitiers'             },
  { code: '17', nom: 'Charente-Maritime',ville: 'La Rochelle'          },
  { code: '16', nom: 'Charente',         ville: 'Angoulême'            },
  { code: '87', nom: 'Haute-Vienne',     ville: 'Limoges'              },
  { code: '19', nom: 'Corrèze',          ville: 'Brive-la-Gaillarde'   },
  { code: '24', nom: 'Dordogne',         ville: 'Périgueux'            },
  { code: '47', nom: 'Lot-et-Garonne',   ville: 'Agen'                 },
  { code: '33', nom: 'Gironde',          ville: 'Bordeaux'             },
];

// ════════════════════════════════════════════════════
//  MOTS-CLÉS — Restauration + secteurs transposables
// ════════════════════════════════════════════════════
const RECHERCHES = [
  // --- Restauration (cœur de cible) ---
  { terme: 'directeur opérations restauration',    secteur: '🍽️ Restauration' },
  { terme: 'directeur multi-sites restauration',   secteur: '🍽️ Restauration' },
  { terme: 'directeur exploitation restauration',  secteur: '🍽️ Restauration' },
  { terme: 'directeur régional restauration',      secteur: '🍽️ Restauration' },
  { terme: 'directeur restauration collective',    secteur: '🍽️ Restauration' },
  // --- Hôtellerie / Tourisme ---
  { terme: 'directeur opérations hôtellerie',      secteur: '🏨 Hôtellerie'   },
  { terme: 'directeur multi-sites hôtel',          secteur: '🏨 Hôtellerie'   },
  { terme: 'directeur exploitation hôtel',         secteur: '🏨 Hôtellerie'   },
  // --- Retail / Distribution ---
  { terme: 'directeur régional retail',            secteur: '🛒 Retail'       },
  { terme: 'directeur multi-sites distribution',   secteur: '🛒 Retail'       },
  { terme: 'directeur opérations commerce',        secteur: '🛒 Retail'       },
  // --- Services / Santé ---
  { terme: 'directeur opérations services personne', secteur: '🏥 Services'  },
  { terme: 'directeur multi-sites services',       secteur: '🏥 Services'    },
  { terme: 'directeur exploitation réseau',        secteur: '🏥 Services'    },
  // --- Loisirs / Sport / Beauté ---
  { terme: 'directeur opérations loisirs',         secteur: '🎯 Loisirs'     },
  { terme: 'directeur multi-sites fitness',        secteur: '🎯 Loisirs'     },
];

// ════════════════════════════════════════════════════
//  AUTHENTIFICATION FRANCE TRAVAIL
// ════════════════════════════════════════════════════
function getToken() {
  const response = UrlFetchApp.fetch(
    'https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=%2Fpartenaire',
    {
      method: 'post',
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
  const data = JSON.parse(response.getContentText());
  if (!data.access_token) {
    throw new Error('Token invalide — vérifiez CLIENT_ID et CLIENT_SECRET sur francetravail.io');
  }
  return data.access_token;
}

// ════════════════════════════════════════════════════
//  REQUÊTE PAR DÉPARTEMENT + MOT-CLÉ
// ════════════════════════════════════════════════════
function fetchOffres(token, deptCode, motsCles) {
  const url =
    'https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search' +
    `?departement=${deptCode}` +
    `&motsCles=${encodeURIComponent(motsCles)}` +
    `&range=0-149`;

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

// ════════════════════════════════════════════════════
//  FORMATER DATE jj/mm/aaaa
// ════════════════════════════════════════════════════
function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.substring(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

// ════════════════════════════════════════════════════
//  CONSTRUIRE LIEN FRANCE TRAVAIL
// ════════════════════════════════════════════════════
function buildUrl(job) {
  return (job.origineOffre && job.origineOffre.urlOrigine)
    || `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
}

// ════════════════════════════════════════════════════
//  INITIALISER LA FEUILLE PRINCIPALE
// ════════════════════════════════════════════════════
function initSheet(ss) {
  let sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet) sheet = ss.insertSheet('Offres Emploi');
  sheet.clearContents();
  sheet.clearFormats();

  const HEADERS = [
    '📌 Titre du poste',
    '🏢 Entreprise',
    '📍 Ville',
    '🗺️ Département',
    '🎯 Secteur',
    '📄 Contrat',
    '💶 Salaire Min',
    '💶 Salaire Max',
    '📅 Publié le',
    '🔗 Offre',
    '⭐ Statut',
    '📝 Notes perso',
    '📄 Description (extrait)',
  ];

  const headerRow = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRow.setValues([HEADERS]);
  headerRow.setFontWeight('bold').setFontSize(11)
           .setBackground('#1A73E8').setFontColor('#FFFFFF');
  headerRow.setHorizontalAlignment('center');
  sheet.setFrozenRows(1);

  return sheet;
}

// ════════════════════════════════════════════════════
//  INITIALISER LA FEUILLE STATISTIQUES
// ════════════════════════════════════════════════════
function initStatsSheet(ss, total, byRegion, bySecteur) {
  let sheet = ss.getSheetByName('Statistiques');
  if (!sheet) sheet = ss.insertSheet('Statistiques');
  sheet.clearContents();
  sheet.clearFormats();

  const now = new Date();
  const dateStr = `${now.getDate().toString().padStart(2,'0')}/${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getFullYear()} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;

  sheet.getRange(1,1).setValue('📊 TABLEAU DE BORD — Recherche Emploi').setFontWeight('bold').setFontSize(14);
  sheet.getRange(2,1).setValue(`Dernière mise à jour : ${dateStr}`).setFontColor('#666666');
  sheet.getRange(3,1).setValue(`Total offres trouvées : ${total}`).setFontWeight('bold').setFontColor('#1A73E8');

  sheet.getRange(5,1).setValue('📍 Par région').setFontWeight('bold');
  let row = 6;
  for (const [dept, count] of Object.entries(byRegion)) {
    sheet.getRange(row, 1).setValue(dept);
    sheet.getRange(row, 2).setValue(count);
    row++;
  }

  sheet.getRange(row + 1, 1).setValue('🎯 Par secteur').setFontWeight('bold');
  row += 2;
  for (const [sec, count] of Object.entries(bySecteur)) {
    sheet.getRange(row, 1).setValue(sec);
    sheet.getRange(row, 2).setValue(count);
    row++;
  }

  sheet.autoResizeColumn(1);
  sheet.autoResizeColumn(2);
}

// ════════════════════════════════════════════════════
//  FONCTION PRINCIPALE — LANCER LA RECHERCHE
// ════════════════════════════════════════════════════
function searchJobs() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = initSheet(ss);

  SpreadsheetApp.getActive().toast('🔍 Authentification en cours…', 'Recherche emploi', 5);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n\n' + e.message +
      '\n\n→ Vérifiez CLIENT_ID / CLIENT_SECRET\n→ francetravail.io > Mes applications');
    return;
  }

  SpreadsheetApp.getActive().toast(`🔍 Scan de ${DEPARTEMENTS.length} départements × ${RECHERCHES.length} critères…`, 'Recherche emploi', -1);

  const allJobs  = [];
  const seenIds  = new Set();
  const byRegion = {};
  const bySecteur = {};

  for (const dept of DEPARTEMENTS) {
    for (const recherche of RECHERCHES) {
      const jobs = fetchOffres(token, dept.code, recherche.terme);

      for (const job of jobs) {
        if (seenIds.has(job.id)) continue;
        seenIds.add(job.id);

        const lieu      = job.lieuTravail  || {};
        const entreprise = job.entreprise  || {};
        const salaire   = job.salaire      || {};
        const desc      = (job.description || '').replace(/\n/g, ' ').substring(0, 400);
        const url       = buildUrl(job);

        const deptLabel = `${dept.code} — ${dept.nom} (${dept.ville})`;

        byRegion[deptLabel]          = (byRegion[deptLabel]          || 0) + 1;
        bySecteur[recherche.secteur] = (bySecteur[recherche.secteur] || 0) + 1;

        allJobs.push([
          job.intitule                  || '',
          entreprise.nom                || 'Non communiqué',
          lieu.libelle                  || dept.ville,
          deptLabel,
          recherche.secteur,
          job.typeContratLibelle        || job.typeContrat || '',
          salaire.de                    || '',
          salaire.jusqua                || '',
          formatDate(job.dateCreation),
          url,
          'À postuler',
          '',
          desc + (desc.length >= 400 ? '…' : ''),
        ]);
      }
      Utilities.sleep(120);
    }
  }

  // Écriture des données
  const NCOLS = 13;
  if (allJobs.length > 0) {
    sheet.getRange(2, 1, allJobs.length, NCOLS).setValues(allJobs);

    // Liens cliquables colonne 10
    for (let i = 0; i < allJobs.length; i++) {
      const jobUrl = allJobs[i][9];
      if (jobUrl) {
        sheet.getRange(i + 2, 10).setFormula(`=HYPERLINK("${jobUrl.replace(/"/g,'')}", "Voir l'offre")`);
      }
    }

    // Validation données colonne "Statut" (col 11)
    const statutRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['À postuler','Postulé','Entretien','Refusé','Abandonné'], true)
      .setAllowInvalid(false)
      .build();
    sheet.getRange(2, 11, allJobs.length, 1).setDataValidation(statutRule);

    // Couleurs alternées + mise en forme statut
    for (let i = 0; i < allJobs.length; i++) {
      const rowRange = sheet.getRange(i + 2, 1, 1, NCOLS);
      rowRange.setBackground(i % 2 === 0 ? '#F8F9FA' : '#FFFFFF');
    }

    // Mise en forme conditionnelle colonne Statut
    const statutRange = sheet.getRange(2, 11, allJobs.length, 1);
    const rules = sheet.getConditionalFormatRules();
    const colorMap = {
      'Postulé':   ['#E8F5E9', '#2E7D32'],
      'Entretien': ['#FFF3E0', '#E65100'],
      'Refusé':    ['#FFEBEE', '#C62828'],
      'Abandonné': ['#F5F5F5', '#757575'],
      'À postuler':['#E3F2FD', '#1565C0'],
    };
    for (const [statut, [bg, fg]] of Object.entries(colorMap)) {
      rules.push(SpreadsheetApp.newConditionalFormatRule()
        .whenTextEqualTo(statut)
        .setBackground(bg).setFontColor(fg)
        .setRanges([statutRange])
        .build());
    }
    sheet.setConditionalFormatRules(rules);
  }

  // Filtre + redimensionnement
  const dataRange = sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 2), NCOLS);
  dataRange.createFilter();
  for (let c = 1; c <= NCOLS; c++) {
    sheet.autoResizeColumn(c);
    if (c === NCOLS) sheet.setColumnWidth(c, 500);  // Description large
    if (c === 12) sheet.setColumnWidth(c, 200);     // Notes perso
  }

  // Feuille statistiques
  initStatsSheet(ss, allJobs.length, byRegion, bySecteur);

  SpreadsheetApp.getActive().toast(`✅ ${allJobs.length} offres chargées !`, 'Terminé', 15);
  SpreadsheetApp.getUi().alert(
    `✅ Recherche terminée !\n\n` +
    `📊 ${allJobs.length} offres trouvées\n` +
    `🗺️ ${DEPARTEMENTS.length} départements couverts (Brest → Bordeaux)\n` +
    `🔍 ${RECHERCHES.length} critères de recherche\n` +
    `🎯 Secteurs : Restauration, Hôtellerie, Retail, Services, Loisirs\n\n` +
    `💡 Utilisez le filtre sur "Secteur" pour affiner.\n` +
    `💡 Cliquez sur "Statut" pour suivre vos candidatures.\n` +
    `💡 Consultez l'onglet "Statistiques" pour le tableau de bord.`
  );
}

// ════════════════════════════════════════════════════
//  DÉCLENCHEUR AUTOMATIQUE — Refresh hebdomadaire
// ════════════════════════════════════════════════════
function setupWeeklyTrigger() {
  // Supprimer les anciens déclencheurs pour éviter les doublons
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === 'searchJobs') ScriptApp.deleteTrigger(t);
  });

  // Créer un déclencheur chaque lundi à 7h
  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(7)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Déclencheur créé !\n\n' +
    'La recherche se relancera automatiquement chaque lundi à 7h.\n\n' +
    'Pour désactiver : Extensions > Apps Script > Déclencheurs.'
  );
}

function removeWeeklyTrigger() {
  let count = 0;
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === 'searchJobs') {
      ScriptApp.deleteTrigger(t);
      count++;
    }
  });
  SpreadsheetApp.getUi().alert(`✅ ${count} déclencheur(s) supprimé(s).`);
}

// ════════════════════════════════════════════════════
//  MENU PERSONNALISÉ DANS GOOGLE SHEETS
// ════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche maintenant', 'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer le refresh automatique (lundi 7h)', 'setupWeeklyTrigger')
    .addItem('⏹ Désactiver le refresh automatique', 'removeWeeklyTrigger')
    .addToUi();
}
