/**
 * Script Google Apps Script - Recherche emploi Directeur des Opérations Restauration
 *
 * INSTRUCTIONS D'UTILISATION :
 * 1. Ouvrez Google Sheets sur drive.google.com et créez un nouveau classeur
 * 2. Cliquez sur "Extensions" > "Apps Script"
 * 3. Collez tout ce code dans l'éditeur (remplacez le code existant)
 * 4. Cliquez sur "Exécuter" (icône ▶) avec la fonction "creerFeuilleSuiviEmploi"
 * 5. Autorisez l'accès quand demandé
 * 6. Revenez dans votre Google Sheets — la feuille est remplie !
 */

function creerFeuilleSuiviEmploi() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Supprimer l'onglet existant si nécessaire et en créer un nouveau
  let sheet = ss.getSheetByName("Offres Emploi");
  if (sheet) ss.deleteSheet(sheet);
  sheet = ss.insertSheet("Offres Emploi");

  // ── En-têtes ──────────────────────────────────────────────────────────────
  const headers = [
    "N°", "Titre du poste", "Entreprise", "Ville", "Dpt", "Région",
    "Contrat", "Salaire", "Type de resto", "Périmètre",
    "Description courte", "URL de l'annonce", "Source", "Réf.", "Date publi.",
    "Statut", "Notes"
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // Style en-tête
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1a73e8")
             .setFontColor("#ffffff")
             .setFontWeight("bold")
             .setFontSize(11)
             .setHorizontalAlignment("center")
             .setVerticalAlignment("middle")
             .setWrap(true);
  sheet.setRowHeight(1, 40);

  // ── Données ───────────────────────────────────────────────────────────────
  const data = [
    [1,"Directeur des Opérations (H/F)","Confidentiel","Nantes","44","Pays de la Loire","CDI","50 000 – 70 000 €/an","Restauration (à confirmer)","Multi-sites","Poste de direction des opérations - 37h/sem. Supervision opérations, management équipe, pilotage performance.","https://candidat.francetravail.fr/offres/recherche/detail/207QPMF","France Travail","207QPMF","2026","À postuler",""],
    [2,"Directeur Opérations (H/F)","Confidentiel","Nantes","44","Pays de la Loire","CDI","55 000 – 70 000 €/an","Non précisé","Multi-sites","Directeur des opérations - 35h/sem. Définition et déploiement de la stratégie opérationnelle.","https://candidat.francetravail.fr/offres/recherche/detail/205CPVJ","France Travail","205CPVJ","2026","À vérifier","Vérifier si secteur restauration ou immobilier"],
    [3,"Directeur de Restaurant (H/F)","POPEYES","Nantes","44","Pays de la Loire","CDI","Non précisé","Restauration rapide","Mono/Multi-sites","Management opérationnel complet. 2-3 ans exp. en direction fast-food ou retail. Franchise en fort développement.","https://www.hellowork.com/fr-fr/emplois/75929129.html","Hellowork","75929129","2026","À postuler","Franchise POPEYES en pleine expansion en France"],
    [4,"Directeur de Restaurant (H/F)","Del Arte (Groupe Le Duff)","Rennes","35","Bretagne","CDI","Non précisé","Restauration à thème (italien)","Mono-site","Gestion complète restaurant Del Arte. Groupe Le Duff = leader national (Brioche Dorée + Del Arte + William's).","https://www.jobijoba.com/fr/emploi/Del+Arte","Jobijoba","","Mars 2026","À postuler","Groupe basé à Rennes - connaître la culture Le Duff"],
    [5,"Directeur de Restaurant (H/F)","Restoria","Nantes","44","Pays de la Loire","CDI","Non précisé","Restauration collective","Mono-site","Direction d'un restaurant en restauration collective. Profil manager confirmé.","https://espace-emploi.agefiph.fr/candidat/offres/offre-d-emploi-directeur-de-restaurant-h-f-nantes-pays-de-la-loire-hotellerie-restauration-tourisme-loisirs-cdi-19689428","Agefiph","","2026","À postuler",""],
    [6,"Directeur Général Adjoint (H/F)","Flunch","Bordeaux","33","Nouvelle-Aquitaine","CDI","Non précisé","Restauration libre-service","Mono-site","DGA - gestion opérationnelle du restaurant. CA élevé, grande équipe. Management commercial + RH + financier.","https://www.bordeaux-emplois.com/emplois/76393919.html","Bordeaux-Emplois","76393919","2026","À postuler","Tremplin vers direction multi-sites chez Flunch"],
    [7,"Directeur de Restaurant (H/F)","Flunch","France (national)","","","CDI","Non précisé","Restauration libre-service","Mono-site","Responsable d'un centre de profit Flunch. Dev CA, management équipe, satisfaction client, excellence opé.","https://www.hellowork.com/fr-fr/emplois/22479116.html","Hellowork","22479116","2026","À postuler","Préciser localisation cible lors de la candidature"],
    [8,"Directeur de Restaurant (H/F)","Burger King","Pessac (Bordeaux)","33","Nouvelle-Aquitaine","CDI","Non précisé","Restauration rapide","Mono-site","Direction d'un restaurant BK à Pessac. Gestion P&L, management équipe, standards Burger King.","https://emploi.burgerking.fr/","Burger King Carrières","","Avril 2026","À postuler","Progression possible vers directeur de zone BK"],
    [9,"Directeur Régional / Sud-Ouest (H/F)","Confidentiel (cabinet)","Sud-Ouest","","Nouvelle-Aquitaine","CDI","Non précisé","Restauration","Multi-sites","Directeur régional restaurant Sud-Ouest - via cabinet sur APEC. Pilotage de plusieurs établissements sur la région.","https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+REGIONAL+Sud+Ouest","APEC","","2026","À postuler","Entreprise anonyme - contact via APEC"],
    [10,"Directeur des Opérations Restauration (H/F)","Confidentiel (cabinet)","Ouest France","","Ouest France","CDI","Non précisé","Restauration","Multi-sites","Dir. des opérations réseau de restauration - responsable qualité de service + ventes sur l'ensemble du réseau.","https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration","APEC","","2026","À postuler",""],
    [11,"Chef de Secteur (H/F)","Compass Group France","Bretagne","","Bretagne","CDI","Non précisé","Restauration collective","Multi-sites","Management de plusieurs sites de restauration collective. Compass Group = n°1 mondial de la restauration d'entreprise.","https://www.compass-group.fr/offre/5121-chef-de-secteur-hf/","Compass Group","5121","2026","À postuler","Multi-sites = correspond exactement au profil"],
    [12,"Directeur de Restaurant (H/F)","KFC","Saint-Herblain (Nantes)","44","Pays de la Loire","CDI","Non précisé","Restauration rapide","Mono-site","Direction complète d'un restaurant KFC en agglomération nantaise.","https://kfcrecrute.postule.fr/","KFC Recrute","","2026","À postuler","Mobilité interne vers directeur de zone possible"],
    [13,"Directeur de Restaurant (H/F)","McDonald's","Nantes","44","Pays de la Loire","CDI","Non précisé","Restauration rapide","Mono-site","Direction d'un restaurant McDonald's à Nantes. Gestion P&L, management équipe, standards McDonald's.","https://www.mcdonalds.fr/recrutement","McDonald's Carrières","","Déc. 2025 - 2026","À postuler",""],
    [14,"Directeur de Restaurant (H/F)","Groupe Le Duff","Bretagne / Pays de la Loire","","Bretagne / Pays de la Loire","CDI","Non précisé","Restauration à thème","Mono-site","Groupe Le Duff (Rennes) recrute régulièrement des directeurs en Bretagne et Pays de la Loire.","https://recrutement.groupeleduff.com/","Groupe Le Duff","","Mars 2026","À postuler","Candidature spontanée multi-villes recommandée"],
    [15,"Directeur des Opérations (H/F)","Convivio","Bretagne & Aquitaine","","Bretagne / Nouvelle-Aquitaine","CDI","Non précisé","Restauration collective","Multi-sites","Groupe familial ~4 000 salariés. Recrutement actif en Bretagne et Aquitaine. Direction multi-sites.","https://www.convivio.fr/emploi-restauration-collective/offres-emploi","Convivio","","Mai 2026","À postuler","Acteur régional fort en restauration collective"],
    [16,"Directeur des Opérations (H/F)","Michael Page (mission)","Bretagne / Loire / Bordeaux","","Ouest France","CDI","Non précisé","Restauration / Hôtellerie","Multi-sites","Michael Page recrute des directeurs des opérations pour ses clients en région Ouest (hôtellerie-restauration-tourisme).","https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations","Michael Page","","2026","À postuler","Cabinet RH - candidature spontanée recommandée"],
    [17,"Directeur de Restaurant (H/F) — 50+ offres","Divers employeurs","Bordeaux","33","Nouvelle-Aquitaine","CDI","3 000 – 6 000 €/mois","Tous types","Mono/Multi-sites","Agrégation LinkedIn : 50+ offres directeur de restaurant à Bordeaux (chaînes + indépendants + groupes).","https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux","LinkedIn","","Mai 2026","À explorer","Filtrer par : type contrat CDI + taille entreprise + multi-sites"],
    [18,"Directeur de Restaurant (H/F) — 21+ offres","Divers employeurs","Nantes","44","Pays de la Loire","CDI","3 000 – 6 000 €/mois","Tous types","Mono/Multi-sites","Agrégation LinkedIn : 21 offres directeur de restaurant à Nantes toutes entreprises.","https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes","LinkedIn","","Mai 2026","À explorer",""],
    [19,"Directeur de Restaurant (H/F) — 25+ offres","Divers employeurs","Rennes","35","Bretagne","CDI","3 000 – 6 000 €/mois","Tous types","Mono/Multi-sites","Hellowork : 25+ offres de directeur de restaurant à Rennes (tous types de restauration).","https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-ville_rennes-35000.html","Hellowork","","Avril 2026","À explorer",""],
    [20,"Directeur de Restaurant (H/F) — 100+ offres","Divers employeurs","Bretagne (région)","","Bretagne","CDI","3 000 – 6 000 €/mois","Tous types","Mono/Multi-sites","Hellowork : 100+ offres directeur de restaurant en Bretagne (tous types).","https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html","Hellowork","","Mars 2026","À explorer","Filtrer par : taille entreprise + multi-sites"],
    [21,"Directeur de Restaurant (H/F) — 50+ offres","Divers employeurs","Gironde","33","Nouvelle-Aquitaine","CDI","3 000 – 6 000 €/mois","Tous types","Mono/Multi-sites","Hellowork : 50+ offres directeur de restaurant en Gironde (tous types).","https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-departement_gironde-33.html","Hellowork","","Avril 2026","À explorer",""],
    [22,"Directeur de Restaurant (H/F) — 200+ offres","Divers employeurs","Nouvelle-Aquitaine","","Nouvelle-Aquitaine","CDI","3 000 – 6 000 €/mois","Tous types","Mono/Multi-sites","Hellowork : 200+ offres directeur de restaurant en Nouvelle-Aquitaine.","https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_nouvelle-aquitaine.html","Hellowork","","Janvier 2026","À explorer",""],
    [23,"Directeur Régional — 400+ offres France","Divers employeurs","France (Ouest)","","Bretagne / Loire / Nouvelle-Aquitaine","CDI","Non précisé","Tous secteurs","Multi-sites","Hellowork : 400+ offres directeur régional toutes industries. Nombreux postes transposables depuis restauration.","https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region.html","Hellowork","","Mai 2026","À explorer","Filtrer par secteur restauration ou HCR"],
  ];

  // Écrire les données
  sheet.getRange(2, 1, data.length, headers.length).setValues(data);

  // ── Mise en forme ─────────────────────────────────────────────────────────

  // Largeurs de colonnes
  const colWidths = [35, 220, 180, 120, 45, 170, 60, 140, 180, 100, 320, 350, 120, 80, 100, 100, 200];
  colWidths.forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  // Hauteur des lignes
  for (let r = 2; r <= data.length + 1; r++) sheet.setRowHeight(r, 55);

  // Alternance des couleurs de lignes
  for (let r = 2; r <= data.length + 1; r++) {
    const bg = r % 2 === 0 ? "#f8f9fa" : "#ffffff";
    sheet.getRange(r, 1, 1, headers.length).setBackground(bg);
  }

  // Wrap text sur toutes les cellules
  sheet.getRange(1, 1, data.length + 1, headers.length).setWrap(true).setVerticalAlignment("top");

  // Colonne URL → lien cliquable (raccourci "Voir l'offre")
  for (let r = 2; r <= data.length + 1; r++) {
    const urlCell = sheet.getRange(r, 12);
    const url = urlCell.getValue();
    if (url && url.startsWith("http")) {
      urlCell.setFormula(`=HYPERLINK("${url}","🔗 Voir l'offre")`);
      urlCell.setFontColor("#1a73e8").setFontWeight("bold");
    }
  }

  // Mise en forme conditionnelle colonne "Statut" (colonne 16)
  const statutRange = sheet.getRange(2, 16, data.length, 1);
  const rules = sheet.getConditionalFormatRules();

  const statutColors = [
    { text: "À postuler",   bg: "#fff3cd", font: "#856404" },
    { text: "À explorer",  bg: "#e8f4fd", font: "#0c5460" },
    { text: "Postulé",     bg: "#d4edda", font: "#155724" },
    { text: "Relancé",     bg: "#fdebd0", font: "#7d4e0e" },
    { text: "Entretien",   bg: "#d1ecf1", font: "#0c5460" },
    { text: "Offre reçue", bg: "#c3e6cb", font: "#155724" },
    { text: "Refus",       bg: "#f8d7da", font: "#721c24" },
    { text: "À vérifier",  bg: "#e2e3e5", font: "#383d41" },
  ];

  statutColors.forEach(({ text, bg, font }) => {
    const rule = SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo(text)
      .setBackground(bg)
      .setFontColor(font)
      .setRanges([statutRange])
      .build();
    rules.push(rule);
  });

  sheet.setConditionalFormatRules(rules);

  // Figer la 1ère ligne et les 2 premières colonnes
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(2);

  // Filtre auto sur les en-têtes
  sheet.getRange(1, 1, data.length + 1, headers.length).createFilter();

  // ── Onglet "Mode d'emploi" ─────────────────────────────────────────────────
  let infoSheet = ss.getSheetByName("Mode d'emploi");
  if (infoSheet) ss.deleteSheet(infoSheet);
  infoSheet = ss.insertSheet("Mode d'emploi");
  infoSheet.setTabColor("#34a853");

  const infoData = [
    ["🗂️ SUIVI DE RECHERCHE D'EMPLOI — DIRECTEUR DES OPÉRATIONS RESTAURATION"],
    [""],
    ["📋 COMMENT UTILISER CE FICHIER"],
    [""],
    ["1. FILTRES : Cliquez sur ▼ dans les en-têtes pour filtrer par région, type de restauration, périmètre, statut..."],
    ["2. STATUT : Mettez à jour la colonne 'Statut' au fil de vos candidatures (liste déroulante ci-dessous)"],
    ["3. NOTES : Ajoutez vos observations dans la colonne 'Notes' (contact, impressions, suite à donner...)"],
    ["4. NOUVELLES OFFRES : Ajoutez une ligne en bas du tableau — le format s'adapte automatiquement"],
    [""],
    ["📊 VALEURS RECOMMANDÉES POUR LA COLONNE 'STATUT'"],
    ["  • À postuler     → Offre identifiée, à traiter"],
    ["  • À explorer     → Page de résultats à parcourir"],
    ["  • Postulé        → Candidature envoyée"],
    ["  • Relancé        → Relance effectuée"],
    ["  • Entretien      → Entretien planifié/réalisé"],
    ["  • Offre reçue    → Proposition reçue"],
    ["  • Refus          → Réponse négative"],
    [""],
    ["🎯 PÉRIMÈTRE DE RECHERCHE"],
    ["  Brest → Quimper → Lorient → Vannes → Rennes → Saint-Malo → Nantes → La Rochelle → Bordeaux"],
    ["  Départements : 29 · 56 · 35 · 44 · 17 · 33"],
    [""],
    ["💡 CONSEILS"],
    ["  • Les offres 'À explorer' sont des pages de résultats avec plusieurs dizaines d'offres à filtrer"],
    ["  • Priorité aux offres multi-sites : Compass Group, Convivio, POPEYES, Del Arte"],
    ["  • Pour les postes confidentiels APEC, contacter directement les cabinets de recrutement"],
    ["  • Actualiser régulièrement : France Travail, LinkedIn, Hellowork publient de nouvelles offres chaque semaine"],
    [""],
    ["🔍 SITES À CONSULTER RÉGULIÈREMENT"],
    ["  → France Travail : https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10"],
    ["  → APEC : https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=directeur+restauration"],
    ["  → LinkedIn Jobs : https://www.linkedin.com/jobs/search/?keywords=directeur+des+opérations+restauration"],
    ["  → Hellowork : https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant.html"],
    ["  → Cadremploi : https://www.cadremploi.fr/emploi/liste_offres.html?kw=directeur+restauration"],
    ["  → L'Hôtellerie-Restauration : https://www.lhotellerie-restauration.fr/emplois/direction"],
    [""],
    ["📅 Données collectées le : Mai 2026"],
  ];

  infoSheet.getRange(1, 1, infoData.length, 1).setValues(infoData);
  infoSheet.setColumnWidth(1, 800);
  infoSheet.getRange(1, 1).setFontSize(14).setFontWeight("bold").setBackground("#1a73e8").setFontColor("#ffffff");
  infoSheet.getRange(3, 1).setFontWeight("bold").setFontSize(12);
  infoSheet.getRange(10, 1).setFontWeight("bold").setFontSize(12);
  infoSheet.getRange(19, 1).setFontWeight("bold").setFontSize(12);
  infoSheet.getRange(23, 1).setFontWeight("bold").setFontSize(12);
  infoSheet.getRange(28, 1).setFontWeight("bold").setFontSize(12);

  // Wrapping
  infoSheet.getRange(1, 1, infoData.length, 1).setWrap(true).setVerticalAlignment("top");
  for (let r = 1; r <= infoData.length; r++) {
    infoSheet.setRowHeight(r, 22);
  }

  // Revenir sur l'onglet principal
  ss.setActiveSheet(ss.getSheetByName("Offres Emploi"));

  SpreadsheetApp.getUi().alert(
    "✅ Feuille créée avec succès !\n\n" +
    "• 23 offres d'emploi importées\n" +
    "• Consultez l'onglet \"Mode d'emploi\" pour les instructions\n" +
    "• Mettez à jour la colonne 'Statut' au fil de vos candidatures"
  );
}
