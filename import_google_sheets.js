/**
 * Google Apps Script — à coller dans script.google.com
 * Crée un Google Sheet "Offres Emploi Direction Restauration" avec les données
 * et une mise en forme automatique.
 *
 * USAGE:
 *   1. Ouvrir script.google.com
 *   2. Créer un nouveau projet
 *   3. Coller ce code
 *   4. Cliquer sur "Exécuter" (fonction createJobSheet)
 *   5. Un Google Sheet est créé dans votre Drive
 */

function createJobSheet() {
  const ss = SpreadsheetApp.create("Offres Emploi Direction Restauration — Brest→Bordeaux");
  const sheet = ss.getActiveSheet();
  sheet.setName("Offres");

  // ── En-têtes ──────────────────────────────────────────────────────────────
  const headers = [
    "Poste", "Entreprise", "Domaine", "Ville", "Région",
    "Contrat", "Salaire", "Description", "Statut",
    "Date publication", "Lien / Source", "Action"
  ];

  const data = [
    headers,
    [
      "Directeur Régional (Jules & John)",
      "Crescendo Restauration",
      "Restauration traditionnelle / Chaîne",
      "Bordeaux",
      "Nouvelle-Aquitaine",
      "CDI — Cadre",
      "≥ 50 K€ brut/an + bonus (4 mois) + véhicule",
      "Management ~10 restaurants Jules & John. Zone: Bordeaux + sud (Tarbes, Pau, Dax, St Jean de Luz, Béziers, Agen, Nîmes). Missions: commercial, RH, gestion, technique.",
      "✅ CONFIRMÉE",
      "Juin 2026",
      "https://www.bordeaux-emplois.com/emplois/78719614.html",
      "Postuler"
    ],
    [
      "Directeur des Opérations Restauration H/F",
      "Cabinet H&R Recrutement (client confidentiel)",
      "Hôtellerie-Restauration multi-sites",
      "Bordeaux",
      "Nouvelle-Aquitaine",
      "CDI",
      "NC (Bac+5 requis)",
      "Définir et implémenter la stratégie des restaurants du groupe. Multi-sites H&R ou HPA. Minimum 5 ans d'expérience en direction opérations multi-sites requis.",
      "✅ CONFIRMÉE",
      "2026",
      "https://www.glassdoor.fr/job-listing/directeur-des-operations-restauration-hf-hr-recrutement-JV_IC2986820_KO0,40_KE41,55.htm?jl=1007324840137",
      "Postuler via Glassdoor"
    ],
    [
      "Directeur de Restaurant",
      "Popeyes France",
      "Restauration rapide",
      "Nantes",
      "Pays de la Loire",
      "CDI — Temps plein",
      "NC",
      "Directeur d'un restaurant Popeyes à Nantes. 2-3 ans exp en restauration rapide ou GD requis. Gestion compte exploitation + équipes. Évolution nationale possible.",
      "✅ CONFIRMÉE",
      "Avril 2026",
      "https://www.hellowork.com/fr-fr/emplois/75929129.html",
      "Postuler via HelloWork"
    ],
    [
      "Responsable de Secteur Centre Ouest / Bretagne H/F",
      "Elior",
      "Restauration collective (EHPAD)",
      "Lorient",
      "Bretagne",
      "CDI",
      "NC",
      "Supervision 23 restaurants (EHPAD), 92 collaborateurs, 6 M€ CA. Périmètre dpts 22, 29, 56. Encadrement directeurs de restaurant et développement CA.",
      "✅ CONFIRMÉE",
      "2025-2026",
      "https://www.wizbii.com/company/elior/job/responsable-de-secteur-centre-ouest-bretagne-h-f",
      "Postuler via Wizbii"
    ],
    [
      "Responsable Régional d'Exploitation en Restauration Collective F/H",
      "Elior",
      "Restauration collective",
      "Ouest France",
      "Bretagne / Pays de la Loire",
      "CDI",
      "NC",
      "Rattaché(e) au Directeur Régional, accompagnement opérationnel multi-sites sur aspects commerciaux, RH, techniques et qualité de service.",
      "✅ CONFIRMÉE",
      "2026",
      "https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-regional-dexploitation-en-restauration",
      "Postuler via Elior.fr"
    ],
    [
      "Directeur de Région Bretagne (22/29/35) F/H",
      "Groupe Randstad France",
      "Travail temporaire (multi-sites transposable)",
      "Rennes",
      "Bretagne",
      "CDI",
      "NC",
      "Élaboration stratégie régionale, management équipes opérationnelles et fonctionnelles, pilotage objectifs commerciaux et performances économiques. Réf: AADE35.",
      "✅ CONFIRMÉE",
      "Avril 2026",
      "https://www.welcometothejungle.com/fr/companies/groupe-randstad/jobs/directeur-de-region-bretagne-22-29-35-f-h_rennes",
      "Postuler via Welcome to the Jungle"
    ],
    [
      "Directeur Régional Grand Ouest",
      "Groupe Réside Etudes",
      "Résidences étudiantes (direction multi-sites transposable)",
      "Nantes (idéalement) / Bordeaux",
      "Pays de la Loire / Nouvelle-Aquitaine",
      "CDI",
      "NC",
      "Gestion ~20 résidences étudiantes sur le grand ouest. Forte dimension management multi-établissements directement transposable depuis la restauration.",
      "✅ CONFIRMÉE",
      "2026",
      "https://www.hellowork.com/fr-fr/emplois/77896200.html",
      "Postuler via HelloWork"
    ],
    [
      "Directeur Régional (18 offres actives)",
      "Sodexo",
      "Restauration collective",
      "Bordeaux / Nantes / Ouest",
      "Nouvelle-Aquitaine / Pays de la Loire",
      "CDI",
      "NC",
      "18 offres de Directeur Régional Sodexo référencées. Restauration collective entreprises, santé, enseignement. Plusieurs postes en zones Bordeaux et Nantes.",
      "🔍 À VÉRIFIER",
      "Juin 2026",
      "https://www.jobijoba.com/fr/emploi/Directeur+regional_Sodexo",
      "Voir toutes les offres Sodexo"
    ],
    [
      "Directeur des Opérations (4 offres actives)",
      "Sodexo",
      "Restauration collective",
      "Bordeaux / Ouest",
      "Nouvelle-Aquitaine",
      "CDI",
      "NC",
      "4 offres de Directeur des Opérations Sodexo référencées. Supervision multi-sites restauration collective.",
      "🔍 À VÉRIFIER",
      "Juin 2026",
      "https://www.hellowork.com/fr-fr/entreprises/sodexo-61461/metier_directeur-des-operations.html",
      "Voir toutes les offres Sodexo"
    ],
    [
      "Directeur Régional",
      "Compass Group France",
      "Restauration collective",
      "Bretagne / Pays de la Loire / Nouvelle-Aquitaine",
      "Ouest France",
      "CDI",
      "NC",
      "Leader mondial restauration collective. Offres de Directeur Régional dans les régions Ouest. Supervision multi-sites entreprises, santé, enseignement.",
      "🔍 À VÉRIFIER",
      "Juin 2026",
      "https://recrute.compass-group.fr/fr/annonces",
      "Voir le portail Compass"
    ],
    [
      "Directeur Régional (toutes offres Bretagne)",
      "Hellowork — Agrégateur",
      "Tous secteurs",
      "Bretagne",
      "Bretagne",
      "CDI/CDD",
      "NC",
      "350+ offres de Directeur Régional en Bretagne. Filtrer par secteur Hôtellerie-Restauration pour cibler les offres pertinentes.",
      "🔗 LIEN RECHERCHE",
      "Mai 2025",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_bretagne.html",
      "Recherche à filtrer"
    ],
    [
      "Directeur Régional (toutes offres PDL)",
      "Hellowork — Agrégateur",
      "Tous secteurs",
      "Pays de la Loire",
      "Pays de la Loire",
      "CDI/CDD",
      "NC",
      "20+ offres de Directeur Régional en Pays de la Loire. Filtrer par secteur restauration.",
      "🔗 LIEN RECHERCHE",
      "Mars 2026",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_pays-de-la-loire.html",
      "Recherche à filtrer"
    ],
    [
      "Directeur Régional (toutes offres Nouvelle-Aquitaine)",
      "Hellowork — Agrégateur",
      "Tous secteurs",
      "Nouvelle-Aquitaine",
      "Nouvelle-Aquitaine",
      "CDI/CDD",
      "NC",
      "50+ offres de Directeur Régional en Nouvelle-Aquitaine. Filtrer par secteur restauration.",
      "🔗 LIEN RECHERCHE",
      "Janvier 2026",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_nouvelle-aquitaine.html",
      "Recherche à filtrer"
    ],
    [
      "Directeur de restaurant (Nouvelle-Aquitaine)",
      "Hellowork — Agrégateur",
      "Restauration",
      "Nouvelle-Aquitaine",
      "Nouvelle-Aquitaine",
      "CDI/CDD",
      "NC",
      "200+ offres de Directeur de Restaurant en Nouvelle-Aquitaine.",
      "🔗 LIEN RECHERCHE",
      "Janvier 2026",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_nouvelle-aquitaine.html",
      "Recherche à filtrer"
    ],
    [
      "Directeur des Opérations (Nantes)",
      "Indeed — Agrégateur",
      "Tous secteurs",
      "Nantes",
      "Pays de la Loire",
      "CDI/CDD",
      "NC",
      "200+ offres Directeur des Opérations à Nantes sur Indeed. Filtrer par restauration / hôtellerie.",
      "🔗 LIEN RECHERCHE",
      "Mai 2026",
      "https://fr.indeed.com/Nantes-(44)-Emplois-Directeur-Des-Op%C3%A9rations",
      "Recherche à filtrer"
    ],
    [
      "Direction régionale Hôtellerie (APEC Bretagne)",
      "APEC — Agrégateur cadres",
      "Hôtellerie-Restauration",
      "Bretagne",
      "Bretagne",
      "CDI Cadre",
      "NC",
      "Offres APEC: Direction régionale et d'agence en Hôtellerie-Restauration en Bretagne. Plateforme dédiée cadres.",
      "🔗 LIEN RECHERCHE",
      "2026",
      "https://www.apec.fr/candidat/recherche-emploi.html/emploi?fonctions=101787&secteursActivite=101769",
      "Recherche APEC"
    ],
    [
      "Directeur Régional Restauration",
      "L'Hôtellerie-Restauration — Agrégateur spécialisé",
      "Restauration",
      "Ouest France",
      "Bretagne / Pays de la Loire / Nouvelle-Aquitaine",
      "CDI",
      "NC",
      "Plateforme spécialisée H&R: offres de Directeur Régional. Filtrer par région Bretagne, PDL ou Nouvelle-Aquitaine.",
      "🔗 LIEN RECHERCHE",
      "2026",
      "https://www.lhotellerie-restauration.fr/emploi-directeur-regional",
      "Recherche directe"
    ],
    [
      "Directeur de restaurant (France Travail)",
      "France Travail — Agrégateur",
      "Hôtellerie-Restauration",
      "Bretagne / PDL / NA",
      "Ouest France",
      "CDI",
      "NC",
      "Offres France Travail directeur de restaurant en hôtellerie-restauration. Filtrer par localisation Ouest.",
      "🔗 LIEN RECHERCHE",
      "2026",
      "https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10",
      "Recherche France Travail"
    ],
    [
      "Directeur Régional (surveiller ouverture Ouest)",
      "Crescendo Restauration",
      "Restauration traditionnelle / Chaîne",
      "France Ouest (à surveiller)",
      "Toute France",
      "CDI — Cadre",
      "NC",
      "Crescendo recrute régulièrement des DR. Offre Grand Est visible, surveiller ouverture Ouest (Bretagne/PDL/NA). Postuler en candidature spontanée pour ces zones.",
      "📌 CANDIDATURE SPONTANÉE",
      "2026",
      "http://www.crescendo-restauration.fr/offres-emplois/",
      "Candidature spontanée"
    ],
    [
      "Directeur Régional H&R (mandats en cours)",
      "Lobster Recrutement — Cabinet CHR Bordeaux",
      "Hôtellerie-Restauration",
      "Bordeaux / Gironde",
      "Nouvelle-Aquitaine",
      "CDI",
      "NC",
      "Cabinet spécialisé CHR à Bordeaux (gastronomie, oenotourisme). Mandatés par groupes de restauration pour postes de direction. Contacter directement pour mandats en cours.",
      "📞 CABINET À CONTACTER",
      "2026",
      "https://www.lobster-recrutement.com/cabinet/bordeaux",
      "Contacter le cabinet"
    ],
    [
      "Directeur opérations cadre dirigeant (mandats en cours)",
      "ADEIS RH — Cabinet Brest/Rennes/Nantes",
      "Tous secteurs cadres dirigeants",
      "Brest / Rennes / Nantes",
      "Bretagne / Pays de la Loire",
      "CDI Cadre",
      "NC",
      "Cabinet chasseur de tête spécialisé cadres dirigeants, basé Brest, Rennes, Nantes, Paris. Mandats en restauration ou domaines transposables (direction multi-sites, opérations).",
      "📞 CABINET À CONTACTER",
      "2026",
      "https://www.adeis-rh.com/intervention-en-cours.php",
      "Contacter le cabinet"
    ]
  ];

  // ── Écriture des données ───────────────────────────────────────────────────
  sheet.getRange(1, 1, data.length, data[0].length).setValues(data);

  // ── Mise en forme de l'en-tête ─────────────────────────────────────────────
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1a3a5c");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);

  // ── Mise en forme par statut ───────────────────────────────────────────────
  const lastRow = data.length;
  for (let i = 2; i <= lastRow; i++) {
    const statut = sheet.getRange(i, 9).getValue();
    const rowRange = sheet.getRange(i, 1, 1, headers.length);
    if (statut.includes("CONFIRMÉE")) {
      rowRange.setBackground("#d4edda"); // vert clair
    } else if (statut.includes("VÉRIFIER")) {
      rowRange.setBackground("#fff3cd"); // jaune clair
    } else if (statut.includes("LIEN")) {
      rowRange.setBackground("#d1ecf1"); // bleu clair
    } else if (statut.includes("CABINET")) {
      rowRange.setBackground("#f8d7da"); // rose clair
    } else if (statut.includes("SPONTANÉE")) {
      rowRange.setBackground("#e2d9f3"); // violet clair
    }
  }

  // ── Largeurs de colonnes ───────────────────────────────────────────────────
  sheet.setColumnWidth(1, 280);  // Poste
  sheet.setColumnWidth(2, 220);  // Entreprise
  sheet.setColumnWidth(3, 200);  // Domaine
  sheet.setColumnWidth(4, 130);  // Ville
  sheet.setColumnWidth(5, 150);  // Région
  sheet.setColumnWidth(6, 130);  // Contrat
  sheet.setColumnWidth(7, 180);  // Salaire
  sheet.setColumnWidth(8, 400);  // Description
  sheet.setColumnWidth(9, 150);  // Statut
  sheet.setColumnWidth(10, 130); // Date
  sheet.setColumnWidth(11, 300); // Lien
  sheet.setColumnWidth(12, 200); // Action

  // ── Figer la première ligne ────────────────────────────────────────────────
  sheet.setFrozenRows(1);

  // ── Filtre automatique ─────────────────────────────────────────────────────
  sheet.getRange(1, 1, data.length, headers.length).createFilter();

  // ── Ajout onglet Légende ───────────────────────────────────────────────────
  const legendSheet = ss.insertSheet("Légende & Conseils");
  const legendData = [
    ["Légende des statuts", ""],
    ["✅ CONFIRMÉE", "Offre vérifiée, détails connus. Postuler en priorité."],
    ["🔍 À VÉRIFIER", "Offre trouvée via agrégateur, à confirmer directement sur la plateforme."],
    ["🔗 LIEN RECHERCHE", "Lien vers une page de recherche groupée. Filtrer par restauration / localisation."],
    ["📌 CANDIDATURE SPONTANÉE", "Poste non ouvert mais entreprise qui recrute régulièrement. Envoyer CV en spontané."],
    ["📞 CABINET À CONTACTER", "Cabinet de recrutement spécialisé. Contacter directement pour les mandats en cours."],
    ["", ""],
    ["Conseils de recherche", ""],
    ["Mots-clés recommandés", "Directeur des opérations, Directeur régional, Directeur multi-sites, Responsable de secteur, Directeur d'exploitation"],
    ["Zones géographiques", "Bretagne (22, 29, 35, 56), Pays de la Loire (44, 49, 53, 72, 85), Nouvelle-Aquitaine (16, 17, 24, 33, 40, 47, 64, 79, 86, 87)"],
    ["Plateformes prioritaires", "APEC (cadres), LinkedIn, Cadremploi, L'Hôtellerie-Restauration, France Travail, HelloWork"],
    ["Cabinets spécialisés H&R", "Lobster (Bordeaux), H&R Expert Recrutement, ADEIS RH (Brest/Rennes/Nantes), Michael Page Hospitality"],
    ["Groupes à approcher en spontané", "Crescendo Restauration, McDonald's, Del Arte (Le Duff), Autogrill, Elior, Sodexo, Compass Group, Popeyes, Burger King"],
    ["", ""],
    ["Date de mise à jour", new Date().toLocaleDateString("fr-FR")]
  ];
  legendSheet.getRange(1, 1, legendData.length, 2).setValues(legendData);
  legendSheet.setColumnWidth(1, 250);
  legendSheet.setColumnWidth(2, 600);
  legendSheet.getRange(1, 1).setFontWeight("bold").setFontSize(13);
  legendSheet.getRange(8, 1).setFontWeight("bold").setFontSize(13);

  // ── Résultat ───────────────────────────────────────────────────────────────
  const url = ss.getUrl();
  Logger.log("✅ Google Sheet créé : " + url);
  SpreadsheetApp.getUi().alert("Sheet créé !\n\n" + url);
}
