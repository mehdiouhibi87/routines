/**
 * ================================================================
 * GOOGLE APPS SCRIPT — Import offres emploi dans Google Sheets
 * ================================================================
 *
 * COMMENT UTILISER CE SCRIPT :
 *
 * 1. Ouvrez votre Google Sheet
 * 2. Cliquez sur "Extensions" → "Apps Script"
 * 3. Copiez-collez tout ce fichier dans l'éditeur
 * 4. Cliquez sur "Exécuter" → sélectionnez "importerOffresEmploi"
 * 5. Autorisez les permissions demandées
 * 6. Retournez dans votre Sheet → les offres sont importées !
 *
 * FONCTIONS DISPONIBLES :
 *   - importerOffresEmploi()  : importe les offres connues + lance les recherches
 *   - nettoyerSheet()         : efface tout et repart de zéro
 *   - formatSheet()           : applique le formatage professionnel
 *   - creerMenuPersonnalise() : ajoute un menu "Emploi" dans votre Sheet
 *
 * ================================================================
 */

// ── Configuration ──────────────────────────────────────────────────────────────
const CONFIG = {
  SHEET_NAME     : "Offres Emploi",
  FEUILLE_LIENS  : "Sources & Liens",
};

// Colonnes du tableau
const COLONNES = [
  "Titre du Poste",
  "Entreprise",
  "Ville",
  "Région",
  "Type Contrat",
  "Salaire Indicatif",
  "Description",
  "URL de l'offre",
  "Source",
  "Date Publication",
  "Pertinence",
  "Statut",
  "Notes / Actions",
];

// ── Données — Offres identifiées ───────────────────────────────────────────────
const OFFRES_CONNUES = [
  {
    titre      : "Directeur des Opérations Restauration (H/F)",
    entreprise : "Confidentiel (via Talentup / Cabinet RH)",
    ville      : "Ouest France",
    region     : "Bretagne / Pays de la Loire",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Management multi-sites, pilotage P&L, développement réseau. Profil directeur avec expérience en restauration rapide ou traditionnelle. Forte composante développement.",
    url        : "https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html",
    source     : "Talentup",
    date       : "2025-2026",
    pertinence : "⭐⭐⭐ TOP",
    statut     : "À contacter",
    notes      : "Profil exact ! Vérifier disponibilité offre.",
  },
  {
    titre      : "Directeur Régional H/F — Zone Bretagne / Pays de Loire / Normandie",
    entreprise : "Groupe Restauration (confidentiel via APEC)",
    ville      : "Rennes",
    region     : "Bretagne",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Pilotage zone multi-sites, animation équipes opérationnelles, développement commercial. Base Rennes, déplacements régionaux. Fort potentiel.",
    url        : "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=Directeur+r%C3%A9gional+Nord-Ouest",
    source     : "APEC",
    date       : "2026",
    pertinence : "⭐⭐⭐ TOP",
    statut     : "À contacter",
    notes      : "Zone parfaite. Postuler en priorité.",
  },
  {
    titre      : "Directeur des Opérations Restauration — Développement 2026-2027",
    entreprise : "Groupe Restauration Parisien (expansion nationale)",
    ville      : "Paris / Déplacements Ouest France",
    region     : "National",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Groupe en fort développement, nombreuses ouvertures prévues 2026-2027. Pilotage opérationnel réseau. Forte composante développement et expansion géographique.",
    url        : "https://leaderia.com/offres-emploi/job/354-SC/directeur-des-operations-restauration-75",
    source     : "LeaderIA",
    date       : "2026",
    pertinence : "⭐⭐⭐ TOP",
    statut     : "À contacter",
    notes      : "Forte capacité de développement valorisable. Bien mentionner expertise multi-ouvertures.",
  },
  {
    titre      : "Directeur Multi-Établissements Hôtellerie-Restauration",
    entreprise : "PVG Hôtel Group",
    ville      : "Aquitaine",
    region     : "Nouvelle-Aquitaine",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Groupe multi-sites : hôtels, chalets, restaurants, résidences de tourisme, bowling, casino, cuisine centrale. Direction opérationnelle complète. Transversal idéal.",
    url        : "https://www.lhotellerie-restauration.fr/emplois/direction",
    source     : "L'Hôtellerie-Restauration",
    date       : "2025-2026",
    pertinence : "⭐⭐⭐ TOP",
    statut     : "À contacter",
    notes      : "Groupe multi-activités = transposition des compétences facilitée.",
  },
  {
    titre      : "Directeur Régional Elior (H/F)",
    entreprise : "Elior Group",
    ville      : "Bretagne / Pays de la Loire",
    region     : "Bretagne",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Elior, leader restauration collective France. Directeur régional couvrant Bretagne et Pays de la Loire. Gestion multi-sites, management équipes, suivi P&L.",
    url        : "https://eliorgroup.gestmax.fr/search",
    source     : "Elior Group / Jobijoba",
    date       : "2026",
    pertinence : "⭐⭐⭐ TOP",
    statut     : "À postuler sur site Elior",
    notes      : "Elior recrute régulièrement. Consulter eliorgroup.gestmax.fr directement.",
  },
  {
    titre      : "Responsable Régional Sodexo (H/F)",
    entreprise : "Sodexo",
    ville      : "Bordeaux",
    region     : "Nouvelle-Aquitaine",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Sodexo, leader services sur site (restauration collective, facility). Responsable régional Nouvelle-Aquitaine. Management opérationnel multi-sites.",
    url        : "https://fr.indeed.com/q-responsable-regional-sodexo-emplois.html",
    source     : "Indeed / Sodexo",
    date       : "2026",
    pertinence : "⭐⭐",
    statut     : "À contacter",
    notes      : "Transposable. Sodexo valorise les profils restauration commerciale.",
  },
  {
    titre      : "Directeur Régional Sud-Ouest (Circuit CHR / On Trade)",
    entreprise : "Groupe Agro-Alimentaire / Boissons",
    ville      : "Bordeaux",
    region     : "Nouvelle-Aquitaine",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Couvrant Pays de la Loire, Nouvelle-Aquitaine, Occitanie, PACA. Base domicile, préférence Bordeaux. Clients CHR et restauration. Développement commercial.",
    url        : "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+REGIONAL+Sud+Ouest",
    source     : "APEC",
    date       : "2025",
    pertinence : "⭐⭐",
    statut     : "À contacter",
    notes      : "Transposable. Expérience CHR valorisable.",
  },
  {
    titre      : "Directeur / Directrice d'Hôtel-Restaurant 4★",
    entreprise : "Hôtel-Restaurant indépendant",
    ville      : "Bordeaux",
    region     : "Nouvelle-Aquitaine",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Direction complète d'un hôtel-restaurant 4 étoiles à Bordeaux. Gestion opérationnelle, management équipes, relation clientèle haute gamme.",
    url        : "https://www.les-offres-emplois.fr/emploi-directeur-des-operations,gironde.html",
    source     : "Les-Offres-Emplois (Gironde)",
    date       : "2025",
    pertinence : "⭐⭐",
    statut     : "À contacter",
    notes      : "Poste mono-site mais évolutif selon taille groupe.",
  },
  {
    titre      : "Directeur de la Restauration (H/F) — Restauration Collective",
    entreprise : "Confidentiel (Restauration Collective)",
    ville      : "À préciser (nationale)",
    region     : "National",
    contrat    : "CDI",
    salaire    : "NC",
    description: "Cabinet Michael Page. Référence JN-012025-6633671. Poste de direction restauration collective de haut niveau.",
    url        : "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme",
    source     : "Michael Page",
    date       : "2025",
    pertinence : "⭐⭐",
    statut     : "À contacter",
    notes      : "Contacter Michael Page directement pour offres ouest France.",
  },
];

// Sites à surveiller régulièrement (liens de recherche directs)
const SITES_SURVEILLANCE = [
  { nom: "APEC — Directeur Opérations Restauration",    url: "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+OPERATIONNEL+RESTAURATION" },
  { nom: "APEC — Directeur Multi-sites",                url: "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=directeur+multi-sites" },
  { nom: "APEC — Directeur Régional Nord-Ouest",        url: "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=Directeur+r%C3%A9gional+Nord-Ouest" },
  { nom: "Indeed — Directeur Opérationnel Restaurants", url: "https://fr.indeed.com/Emplois-Directeur-Operationnel-Restaurants" },
  { nom: "Indeed — Directeur Restauration Bretagne",    url: "https://fr.indeed.com/q-directeur-de-restauration-collective-l-bretagne-emplois.html" },
  { nom: "Indeed — Directeur Restauration Loire-Atlantique", url: "https://fr.indeed.com/q-directeur-de-restaurant-l-loire-atlantique-emplois.html" },
  { nom: "Indeed — Directeur Restaurant Aquitaine",     url: "https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant" },
  { nom: "Hellowork — Directeur Ops Rennes",            url: "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-ville_rennes-35000.html" },
  { nom: "Hellowork — Directeur Restaurant Bretagne",   url: "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html" },
  { nom: "Hellowork — Responsable Restauration Bretagne", url: "https://www.hellowork.com/fr-fr/emploi/metier_responsable-restauration-region_bretagne.html" },
  { nom: "Hellowork — 250+ Directeur des Opérations FR", url: "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html" },
  { nom: "Michael Page — Directeur Ops Hotellerie",     url: "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme" },
  { nom: "Michael Page — Direction Restaurant",         url: "https://www.michaelpage.fr/jobs/direction-de-restaurant" },
  { nom: "L'Hôtellerie-Restauration — Emplois Direction", url: "https://www.lhotellerie-restauration.fr/emplois/direction" },
  { nom: "L'Hôtellerie-Restauration — Emplois Bretagne", url: "https://www.lhotellerie-restauration.fr/emploi/bretagne" },
  { nom: "L'Hôtellerie-Restauration — Directeur Régional", url: "https://www.lhotellerie-restauration.fr/emploi-directeur-regional" },
  { nom: "L'Hôtellerie-Restauration — Nouvelle-Aquitaine", url: "https://www.lhotellerie-restauration.fr/emploi/nouvelle-aquitaine" },
  { nom: "L'Hôtellerie-Restauration — Pays de la Loire", url: "https://www.lhotellerie-restauration.fr/emploi/pays-de-la-loire" },
  { nom: "Elior Group — Offres Emploi",                 url: "https://eliorgroup.gestmax.fr/search" },
  { nom: "France Travail — Directeur Restaurant",       url: "https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10" },
  { nom: "Cadremploi — Directeur Opérations",           url: "https://www.cadremploi.fr/emploi/liste_offres.html?kw=directeur+des+operations+restauration" },
  { nom: "LinkedIn — Responsable Restauration",         url: "https://fr.linkedin.com/jobs/responsable-restauration-emplois" },
  { nom: "Welcome to the Jungle — Directeur Opérations", url: "https://www.welcometothejungle.com/fr/jobs?query=directeur+operations+restauration" },
  { nom: "Talentup — Offres Bretagne",                  url: "https://talentup.com/Offre-Emploi/Recherche/Localisation-en-Bretagne/emploi.html" },
  { nom: "Talentup — Offres Aquitaine Cadres dirigeants", url: "https://talentup.com/Offre-Emploi/Recherche/Talent-Cadres-dirigeants/Localisation-en-Aquitaine/emploi.html" },
  { nom: "LeaderIA — Directeur Opérations Restauration", url: "https://leaderia.com/offres-emploi/job/354-SC/directeur-des-operations-restauration-75" },
];

// ── Fonction principale ────────────────────────────────────────────────────────
function importerOffresEmploi() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Créer / récupérer l'onglet principal
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  } else {
    sheet.clear();
  }

  // Écriture de l'en-tête
  sheet.getRange(1, 1, 1, COLONNES.length).setValues([COLONNES]);

  // Données
  const rows = OFFRES_CONNUES.map(o => [
    o.titre,
    o.entreprise,
    o.ville,
    o.region,
    o.contrat,
    o.salaire,
    o.description,
    o.url,
    o.source,
    o.date,
    o.pertinence,
    o.statut,
    o.notes || "",
  ]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, COLONNES.length).setValues(rows);
  }

  // Formatage
  formatSheet(sheet);

  // Créer l'onglet des sources
  creerFeuilleSources(ss);

  // Créer le menu
  creerMenuPersonnalise();

  SpreadsheetApp.getUi().alert(
    `✅ Import terminé !\n\n${OFFRES_CONNUES.length} offres importées dans l'onglet "${CONFIG.SHEET_NAME}".\n\nOnglet "${CONFIG.FEUILLE_LIENS}" créé avec les 25 sites à surveiller.\n\nConsultez chaque lien directement pour trouver les offres actualisées.`
  );
}


// ── Formatage du sheet ─────────────────────────────────────────────────────────
function formatSheet(sheet) {
  const lastRow = Math.max(sheet.getLastRow(), 2);
  const lastCol = COLONNES.length;

  // En-tête : fond bleu foncé, texte blanc, gras
  const headerRange = sheet.getRange(1, 1, 1, lastCol);
  headerRange.setBackground("#1a4d7a");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setFrozenRows(1);

  // Hauteur en-tête
  sheet.setRowHeight(1, 35);

  // Bandes alternées sur les données
  if (lastRow > 1) {
    const dataRange = sheet.getRange(2, 1, lastRow - 1, lastCol);
    dataRange.setFontSize(9);
    dataRange.setVerticalAlignment("top");
    dataRange.setWrap(true);

    // Alternance de couleurs
    for (let r = 2; r <= lastRow; r++) {
      const rowBg = (r % 2 === 0) ? "#eaf2ff" : "#ffffff";
      sheet.getRange(r, 1, 1, lastCol).setBackground(rowBg);
    }
  }

  // Couleurs pertinence colonne K (index 11)
  if (lastRow > 1) {
    for (let r = 2; r <= lastRow; r++) {
      const cell = sheet.getRange(r, 11);
      const val  = cell.getValue();
      if (val && val.includes("TOP")) {
        cell.setBackground("#28a745").setFontColor("#ffffff").setFontWeight("bold");
      } else if (val && val.includes("⭐⭐")) {
        cell.setBackground("#ffc107").setFontColor("#333333");
      }
    }
  }

  // Statut colonne L (index 12) — pastilles couleur
  if (lastRow > 1) {
    for (let r = 2; r <= lastRow; r++) {
      const cell = sheet.getRange(r, 12);
      const val  = cell.getValue();
      if (val && val.toLowerCase().includes("postuler")) {
        cell.setBackground("#dc3545").setFontColor("#ffffff");
      } else if (val && val.toLowerCase().includes("contacter")) {
        cell.setBackground("#fd7e14").setFontColor("#ffffff");
      } else if (val && val.toLowerCase().includes("envoyé")) {
        cell.setBackground("#17a2b8").setFontColor("#ffffff");
      } else if (val && val.toLowerCase().includes("relance")) {
        cell.setBackground("#6f42c1").setFontColor("#ffffff");
      }
    }
  }

  // Largeurs de colonnes
  const widths = [260, 200, 120, 160, 80, 130, 350, 280, 130, 100, 80, 120, 250];
  widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  // Bordures
  sheet.getRange(1, 1, lastRow, lastCol)
    .setBorder(true, true, true, true, true, true, "#cccccc", SpreadsheetApp.BorderStyle.SOLID);

  // Titre du document
  sheet.getRange(1, 1).setValue("📋 " + COLONNES[0]);

  // URL en lien cliquable (colonne 8)
  if (lastRow > 1) {
    for (let r = 2; r <= lastRow; r++) {
      const urlCell = sheet.getRange(r, 8);
      const url     = urlCell.getValue();
      if (url && url.startsWith("http")) {
        urlCell.setFormula(`=HYPERLINK("${url}", "🔗 Voir l'offre")`);
        urlCell.setFontColor("#0066cc");
      }
    }
  }
}


// ── Feuille Sources / Liens de recherche ──────────────────────────────────────
function creerFeuilleSources(ss) {
  let sheet = ss.getSheetByName(CONFIG.FEUILLE_LIENS);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.FEUILLE_LIENS);
  } else {
    sheet.clear();
  }

  // En-tête
  sheet.getRange(1, 1).setValue("🔗 Sites à consulter régulièrement — Directeur des Opérations / Multi-sites");
  sheet.getRange(1, 1, 1, 3).merge();
  sheet.getRange(1, 1).setBackground("#1a4d7a").setFontColor("#ffffff").setFontWeight("bold").setFontSize(12);
  sheet.setRowHeight(1, 40);

  sheet.getRange(2, 1, 1, 3).setValues([["Site / Recherche", "Lien Direct", "Fréquence conseillée"]]);
  sheet.getRange(2, 1, 1, 3).setBackground("#2d6a4f").setFontColor("#ffffff").setFontWeight("bold");

  const rows = SITES_SURVEILLANCE.map(s => [
    s.nom,
    s.url,
    "2× / semaine",
  ]);

  if (rows.length > 0) {
    sheet.getRange(3, 1, rows.length, 3).setValues(rows);

    // Liens cliquables
    for (let r = 3; r < 3 + rows.length; r++) {
      const urlCell = sheet.getRange(r, 2);
      const url     = urlCell.getValue();
      urlCell.setFormula(`=HYPERLINK("${url}", "🔗 Ouvrir")`);
      urlCell.setFontColor("#0066cc");
    }

    // Alternance
    for (let r = 3; r < 3 + rows.length; r++) {
      const bg = (r % 2 === 0) ? "#e8f5e9" : "#ffffff";
      sheet.getRange(r, 1, 1, 3).setBackground(bg);
    }
  }

  sheet.setColumnWidth(1, 380);
  sheet.setColumnWidth(2, 160);
  sheet.setColumnWidth(3, 150);
  sheet.setFrozenRows(2);

  // Note importante
  const noteRow = rows.length + 4;
  sheet.getRange(noteRow, 1).setValue("💡 CONSEIL : Créer une alerte email sur chaque site avec les mots-clés :");
  sheet.getRange(noteRow + 1, 1).setValue('"directeur des opérations" OR "directeur multi-sites" OR "directeur régional" restauration Bretagne Loire Bordeaux');
  sheet.getRange(noteRow, 1, 2, 3).merge();
  sheet.getRange(noteRow, 1).setFontStyle("italic").setFontColor("#555555");
}


// ── Nettoyage ─────────────────────────────────────────────────────────────────
function nettoyerSheet() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (sheet) sheet.clear();
  SpreadsheetApp.getUi().alert("✅ Feuille nettoyée !");
}


// ── Ajouter une offre manuellement ────────────────────────────────────────────
function ajouterOffre() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME) || ss.getActiveSheet();
  const ui    = SpreadsheetApp.getUi();

  const titre     = ui.prompt("Titre du poste :").getResponseText();
  const entreprise = ui.prompt("Entreprise :").getResponseText();
  const ville     = ui.prompt("Ville :").getResponseText();
  const url       = ui.prompt("URL de l'offre :").getResponseText();

  const nextRow   = sheet.getLastRow() + 1;
  const today     = Utilities.formatDate(new Date(), "Europe/Paris", "yyyy-MM-dd");

  sheet.getRange(nextRow, 1, 1, COLONNES.length).setValues([[
    titre, entreprise, ville, "", "CDI", "NC", "", url, "Manuel", today, "⭐⭐", "À contacter", ""
  ]]);

  ui.alert(`✅ Offre "${titre}" ajoutée à la ligne ${nextRow} !`);
}


// ── Menu personnalisé ─────────────────────────────────────────────────────────
function creerMenuPersonnalise() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu("🔍 Recherche Emploi")
    .addItem("📥 Importer les offres", "importerOffresEmploi")
    .addItem("➕ Ajouter une offre manuellement", "ajouterOffre")
    .addSeparator()
    .addItem("🎨 Reformater le tableau", "reappliquerFormat")
    .addItem("🗑️ Nettoyer la feuille", "nettoyerSheet")
    .addToUi();
}

function reappliquerFormat() {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME) || ss.getActiveSheet();
  formatSheet(sheet);
  SpreadsheetApp.getUi().alert("✅ Formatage appliqué !");
}

// ── Trigger au démarrage ──────────────────────────────────────────────────────
function onOpen() {
  creerMenuPersonnalise();
}
