/**
 * SCRIPT GOOGLE APPS - Veille emploi : Directeur des Opérations / Multi-sites
 * Axe Brest → Bordeaux | Secteur Restauration & transposable
 *
 * Comment l'utiliser :
 * 1. Ouvrez https://script.google.com
 * 2. Créez un nouveau projet
 * 3. Collez ce code dans l'éditeur
 * 4. Cliquez sur "Exécuter" → fonction createJobSheet()
 * 5. Acceptez les autorisations Google demandées
 * 6. Le Google Sheet se crée automatiquement dans votre Drive !
 */

function createJobSheet() {
  var ss = SpreadsheetApp.create("🍽️ Veille Emploi – Directeur Ops | Brest-Bordeaux");
  var sheet = ss.getActiveSheet();
  sheet.setName("Offres");

  // ──────────────────────────────────────────────
  // EN-TÊTES
  // ──────────────────────────────────────────────
  var headers = [
    "Statut", "Titre du Poste", "Entreprise", "Secteur",
    "Ville", "Région", "Contrat", "Salaire (€ brut/an)",
    "Date Publication", "Source", "Lien", "Missions clés",
    "Profil requis", "Notes perso"
  ];

  var headerRow = sheet.getRange(1, 1, 1, headers.length);
  headerRow.setValues([headers]);
  headerRow.setBackground("#1a1a2e");
  headerRow.setFontColor("#ffffff");
  headerRow.setFontWeight("bold");
  headerRow.setFontSize(11);
  sheet.setFrozenRows(1);

  // ──────────────────────────────────────────────
  // DONNÉES – offres collectées le 26/06/2026
  // ──────────────────────────────────────────────
  var jobs = [

    // ─── RESTAURATION COMMERCIALE ───────────────────────────────────────────

    [
      "À postuler",
      "Directeur Régional – Jules & John (enseigne burger gourmet)",
      "Crescendo Restauration",
      "Restauration commerciale / Franchise",
      "Bordeaux (33)",
      "Nouvelle-Aquitaine",
      "CDI – Statut cadre",
      "50 000 + 4 mois primes + voiture",
      "Mai 2026",
      "Jobintree / Bordeaux-Emplois",
      "https://www.jobintree.com/emplois/80164573.html",
      "Manager ~10 restaurants (zone Sud-Ouest). Garant du concept, P&L, recrutement, formation, HACCP. Déplacements réguliers (Tarbes, Pau, Dax, Béziers, Agen, Nîmes).",
      "Formation supérieure ou hôtelière. Expérience confirmée en gestion multi-sites. Leadership, sens commercial.",
      ""
    ],

    [
      "À postuler",
      "Directeur / Directrice de Restaurant – Jules & John & Crescendo",
      "Crescendo Restauration",
      "Restauration commerciale",
      "Nantes (44)",
      "Pays de la Loire",
      "CDI",
      "Non communiqué",
      "2026",
      "HelloWork",
      "https://www.hellowork.com/fr-fr/emplois/57755258.html",
      "Direction d'un restaurant Crescendo ou Jules & John à Nantes. Management équipe, P&L, qualité.",
      "Expérience direction restauration. Goût du challenge commercial.",
      ""
    ],

    [
      "À postuler",
      "Directeur Régional Restauration",
      "La Boucherie – Groupe Baudaire",
      "Restauration commerciale / Franchise",
      "Bretagne / Pays de la Loire / Gironde",
      "Bretagne – Pays de la Loire – Nouvelle-Aquitaine",
      "CDI",
      "Non communiqué (marché ~55-70K cadre)",
      "2026",
      "recrutement.la-boucherie.fr / LinkedIn",
      "https://recrutement.la-boucherie.fr/fr",
      "Animation réseau franchises La Boucherie, Poivre Rouge, Courtepaille. Management directeurs de sites. Développement CA, qualité, RH.",
      "Expérience direction multi-sites restauration. Connaissance univers franchise.",
      ""
    ],

    [
      "À postuler",
      "Directeur Régional – Restauration Rapide",
      "SEG Holding (O'Tacos / G La Dalle / Black & White Burger)",
      "Restauration rapide / Franchise",
      "Nantes Métropole (44)",
      "Pays de la Loire",
      "CDI",
      "Non communiqué",
      "2026",
      "Recherche web",
      "https://fr.indeed.com/q-o-tacos-emplois.html",
      "Supervision des enseignes de restauration rapide en Pays de la Loire. Management de directeurs de site, développement CA.",
      "Expérience restauration rapide multi-sites. Sens des opérations terrain.",
      ""
    ],

    // ─── RESTAURATION COLLECTIVE ─────────────────────────────────────────────

    [
      "À postuler",
      "Directeur de Site – Restauration Collective",
      "Elior Restauration",
      "Restauration collective",
      "Niort (79)",
      "Nouvelle-Aquitaine",
      "CDI",
      "Marché cadre ~45-60K",
      "24 juin 2026",
      "elior.fr / Indeed",
      "https://www.elior.fr/rejoignez-nous/offres-emploi",
      "Direction d'un site de restauration collective (entreprise, santé ou scolaire). Gestion des équipes, relation client, P&L, HACCP.",
      "Expérience restauration collective ou commerciale. Management d'équipe. Sens de la relation client grand compte.",
      ""
    ],

    [
      "À postuler",
      "Directeur de Site – Restauration Collective",
      "Elior Restauration",
      "Restauration collective",
      "Bretagne (29/35/56/22)",
      "Bretagne",
      "CDI",
      "Marché cadre ~45-60K",
      "2026",
      "Indeed (Elior Bretagne)",
      "https://fr.indeed.com/q-elior-restauration-l-bretagne-emplois.html",
      "Management site restauration collective en Bretagne. Rennes, Saint-Malo, Quimper, Louvigné. Alternance jour/soir, 1 WE/mois.",
      "Expérience restauration. Leadership opérationnel. Maîtrise HACCP.",
      ""
    ],

    [
      "À postuler",
      "Directeur / Directrice de Site",
      "Sodexo",
      "Restauration collective / Services",
      "Nantes (44)",
      "Pays de la Loire",
      "CDI",
      "Marché cadre ~45-65K (Glassdoor)",
      "2026",
      "Jobijoba / Glassdoor",
      "https://www.jobijoba.com/fr/emploi/Directeur+de+site_Sodexo",
      "Direction d'un site de restauration collective ou de services. Gestion multi-prestations, client grand compte, RH, P&L.",
      "Expérience restauration collective ou multi-sites. Sens commercial B2B.",
      ""
    ],

    [
      "À postuler",
      "Responsable de Secteur – Restauration Collective",
      "Sodexo",
      "Restauration collective",
      "Rennes (35)",
      "Bretagne",
      "CDI",
      "~36 000 + avantages",
      "2026",
      "Indeed / Sodexo.com",
      "https://www.sodexo.com/fr/working-at-sodexo/find-a-job",
      "Supervision de plusieurs sites de restauration collective. Lien entre équipes terrain et direction. Qualité, RH, relation client.",
      "Expérience restauration collective. Capacité à gérer plusieurs sites simultanément.",
      ""
    ],

    [
      "À postuler",
      "Directeur de Site – Restauration Collective",
      "Compass Group France / Eurest",
      "Restauration collective",
      "Nantes / Rennes (44/35)",
      "Pays de la Loire – Bretagne",
      "CDI",
      "Marché cadre ~50-65K",
      "2026",
      "directemploi.com / Meteojob",
      "https://www.compass-group.fr/fr/rejoignez-nous/voir-les-offres-demploi/",
      "Management stratégique d'un ou plusieurs sites (Eurest, Medirest, Scolarest). Développement de la stratégie de restauration, relation client, gestion équipe.",
      "Expérience restauration collective ou hôtellerie. Sens du service grand compte.",
      ""
    ],

    [
      "À postuler",
      "Chef de Secteur (≈ Directeur des Opérations Terrain)",
      "API Restauration",
      "Restauration collective",
      "Bretagne (29/35/56/22)",
      "Bretagne",
      "CDI",
      "38 000 – 40 000 + 13e mois",
      "2026",
      "apirecrute.com / Hellowork",
      "https://www.apirecrute.com/jobs",
      "Rattaché au Directeur Régional. Gestion autonome d'un portefeuille clients (entreprises, éducation, médico-social). Déplacements sur la région.",
      "Expérience restauration. Sens de la gestion de compte client. Autonomie.",
      ""
    ],

    // ─── DOMAINES TRANSPOSABLES ──────────────────────────────────────────────

    [
      "À explorer",
      "Directeur des Opérations – Services (énergie, FM, multi-sites)",
      "Rethic",
      "Services / Ingénierie (transposable)",
      "Nantes (44)",
      "Pays de la Loire",
      "CDI – À pourvoir dès que possible",
      "À négocier selon profil",
      "2026",
      "nantes-emplois.com",
      "https://www.nantes-emplois.com/emplois/79686179.html",
      "Leadership opérationnel d'une équipe en environnement PME. Gestion multi-projets, relation client, performance. Profil à la fois managérial et opérationnel.",
      "Leadership, agilité intellectuelle, management d'équipe. Profil orienté résultats.",
      "Secteur énergie/FM – compétences transposables management ops"
    ],

    [
      "À explorer",
      "Field Service Director (Superviseur Réseau Franchisés)",
      "McDonald's France",
      "Restauration rapide / Franchise",
      "France Ouest (itinérant)",
      "Bretagne – Pays de la Loire – Nouvelle-Aquitaine",
      "CDI – Cadre",
      "Marché ~65-80K + bonus",
      "2026",
      "welcometothejungle.com / mcdonalds-recrute.fr",
      "https://www.mcdonalds-recrute.fr/",
      "Supervision de ~10-15 restaurants franchisés. Garant des standards opérationnels, formation, développement commercial des franchisés.",
      "Expérience opérationnelle restauration rapide. Capacité à influencer sans autorité directe. Sens du terrain.",
      "Postes peu visibles en ligne, souvent recrutement interne/réseau"
    ],

  ];

  // ──────────────────────────────────────────────
  // ÉCRITURE DES DONNÉES
  // ──────────────────────────────────────────────
  if (jobs.length > 0) {
    sheet.getRange(2, 1, jobs.length, headers.length).setValues(jobs);
  }

  // ──────────────────────────────────────────────
  // MISE EN FORME
  // ──────────────────────────────────────────────

  // Largeurs de colonnes
  var colWidths = [100, 280, 200, 180, 140, 160, 130, 150, 110, 140, 280, 400, 250, 200];
  for (var i = 0; i < colWidths.length; i++) {
    sheet.setColumnWidth(i + 1, colWidths[i]);
  }

  // Hauteur de lignes
  sheet.setRowHeight(1, 35);
  for (var r = 2; r <= jobs.length + 1; r++) {
    sheet.setRowHeight(r, 80);
  }

  // Wrapping
  sheet.getRange(1, 1, jobs.length + 1, headers.length).setWrap(true);

  // Couleurs par statut
  var statusColors = {
    "À postuler":  "#e8f5e9",  // vert clair
    "À explorer":  "#fff8e1",  // jaune clair
    "Postulé":     "#e3f2fd",  // bleu clair
    "Refusé":      "#fce4ec",  // rouge clair
    "En cours":    "#f3e5f5",  // violet clair
  };

  for (var r = 2; r <= jobs.length + 1; r++) {
    var status = sheet.getRange(r, 1).getValue();
    var color = statusColors[status] || "#ffffff";
    sheet.getRange(r, 1, 1, headers.length).setBackground(color);
  }

  // Alternance légère pour les colonnes clés
  var linkCol = sheet.getRange(2, 11, jobs.length, 1);
  linkCol.setFontColor("#1a73e8");

  // Bordures
  sheet.getRange(1, 1, jobs.length + 1, headers.length)
    .setBorder(true, true, true, true, true, true, "#cccccc", SpreadsheetApp.BorderStyle.SOLID);

  // Filtre
  var filterRange = sheet.getRange(1, 1, jobs.length + 1, headers.length);
  filterRange.createFilter();

  // Alignement vertical
  sheet.getRange(1, 1, jobs.length + 1, headers.length).setVerticalAlignment("top");

  // ──────────────────────────────────────────────
  // ONGLET LÉGENDE / SOURCES
  // ──────────────────────────────────────────────
  var legend = ss.insertSheet("📋 Sources & Méthode");
  legend.setTabColor("#4285F4");

  var legendData = [
    ["SOURCES CONSULTÉES", "URL", "Statut accès"],
    ["APEC.fr", "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=directeur+des+operations+restauration", "✅ Résultats via search"],
    ["HelloWork", "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_nouvelle-aquitaine.html", "✅ Résultats via search"],
    ["Indeed.fr", "https://fr.indeed.com/q-directeur-la-restauration-emplois.html", "✅ Résultats via search"],
    ["Jobintree", "https://www.jobintree.com/emplois/80164573.html", "✅ Résultats via search"],
    ["Bordeaux-Emplois", "https://www.bordeaux-emplois.com/emplois/78719614.html", "✅ Résultats via search"],
    ["Crescendo Restauration (offres)", "https://www.crescendo-restauration.fr/offres-emplois/", "📋 Page directe"],
    ["La Boucherie – Groupe Baudaire", "https://recrutement.la-boucherie.fr/fr", "📋 Page directe"],
    ["API Restauration", "https://www.apirecrute.com/jobs", "📋 Page directe"],
    ["Elior Offres", "https://www.elior.fr/rejoignez-nous/offres-emploi", "📋 Page directe"],
    ["Sodexo Carrières", "https://www.sodexo.com/fr/working-at-sodexo/find-a-job", "📋 Page directe"],
    ["Compass Group France", "https://www.compass-group.fr/fr/rejoignez-nous/voir-les-offres-demploi/", "📋 Page directe"],
    ["McDonald's Recrute", "https://www.mcdonalds-recrute.fr/", "📋 Page directe"],
    ["LinkedIn Jobs", "https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois", "📋 Page directe"],
    ["", "", ""],
    ["MOTS-CLÉS RECOMMANDÉS POUR VOS ALERTES", "", ""],
    ["Directeur des opérations restauration", "", ""],
    ["Directeur multi-sites restauration", "", ""],
    ["Directeur régional restauration", "", ""],
    ["Area Manager restauration", "", ""],
    ["Directeur de site restauration collective", "", ""],
    ["Superviseur de secteur CHR", "", ""],
    ["", "", ""],
    ["CONSEILS DE CANDIDATURE", "", ""],
    ["Configurez des alertes email sur APEC, Indeed, LinkedIn et HelloWork", "", ""],
    ["Contactez directement les DRH de Elior, Sodexo, Compass, API (LinkedIn)", "", ""],
    ["Ciblez les cabinets Michael Page, Page Personnel, Heidrick, Lobster Recrutement (Bordeaux)", "", ""],
    ["Activez votre profil LinkedIn en mode 'Open to Work' (visible recruteurs uniquement)", "", ""],
    ["Rejoignez le réseau APCMA/UMIH pour les contacts secteur restauration Bretagne/Aquitaine", "", ""],
  ];

  legend.getRange(1, 1, legendData.length, 3).setValues(legendData);
  legend.getRange(1, 1, 1, 3).setBackground("#1a1a2e").setFontColor("#ffffff").setFontWeight("bold");
  legend.getRange(16, 1).setFontWeight("bold").setBackground("#e8f5e9");
  legend.getRange(24, 1).setFontWeight("bold").setBackground("#e3f2fd");
  legend.setColumnWidth(1, 400);
  legend.setColumnWidth(2, 500);
  legend.setColumnWidth(3, 150);

  // ──────────────────────────────────────────────
  // ONGLET SUIVI CANDIDATURES
  // ──────────────────────────────────────────────
  var tracking = ss.insertSheet("📊 Suivi Candidatures");
  tracking.setTabColor("#34A853");

  var trackHeaders = [
    "Entreprise", "Poste", "Date Candidature", "Méthode",
    "Contact RH", "Statut", "Date Relance", "Notes", "Suite"
  ];
  var trackHeaderRange = tracking.getRange(1, 1, 1, trackHeaders.length);
  trackHeaderRange.setValues([trackHeaders]);
  trackHeaderRange.setBackground("#34A853").setFontColor("#ffffff").setFontWeight("bold");
  tracking.setFrozenRows(1);

  var statusValidation = SpreadsheetApp.newDataValidation()
    .requireValueInList(["À envoyer", "CV envoyé", "Relancé", "Entretien 1", "Entretien 2", "Offre reçue", "Accepté", "Refusé"], true)
    .build();
  tracking.getRange(2, 6, 50, 1).setDataValidation(statusValidation);

  for (var c = 0; c < trackHeaders.length; c++) {
    tracking.setColumnWidth(c + 1, [200, 250, 130, 130, 200, 130, 130, 300, 200][c]);
  }

  // ──────────────────────────────────────────────
  // RETOUR URL
  // ──────────────────────────────────────────────
  var url = ss.getUrl();
  Logger.log("✅ Google Sheet créé : " + url);

  // Popup de confirmation
  SpreadsheetApp.getUi().alert(
    "✅ Sheet créé avec succès !\n\n" +
    jobs.length + " offres d'emploi chargées.\n\n" +
    "3 onglets disponibles :\n" +
    "  📋 Offres – toutes les annonces\n" +
    "  📋 Sources & Méthode\n" +
    "  📊 Suivi Candidatures\n\n" +
    "URL : " + url
  );

  return url;
}
