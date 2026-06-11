/**
 * GOOGLE APPS SCRIPT - Import offres d'emploi
 * =============================================
 * 1. Ouvrir un nouveau Google Sheet
 * 2. Extensions → Apps Script
 * 3. Coller ce code → Enregistrer → Lancer importOffres()
 * 4. Autoriser l'accès quand demandé
 *
 * Ce script crée l'onglet "Offres d'emploi" avec toutes les données.
 */

const OFFRES = [
  // Les données seront injectées ici automatiquement par le script Python
  // ou vous pouvez les coller manuellement au format :
  // ["Intitulé", "Entreprise", "Ville", "Région", "Source", "Salaire", "Date", "Secteur", "Description", "URL", "Statut", "Notes"],
];

const HEADERS = [
  "Intitulé du poste",
  "Entreprise",
  "Ville / Département",
  "Région",
  "Source",
  "Salaire",
  "Date de publication",
  "Secteur",
  "Description courte",
  "URL",
  "Statut",
  "Notes",
];

const COL_WIDTHS = [250, 200, 150, 150, 120, 120, 120, 150, 350, 300, 120, 200];

function importOffres() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName("Offres d'emploi");
  if (sheet) {
    sheet.clear();
  } else {
    sheet = ss.insertSheet("Offres d'emploi");
  }

  // En-têtes
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setBackground("#2E6DA4");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setHorizontalAlignment("center");

  // Figer la première ligne
  sheet.setFrozenRows(1);

  // Largeurs de colonnes
  COL_WIDTHS.forEach((width, i) => sheet.setColumnWidth(i + 1, width));

  // Données
  if (OFFRES.length > 0) {
    const dataRange = sheet.getRange(2, 1, OFFRES.length, HEADERS.length);
    dataRange.setValues(OFFRES);

    // Alternance de couleurs
    OFFRES.forEach((_, i) => {
      const row = sheet.getRange(i + 2, 1, 1, HEADERS.length);
      row.setBackground(i % 2 === 0 ? "#FFFFFF" : "#F0F4F8");
    });

    // Colonne URL cliquable
    const urlColIndex = HEADERS.indexOf("URL") + 1;
    OFFRES.forEach((offre, i) => {
      const url = offre[urlColIndex - 1];
      if (url && url.startsWith("http")) {
        const cell = sheet.getRange(i + 2, urlColIndex);
        cell.setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
        cell.setFontColor("#1155CC");
      }
    });

    // Validation dropdown colonne Statut
    const statutColIndex = HEADERS.indexOf("Statut") + 1;
    const statutRange = sheet.getRange(2, statutColIndex, OFFRES.length, 1);
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(["À contacter", "Candidature envoyée", "En attente", "Entretien planifié", "Refusé", "Intéressant"], true)
      .build();
    statutRange.setDataValidation(rule);
  }

  // Filtre automatique
  sheet.getRange(1, 1, Math.max(OFFRES.length + 1, 2), HEADERS.length).createFilter();

  // Résumé en haut
  const summarySheet = ss.getSheetByName("Résumé") || ss.insertSheet("Résumé");
  summarySheet.clear();
  summarySheet.getRange("A1").setValue("Recherche d'emploi - Directeur des Opérations");
  summarySheet.getRange("A1").setFontWeight("bold").setFontSize(14);
  summarySheet.getRange("A3").setValue("Zone géographique :");
  summarySheet.getRange("B3").setValue("Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)");
  summarySheet.getRange("A4").setValue("Profil recherché :");
  summarySheet.getRange("B4").setValue("Directeur des Opérations / Directeur Multi-sites - Restauration & secteurs connexes");
  summarySheet.getRange("A5").setValue("Date de mise à jour :");
  summarySheet.getRange("B5").setValue(new Date().toLocaleDateString("fr-FR"));
  summarySheet.getRange("A7").setValue("Nombre d'offres :");
  summarySheet.getRange("B7").setFormula(`=COUNTA('Offres d\\'emploi'!A:A)-1`);

  SpreadsheetApp.getUi().alert(`Import terminé ! ${OFFRES.length} offres importées.`);
}
