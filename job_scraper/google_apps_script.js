/**
 * ============================================================
 * GOOGLE APPS SCRIPT — Recherche Emploi Directeur Opérations
 * À coller dans Extensions → Apps Script de votre Google Sheet
 * ============================================================
 *
 * UTILISATION :
 *  1. Ouvrir votre Google Sheet
 *  2. Extensions → Apps Script
 *  3. Coller ce code
 *  4. Sauvegarder (Ctrl+S)
 *  5. Lancer : runJobSearch() ou utiliser le menu "🍽️ Emploi"
 * ============================================================
 */

// ─── CONFIGURATION ───────────────────────────────────────────
const CONFIG = {
  WORKSHEET_NAME: "Offres Emploi",
  FRANCE_TRAVAIL_CLIENT_ID: "",     // optionnel – voir README
  FRANCE_TRAVAIL_CLIENT_SECRET: "", // optionnel
};

// Offres pré-collectées (données réelles issues de la recherche)
const PRE_COLLECTED_JOBS = [
  {
    source: "Crescendo Restauration",
    titre: "Directeur Régional",
    entreprise: "CRESCENDO RESTAURATION (Jules & John)",
    ville: "Bordeaux (33)",
    departement: "33",
    contrat: "CDI – Cadre",
    salaire: "NC",
    description: "Gestion ~10 restaurants. Management directeurs de site, développement CA, qualité produit, HACCP, RH.",
    date: "Mai 2026",
    lien: "https://www.bordeaux-emplois.com/emplois/78719614.html",
    statut: "🟢 À contacter",
    notes: "École commerce ou hôtellerie + exp. multi-sites",
  },
  {
    source: "VIDAL Associates",
    titre: "Directeur des Opérations – Restauration H/F",
    entreprise: "Client confidentiel (via VIDAL Associates)",
    ville: "Ouest France",
    departement: "72",
    contrat: "CDI",
    salaire: "Package cadre",
    description: "3 à 4 restaurants. Animation réseau, optimisation équipes, process, hygiène, sécurité alimentaire.",
    date: "2025-2026",
    lien: "https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html",
    statut: "🟢 À contacter",
    notes: "Réf VM8586D – Exp. restauration rapide/traditionnelle",
  },
  {
    source: "HelloWork / Premi Homme",
    titre: "Directeur Régional CDI",
    entreprise: "Premi Homme",
    ville: "Bretagne / Pays de la Loire",
    departement: "35/44",
    contrat: "CDI",
    salaire: "NC",
    description: "Directeur régional couvrant Bretagne et Pays de la Loire. Management multi-sites.",
    date: "2025-2026",
    lien: "https://www.hellowork.com/fr-fr/emplois/28651436.html",
    statut: "🟢 À contacter",
    notes: "Postuler directement sur HelloWork",
  },
  {
    source: "OuestJob / PROD-ACTIVE",
    titre: "Directeur des Opérations",
    entreprise: "PROD-ACTIVE",
    ville: "Vannes (56)",
    departement: "56",
    contrat: "CDI",
    salaire: "NC",
    description: "Directeur des opérations à Vannes. Secteur à confirmer.",
    date: "2025-2026",
    lien: "https://www.ouestjob.com/saint-brieuc-22000-emplois-directeur-des-operations.html",
    statut: "🟡 À vérifier",
    notes: "Vérifier disponibilité sur OuestJob",
  },
  {
    source: "Burger King France",
    titre: "Directeur Multi-Sites",
    entreprise: "Burger King France",
    ville: "Région Ouest",
    departement: "",
    contrat: "CDI",
    salaire: "NC",
    description: "3 à 5 restaurants franchisés. Développement CA, optimisation résultats, respect standards.",
    date: "2025-2026",
    lien: "https://nosoffres.burgerking.fr/",
    statut: "🟢 À contacter",
    notes: "Vérifier zones ouest sur nosoffres.burgerking.fr",
  },
  {
    source: "APEC",
    titre: "Directeur des Opérations – Activité Restauration",
    entreprise: "NC (via APEC)",
    ville: "Ouest France",
    departement: "",
    contrat: "CDI Cadre",
    salaire: "NC",
    description: "Plusieurs offres sur APEC. Compte APEC requis pour détails.",
    date: "2025-2026",
    lien: "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
    statut: "🔵 À rechercher",
    notes: "Créer alerte APEC sur ces mots-clés",
  },
  {
    source: "Michael Page HCR",
    titre: "Directeur des Opérations HCR",
    entreprise: "NC (via Michael Page)",
    ville: "France Ouest",
    departement: "",
    contrat: "CDI",
    salaire: "Selon profil",
    description: "Cabinet spécialisé HCR. Postes non affichés publiquement – approche directe.",
    date: "2025-2026",
    lien: "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations",
    statut: "🟢 À contacter",
    notes: "Appeler Michael Page HCR Nantes/Bordeaux",
  },
  {
    source: "Elior Careers",
    titre: "Directeur des Opérations – Restauration Collective",
    entreprise: "Elior",
    ville: "Bretagne",
    departement: "",
    contrat: "CDI",
    salaire: "NC",
    description: "Management multi-sites restauration collective : scolaire, entreprise, médico-social. Budget, qualité.",
    date: "2025-2026",
    lien: "https://www.elior.fr/rejoignez-nous/offres-emploi",
    statut: "🟢 À contacter",
    notes: "25+ offres en Bretagne – postuler sur elior.fr",
  },
  {
    source: "Sodexo Careers",
    titre: "Directeur des Opérations Régional",
    entreprise: "Sodexo",
    ville: "Ouest France",
    departement: "",
    contrat: "CDI",
    salaire: "NC",
    description: "P&L, management équipes, développement commercial. Segments B&I, santé, éducation.",
    date: "2025-2026",
    lien: "https://fr.sodexo.com/home/nous-rejoindre.html",
    statut: "🟢 À contacter",
    notes: "Groupe mondial – bonne progression, mobilité possible",
  },
  {
    source: "Compass Group",
    titre: "Directeur Multi-Sites / Directeur de District",
    entreprise: "Compass Group France (Eurest/Mediarest)",
    ville: "Ouest France",
    departement: "",
    contrat: "CDI",
    salaire: "NC",
    description: "Portefeuille sites clients. Restauration entreprises, santé, enseignement.",
    date: "2025-2026",
    lien: "https://www.compass-group.fr/fr/nous-rejoindre",
    statut: "🟢 À contacter",
    notes: "N°1 mondial restauration collective – postuler compass-group.fr",
  },
  {
    source: "LinkedIn",
    titre: "Directeur des Opérations (1000+ offres)",
    entreprise: "Plusieurs entreprises",
    ville: "Bretagne / Pays de la Loire / Nouvelle-Aquitaine",
    departement: "",
    contrat: "CDI",
    salaire: "NC",
    description: "LinkedIn : 1000+ offres directeur des opérations. Filtrer Bretagne + Pays Loire + Nouvelle-Aquitaine.",
    date: "2025-2026",
    lien: "https://fr.linkedin.com/jobs/directeur-des-operations-emplois",
    statut: "🔵 À rechercher",
    notes: "Activer alertes LinkedIn – contacter recruteurs HCR",
  },
];

// ─── COLONNES ─────────────────────────────────────────────────
const COLUMNS = [
  "Source", "Titre", "Entreprise", "Ville", "Département",
  "Type de contrat", "Salaire", "Description",
  "Date de publication", "Lien", "Statut", "Notes"
];

// ─── COULEURS STATUT ──────────────────────────────────────────
const STATUS_COLORS = {
  "🟢 À contacter": "#D9EAD3",
  "🟡 À vérifier":  "#FFF2CC",
  "🔵 À rechercher": "#CFE2F3",
  "🟠 Postulé":     "#FCE5CD",
  "🔴 Refusé":      "#F4CCCC",
  "💚 Entretien":   "#B6D7A8",
};

// ─── MENU PERSONNALISÉ ────────────────────────────────────────
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🍽️ Emploi")
    .addItem("▶ Lancer la recherche", "runJobSearch")
    .addItem("🔄 Mettre à jour les couleurs", "updateColors")
    .addItem("➕ Ajouter une offre manuellement", "addManualJob")
    .addItem("📊 Stats & Résumé", "showStats")
    .addSeparator()
    .addItem("🗑️ Réinitialiser le sheet", "resetSheet")
    .addToUi();
}

// ─── FONCTION PRINCIPALE ──────────────────────────────────────
function runJobSearch() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.alert(
    "🔍 Lancer la recherche",
    "Cela va peupler le sheet avec les offres trouvées.\n\nContinuer ?",
    ui.ButtonSet.YES_NO
  );
  if (result !== ui.Button.YES) return;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.WORKSHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.WORKSHEET_NAME);
  }

  // Setup
  setupSheet(sheet);

  // Charger offres pré-collectées
  let allJobs = [...PRE_COLLECTED_JOBS];

  // France Travail API si configuré
  if (CONFIG.FRANCE_TRAVAIL_CLIENT_ID) {
    try {
      const ftJobs = fetchFranceTravailJobs();
      allJobs = allJobs.concat(ftJobs);
    } catch (e) {
      Logger.log("France Travail error: " + e);
    }
  }

  // Écrire les offres
  writeJobs(sheet, allJobs);

  // Stats
  const statsMsg = `✅ Recherche terminée !\n\n${allJobs.length} offres chargées dans l'onglet "${CONFIG.WORKSHEET_NAME}"\n\n💡 Conseils :\n- Changez le Statut selon vos actions\n- Ajoutez vos notes personnelles\n- Triez par ville ou entreprise`;
  ui.alert("Résultats", statsMsg, ui.ButtonSet.OK);
}

// ─── SETUP SHEET ─────────────────────────────────────────────
function setupSheet(sheet) {
  sheet.clear();

  // En-tête
  sheet.appendRow(COLUMNS);

  // Mise en forme en-tête
  const headerRange = sheet.getRange(1, 1, 1, COLUMNS.length);
  headerRange.setBackground("#1A5276");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 30);

  // Figer la première ligne
  sheet.setFrozenRows(1);

  // Largeurs colonnes
  const widths = [110, 250, 200, 150, 90, 130, 120, 350, 110, 300, 130, 200];
  widths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  // Activer le filtre
  sheet.getDataRange().createFilter();
}

// ─── ÉCRIRE LES OFFRES ────────────────────────────────────────
function writeJobs(sheet, jobs) {
  const rows = jobs.map(job => [
    job.source || "",
    job.titre || "",
    job.entreprise || "",
    job.ville || "",
    job.departement || "",
    job.contrat || "",
    job.salaire || "",
    job.description || "",
    job.date || "",
    job.lien || "",
    job.statut || "🟢 À contacter",
    job.notes || "",
  ]);

  if (rows.length > 0) {
    sheet.getRange(2, 1, rows.length, COLUMNS.length).setValues(rows);

    // Mettre les liens en hyperliens
    rows.forEach((row, i) => {
      const lien = row[9];
      if (lien && lien.startsWith("http")) {
        const cell = sheet.getRange(i + 2, 10);
        cell.setFormula(`=HYPERLINK("${lien}","Voir l'offre")`);
        cell.setFontColor("#1155CC");
      }
    });

    // Couleurs par statut
    updateColors(sheet);
  }
}

// ─── METTRE À JOUR LES COULEURS ──────────────────────────────
function updateColors(sheetArg) {
  const sheet = sheetArg || SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.WORKSHEET_NAME);
  if (!sheet) return;

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const statusCol = COLUMNS.indexOf("Statut") + 1; // 11
  const statusValues = sheet.getRange(2, statusCol, lastRow - 1, 1).getValues();

  statusValues.forEach((row, i) => {
    const statut = row[0];
    const color = STATUS_COLORS[statut] || "#FFFFFF";
    sheet.getRange(i + 2, 1, 1, COLUMNS.length).setBackground(color);
  });

  SpreadsheetApp.getActiveSpreadsheet().toast("✅ Couleurs mises à jour !", "Statuts", 3);
}

// ─── AJOUTER UNE OFFRE MANUELLEMENT ──────────────────────────
function addManualJob() {
  const ui = SpreadsheetApp.getUi();
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.WORKSHEET_NAME);
  if (!sheet) {
    ui.alert("Onglet introuvable. Lancez d'abord la recherche.");
    return;
  }

  const titreR = ui.prompt("Nouvelle offre (1/4)", "Titre du poste :", ui.ButtonSet.OK_CANCEL);
  if (titreR.getSelectedButton() !== ui.Button.OK) return;

  const entrepriseR = ui.prompt("Nouvelle offre (2/4)", "Entreprise :", ui.ButtonSet.OK_CANCEL);
  if (entrepriseR.getSelectedButton() !== ui.Button.OK) return;

  const villeR = ui.prompt("Nouvelle offre (3/4)", "Ville :", ui.ButtonSet.OK_CANCEL);
  if (villeR.getSelectedButton() !== ui.Button.OK) return;

  const lienR = ui.prompt("Nouvelle offre (4/4)", "Lien URL :", ui.ButtonSet.OK_CANCEL);
  if (lienR.getSelectedButton() !== ui.Button.OK) return;

  const newRow = [
    "Manuel",
    titreR.getResponseText(),
    entrepriseR.getResponseText(),
    villeR.getResponseText(),
    "",
    "CDI",
    "",
    "",
    new Date().toLocaleDateString("fr-FR"),
    lienR.getResponseText(),
    "🟢 À contacter",
    "",
  ];

  sheet.appendRow(newRow);
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow, 1, 1, COLUMNS.length).setBackground("#D9EAD3");

  ui.alert("✅ Offre ajoutée à la ligne " + lastRow);
}

// ─── STATISTIQUES ─────────────────────────────────────────────
function showStats() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.WORKSHEET_NAME);
  if (!sheet) return;

  const data = sheet.getDataRange().getValues();
  if (data.length < 2) {
    SpreadsheetApp.getUi().alert("Aucune donnée.");
    return;
  }

  const statusIdx = COLUMNS.indexOf("Statut");
  const villeIdx  = COLUMNS.indexOf("Ville");
  const stats = {};
  const villes = {};

  for (let i = 1; i < data.length; i++) {
    const statut = data[i][statusIdx] || "Inconnu";
    const ville  = data[i][villeIdx] || "?";
    stats[statut] = (stats[statut] || 0) + 1;
    const dept = ville.split("(")[0].trim().split(" ")[0];
    villes[dept] = (villes[dept] || 0) + 1;
  }

  let msg = `📊 STATISTIQUES (${data.length - 1} offres)\n\n`;
  msg += "PAR STATUT :\n";
  Object.entries(stats).forEach(([k, v]) => msg += `  ${k} : ${v}\n`);
  msg += "\nPAR ZONE :\n";
  Object.entries(villes).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => msg += `  ${k} : ${v}\n`);

  SpreadsheetApp.getUi().alert("Statistiques", msg, SpreadsheetApp.getUi().ButtonSet.OK);
}

// ─── RÉINITIALISER ───────────────────────────────────────────
function resetSheet() {
  const ui = SpreadsheetApp.getUi();
  const result = ui.alert(
    "⚠️ Réinitialiser",
    "Supprimer TOUTES les données ? Cette action est irréversible.",
    ui.ButtonSet.YES_NO
  );
  if (result === ui.Button.YES) {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CONFIG.WORKSHEET_NAME);
    if (sheet) {
      sheet.clear();
      setupSheet(sheet);
      ui.alert("✅ Sheet réinitialisé.");
    }
  }
}

// ─── FRANCE TRAVAIL API (optionnel) ──────────────────────────
function fetchFranceTravailJobs() {
  // Obtenir le token
  const tokenUrl = "https://entreprise.francetravail.fr/connexion/oauth2/access_token?realm=/partenaire";
  const tokenPayload = [
    "grant_type=client_credentials",
    "client_id=" + CONFIG.FRANCE_TRAVAIL_CLIENT_ID,
    "client_secret=" + CONFIG.FRANCE_TRAVAIL_CLIENT_SECRET,
    "scope=api_offresdemploiv2 o2dsoffre"
  ].join("&");

  const tokenResp = UrlFetchApp.fetch(tokenUrl, {
    method: "post",
    contentType: "application/x-www-form-urlencoded",
    payload: tokenPayload,
    muteHttpExceptions: true,
  });

  if (tokenResp.getResponseCode() !== 200) {
    Logger.log("Token error: " + tokenResp.getContentText());
    return [];
  }

  const token = JSON.parse(tokenResp.getContentText()).access_token;
  const jobs = [];
  const depts = ["29", "22", "56", "35", "44", "85", "17", "33"];
  const keywords = [
    "directeur operations restauration",
    "directeur multi-sites restauration",
    "directeur regional restauration",
  ];

  for (const kw of keywords) {
    for (const dept of depts) {
      try {
        const url = `https://api.francetravail.io/partenaire/offresdemploi/v2/offres/search?motsCles=${encodeURIComponent(kw)}&departement=${dept}&typeContrat=CDI&range=0-49`;
        const resp = UrlFetchApp.fetch(url, {
          headers: { "Authorization": "Bearer " + token, "Accept": "application/json" },
          muteHttpExceptions: true,
        });

        if (resp.getResponseCode() === 200 || resp.getResponseCode() === 206) {
          const data = JSON.parse(resp.getContentText());
          (data.resultats || []).forEach(o => {
            jobs.push({
              source: "France Travail",
              titre: o.intitule || "",
              entreprise: (o.entreprise || {}).nom || "NC",
              ville: (o.lieuTravail || {}).libelle || "",
              departement: dept,
              contrat: o.typeContratLibelle || "CDI",
              salaire: (o.salaire || {}).libelle || "",
              description: (o.description || "").substring(0, 250).replace(/\n/g, " "),
              date: (o.dateCreation || "").substring(0, 10),
              lien: `https://candidat.francetravail.fr/offres/recherche/detail/${o.id}`,
              statut: "🟢 À contacter",
              notes: "",
            });
          });
        }
        Utilities.sleep(300);
      } catch (e) {
        Logger.log(`FT error dept ${dept}: ${e}`);
      }
    }
  }

  return jobs;
}
