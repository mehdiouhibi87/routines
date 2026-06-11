/**
 * GOOGLE APPS SCRIPT - Import offres d'emploi
 * =============================================
 * 1. Ouvrir un nouveau Google Sheet
 * 2. Extensions → Apps Script
 * 3. Coller ce code → Enregistrer → Lancer importOffres()
 * 4. Autoriser l'accès quand demandé
 *
 * Ce script crée l'onglet "Offres d'emploi" avec toutes les données + onglet "Résumé".
 * Mis à jour : 11 juin 2026
 */

const OFFRES = [
  ["Directeur Opérations - Nantes (H/F)", "Confidentiel", "Nantes (44)", "Pays de la Loire", "France Travail", "55 000 – 70 000 € brut/an + variable", "Juin 2026", "Hôtellerie-Restauration / Services", "Directeur des Opérations statut cadre à Nantes. 55-70K€ brut + bonus + véhicule de fonction + intéressement + TR. CDI 35h.", "https://candidat.francetravail.fr/offres/recherche/detail/205CPVJ", "À contacter", ""],
  ["Directeur Multi-Sites H/F – Hôtellerie", "Confidentiel (via Talentuall)", "Nantes – Zone Aéroportuaire (44)", "Pays de la Loire", "Talentuall (cabinet spécialisé HRT)", "Selon profil (estimé 50-70K€)", "2026", "Hôtellerie", "Pilotage de deux hôtels près de l'aéroport Nantes Atlantique : 4★ (piscine, restaurant, bar, fitness) + 3★. Management multi-sites, garant rentabilité et qualité.", "https://talentuall.fr/offres/directeur-multi-sites-h-f-hotellerie-nantes-zone-aeroportuaire/", "À contacter", ""],
  ["Directeur Régional (H/F) – Restauration", "Crescendo Restauration (Jules & John)", "Bordeaux (33)", "Nouvelle-Aquitaine", "bordeaux-emplois.com / Crescendo", "48 000 – 60 000 € fixe + variable 30 000 € + véhicule", "5 mai 2026", "Restauration (chaîne)", "Responsable d'une région d'environ 10 restaurants Crescendo (Jules & John). Management directeurs de restaurants, P&L, RH, gestion technique. CDI cadre.", "https://www.bordeaux-emplois.com/emplois/78719614.html", "À contacter", "Poste idéal profil multi-sites. Package très attractif."],
  ["Directeur Adjoint Opérationnel – Pôle Restauration (H/F)", "Les Maisons de Bricourt (Hugo & Marine Roellinger)", "Cancale (35)", "Bretagne", "France Travail / Site entreprise", "Non mentionné", "2026", "Restauration gastronomique / Hôtellerie haut de gamme", "Chef d'orchestre du pôle restauration des Maisons de Bricourt (Le Coquillage ★ Michelin, Le Bistrot de Cancale, 4 hôtels). Pilotage multi-sites F&B, optimisation opérationnelle.", "https://www.maisons-de-bricourt.com/fr/page/recrutement-maisons-de-bricourt", "À contacter", "Groupe haut de gamme très reconnu en Bretagne."],
  ["Directeur Opérations Restauration – Réf. 354-SC", "Confidentiel (via cabinet Leaderia)", "Grand Ouest (base Nantes)", "Pays de la Loire", "Leaderia (cabinet recrutement cadres)", "Non communiqué (offre confidentielle)", "2026", "Restauration", "Offre confidentielle de Directeur des Opérations Restauration chez Leaderia, cabinet spécialisé agri-food/HRT basé à Nantes. Contacter directement le cabinet.", "https://leaderia.com/offres-emploi/job/354-SC/directeur-des-operations-restauration-75", "À contacter", "Cabinet Leaderia – 12 av. Carnot, Nantes"],
  ["Directeur / Directrice en Hôtellerie-Restauration (H/F)", "AR Collection Hotels", "Bretagne (35 ou 56)", "Bretagne", "France Travail", "Non mentionné", "2026", "Hôtellerie-Restauration haut de gamme", "Direction d'établissement hôtelier + restauration d'exception en Bretagne. Pilotage opérationnel quotidien, management pluridisciplinaire, développement du CA.", "https://candidat.francetravail.fr/offres/recherche/detail/195YZFL", "À contacter", ""],
  ["Directeur / Directrice en Hôtellerie-Restauration (H/F)", "Confidentiel", "Bretagne", "Bretagne", "France Travail", "Non mentionné", "2026", "Hôtellerie-Restauration", "Pilotage opérationnel hôtel+restaurant, management équipes pluridisciplinaires, satisfaction client, gestion admin/financière. Anglais requis.", "https://candidat.francetravail.fr/offres/recherche/detail/197RPJV", "À contacter", ""],
  ["Directeur / Directrice en Hôtellerie-Restauration (H/F)", "Confidentiel", "Bretagne", "Bretagne", "France Travail", "Non mentionné", "2026", "Hôtellerie-Restauration", "Direction établissement hôtelier avec restauration en Bretagne. Expérience confirmée, leadership, sens client, maîtrise outils informatiques.", "https://candidat.francetravail.fr/offres/recherche/detail/195CFNB", "À contacter", ""],
  ["Directeur d'Exploitation Hôtel-Resort (H/F)", "Confidentiel (via Tourisme-Espaces)", "Bretagne / Pays de la Loire (à confirmer)", "Ouest France", "Tourisme-Espaces.com", "35 000 – 50 000 € brut/an", "13 juin 2026", "Hôtellerie-Tourisme", "Directeur d'exploitation rattaché au DG de zone, membre du CODIR. Supervision hébergement, restauration, relation client, loisirs et maintenance. CDI.", "https://www.tourisme-espaces.com/emplois-stage/8341.directeur-exploitation-hotel-resort-f.html", "À contacter", ""],
  ["Directeur des Opérations / Exploitation (H/F) – Restauration", "Groupe de restauration en développement", "À confirmer (groupe en expansion)", "France", "L'Hôtellerie-Restauration", "Non mentionné", "16 mai 2026", "Restauration haut de gamme", "Groupe restauration (2 restaurants + 1 bar haut de gamme) en développement 2026-2027. Directeur des Opérations pour structurer l'exploitation multi-sites dans une phase d'expansion.", "https://www.lhotellerie-restauration.fr/emplois/direction", "À contacter", "Vérifier localisation exacte sur le site."],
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

const COL_WIDTHS = [260, 210, 160, 150, 160, 180, 110, 160, 360, 50, 130, 200];

const STATUT_OPTIONS = ["À contacter", "Candidature envoyée", "En attente de réponse", "Entretien planifié", "Entretien passé", "Refusé", "Intéressant – à relancer"];

function importOffres() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ── Onglet principal ──────────────────────────────────────────────
  let sheet = ss.getSheetByName("Offres d'emploi");
  if (sheet) {
    sheet.clear();
    sheet.clearConditionalFormatRules();
  } else {
    sheet = ss.insertSheet("Offres d'emploi");
  }

  // En-têtes
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setBackground("#1A5276");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  sheet.setRowHeight(1, 30);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(1);

  // Largeurs de colonnes
  COL_WIDTHS.forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  // Données
  const dataRange = sheet.getRange(2, 1, OFFRES.length, HEADERS.length);
  dataRange.setValues(OFFRES);
  dataRange.setFontSize(9);
  dataRange.setVerticalAlignment("top");
  dataRange.setWrap(true);

  // Alternance de couleurs lignes
  OFFRES.forEach((_, i) => {
    sheet.getRange(i + 2, 1, 1, HEADERS.length)
      .setBackground(i % 2 === 0 ? "#FDFEFE" : "#EBF5FB");
  });

  // Colonne URL → hyperlien court
  const urlCol = HEADERS.indexOf("URL") + 1;
  OFFRES.forEach((offre, i) => {
    const url = offre[urlCol - 1];
    if (url && url.startsWith("http")) {
      const cell = sheet.getRange(i + 2, urlCol);
      cell.setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
      cell.setFontColor("#1155CC");
      cell.setFontWeight("bold");
    }
  });

  // Dropdown Statut avec couleurs conditionnelles
  const statutCol = HEADERS.indexOf("Statut") + 1;
  const statutRange = sheet.getRange(2, statutCol, OFFRES.length, 1);
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUT_OPTIONS, true)
    .build();
  statutRange.setDataValidation(rule);

  const cfRules = [];
  const colors = {
    "À contacter":               { bg: "#D6EAF8", fg: "#1A5276" },
    "Candidature envoyée":       { bg: "#D5F5E3", fg: "#145A32" },
    "En attente de réponse":     { bg: "#FDEBD0", fg: "#784212" },
    "Entretien planifié":        { bg: "#D0ECE7", fg: "#0E6251" },
    "Entretien passé":           { bg: "#E8DAEF", fg: "#4A235A" },
    "Refusé":                    { bg: "#FADBD8", fg: "#922B21" },
    "Intéressant – à relancer":  { bg: "#FDFFD6", fg: "#7D6608" },
  };
  Object.entries(colors).forEach(([val, c]) => {
    cfRules.push(
      SpreadsheetApp.newConditionalFormatRule()
        .whenTextEqualTo(val)
        .setBackground(c.bg)
        .setFontColor(c.fg)
        .setRanges([statutRange])
        .build()
    );
  });
  sheet.setConditionalFormatRules(cfRules);

  // Filtre automatique
  sheet.getRange(1, 1, OFFRES.length + 1, HEADERS.length).createFilter();

  // ── Onglet Résumé ─────────────────────────────────────────────────
  let sumSheet = ss.getSheetByName("Résumé");
  if (sumSheet) sumSheet.clear();
  else sumSheet = ss.insertSheet("Résumé", 0);

  const titre = sumSheet.getRange("B2");
  titre.setValue("Recherche d'emploi — Directeur des Opérations / Multi-sites");
  titre.setFontSize(16).setFontWeight("bold").setFontColor("#1A5276");

  const infos = [
    ["Profil cible :", "Directeur des Opérations | Directeur Multi-sites"],
    ["Secteur :", "Restauration (priorité) + Hôtellerie, Services multi-sites"],
    ["Zone géographique :", "Brest → Bordeaux (Bretagne, Pays de la Loire, Nouvelle-Aquitaine)"],
    ["Mise à jour :", "11 juin 2026"],
    ["", ""],
    ["Nombre d'offres total :", `=COUNTA('Offres d'emploi'!A:A)-1`],
    ["À contacter :", `=COUNTIF('Offres d'emploi'!K:K,"À contacter")`],
    ["Candidatures envoyées :", `=COUNTIF('Offres d'emploi'!K:K,"Candidature envoyée")`],
    ["Entretiens planifiés :", `=COUNTIF('Offres d'emploi'!K:K,"Entretien planifié")`],
  ];

  infos.forEach((row, i) => {
    const labelCell = sumSheet.getRange(i + 4, 2);
    const valCell   = sumSheet.getRange(i + 4, 3);
    labelCell.setValue(row[0]).setFontWeight("bold");
    if (row[1] && row[1].startsWith("=")) {
      valCell.setFormula(row[1]);
    } else {
      valCell.setValue(row[1]);
    }
  });

  sumSheet.setColumnWidth(1, 30);
  sumSheet.setColumnWidth(2, 220);
  sumSheet.setColumnWidth(3, 400);

  // Plateformes à surveiller
  const platRow = 15;
  sumSheet.getRange(platRow, 2).setValue("Plateformes à surveiller régulièrement")
    .setFontWeight("bold").setFontSize(12).setFontColor("#1A5276");

  const plateformes = [
    ["France Travail", "https://candidat.francetravail.fr/offres/emploi/directeur-d-hotel/s24m11"],
    ["L'Hôtellerie-Restauration (Direction)", "https://www.lhotellerie-restauration.fr/emplois/direction"],
    ["L'Hôtellerie-Restauration (Bretagne)", "https://www.lhotellerie-restauration.fr/emploi/Bretagne"],
    ["L'Hôtellerie-Restauration (Pays de la Loire)", "https://www.lhotellerie-restauration.fr/emploi/pays-de-la-loire"],
    ["L'Hôtellerie-Restauration (Nouvelle-Aquitaine)", "https://www.lhotellerie-restauration.fr/emploi/nouvelle-aquitaine"],
    ["Indeed – Directeur des Opérations Nantes", "https://fr.indeed.com/Nantes-(44)-Emplois-Directeur-Des-Op%C3%A9rations"],
    ["APEC – Directeur des Opérations Restauration", "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration"],
    ["Hellowork – Directeur restauration Bretagne", "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html"],
    ["Michael Page – Directeur HRT", "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme"],
    ["Talentuall (cabinet spécialisé HRT)", "https://talentuall.fr/offres-emplois-candidats/"],
    ["Leaderia (cabinet Grand Ouest)", "https://www.leaderia.com"],
  ];

  plateformes.forEach((p, i) => {
    sumSheet.getRange(platRow + 1 + i, 2).setFormula(`=HYPERLINK("${p[1]}","${p[0]}")`).setFontColor("#1155CC");
  });

  // Activer l'onglet Offres
  ss.setActiveSheet(sheet);

  SpreadsheetApp.getUi().alert(
    `✅ Import terminé !\n\n${OFFRES.length} offres chargées dans l'onglet "Offres d'emploi".\n\nConsultez l'onglet "Résumé" pour les liens utiles et le tableau de bord.`
  );
}
