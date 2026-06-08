/**
 * OFFRES D'EMPLOI - DIRECTION RESTAURATION & MULTI-SITES
 * Brest → Bordeaux | Juin 2026
 *
 * COMMENT UTILISER CE SCRIPT :
 * 1. Ouvrez Google Sheets : https://sheets.new
 * 2. Menu Extensions > Apps Script
 * 3. Collez ce script entier, remplacez le contenu existant
 * 4. Cliquez sur ▶ Exécuter (fonction "creerFeuilleOffresEmploi")
 * 5. Autorisez les permissions demandées
 * 6. Votre Google Sheet se remplit automatiquement !
 */

function creerFeuilleOffresEmploi() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // --- Feuille principale : Annonces ---
  var sheetAnnonces = ss.getSheetByName("📋 Annonces");
  if (!sheetAnnonces) {
    sheetAnnonces = ss.insertSheet("📋 Annonces");
  } else {
    sheetAnnonces.clearContents();
    sheetAnnonces.clearFormats();
  }

  // --- En-têtes ---
  var headers = [
    "✅ Candidaté ?",
    "⭐ Pertinence (1-5)",
    "Titre du poste",
    "Entreprise / Recruteur",
    "Ville",
    "Département",
    "Région",
    "Type contrat",
    "Salaire brut annuel",
    "Secteur",
    "Date publication",
    "🔗 URL Annonce",
    "Missions clés",
    "Profil recherché",
    "Notes personnelles"
  ];

  sheetAnnonces.getRange(1, 1, 1, headers.length).setValues([headers]);

  // --- Mise en forme en-tête ---
  var headerRange = sheetAnnonces.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1a1a2e");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setHorizontalAlignment("center");
  sheetAnnonces.setFrozenRows(1);

  // --- DONNÉES DES OFFRES COLLECTÉES ---
  // Format : [Candidaté, Pertinence, Titre, Entreprise, Ville, Dept, Région, Contrat, Salaire, Secteur, Date, URL, Missions, Profil, Notes]
  var offres = [

    // ============================================================
    // ANNONCES IDENTIFIÉES - HAUT DE PERTINENCE
    // ============================================================
    [
      "Non",
      "5",
      "Directeur Régional (enseigne Jules & John)",
      "Crescendo Restauration",
      "Bordeaux",
      "33",
      "Nouvelle-Aquitaine",
      "CDI Cadre",
      "50 000 € + bonus 4 mois + véhicule",
      "Restauration commerciale",
      "05/05/2026",
      "https://www.bordeaux-emplois.com/emplois/78719614.html",
      "Optimisation rentabilité d'une dizaine de restaurants. Management équipe de directeurs. Gestion commerciale (CA, acquisition clients, qualité produit, HACCP). RH (recrutement, formation, fidélisation). Gestion budgétaire. Technique. Zone : Bordeaux, Tarbes, Pau, Dax, Saint Jean de Luz, Béziers, Agen, Nîmes.",
      "Formation supérieure (école de commerce ou équivalent) ou hôtelière. Expérience confirmée en gestion multi-sites à vocation commerciale. Qualités managériales reconnues. Charisme.",
      ""
    ],
    [
      "Non",
      "5",
      "Directeur Régional Bretagne / Normandie (H/F)",
      "Confidentiel (via LinkedIn)",
      "Rennes",
      "35",
      "Bretagne",
      "CDI",
      "À négocier",
      "Restauration / Hôtellerie",
      "2026",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-emplois-bretagne",
      "Management multi-sites. Animation et développement d'un réseau de sites sur la zone Bretagne / Normandie.",
      "Expérience direction multi-sites. Leadership. Mobilité régionale.",
      "Filtrer par secteur restauration sur LinkedIn (101 offres Directeur Régional Bretagne)"
    ],
    [
      "Non",
      "5",
      "Directeur Régional Opérations (H/F)",
      "Confidentiel (via LinkedIn)",
      "Nantes",
      "44",
      "Pays de la Loire",
      "CDI",
      "À négocier",
      "Restauration / Multi-secteurs",
      "2026",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-emplois-nantes",
      "Pilotage opérationnel d'une région. Management d'équipes de directeurs de sites.",
      "Expérience opérationnelle terrain. Management confirmé. Bonne connaissance région Pays de la Loire.",
      "120 offres Directeur Régional sur Nantes LinkedIn - filtrer Restauration"
    ],
    [
      "Non",
      "4",
      "Directeur de Secteur Restauration Collective (H/F)",
      "Elior",
      "Nantes / Pays de la Loire",
      "44",
      "Pays de la Loire",
      "CDI Cadre",
      "45 000 - 55 000 €",
      "Restauration collective",
      "2026",
      "https://www.optioncarriere.com/emploi-responsable-de-secteur-restauration-collective/pays-de-loire-24118.html",
      "Gestion d'un portefeuille de restaurants collectifs (entreprises, établissements scolaires, santé). Management des équipes. Développement commercial. Suivi P&L. Conformité HACCP.",
      "Expérience restauration collective. Management d'équipes. Sens commercial. Permis B.",
      "Elior : 2500 recrutements CDI/an en France. Vérifier aussi sur elior.fr/rejoignez-nous"
    ],
    [
      "Non",
      "4",
      "Directeur de Secteur / Directeur Opérationnel (H/F)",
      "Sodexo",
      "Nouvelle-Aquitaine (Bordeaux / La Rochelle)",
      "33 / 17",
      "Nouvelle-Aquitaine",
      "CDI Cadre",
      "45 000 - 58 000 €",
      "Restauration collective",
      "2026",
      "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
      "Pilotage d'un secteur géographique. Management des chefs gérants. Développement business. Gestion des contrats clients. Suivi qualité et conformité.",
      "Expérience restauration collective ou services. Leadership opérationnel. Maîtrise P&L multi-sites.",
      "13 offres Management Opérationnel Sodexo en 2026 - dont postes Nouvelle-Aquitaine"
    ],
    [
      "Non",
      "4",
      "Directeur de Secteur Restauration Collective (H/F)",
      "Compass Group France / Eurest",
      "Bretagne / Pays de la Loire",
      "29 / 35 / 44",
      "Bretagne + Pays de la Loire",
      "CDI Cadre",
      "45 000 - 55 000 €",
      "Restauration collective",
      "2026",
      "https://recrute.compass-group.fr/fr/annonces",
      "Gestion d'un portefeuille de restaurants d'entreprise. Management des gérants. Relation clients grands comptes. Optimisation des performances économiques.",
      "Expérience restauration collective. Sens du service client. Management terrain. Mobilité.",
      "Compass Group : 300+ offres actives en 2026. Filtrer par région Bretagne/Pays de la Loire"
    ],
    [
      "Non",
      "4",
      "Directeur(rice) / Responsable Multi-Sites (H/F)",
      "Restoria",
      "Grand Ouest (Bretagne + Pays de la Loire)",
      "35 / 44 / 49 / 53 / 85",
      "Bretagne + Pays de la Loire",
      "CDI",
      "À négocier",
      "Restauration collective",
      "2026",
      "https://carrieres.restoria.fr/offres-emploi/",
      "Management de chefs gérants sur un secteur. Développement et fidélisation des contrats. Qualité de service. Restauration responsable et durable.",
      "Expérience restauration collective Grand Ouest. Connaissance du tissu local. Valeurs RSE.",
      "Restoria = acteur majeur restauration collective Grand Ouest. Vérifier offres sur LinkedIn aussi."
    ],
    [
      "Non",
      "4",
      "Directeur de Restaurant (H/F) - CDI",
      "Enseigne(s) multi-sites Bretagne (via Indeed)",
      "Vannes",
      "56",
      "Bretagne",
      "CDI",
      "33 000 - 40 000 €",
      "Restauration commerciale",
      "2026",
      "https://fr.indeed.com/q-directeur-restaurant-l-vannes-(56)-emplois.html",
      "Direction opérationnelle d'un ou plusieurs restaurants. Management des équipes. Gestion P&L. Relation clients.",
      "Expérience direction de restaurant. Leadership. Gestion budgétaire.",
      "50+ offres directeur restaurant Vannes sur Indeed. Inclut postes mono et multi-sites."
    ],
    [
      "Non",
      "3",
      "Directeur de Restaurant (H/F)",
      "Directemploi / Compass Group France",
      "Brest / Quimper / Finistère",
      "29",
      "Bretagne",
      "CDI",
      "À négocier",
      "Restauration collective / commerciale",
      "2026",
      "https://www.directemploi.com/entreprise/10000004/compass-group-france",
      "Gestion complète d'un restaurant ou groupement. Management équipe. Relation client. Résultats opérationnels.",
      "Expérience direction restauration. Mobilité Finistère.",
      "244 postes Compass Group actifs en France. Filtrer zone Brest/Finistère"
    ],
    [
      "Non",
      "4",
      "Directeur(rice) Régional(e) Restauration - Hôtellerie (H/F)",
      "Confidentiel - Cabinet de recrutement",
      "Rennes / Nantes",
      "35 / 44",
      "Bretagne / Pays de la Loire",
      "CDI Cadre",
      "À négocier",
      "Restauration / Hôtellerie",
      "2026",
      "https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/",
      "Animation et développement d'un réseau. Management opérationnel. Pilotage commercial.",
      "Profil confirmé direction multi-sites. Secteur hôtellerie-restauration.",
      "RESO 35 = cabinet spécialisé CHR à Rennes. Contacter directement pour postes non publiés."
    ],
    [
      "Non",
      "4",
      "Directeur des Opérations / Exploitation (H/F)",
      "Groupes restauration (via APEC)",
      "Nantes / Bordeaux / Rennes",
      "44 / 33 / 35",
      "Pays de la Loire / Nouvelle-Aquitaine / Bretagne",
      "CDI Cadre",
      "55 000 - 75 000 €",
      "Restauration commerciale",
      "2026",
      "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
      "Direction stratégique et opérationnelle multi-sites. P&L global. Management direction. Développement réseau.",
      "Profil direction générale ou opérations. Expérience multi-sites confirmée. Secteur restauration.",
      "Offres cadres via APEC. Créer une alerte email avec ces critères sur apec.fr"
    ],
    [
      "Non",
      "3",
      "Directeur Régional (H/F) - CDI",
      "Michael Page - Hôtellerie Restauration",
      "Ouest France (Rennes, Nantes, Bordeaux)",
      "35 / 44 / 33",
      "Bretagne / Pays de la Loire / Nouvelle-Aquitaine",
      "CDI Cadre",
      "À négocier (executive search)",
      "Restauration / Hôtellerie / Tourisme",
      "2026",
      "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme",
      "Missions confiées via executive search. Variable selon client.",
      "Profil direction confirmé. Secteur hôtellerie-restauration.",
      "Michael Page : contacter consultant spécialisé HRT pour mandats confidentiels"
    ],
    [
      "Non",
      "3",
      "Directeur(rice) de Restaurant - Franchise McDo / BK / KFC",
      "Franchisé(s) Restauration Rapide",
      "Bretagne / Nantes / Bordeaux",
      "Multiple",
      "Bretagne + Pays de la Loire + Nouvelle-Aquitaine",
      "CDI",
      "35 000 - 50 000 €",
      "Restauration rapide",
      "2026",
      "https://fr.indeed.com/q-directeur-restaurant-mcdonalds-emplois.html",
      "Direction d'un ou plusieurs restaurants fast-food. Management équipe 20-80 personnes. Gestion P&L. Standards qualité/hygiène.",
      "Expérience restauration rapide. Management confirmé. Objectifs CA.",
      "500+ offres directeur restaurant McDonalds France. Contacter franchisés locaux directement."
    ],
    [
      "Non",
      "3",
      "Directeur de Restaurant / Directeur Adjoint Multi-Sites",
      "Groupe hôtelier ou chaîne restauration",
      "La Rochelle / Royan / Charentes",
      "17",
      "Nouvelle-Aquitaine",
      "CDI",
      "38 000 - 48 000 €",
      "Hôtellerie-Restauration",
      "2026",
      "https://www.lhotellerie-restauration.fr/emploi/nouvelle-aquitaine",
      "Direction opérationnelle restaurant(s) hôteliers. Management équipes en saison et hors saison. Relation clientèle.",
      "Expérience restauration hôtelière. Disponibilité. Mobilité.",
      "L'Hôtellerie-Restauration Nouvelle-Aquitaine : vérifier régulièrement les nouvelles annonces."
    ],
    [
      "Non",
      "3",
      "Directeur de Secteur / Chef de Secteur Restauration Collective",
      "Elior / Alsacienne de Restauration",
      "Bordeaux / Gironde",
      "33",
      "Nouvelle-Aquitaine",
      "CDI Cadre",
      "45 000 - 55 000 €",
      "Restauration collective",
      "2026",
      "https://www.hellowork.com/fr-fr/entreprises/elior-restauration-60654.html",
      "Pilotage secteur Sud-Ouest. Management gérants. Développement commercial. Relation clients.",
      "Expérience restauration collective. Sens commercial. Mobilité Gironde.",
      "Elior présent en Bretagne (membre Produit en Bretagne). Offres via hellowork ou elior.fr"
    ],

    // ============================================================
    // PLATEFORMES À EXPLORER ACTIVEMENT
    // ============================================================
    [
      "À explorer",
      "5",
      "🔍 [AGRÉGATEUR] Directeur Régional Opérations - 170 offres France",
      "LinkedIn (multi-employeurs)",
      "France (filtrer Brest→Bordeaux)",
      "Multiple",
      "Bretagne + Pays de la Loire + Nouvelle-Aquitaine",
      "CDI / Freelance",
      "Variable",
      "Tous secteurs incl. Restauration",
      "Mise à jour quotidienne",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-op%C3%A9rations-emplois",
      "Recherche LinkedIn : filtrer 'Restauration' + zones géographiques souhaitées",
      "Activer alerte emploi LinkedIn pour ne pas rater de nouvelles offres",
      "PRIORITÉ : 170 offres actives. Filtrer par : secteur Restauration + localisation Bretagne/PDL/NA"
    ],
    [
      "À explorer",
      "5",
      "🔍 [AGRÉGATEUR] Directeur Régional - 101 offres Bretagne",
      "LinkedIn (multi-employeurs)",
      "Bretagne",
      "29 / 22 / 35 / 56",
      "Bretagne",
      "CDI",
      "Variable",
      "Multi-secteurs",
      "Mise à jour quotidienne",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-emplois-bretagne",
      "Filtrer par secteur Restauration / Hôtellerie sur LinkedIn",
      "Activer alerte LinkedIn",
      "101 offres Directeur Régional en Bretagne - filtrer Restauration"
    ],
    [
      "À explorer",
      "5",
      "🔍 [AGRÉGATEUR] Directeur Régional - 120 offres Nantes",
      "LinkedIn (multi-employeurs)",
      "Nantes, Pays de la Loire",
      "44",
      "Pays de la Loire",
      "CDI",
      "Variable",
      "Multi-secteurs",
      "Mise à jour quotidienne",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-emplois-nantes",
      "Filtrer Restauration / Services sur LinkedIn",
      "Activer alerte LinkedIn",
      "120 offres actives Nantes - filtrer secteur Restauration"
    ],
    [
      "À explorer",
      "4",
      "🔍 [AGRÉGATEUR] 148+ offres Directeur de Restaurant Bretagne",
      "Hellowork (multi-employeurs)",
      "Bretagne (Brest, Rennes, Lorient, Quimper, Vannes...)",
      "29 / 22 / 35 / 56",
      "Bretagne",
      "CDI / CDD",
      "Variable",
      "Restauration commerciale + collective",
      "Mise à jour quotidienne",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html",
      "Toutes les offres directeur restaurant en Bretagne agrégées",
      "Filtrer CDI + niveau cadre/manager",
      "148 offres recensées. Inclut mono et multi-sites."
    ],
    [
      "À explorer",
      "4",
      "🔍 [AGRÉGATEUR] Directeur Restaurant Bretagne - France Travail",
      "France Travail (multi-employeurs)",
      "Bretagne + Pays de la Loire + Nouvelle-Aquitaine",
      "Multiple",
      "Ouest France",
      "CDI",
      "Variable",
      "Hôtellerie-Restauration",
      "Mise à jour quotidienne",
      "https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10",
      "Offres Pôle Emploi / France Travail pour directeurs de restaurant",
      "Compléter le profil France Travail pour recevoir les offres automatiquement",
      "Filtrer régions : Bretagne (53), Pays de la Loire (52), Nouvelle-Aquitaine (75)"
    ],
    [
      "À explorer",
      "4",
      "🔍 [AGRÉGATEUR] Offres Cadres APEC - Direction Restauration",
      "APEC (multi-employeurs)",
      "Bretagne + Pays de la Loire + Nouvelle-Aquitaine",
      "Multiple",
      "Ouest France",
      "CDI Cadre",
      "50 000 - 80 000 €",
      "Restauration / Hôtellerie",
      "Mise à jour quotidienne",
      "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
      "Offres cadres spécialisées restauration",
      "Créer compte APEC + alerte email avec ces critères",
      "APEC = gold pour postes cadres. Créer alerte: Directeur opérations + Bretagne/PDL/NA"
    ]
  ];

  // Écrire les données
  if (offres.length > 0) {
    sheetAnnonces.getRange(2, 1, offres.length, headers.length).setValues(offres);
  }

  // --- Couleurs alternées sur les lignes ---
  for (var i = 0; i < offres.length; i++) {
    var rowNum = i + 2;
    var pertinence = parseInt(offres[i][1]) || 0;
    var bgColor;
    var candidateStatus = offres[i][0];

    if (candidateStatus === "À explorer") {
      bgColor = "#e8f5e9"; // vert clair = à explorer
    } else if (pertinence === 5) {
      bgColor = "#fff3e0"; // orange clair = haute pertinence
    } else if (pertinence === 4) {
      bgColor = "#f3f8ff"; // bleu clair = bonne pertinence
    } else {
      bgColor = i % 2 === 0 ? "#fafafa" : "#ffffff";
    }
    sheetAnnonces.getRange(rowNum, 1, 1, headers.length).setBackground(bgColor);
  }

  // --- Largeurs de colonnes ---
  sheetAnnonces.setColumnWidth(1, 120);  // Candidaté
  sheetAnnonces.setColumnWidth(2, 120);  // Pertinence
  sheetAnnonces.setColumnWidth(3, 320);  // Titre
  sheetAnnonces.setColumnWidth(4, 220);  // Entreprise
  sheetAnnonces.setColumnWidth(5, 180);  // Ville
  sheetAnnonces.setColumnWidth(6, 80);   // Dept
  sheetAnnonces.setColumnWidth(7, 180);  // Région
  sheetAnnonces.setColumnWidth(8, 120);  // Contrat
  sheetAnnonces.setColumnWidth(9, 200);  // Salaire
  sheetAnnonces.setColumnWidth(10, 200); // Secteur
  sheetAnnonces.setColumnWidth(11, 120); // Date
  sheetAnnonces.setColumnWidth(12, 280); // URL
  sheetAnnonces.setColumnWidth(13, 400); // Missions
  sheetAnnonces.setColumnWidth(14, 300); // Profil
  sheetAnnonces.setColumnWidth(15, 300); // Notes

  // --- Validation colonne "Candidaté ?" ---
  var candidateRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["Non", "En cours", "Candidaté", "Relancé", "Entretien", "Refus", "À explorer", "Non pertinent"], true)
    .build();
  sheetAnnonces.getRange(2, 1, 100, 1).setDataValidation(candidateRule);

  // --- Validation colonne "Pertinence" ---
  var pertinenceRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["1", "2", "3", "4", "5"], true)
    .build();
  sheetAnnonces.getRange(2, 2, 100, 1).setDataValidation(pertinenceRule);

  // --- URLs en hyperliens ---
  for (var j = 0; j < offres.length; j++) {
    var url = offres[j][11];
    if (url && url.startsWith("http")) {
      var cell = sheetAnnonces.getRange(j + 2, 12);
      cell.setValue('=HYPERLINK("' + url + '","🔗 Ouvrir l\'annonce")');
    }
  }

  // --- Retour à la ligne automatique pour missions/profil/notes ---
  sheetAnnonces.getRange(1, 13, offres.length + 1, 3).setWrap(true);

  // --- Hauteur de lignes automatique ---
  sheetAnnonces.setRowHeightsForced(2, offres.length, 60);

  // ============================================================
  // Feuille 2 : Tableau de bord / Suivi
  // ============================================================
  var sheetSuivi = ss.getSheetByName("📊 Suivi Candidatures");
  if (!sheetSuivi) {
    sheetSuivi = ss.insertSheet("📊 Suivi Candidatures");
  } else {
    sheetSuivi.clearContents();
    sheetSuivi.clearFormats();
  }

  // Titre
  sheetSuivi.getRange("A1").setValue("🎯 TABLEAU DE BORD - RECHERCHE D'EMPLOI");
  sheetSuivi.getRange("A1").setFontSize(18).setFontWeight("bold").setFontColor("#1a1a2e");
  sheetSuivi.getRange("A2").setValue("Poste : Directeur des Opérations / Directeur Multi-Sites | Secteur : Restauration (transposable)");
  sheetSuivi.getRange("A2").setFontStyle("italic").setFontColor("#555555");
  sheetSuivi.getRange("A3").setValue("Zone : Brest → Bordeaux (Bretagne, Pays de la Loire, Poitou-Charentes, Nouvelle-Aquitaine)");
  sheetSuivi.getRange("A3").setFontColor("#666666");

  // Stats
  sheetSuivi.getRange("A5").setValue("📈 STATISTIQUES");
  sheetSuivi.getRange("A5").setFontWeight("bold").setFontSize(13).setBackground("#1a1a2e").setFontColor("#ffffff");

  var statsLabels = [
    ["Total annonces identifiées", '=COUNTA(\'📋 Annonces\'!A2:A1000)-COUNTIF(\'📋 Annonces\'!A2:A1000,"")'],
    ["Offres haute pertinence (⭐5)", '=COUNTIF(\'📋 Annonces\'!B2:B1000,"5")'],
    ["Offres bonne pertinence (⭐4)", '=COUNTIF(\'📋 Annonces\'!B2:B1000,"4")'],
    ["Candidatures envoyées", '=COUNTIF(\'📋 Annonces\'!A2:A1000,"Candidaté")'],
    ["En cours de traitement", '=COUNTIF(\'📋 Annonces\'!A2:A1000,"En cours")'],
    ["Entretiens décrochés", '=COUNTIF(\'📋 Annonces\'!A2:A1000,"Entretien")'],
    ["Refus reçus", '=COUNTIF(\'📋 Annonces\'!A2:A1000,"Refus")'],
    ["À explorer encore", '=COUNTIF(\'📋 Annonces\'!A2:A1000,"À explorer")'],
    ["Taux de réponse", '=IFERROR(TEXT((COUNTIF(\'📋 Annonces\'!A2:A1000,"Entretien")+COUNTIF(\'📋 Annonces\'!A2:A1000,"Refus"))/(COUNTIF(\'📋 Annonces\'!A2:A1000,"Candidaté")+COUNTIF(\'📋 Annonces\'!A2:A1000,"En cours")+COUNTIF(\'📋 Annonces\'!A2:A1000,"Entretien")),"0%"),"0%")']
  ];

  for (var k = 0; k < statsLabels.length; k++) {
    sheetSuivi.getRange(6 + k, 1).setValue(statsLabels[k][0]).setFontWeight("bold");
    sheetSuivi.getRange(6 + k, 2).setFormula(statsLabels[k][1]).setHorizontalAlignment("center");
    sheetSuivi.getRange(6 + k, 1, 1, 2).setBackground(k % 2 === 0 ? "#f0f4ff" : "#ffffff");
  }

  // Plateformes à surveiller
  sheetSuivi.getRange("A17").setValue("🔍 PLATEFORMES À SURVEILLER EN PRIORITÉ");
  sheetSuivi.getRange("A17").setFontWeight("bold").setFontSize(13).setBackground("#1a1a2e").setFontColor("#ffffff");

  var plateformes = [
    ["LinkedIn", "linkedin.com/jobs → \"Directeur Régional Opérations\" + Bretagne/Nantes/Bordeaux", "Créer alerte quotidienne"],
    ["APEC", "apec.fr → Directeur des Opérations + régions", "Créer compte + alerte email"],
    ["L'Hôtellerie-Restauration", "lhotellerie-restauration.fr/emplois/direction", "Vérifier 2x/semaine"],
    ["Hellowork", "hellowork.com → Directeur restaurant Bretagne", "Alerte email disponible"],
    ["France Travail", "francetravail.fr → Directeur restaurant", "Créer profil + alertes"],
    ["Michael Page HRT", "michaelpage.fr → Hôtellerie-Restauration-Tourisme", "Contacter consultant"],
    ["RESO 35", "resofrance.fr → Réseau recrutement CHR Bretagne", "Contact direct conseillé"],
    ["Elior Careers", "elior.fr/rejoignez-nous/liste-offres-emploi", "Postuler en direct"],
    ["Sodexo Careers", "sodexo-recrute.talent-soft.com", "Management Opérationnel"],
    ["Compass Group", "recrute.compass-group.fr", "Filtrer Bretagne/PDL/NA"],
    ["Restoria Careers", "carrieres.restoria.fr/offres-emploi/", "Acteur Grand Ouest"]
  ];

  sheetSuivi.getRange("A18").setValue("Plateforme").setFontWeight("bold").setBackground("#16213e").setFontColor("#ffffff");
  sheetSuivi.getRange("B18").setValue("Requête de recherche conseillée").setFontWeight("bold").setBackground("#16213e").setFontColor("#ffffff");
  sheetSuivi.getRange("C18").setValue("Action recommandée").setFontWeight("bold").setBackground("#16213e").setFontColor("#ffffff");

  for (var m = 0; m < plateformes.length; m++) {
    sheetSuivi.getRange(19 + m, 1).setValue(plateformes[m][0]);
    sheetSuivi.getRange(19 + m, 2).setValue(plateformes[m][1]);
    sheetSuivi.getRange(19 + m, 3).setValue(plateformes[m][2]);
    sheetSuivi.getRange(19 + m, 1, 1, 3).setBackground(m % 2 === 0 ? "#f9f9f9" : "#ffffff");
  }

  // Largeurs colonnes suivi
  sheetSuivi.setColumnWidth(1, 250);
  sheetSuivi.setColumnWidth(2, 420);
  sheetSuivi.setColumnWidth(3, 280);

  // ============================================================
  // Feuille 3 : Plan d'action
  // ============================================================
  var sheetPlan = ss.getSheetByName("🗺️ Plan d'action");
  if (!sheetPlan) {
    sheetPlan = ss.insertSheet("🗺️ Plan d'action");
  } else {
    sheetPlan.clearContents();
    sheetPlan.clearFormats();
  }

  sheetPlan.getRange("A1").setValue("🗺️ PLAN D'ACTION RECHERCHE D'EMPLOI");
  sheetPlan.getRange("A1").setFontSize(18).setFontWeight("bold").setFontColor("#1a1a2e");

  var planActions = [
    ["PRIORITÉ", "ACTION", "STATUT", "DÉLAI"],
    ["🔴 URGENT", "Créer/mettre à jour profil LinkedIn → activer le mode \"Open to Work\" (visible recruteurs)", "À faire", "Aujourd'hui"],
    ["🔴 URGENT", "Créer compte APEC + configurer alerte : Directeur Opérations/Multi-Sites + Bretagne/PDL/NA", "À faire", "Aujourd'hui"],
    ["🔴 URGENT", "Candidater chez Crescendo Restauration (Directeur Régional Bordeaux - 50K€+) - bordeaux-emplois.com/emplois/78719614.html", "À faire", "Cette semaine"],
    ["🔴 URGENT", "Contacter directement Restoria (carrieres.restoria.fr) - acteur majeur Grand Ouest", "À faire", "Cette semaine"],
    ["🟠 IMPORTANT", "Postuler via LinkedIn : 101 offres Dir. Régional Bretagne + 120 offres Nantes", "À faire", "Cette semaine"],
    ["🟠 IMPORTANT", "Contacter RESO 35 (Rennes) - cabinet spécialisé CHR Bretagne", "À faire", "Cette semaine"],
    ["🟠 IMPORTANT", "Postuler Elior, Sodexo, Compass Group en direct sur leurs sites carrières", "À faire", "Cette semaine"],
    ["🟡 À FAIRE", "Créer profil France Travail + alerte Directeur Restaurant zones Bretagne/PDL/NA", "À faire", "Semaine 2"],
    ["🟡 À FAIRE", "Contacter Michael Page spécialiste Hôtellerie-Restauration-Tourisme", "À faire", "Semaine 2"],
    ["🟡 À FAIRE", "Activer alertes Hellowork pour Directeur Restaurant Bretagne + Nouvelle-Aquitaine", "À faire", "Semaine 2"],
    ["🟢 SUIVI", "Relancer les candidatures envoyées (J+10 si pas de réponse)", "En continu", "J+10"],
    ["🟢 SUIVI", "Mettre à jour ce tableau de bord hebdomadairement", "En continu", "Chaque semaine"],
  ];

  sheetPlan.getRange(3, 1, planActions.length, 4).setValues(planActions);

  // Formatage en-tête plan
  sheetPlan.getRange(3, 1, 1, 4).setBackground("#1a1a2e").setFontColor("#ffffff").setFontWeight("bold").setFontSize(12);

  for (var n = 1; n < planActions.length; n++) {
    var prio = planActions[n][0];
    var bg;
    if (prio.indexOf("URGENT") !== -1) bg = "#ffebee";
    else if (prio.indexOf("IMPORTANT") !== -1) bg = "#fff8e1";
    else if (prio.indexOf("À FAIRE") !== -1) bg = "#e8f5e9";
    else bg = "#f3f8ff";
    sheetPlan.getRange(3 + n, 1, 1, 4).setBackground(bg);
  }

  sheetPlan.setColumnWidth(1, 150);
  sheetPlan.setColumnWidth(2, 500);
  sheetPlan.setColumnWidth(3, 150);
  sheetPlan.setColumnWidth(4, 120);
  sheetPlan.setFrozenRows(3);

  // --- Activer la feuille principale ---
  ss.setActiveSheet(sheetAnnonces);
  sheetAnnonces.setActiveSelection("A1");

  // --- Message de fin ---
  SpreadsheetApp.getUi().alert(
    '✅ Google Sheet créé avec succès !\n\n' +
    '📋 ' + offres.length + ' annonces chargées dans "📋 Annonces"\n' +
    '📊 Tableau de bord dans "📊 Suivi Candidatures"\n' +
    '🗺️ Plan d\'action dans "🗺️ Plan d\'action"\n\n' +
    '💡 Pensez à :\n' +
    '• Créer vos alertes LinkedIn et APEC\n' +
    '• Candidater en priorité chez Crescendo Restauration (Bordeaux)\n' +
    '• Contacter Restoria et RESO 35 directement\n\n' +
    'Bonne recherche ! 🚀'
  );
}
