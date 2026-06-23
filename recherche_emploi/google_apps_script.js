/**
 * RECHERCHE EMPLOI — Directeur des Opérations / Multi-sites — Restauration
 * Zone : Brest → Bordeaux | 18 départements
 *
 * ─── INSTALLATION (5 min) ───────────────────────────────────────────────────
 * 1. Créer un nouveau Google Sheet
 * 2. Extensions > Apps Script > remplacer tout le contenu par ce fichier
 * 3. Obtenir des identifiants France Travail (gratuit) :
 *    → https://francetravail.io/data/api → "Offres d'emploi v2"
 *    → Créer une application → copier CLIENT_ID et CLIENT_SECRET ci-dessous
 * 4. Renseigner votre email dans EMAIL_NOTIFICATION
 * 5. Exécuter setupWeeklyTrigger() UNE SEULE FOIS pour l'automatisation
 * 6. Exécuter searchJobs() pour un premier lancement immédiat
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ═══════════════════════════════════════════════════════
//  CONFIGURATION — À REMPLIR
// ═══════════════════════════════════════════════════════
const CLIENT_ID          = 'VOTRE_CLIENT_ID';
const CLIENT_SECRET      = 'VOTRE_CLIENT_SECRET';
const EMAIL_NOTIFICATION = 'mehdi.ouhibi@gmail.com';

// ═══════════════════════════════════════════════════════
//  DÉPARTEMENTS (Brest → Bordeaux, côte ouest)
// ═══════════════════════════════════════════════════════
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

// ═══════════════════════════════════════════════════════
//  MOTS-CLÉS DE RECHERCHE
// ═══════════════════════════════════════════════════════
const MOTS_CLES = [
  // Restauration — cœur de cible
  'directeur opérations restauration',
  'directeur multi-sites restauration',
  'directeur exploitation restauration',
  'directeur régional restauration',
  'directeur de zone restauration',
  'directeur périmètre restauration',
  "directeur d'exploitation hôtellerie",
  'responsable opérations restauration',
  'directeur général restauration',
  // Secteurs adjacents (profil transposable)
  'directeur régional retail',
  'directeur opérations hôtellerie',
  'directeur multi-sites services',
  'directeur exploitation réseau',
];

// ═══════════════════════════════════════════════════════
//  AUTHENTIFICATION FRANCE TRAVAIL
// ═══════════════════════════════════════════════════════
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
  if (!data.access_token) {
    throw new Error('Token invalide. Vérifiez CLIENT_ID et CLIENT_SECRET sur francetravail.io');
  }
  return data.access_token;
}

// ═══════════════════════════════════════════════════════
//  RECHERCHE PAR DÉPARTEMENT
// ═══════════════════════════════════════════════════════
function searchForDept(token, deptCode, motsCles) {
  const url =
    `https://api.francetravail.io/partenaire/offres-emploi/v2/offres/search` +
    `?departement=${deptCode}&motsCles=${encodeURIComponent(motsCles)}&range=0-149`;

  const resp = UrlFetchApp.fetch(url, {
    method:  'get',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    muteHttpExceptions: true,
  });

  if (resp.getResponseCode() === 200) {
    return JSON.parse(resp.getContentText()).resultats || [];
  }
  return [];
}

// ═══════════════════════════════════════════════════════
//  DÉDUPLICATION — IDs déjà vus (ScriptProperties)
// ═══════════════════════════════════════════════════════
function getSeenIds() {
  const raw = PropertiesService.getScriptProperties().getProperty('seenJobIds');
  return raw ? new Set(JSON.parse(raw)) : new Set();
}

function saveSeenIds(set) {
  // Garder les 5 000 derniers IDs maximum pour éviter le dépassement de quota
  const arr = [...set];
  const trimmed = arr.slice(-5000);
  PropertiesService.getScriptProperties().setProperty('seenJobIds', JSON.stringify(trimmed));
}

// ═══════════════════════════════════════════════════════
//  ONGLET OFFRES — initialisation
// ═══════════════════════════════════════════════════════
function getOrCreateOffresSheet(ss) {
  let sheet = ss.getSheetByName('Offres Emploi');
  if (!sheet) {
    sheet = ss.insertSheet('Offres Emploi');
    const HEADERS = [
      '📌 Titre du poste',
      '🏢 Entreprise',
      '📍 Ville',
      '🗺️ Région / Département',
      '📄 Contrat',
      '💶 Salaire Min (€)',
      '💶 Salaire Max (€)',
      '📅 Publié le',
      '➕ Ajouté le',
      '🔗 Lien offre',
      '📝 Description (extrait)',
    ];
    const hRange = sheet.getRange(1, 1, 1, HEADERS.length);
    hRange.setValues([HEADERS]);
    hRange.setFontWeight('bold');
    hRange.setBackground('#1A73E8');
    hRange.setFontColor('#FFFFFF');
    hRange.setFontSize(11);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).createFilter();
  }
  return sheet;
}

// ═══════════════════════════════════════════════════════
//  ONGLET SUIVI — template de candidatures
// ═══════════════════════════════════════════════════════
function getOrCreateSuiviSheet(ss) {
  let sheet = ss.getSheetByName('Suivi Candidatures');
  if (sheet) return sheet;

  sheet = ss.insertSheet('Suivi Candidatures');
  const HEADERS = [
    '📌 Poste',
    '🏢 Entreprise',
    '📍 Ville',
    '📅 Date candidature',
    '🚦 Statut',
    '📞 Contact',
    '📝 Notes',
    '🔔 Relance le',
    '🔗 Lien offre',
  ];

  const hRange = sheet.getRange(1, 1, 1, HEADERS.length);
  hRange.setValues([HEADERS]);
  hRange.setFontWeight('bold');
  hRange.setBackground('#0F9D58');
  hRange.setFontColor('#FFFFFF');
  hRange.setFontSize(11);
  sheet.setFrozenRows(1);

  // Validation du statut
  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['À postuler', 'CV envoyé', 'En attente', 'Entretien planifié', 'Refusé', 'Offre reçue'], true)
    .build();
  sheet.getRange(2, 5, 100, 1).setDataValidation(statusRule);

  // Lignes de démonstration
  const demos = [
    ['Directeur Régional (Jules & John)', 'Crescendo Restauration', 'Bordeaux (33)', '', 'À postuler', '', 'Groupe ~10 restaurants. CDI Cadre. Rattaché directeur de marque.', '', 'https://www.bordeaux-emplois.com/emplois/78719614.html'],
    ['Directeur des Opérations Pays de Loire / Poitou', 'Non communiqué', 'Nantes (44)', '', 'À postuler', '', 'Poste régional trouvé via Indeed', '', 'https://fr.indeed.com/q-directeur-multi-site-restauration-emplois.html'],
    ["Directeur d'Unité de Gestion Pôle Restauration", 'CROUS Nantes Pays de la Loire', 'Nantes Est (44)', '', 'À postuler', '', '3 restaurants univ. + 3 cafétérias | 2500-3000 repas/jour | Réf. 2026-2157034', '', 'https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/'],
    ['Directeur des Opérations Restauration (H/F)', 'Groupe +35 000 restaurants', 'Le Mans / Ouest', '', 'À postuler', 'Talentup', 'Supervision 3-4 restaurants + accompagnement directeurs', '', 'https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html'],
    ["Directeur d'Exploitation Multi-Activités", 'Non communiqué', 'Bretagne', '', 'À postuler', 'Macarons Recrutement', 'Restaurant étoilé + expansion multi-activités', '', 'https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/'],
  ];

  sheet.getRange(2, 1, demos.length, HEADERS.length).setValues(demos);

  for (let c = 1; c <= HEADERS.length; c++) sheet.autoResizeColumn(c);
  sheet.getRange(1, 1, 1 + demos.length, HEADERS.length).createFilter();
  return sheet;
}

// ═══════════════════════════════════════════════════════
//  NOTIFICATION EMAIL
// ═══════════════════════════════════════════════════════
function sendNotificationEmail(newJobs) {
  if (!EMAIL_NOTIFICATION || newJobs.length === 0) return;

  const date  = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy');
  const lines = newJobs.slice(0, 20).map(j =>
    `• ${j[0]} | ${j[1]} | ${j[2]} | ${j[4]}\n  → ${j[9]}`
  ).join('\n\n');

  const body =
    `Bonjour,\n\n` +
    `La routine de recherche d'emploi a trouvé ${newJobs.length} nouvelle(s) offre(s) ce ${date}.\n\n` +
    `─────────────────────────────────────\n` +
    `NOUVELLES OFFRES\n` +
    `─────────────────────────────────────\n` +
    `${lines}\n\n` +
    (newJobs.length > 20 ? `[...et ${newJobs.length - 20} autres dans le Google Sheet]\n\n` : '') +
    `Consultez le Google Sheet pour voir toutes les offres et gérer votre suivi.\n\n` +
    `Bonne chance !\n─ Routine automatique`;

  GmailApp.sendEmail(
    EMAIL_NOTIFICATION,
    `[Emploi] ${newJobs.length} nouvelle(s) offre(s) — Directeur Opérations Restauration — ${date}`,
    body,
  );
}

// ═══════════════════════════════════════════════════════
//  DÉCLENCHEUR AUTOMATIQUE HEBDOMADAIRE
// ═══════════════════════════════════════════════════════

/**
 * À exécuter UNE SEULE FOIS depuis Apps Script pour activer la recherche automatique.
 * Lance searchJobs() tous les lundis entre 8h et 9h.
 */
function setupWeeklyTrigger() {
  // Supprimer les anciens déclencheurs pour éviter les doublons
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'searchJobs')
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('searchJobs')
    .timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert(
    '✅ Déclencheur créé !\n\n' +
    'searchJobs() s\'exécutera automatiquement chaque lundi entre 8h et 9h.\n' +
    'Vous recevrez un email à ' + EMAIL_NOTIFICATION + ' si de nouvelles offres sont trouvées.'
  );
}

// ═══════════════════════════════════════════════════════
//  FONCTION PRINCIPALE
// ═══════════════════════════════════════════════════════
function searchJobs() {
  const ss        = SpreadsheetApp.getActiveSpreadsheet();
  const sheet     = getOrCreateOffresSheet(ss);
  getOrCreateSuiviSheet(ss);

  let token;
  try {
    token = getToken();
  } catch (e) {
    SpreadsheetApp.getUi().alert('❌ Erreur d\'authentification :\n' + e.message);
    return;
  }

  // Charger les IDs déjà connus (déduplication cross-sessions)
  const seenIds    = getSeenIds();

  // Charger aussi les IDs déjà dans la feuille (première execution sans cache)
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    const existingUrls = sheet.getRange(2, 10, lastRow - 1, 1).getValues().flat();
    existingUrls.forEach(u => {
      if (u) {
        const match = String(u).match(/detail\/([A-Z0-9]+)$/);
        if (match) seenIds.add(match[1]);
      }
    });
  }

  const today    = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const newJobs  = [];
  const sessionSeen = new Set();

  SpreadsheetApp.getActive().toast('🔍 Recherche en cours sur 18 départements...', 'Recherche emploi', -1);

  for (const dept of DEPARTEMENTS) {
    for (const terme of MOTS_CLES) {
      const jobs = searchForDept(token, dept.code, terme);

      for (const job of jobs) {
        if (seenIds.has(job.id) || sessionSeen.has(job.id)) continue;
        sessionSeen.add(job.id);
        seenIds.add(job.id);

        const lieu       = job.lieuTravail  || {};
        const entreprise = job.entreprise   || {};
        const salaire    = job.salaire      || {};
        const origine    = job.origineOffre || {};
        const url        = origine.urlOrigine ||
          `https://candidat.francetravail.fr/offres/recherche/detail/${job.id}`;
        const description = (job.description || '').replace(/\n/g, ' ').substring(0, 350);

        newJobs.push([
          job.intitule                              || '',
          entreprise.nom                            || 'Non communiqué',
          lieu.libelle                              || '',
          dept.nom,
          job.typeContratLibelle || job.typeContrat || '',
          salaire.commentaire && salaire.commentaire.includes('€') ? salaire.de : (salaire.de || ''),
          salaire.jusqua                            || '',
          (job.dateCreation || '').substring(0, 10),
          today,
          url,
          description + (description.length >= 350 ? '...' : ''),
        ]);
      }

      Utilities.sleep(120);
    }
  }

  // Écriture dans la feuille (ajout, non remplacement)
  if (newJobs.length > 0) {
    const startRow = sheet.getLastRow() + 1;
    sheet.getRange(startRow, 1, newJobs.length, 11).setValues(newJobs);

    // Liens cliquables
    for (let i = 0; i < newJobs.length; i++) {
      const urlVal = newJobs[i][9];
      if (urlVal) {
        const safeUrl = String(urlVal).replace(/"/g, '');
        sheet.getRange(startRow + i, 10).setFormula(`=HYPERLINK("${safeUrl}","Voir l'offre")`);
      }
    }

    // Couleurs alternées (reprend la parité depuis le bas)
    for (let i = 0; i < newJobs.length; i++) {
      const rowNum = startRow + i;
      const bg = rowNum % 2 === 0 ? '#F8F9FA' : '#FFFFFF';
      sheet.getRange(rowNum, 1, 1, 11).setBackground(bg);
    }

    // Redimensionnement
    for (let c = 1; c <= 9; c++) sheet.autoResizeColumn(c);
    sheet.setColumnWidth(10, 130);
    sheet.setColumnWidth(11, 420);
  }

  // Sauvegarde des IDs vus
  saveSeenIds(seenIds);

  // Notification email
  try {
    sendNotificationEmail(newJobs);
  } catch (e) {
    Logger.log('Email non envoyé : ' + e.message);
  }

  const msg =
    `✅ ${newJobs.length} nouvelle(s) offre(s) ajoutée(s)\n` +
    `📊 Total dans le sheet : ${sheet.getLastRow() - 1} offres\n` +
    `🗺️ ${DEPARTEMENTS.length} départements | ${MOTS_CLES.length} critères\n` +
    (newJobs.length > 0 && EMAIL_NOTIFICATION
      ? `📧 Notification envoyée à ${EMAIL_NOTIFICATION}`
      : '');

  SpreadsheetApp.getActive().toast(msg, 'Recherche terminée', 15);
  if (newJobs.length > 0) {
    SpreadsheetApp.getUi().alert(msg);
  }
}

// ═══════════════════════════════════════════════════════
//  MENU PERSONNALISÉ
// ═══════════════════════════════════════════════════════
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🔍 Recherche Emploi')
    .addItem('▶ Lancer la recherche maintenant', 'searchJobs')
    .addSeparator()
    .addItem('⏰ Activer la recherche automatique (hebdo)', 'setupWeeklyTrigger')
    .addItem('📋 Créer / réinitialiser onglet Suivi', 'resetSuiviSheet')
    .addToUi();
}

// Permet de recréer l'onglet Suivi si besoin
function resetSuiviSheet() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const exist = ss.getSheetByName('Suivi Candidatures');
  if (exist) ss.deleteSheet(exist);
  getOrCreateSuiviSheet(ss);
  SpreadsheetApp.getUi().alert('✅ Onglet "Suivi Candidatures" réinitialisé.');
}
