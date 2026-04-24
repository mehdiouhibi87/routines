/**
 * TRACKER OFFRES EMPLOI – Directeur des Opérations / Multi-sites
 * Zone : Brest → Bordeaux (façade atlantique)
 *
 * INSTALLATION :
 * 1. Ouvrez un nouveau Google Sheets
 * 2. Extensions → Apps Script
 * 3. Collez ce code, remplacez YOUR_GOOGLE_CSE_ID et YOUR_API_KEY
 * 4. Cliquez sur "Exécuter" → initialiserFeuille() d'abord
 * 5. Pour les alertes auto : Déclencheurs → ajouterDeclencheurHebdo()
 *
 * OBTENIR LES CLÉS GRATUITES (100 recherches/jour) :
 * - API Key : https://console.cloud.google.com → Créer projet → Activer "Custom Search API"
 * - CSE ID  : https://programmablesearchengine.google.com → Créer moteur → tout le web
 */

// ─── CONFIGURATION ──────────────────────────────────────────────────────────
const CONFIG = {
  API_KEY: "YOUR_GOOGLE_API_KEY",        // Remplacez par votre clé Google API
  CSE_ID:  "YOUR_GOOGLE_CSE_ID",         // Remplacez par votre CSE ID
  SHEET_NAME: "Offres Emploi",
  MAX_RESULTS_PER_QUERY: 10,
};

// Requêtes de recherche ciblées (modifiables)
const SEARCH_QUERIES = [
  '"directeur des opérations" restauration CDI Bretagne Nantes Bordeaux',
  '"directeur d\'exploitation" restauration multi-sites Bretagne "Pays de la Loire" CDI',
  '"directeur multi-sites" restauration CDI Brest Rennes Nantes La Rochelle Bordeaux',
  '"directeur régional" restauration CDI Bretagne Nantes Bordeaux recrutement',
  '"directeur de zone" restauration rapide CDI Bretagne "Pays de la Loire" Nouvelle-Aquitaine',
  'recrutement "directeur opérations" hôtellerie restauration Bretagne Nantes CDI 2026',
  'offre emploi "directeur exploitation" restauration CDI Bordeaux Gironde Nouvelle-Aquitaine',
  '"responsable multi-sites" restauration CDI Bretagne Nantes Rennes Brest',
  'site:apec.fr directeur opérations restauration Bretagne Nantes Bordeaux',
  'site:linkedin.com directeur opérations restauration CDI Nantes Bordeaux Rennes',
  'site:hellowork.com directeur opérations restauration Bretagne "Pays de la Loire"',
  'site:macarons-recrutement.com directeur exploitation restauration Bretagne Loire Gironde',
];

// ─── FONCTIONS PRINCIPALES ──────────────────────────────────────────────────

function initialiserFeuille() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  // En-têtes
  const headers = [
    "📋 Titre du Poste",
    "🏢 Entreprise / Cabinet",
    "📍 Ville",
    "🗺️ Région",
    "📄 Contrat",
    "💰 Salaire estimé",
    "⭐ Pertinence",
    "📅 Date trouvé",
    "🔗 URL",
    "📝 Description",
    "✅ Statut",
    "💬 Notes perso"
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // Mise en forme de l'en-tête
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1a73e8");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  sheet.setFrozenRows(1);

  // Largeurs de colonnes
  sheet.setColumnWidth(1, 280);  // Titre
  sheet.setColumnWidth(2, 200);  // Entreprise
  sheet.setColumnWidth(3, 130);  // Ville
  sheet.setColumnWidth(4, 150);  // Région
  sheet.setColumnWidth(5, 80);   // Contrat
  sheet.setColumnWidth(6, 130);  // Salaire
  sheet.setColumnWidth(7, 90);   // Pertinence
  sheet.setColumnWidth(8, 100);  // Date
  sheet.setColumnWidth(9, 350);  // URL
  sheet.setColumnWidth(10, 400); // Description
  sheet.setColumnWidth(11, 120); // Statut
  sheet.setColumnWidth(12, 200); // Notes

  // Dropdown pour colonne Statut
  const statutRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["🆕 À examiner", "📨 Candidature envoyée", "📞 Entretien planifié", "✅ Retenu", "❌ Non pertinent", "⏳ En attente"])
    .build();
  sheet.getRange(2, 11, 500, 1).setDataValidation(statutRule);

  // Dropdown pour colonne Pertinence
  const pertRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["⭐⭐⭐ Excellent", "⭐⭐ Bon", "⭐ Possible", "❌ Non pertinent"])
    .build();
  sheet.getRange(2, 7, 500, 1).setDataValidation(pertRule);

  SpreadsheetApp.getUi().alert("✅ Feuille initialisée ! Lancez maintenant rechercherOffres()");
}

function rechercherOffres() {
  if (CONFIG.API_KEY === "YOUR_GOOGLE_API_KEY") {
    SpreadsheetApp.getUi().alert(
      "⚠️ CONFIGURATION REQUISE\n\n" +
      "Remplacez YOUR_GOOGLE_API_KEY et YOUR_GOOGLE_CSE_ID dans le code.\n\n" +
      "1. API Key : console.cloud.google.com\n" +
      "2. CSE ID  : programmablesearchengine.google.com\n\n" +
      "Les deux sont GRATUITS (100 recherches/jour)."
    );
    return;
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME) || ss.insertSheet(CONFIG.SHEET_NAME);

  // Récupérer les URLs déjà présentes pour éviter les doublons
  const existingUrls = getExistingUrls(sheet);

  let newCount = 0;

  for (const query of SEARCH_QUERIES) {
    try {
      const results = searchGoogle(query);

      for (const item of results) {
        if (existingUrls.has(item.link)) continue; // Doublon

        const row = buildRow(item, query);
        const lastRow = Math.max(sheet.getLastRow(), 1) + 1;
        sheet.getRange(lastRow, 1, 1, row.length).setValues([row]);

        // Couleur alternée
        if (lastRow % 2 === 0) {
          sheet.getRange(lastRow, 1, 1, row.length).setBackground("#f8f9fa");
        }

        existingUrls.add(item.link);
        newCount++;
        Utilities.sleep(200); // Évite le rate limiting
      }

      Utilities.sleep(1000); // Entre chaque requête

    } catch (e) {
      Logger.log(`Erreur pour la requête "${query}": ${e.message}`);
    }
  }

  // Ajouter aussi les offres manuelles trouvées
  ajouterOffresManuellesInitiales(sheet, existingUrls);

  sheet.autoResizeColumns(1, 12);

  SpreadsheetApp.getUi().alert(`✅ Recherche terminée ! ${newCount} nouvelles offres ajoutées.`);
}

function searchGoogle(query) {
  const url = `https://www.googleapis.com/customsearch/v1?key=${CONFIG.API_KEY}&cx=${CONFIG.CSE_ID}&q=${encodeURIComponent(query)}&num=${CONFIG.MAX_RESULTS_PER_QUERY}&gl=fr&lr=lang_fr`;

  const response = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const data = JSON.parse(response.getContentText());

  return data.items || [];
}

function buildRow(item, query) {
  const title = item.title || "";
  const url = item.link || "";
  const snippet = item.snippet || "";

  // Détection intelligente de la ville
  const ville = detecterVille(title + " " + snippet);
  const region = detecterRegion(ville);
  const contrat = detecterContrat(title + " " + snippet);
  const salaire = detecterSalaire(snippet);
  const pertinence = evaluerPertinence(title, snippet);
  const entreprise = detecterEntreprise(title, snippet, url);

  return [
    title,
    entreprise,
    ville,
    region,
    contrat,
    salaire,
    pertinence,
    new Date().toLocaleDateString("fr-FR"),
    url,
    snippet.substring(0, 500),
    "🆕 À examiner",
    ""  // Notes perso
  ];
}

function detecterVille(text) {
  const villes = {
    "Brest": "Brest (29)", "Quimper": "Quimper (29)", "Lorient": "Lorient (56)",
    "Vannes": "Vannes (56)", "Rennes": "Rennes (35)", "Saint-Malo": "Saint-Malo (35)",
    "Saint-Brieuc": "Saint-Brieuc (22)", "Nantes": "Nantes (44)", "Saint-Nazaire": "Saint-Nazaire (44)",
    "La Roche-sur-Yon": "La Roche-sur-Yon (85)", "La Rochelle": "La Rochelle (17)",
    "Niort": "Niort (79)", "Poitiers": "Poitiers (86)", "Bordeaux": "Bordeaux (33)",
    "Gironde": "Gironde (33)", "Pays Basque": "Pays Basque (64)", "Bayonne": "Bayonne (64)",
    "Angers": "Angers (49)", "Le Mans": "Le Mans (72)", "Tours": "Tours (37)",
    "Bretagne": "Bretagne (région)", "Loire": "Loire (région)",
  };

  for (const [key, val] of Object.entries(villes)) {
    if (text.includes(key)) return val;
  }
  return "Zone Brest-Bordeaux";
}

function detecterRegion(ville) {
  if (["Brest", "Quimper", "Lorient", "Vannes", "Rennes", "Saint-Malo", "Saint-Brieuc", "Bretagne"].some(v => ville.includes(v))) return "Bretagne";
  if (["Nantes", "Saint-Nazaire", "La Roche-sur-Yon", "Angers", "Le Mans"].some(v => ville.includes(v))) return "Pays de la Loire";
  if (["La Rochelle", "Niort", "Poitiers", "Bordeaux", "Gironde", "Bayonne", "Pays Basque"].some(v => ville.includes(v))) return "Nouvelle-Aquitaine";
  return "Façade Atlantique";
}

function detecterContrat(text) {
  const t = text.toLowerCase();
  if (t.includes("cdi")) return "CDI";
  if (t.includes("cdd")) return "CDD";
  if (t.includes("intérim") || t.includes("interim")) return "Intérim";
  if (t.includes("freelance") || t.includes("indépendant")) return "Freelance";
  return "À préciser";
}

function detecterSalaire(text) {
  const patterns = [
    /(\d{2,3}\s?000\s?€?\s?-?\s?\d{0,3}\s?000\s?€)/i,
    /(\d{2,3}k\s?-?\s?\d{0,3}k)/i,
    /(\d{1,3}\s?000\s?à\s?\d{1,3}\s?000\s?€)/i,
    /([3-9]\d{3})\s?€\s?(?:brut|\/mois)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[0].trim();
  }
  return "Non précisé";
}

function evaluerPertinence(title, snippet) {
  const text = (title + " " + snippet).toLowerCase();
  let score = 0;

  // Mots-clés très pertinents
  const top = ["directeur des opérations", "directeur d'exploitation", "directeur multi-sites", "directeur de zone", "directeur régional"];
  const mid = ["restauration", "hôtellerie", "food service", "multi-sites", "management", "cdi"];
  const geo = ["bretagne", "brest", "rennes", "nantes", "la rochelle", "bordeaux", "gironde", "loire", "atlantique"];

  for (const kw of top) if (text.includes(kw)) score += 3;
  for (const kw of mid) if (text.includes(kw)) score += 1;
  for (const kw of geo) if (text.includes(kw)) score += 1;

  if (score >= 6) return "⭐⭐⭐ Excellent";
  if (score >= 3) return "⭐⭐ Bon";
  if (score >= 1) return "⭐ Possible";
  return "❌ Non pertinent";
}

function detecterEntreprise(title, snippet, url) {
  if (url.includes("macarons-recrutement")) return "Macarons Recrutement";
  if (url.includes("michaelpage")) return "Michael Page";
  if (url.includes("apec")) return "APEC";
  if (url.includes("linkedin")) return "LinkedIn Jobs";
  if (url.includes("francetravail") || url.includes("pole-emploi")) return "France Travail";
  if (url.includes("hellowork") || url.includes("ouestjob")) return "HelloWork";
  if (url.includes("indeed")) return "Indeed";
  if (url.includes("cadremploi")) return "Cadremploi";
  if (url.includes("hays")) return "Hays";
  if (url.includes("randstad")) return "Randstad";

  // Extraction depuis le titre (ex: "Directeur – Enseigne XYZ | LinkedIn")
  const match = title.match(/[–\-|]\s*([^|–\-]+)$/);
  if (match) return match[1].trim();

  return "À identifier";
}

function getExistingUrls(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return new Set();
  const urls = sheet.getRange(2, 9, lastRow - 1, 1).getValues().flat();
  return new Set(urls.filter(u => u !== ""));
}

// ─── OFFRES MANUELLES (issues de la recherche initiale) ────────────────────

function ajouterOffresManuellesInitiales(sheet, existingUrls) {
  const offresInitiales = [
    [
      "Directeur d'Exploitation – Restaurant Étoilé & Multi-Activités",
      "Macarons Recrutement (confidentiel)",
      "Bretagne (29)",
      "Bretagne",
      "CDI",
      "Package attractif + bonus",
      "⭐⭐⭐ Excellent",
      "24/04/2026",
      "https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/",
      "Pilotage opérationnel global : restaurant gastronomique, bistrot, hébergement, salon de thé, boulangerie. Structuration modèle excellence, management équipes, KPIs, budgets.",
      "🆕 À examiner",
      "Projet ambitieux – fort levier développement – CIBLE PRIORITAIRE"
    ],
    [
      "Directeur d'Exploitation – Le Moulin de Rosmadec",
      "Moulin de Rosmadec (Macarons Recrutement)",
      "Pont-Aven (29)",
      "Bretagne",
      "CDI",
      "Non précisé",
      "⭐⭐⭐ Excellent",
      "24/04/2026",
      "https://www.macarons-recrutement.com/directeur-dexploitation-moulin-de-rosmadec-en-bretagne/",
      "Management complet : restaurant étoilé, bistrot, hébergement, salon de thé, boulangerie, activités complémentaires. Recrutement équipes, standards Michelin, business plan, KPIs.",
      "🆕 À examiner",
      "Contact : Alexandre de Roany – contact@macarons-recrutement.com"
    ],
    [
      "Directeur de Restaurant – Hôtel 5* Élégant",
      "Hôtel 5* confidentiel (Gironde)",
      "Gironde (33)",
      "Nouvelle-Aquitaine",
      "CDD saisonnier",
      "4 000 € – 5 000 € brut/mois + logement",
      "⭐⭐ Bon",
      "24/04/2026",
      "https://www.macarons-recrutement.com/directeur-de-restaurant-elegant-etablissement-5-en-gironde/",
      "Direction restaurant gastronomique et terrasse 100 couverts, 7j/7 midi et soir. Management équipes. Standing 5 étoiles, art de vivre.",
      "🆕 À examiner",
      "CDD mars–oct 2026. Réf. AR2610 – contact@macarons-recrutement.com"
    ],
    [
      "Directeur d'Exploitation – Hôtel 4* Bord de Mer",
      "Hôtel 4* Atlantique ~200 salariés (Macarons Recrutement)",
      "Côte Atlantique (44 ou 85)",
      "Pays de la Loire",
      "CDI",
      "Fixe + bonus performance",
      "⭐⭐⭐ Excellent",
      "24/04/2026",
      "https://www.macarons-recrutement.com/directeur-dexploitation-hotel-4-bord-de-mer-pays-de-la-loire/",
      "Pilotage global : hébergement, restauration, spa, événements. RevPAR, TO, rentabilité. Management managers de département. Intégration IA & innovations.",
      "🆕 À examiner",
      "Prise de poste septembre 2026 – contact@macarons-recrutement.com"
    ],
    [
      "Directeur de Restaurant – Hôtel 5* & Table Étoilée Michelin",
      "Hôtel 5* confidentiel (Macarons Recrutement)",
      "Pays Basque (64)",
      "Nouvelle-Aquitaine",
      "CDI",
      "Non précisé",
      "⭐⭐ Bon",
      "24/04/2026",
      "https://www.macarons-recrutement.com/directeur-de-restaurant-hotel-5-et-table-etoilee-michelin-pays-basque/",
      "Direction restaurant étoilé Michelin au sein d'hôtel 5*. Standards gastronomiques. Management salle.",
      "🆕 À examiner",
      "Pays Basque – légèrement hors zone mais proche Bordeaux"
    ],
    [
      "Directeur des Opérations (H/F) – Transposable",
      "Promoteur immobilier leader",
      "Nantes (44)",
      "Pays de la Loire",
      "CDI",
      "55 000 € – 70 000 € + bonus + véhicule",
      "⭐ Possible",
      "24/04/2026",
      "https://candidat.francetravail.fr/offres/recherche/detail/205CPVJ",
      "Définir & déployer stratégie opérationnelle. Management 2-4 responsables. Suivi qualité/délais/coûts. Secteur immobilier – compétences transposables.",
      "🆕 À examiner",
      "France Travail réf. 205CPVJ – HORS restauration mais bon salaire"
    ],
  ];

  for (const row of offresInitiales) {
    if (!existingUrls.has(row[8])) {
      const lastRow = Math.max(sheet.getLastRow(), 1) + 1;
      sheet.getRange(lastRow, 1, 1, row.length).setValues([row]);
      if (lastRow % 2 === 0) {
        sheet.getRange(lastRow, 1, 1, row.length).setBackground("#f8f9fa");
      }
      existingUrls.add(row[8]);
    }
  }
}

// ─── MENU PERSONNALISÉ ──────────────────────────────────────────────────────

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🔍 Recherche Emploi")
    .addItem("1️⃣  Initialiser la feuille", "initialiserFeuille")
    .addItem("2️⃣  Lancer la recherche d'offres", "rechercherOffres")
    .addSeparator()
    .addItem("🗑️  Supprimer les non pertinents", "supprimerNonPertinents")
    .addItem("📊 Rapport de synthèse", "afficherRapport")
    .addSeparator()
    .addItem("⏰ Activer alertes hebdomadaires", "ajouterDeclencheurHebdo")
    .addToUi();
}

function ajouterDeclencheurHebdo() {
  // Supprime les déclencheurs existants du même type
  ScriptApp.getProjectTriggers().forEach(t => {
    if (t.getHandlerFunction() === "rechercherOffres") ScriptApp.deleteTrigger(t);
  });

  ScriptApp.newTrigger("rechercherOffres")
    .timeBased()
    .everyWeeks(1)
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(8)
    .create();

  SpreadsheetApp.getUi().alert("✅ Recherche automatique activée : chaque lundi à 8h !");
}

function supprimerNonPertinents() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  const lastRow = sheet.getLastRow();

  for (let i = lastRow; i >= 2; i--) {
    const statut = sheet.getRange(i, 11).getValue();
    if (statut === "❌ Non pertinent") {
      sheet.deleteRow(i);
    }
  }
  SpreadsheetApp.getUi().alert("✅ Offres non pertinentes supprimées.");
}

function afficherRapport() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.SHEET_NAME);
  const lastRow = sheet.getLastRow();
  const data = sheet.getRange(2, 1, lastRow - 1, 12).getValues();

  const stats = { total: 0, excellent: 0, bon: 0, examine: 0, envoye: 0, entretien: 0 };
  const parRegion = {};

  for (const row of data) {
    if (!row[0]) continue;
    stats.total++;
    if (row[6].includes("Excellent")) stats.excellent++;
    if (row[6].includes("Bon")) stats.bon++;
    if (row[10].includes("examiner")) stats.examine++;
    if (row[10].includes("envoyée")) stats.envoye++;
    if (row[10].includes("Entretien")) stats.entretien++;
    const region = row[3] || "Inconnue";
    parRegion[region] = (parRegion[region] || 0) + 1;
  }

  let regionStr = Object.entries(parRegion).map(([r, n]) => `  • ${r} : ${n}`).join("\n");

  SpreadsheetApp.getUi().alert(
    `📊 RAPPORT DE RECHERCHE\n\n` +
    `Total offres : ${stats.total}\n` +
    `⭐⭐⭐ Excellent : ${stats.excellent}\n` +
    `⭐⭐ Bon : ${stats.bon}\n\n` +
    `✅ À examiner : ${stats.examine}\n` +
    `📨 Candidatures envoyées : ${stats.envoye}\n` +
    `📞 Entretiens planifiés : ${stats.entretien}\n\n` +
    `PAR RÉGION :\n${regionStr}`
  );
}
