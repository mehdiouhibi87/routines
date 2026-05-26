/**
 * 🍽️ SCRIPT GOOGLE APPS - Offres d'emploi Directeur Opérations Restauration
 * Zone: Brest → Bordeaux
 *
 * INSTRUCTIONS D'UTILISATION:
 * 1. Ouvrir Google Sheets (sheets.google.com) → créer un nouveau fichier
 * 2. Extensions → Apps Script
 * 3. Coller tout ce script → Sauvegarder
 * 4. Cliquer sur "Exécuter" → choisir la fonction "creerFeuilleCandidatures"
 * 5. Autoriser les permissions demandées
 * 6. Votre feuille sera remplie automatiquement ! 🎉
 */

// ─────────────────────────────────────────────
// DONNÉES DES OFFRES D'EMPLOI
// ─────────────────────────────────────────────

const OFFRES_EMPLOI = [
  {
    interet: "⭐⭐⭐⭐⭐",
    statut: "À postuler",
    titre: "Directeur Régional (H/F)",
    entreprise: "CRESCENDO RESTAURATION (Jules & John)",
    ville: "Bordeaux",
    region: "Nouvelle-Aquitaine",
    contrat: "CDI",
    salaire: "50 000€+ /an + 4 mois primes + voiture",
    secteur: "Restauration commerciale multi-sites",
    description: "Management ~10 restaurants Jules & John (zone Sud: Bordeaux, Tarbes, Pau, Dax, St Jean de Luz, Béziers, Agen, Nîmes). Responsabilité P&L, RH, qualité HACCP, développement commercial. Statut cadre. Déplacements réguliers.",
    lien: "https://www.bordeaux-emplois.com/emplois/78719614.html",
    source: "bordeaux-emplois.com",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐⭐",
    statut: "À postuler",
    titre: "Directeur de Restaurant (H/F)",
    entreprise: "CRESCENDO RESTAURATION (Jules & John)",
    ville: "Thouaré sur Loire (44)",
    region: "Pays de la Loire",
    contrat: "CDI",
    salaire: "À négocier",
    secteur: "Restauration commerciale",
    description: "Direction restaurant Jules & John agglomération nantaise. Management équipe, P&L.",
    lien: "https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-jj-thouare/",
    source: "crescendo-restauration.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐",
    statut: "À postuler",
    titre: "Directeur de Restaurant (H/F)",
    entreprise: "CRESCENDO RESTAURATION",
    ville: "Aire-sur-l'Adour (40)",
    region: "Nouvelle-Aquitaine",
    contrat: "CDI",
    salaire: "À négocier",
    secteur: "Restauration commerciale",
    description: "Direction restaurant Crescendo dans les Landes (40). Proche zone Bordeaux.",
    lien: "https://www.crescendo-restauration.fr/offre-demploi/directeur/",
    source: "crescendo-restauration.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐",
    statut: "À postuler",
    titre: "Directeur de Restaurant (H/F)",
    entreprise: "CRESCENDO RESTAURATION",
    ville: "Saumur (49)",
    region: "Pays de la Loire",
    contrat: "CDI",
    salaire: "À négocier",
    secteur: "Restauration commerciale",
    description: "Direction restaurant Crescendo à Saumur. Maine-et-Loire.",
    lien: "https://www.crescendo-restauration.fr/offre-demploi/directeur-de-restaurant-h-f-crescendo-saumur/",
    source: "crescendo-restauration.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐⭐",
    statut: "À postuler",
    titre: "Directeur/Directrice d'Unité de Gestion - Pôle Restauration",
    entreprise: "CROUS de Nantes Pays de la Loire",
    ville: "Nantes (44)",
    region: "Pays de la Loire",
    contrat: "Fonction publique",
    salaire: "Grille FPE",
    secteur: "Restauration collective / Enseignement sup.",
    description: "3 restaurants universitaires (La Chantrerie, Oniris, La Fleuriaye) + 3 cafétérias. 2500-3000 repas/jour. Réf 2026-2157034.",
    lien: "https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/",
    source: "choisirleservicepublic.gouv.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐⭐⭐",
    statut: "À postuler",
    titre: "Responsable Régional d'Exploitation Restauration Collective (F/H)",
    entreprise: "ELIOR",
    ville: "Région Ouest (à localiser sur le site)",
    region: "Bretagne / Pays de la Loire",
    contrat: "CDI cadre",
    salaire: "À négocier",
    secteur: "Restauration collective",
    description: "Coaching multi-sites, déploiement marketing, QHSE, analyse rentabilité. Elior = n°1 restauration collective France (340+ restaurants).",
    lien: "https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-regional-dexploitation-en-restauration",
    source: "elior.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐⭐",
    statut: "À vérifier sur le site",
    titre: "Directeur de Secteur - Management Opérationnel (H/F)",
    entreprise: "SODEXO",
    ville: "Loire-Atlantique (44)",
    region: "Pays de la Loire",
    contrat: "CDI cadre",
    salaire: "À négocier",
    secteur: "Restauration collective / Services",
    description: "Management opérationnel multi-sites. Budget. Animation équipes. Plusieurs refs 2026 disponibles (2026-51002, 2026-50816…).",
    lien: "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
    source: "sodexo-recrute.talent-soft.com",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐",
    statut: "À vérifier sur le site",
    titre: "Directeur de Cuisine Centrale (H/F)",
    entreprise: "SODEXO",
    ville: "Nouvelle-Aquitaine (Bordeaux area)",
    region: "Nouvelle-Aquitaine",
    contrat: "CDI",
    salaire: "À négocier",
    secteur: "Restauration collective",
    description: "Direction cuisine centrale. Management production. Nouvelle-Aquitaine.",
    lien: "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
    source: "sodexo-recrute.talent-soft.com",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐",
    statut: "À contacter",
    titre: "Directeur Régional H/F",
    entreprise: "De Graët Consulting (cabinet)",
    ville: "Bretagne",
    region: "Bretagne",
    contrat: "CDI",
    salaire: "À négocier",
    secteur: "Multi-secteurs (dont restauration)",
    description: "Cabinet recrutement cadres. Présent Nantes/Bordeaux/Paris/Lyon. Pilotage région, management directeurs.",
    lien: "https://www.talentdetection.com/de-graet-consulting/offre-53998-cbs354",
    source: "talentdetection.com",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐",
    statut: "À explorer",
    titre: "Directeur/Directrice de la Restauration (H/F)",
    entreprise: "Groupe (confidentiel via Glassdoor)",
    ville: "Rennes (35)",
    region: "Bretagne",
    contrat: "CDI 35h",
    salaire: "Non communiqué",
    secteur: "Restauration multi-sites",
    description: "Recrutement actif. Direction restauration sur territoire breton. Offre Glassdoor.",
    lien: "https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm",
    source: "glassdoor.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
  {
    interet: "⭐⭐⭐⭐⭐",
    statut: "À explorer",
    titre: "Directeur des Opérations Restauration - MULTI-OFFRES APEC",
    entreprise: "Multiples entreprises",
    ville: "Bretagne / Pays de la Loire / Bordeaux",
    region: "Multi-régions",
    contrat: "CDI cadre",
    salaire: "Selon profil cadre",
    secteur: "Restauration (tous sous-secteurs)",
    description: "Plateforme APEC = offres cadres exclusivement. Plusieurs offres actives sur l'arc Atlantique. À consulter en priorité.",
    lien: "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
    source: "apec.fr",
    date: new Date().toLocaleDateString('fr-FR'),
  },
];

const JOBBOARDS = [
  { plateforme: "🏆 APEC.fr", lien: "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration", offres: "~20-50", specificite: "Cadres uniquement. PRIORITÉ ABSOLUE.", frequence: "🔴 Quotidien" },
  { plateforme: "🏆 LinkedIn Jobs", lien: "https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois", offres: "1000+", specificite: "Réseau pro + offres. Activer alerte emploi.", frequence: "🔴 Quotidien" },
  { plateforme: "🏆 L'Hôtellerie-Restauration", lien: "https://www.lhotellerie-restauration.fr/emplois/direction", offres: "50-200", specificite: "Référence sectorielle CHR.", frequence: "🔴 Quotidien" },
  { plateforme: "Indeed.fr", lien: "https://fr.indeed.com/emplois?q=directeur+operations+restauration&l=Bretagne&radius=100", offres: "2000+", specificite: "Plus gros agrégateur France.", frequence: "🟡 2x/semaine" },
  { plateforme: "HelloWork", lien: "https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html", offres: "374 Bretagne", specificite: "Bon ciblage région Ouest.", frequence: "🟡 2x/semaine" },
  { plateforme: "France Travail", lien: "https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10", offres: "Variable", specificite: "Offres publiques CDI.", frequence: "🟡 2x/semaine" },
  { plateforme: "Michael Page HRT", lien: "https://www.michaelpage.fr/jobs/direction-de-restaurant", offres: "~20-50", specificite: "Cabinet premium cadres HRT.", frequence: "🟢 Hebdo" },
  { plateforme: "Crescendo Restauration", lien: "https://www.crescendo-restauration.fr/offres-emplois/", offres: "10-20", specificite: "Employeur direct. Groupe en croissance.", frequence: "🟢 Hebdo" },
  { plateforme: "Elior Recrutement", lien: "https://www.elior.fr/nous-rejoindre/offres-emploi", offres: "705 total", specificite: "N°1 restauration collective France.", frequence: "🟢 Hebdo" },
  { plateforme: "Sodexo Recrutement", lien: "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612", offres: "13 management", specificite: "Leader mondial restauration collective.", frequence: "🟢 Hebdo" },
  { plateforme: "Compass Group France", lien: "https://recrute.compass-group.fr/fr/annonces", offres: "Variable", specificite: "Leader mondial. Nombreux postes France.", frequence: "🟢 Hebdo" },
  { plateforme: "Ansamble (Elior Group)", lien: "https://www.ansamble.fr/rejoignez-nous/offres-emploi", offres: "Variable", specificite: "340 restaurants, 16 ateliers culinaires.", frequence: "🟢 Hebdo" },
  { plateforme: "Carrière Restauration", lien: "https://www.carriererestauration.fr/", offres: "Variable", specificite: "Spécialisé CHR. Couvre tout l'arc Atlantique.", frequence: "🟢 Hebdo" },
  { plateforme: "RESO France (Rennes/Nantes)", lien: "https://resofrance.fr/", offres: "Variable", specificite: "Agence CHR spécialisée Bretagne/PDL.", frequence: "🟢 Hebdo" },
  { plateforme: "Glassdoor.fr", lien: "https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm", offres: "~25 Rennes", specificite: "Avis entreprises + salaires révélés.", frequence: "🟢 Hebdo" },
];

// ─────────────────────────────────────────────
// COULEURS PAR RÉGION
// ─────────────────────────────────────────────

function getCouleurRegion(region) {
  if (region.includes("Bretagne")) return "#D4EDFF";
  if (region.includes("Pays de la Loire")) return "#D4F7D4";
  if (region.includes("Nouvelle-Aquitaine")) return "#FFF3CC";
  if (region.includes("Multi")) return "#F0E0FF";
  return "#FFFFFF";
}

function getCouleurStatut(statut) {
  const couleurs = {
    "À postuler": "#90EE90",
    "À explorer": "#FFE4B5",
    "À vérifier sur le site": "#D3D3D3",
    "À contacter": "#ADD8E6",
    "Postulé": "#32CD32",
    "Entretien": "#FFD700",
    "Refusé": "#FFB6C1",
    "Accepté": "#228B22",
  };
  return couleurs[statut] || "#FFFFFF";
}

// ─────────────────────────────────────────────
// ONGLET 1 - OFFRES D'EMPLOI
// ─────────────────────────────────────────────

function creerOngletOffres(ss) {
  let ws = ss.getSheets()[0];
  ws.setName("🍽️ Offres d'emploi");
  ws.clear();

  const headers = [
    "⭐ Intérêt", "📌 Statut", "💼 Poste", "🏢 Entreprise",
    "📍 Ville", "🗺️ Région", "📄 Contrat", "💰 Salaire",
    "🍴 Secteur", "📝 Description", "🔗 Lien", "📰 Source", "📅 Date"
  ];

  // En-tête
  ws.appendRow(headers);
  const headerRange = ws.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#2D2D2D");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  headerRange.setHorizontalAlignment("center");
  headerRange.setVerticalAlignment("middle");
  ws.setFrozenRows(1);
  ws.setRowHeight(1, 35);

  // Données
  OFFRES_EMPLOI.forEach((offre, i) => {
    const row = i + 2;
    ws.appendRow([
      offre.interet,
      offre.statut,
      offre.titre,
      offre.entreprise,
      offre.ville,
      offre.region,
      offre.contrat,
      offre.salaire,
      offre.secteur,
      offre.description,
      offre.lien,
      offre.source,
      offre.date,
    ]);

    // Couleur de la ligne selon région
    const couleur = getCouleurRegion(offre.region);
    ws.getRange(row, 1, 1, headers.length).setBackground(couleur);

    // Couleur spéciale pour la colonne Statut
    ws.getRange(row, 2).setBackground(getCouleurStatut(offre.statut));

    // Lien cliquable
    ws.getRange(row, 11).setFormula(`=HYPERLINK("${offre.lien}","Voir l'offre")`);
  });

  // Largeurs des colonnes
  ws.setColumnWidth(1, 80);   // Intérêt
  ws.setColumnWidth(2, 130);  // Statut
  ws.setColumnWidth(3, 250);  // Titre
  ws.setColumnWidth(4, 200);  // Entreprise
  ws.setColumnWidth(5, 160);  // Ville
  ws.setColumnWidth(6, 180);  // Région
  ws.setColumnWidth(7, 110);  // Contrat
  ws.setColumnWidth(8, 180);  // Salaire
  ws.setColumnWidth(9, 200);  // Secteur
  ws.setColumnWidth(10, 350); // Description
  ws.setColumnWidth(11, 120); // Lien
  ws.setColumnWidth(12, 150); // Source
  ws.setColumnWidth(13, 100); // Date

  // Retour à la ligne dans la description
  ws.getRange(2, 10, OFFRES_EMPLOI.length, 1).setWrap(true);

  // Bordures
  ws.getRange(1, 1, OFFRES_EMPLOI.length + 1, headers.length)
    .setBorder(true, true, true, true, true, true, "#CCCCCC", SpreadsheetApp.BorderStyle.SOLID);

  // Filtre
  ws.getRange(1, 1, OFFRES_EMPLOI.length + 1, headers.length).createFilter();

  SpreadsheetApp.flush();
  Logger.log(`✅ Onglet Offres créé: ${OFFRES_EMPLOI.length} offres`);
}

// ─────────────────────────────────────────────
// ONGLET 2 - JOBBOARDS À SURVEILLER
// ─────────────────────────────────────────────

function creerOngletJobboards(ss) {
  let ws = ss.insertSheet("📌 Jobboards à surveiller");

  const headers = ["🌐 Plateforme", "🔗 Lien de recherche", "📊 Nb offres", "ℹ️ Spécificité", "⏰ Fréquence visite"];
  ws.appendRow(headers);

  const headerRange = ws.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1E8449");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  headerRange.setHorizontalAlignment("center");
  ws.setFrozenRows(1);

  JOBBOARDS.forEach((jb, i) => {
    ws.appendRow([jb.plateforme, "", jb.offres, jb.specificite, jb.frequence]);
    ws.getRange(i + 2, 2).setFormula(`=HYPERLINK("${jb.lien}","Rechercher")`);

    // Couleur alternée
    const bg = i % 2 === 0 ? "#F9F9F9" : "#FFFFFF";
    ws.getRange(i + 2, 1, 1, headers.length).setBackground(bg);
  });

  ws.setColumnWidth(1, 200);
  ws.setColumnWidth(2, 120);
  ws.setColumnWidth(3, 120);
  ws.setColumnWidth(4, 350);
  ws.setColumnWidth(5, 130);

  SpreadsheetApp.flush();
  Logger.log("✅ Onglet Jobboards créé");
}

// ─────────────────────────────────────────────
// ONGLET 3 - SUIVI CANDIDATURES
// ─────────────────────────────────────────────

function creerOngletSuivi(ss) {
  let ws = ss.insertSheet("📋 Suivi candidatures");

  const headers = [
    "🏢 Entreprise", "💼 Poste", "📍 Ville",
    "📅 Date postulation", "📧 Contact", "👤 Nom contact",
    "📌 Statut", "🔔 Date relance", "📩 Réponse reçue",
    "📝 Notes", "🔗 Lien offre"
  ];
  ws.appendRow(headers);

  const headerRange = ws.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1A5276");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(10);
  ws.setFrozenRows(1);

  // Ligne d'exemple
  ws.appendRow([
    "Crescendo Restauration",
    "Directeur Régional",
    "Bordeaux",
    new Date().toLocaleDateString('fr-FR'),
    "Candidature en ligne",
    "",
    "À postuler",
    "",
    "",
    "Salaire 50k€+ très intéressant. Zone Sud. 10 restaurants à gérer.",
    "https://www.bordeaux-emplois.com/emplois/78719614.html"
  ]);
  ws.getRange(2, 7).setBackground("#90EE90"); // Statut vert

  // Validation de données pour la colonne Statut
  const statutRule = SpreadsheetApp.newDataValidation()
    .requireValueInList([
      "À postuler", "À explorer", "À contacter", "Postulé",
      "Entretien planifié", "Entretien passé", "En attente", "Refusé", "Accepté"
    ], true)
    .build();
  ws.getRange(2, 7, 98, 1).setDataValidation(statutRule);

  ws.setColumnWidths(1, 11, 150);
  ws.setColumnWidth(10, 300);

  SpreadsheetApp.flush();
  Logger.log("✅ Onglet Suivi créé");
}

// ─────────────────────────────────────────────
// ONGLET 4 - STATS & RÉSUMÉ
// ─────────────────────────────────────────────

function creerOngletStats(ss) {
  let ws = ss.insertSheet("📊 Stats & Résumé");

  const data = [
    ["📊 RECHERCHE D'EMPLOI - DIRECTEUR OPÉRATIONS RESTAURATION", ""],
    ["Arc Atlantique: Brest → Bordeaux", ""],
    ["", ""],
    ["📅 Date de mise à jour:", new Date().toLocaleDateString('fr-FR')],
    ["📈 Total offres collectées:", OFFRES_EMPLOI.length],
    ["", ""],
    ["🗺️ RÉPARTITION PAR RÉGION", ""],
    ["  Bretagne (Brest, Rennes, St-Malo...)", OFFRES_EMPLOI.filter(j => j.region.includes("Bretagne")).length],
    ["  Pays de la Loire (Nantes, Saumur...)", OFFRES_EMPLOI.filter(j => j.region.includes("Pays de la Loire")).length],
    ["  Nouvelle-Aquitaine (Bordeaux...)", OFFRES_EMPLOI.filter(j => j.region.includes("Nouvelle-Aquitaine")).length],
    ["  Multi-régions", OFFRES_EMPLOI.filter(j => j.region.includes("Multi")).length],
    ["", ""],
    ["📌 RÉPARTITION PAR STATUT", ""],
    ["  À postuler MAINTENANT", OFFRES_EMPLOI.filter(j => j.statut === "À postuler").length],
    ["  À explorer", OFFRES_EMPLOI.filter(j => j.statut === "À explorer").length],
    ["  À vérifier sur site", OFFRES_EMPLOI.filter(j => j.statut.includes("vérifier")).length],
    ["  À contacter", OFFRES_EMPLOI.filter(j => j.statut === "À contacter").length],
    ["", ""],
    ["🍴 RÉPARTITION PAR SECTEUR", ""],
    ["  Restauration commerciale (multi-sites)", OFFRES_EMPLOI.filter(j => j.secteur.includes("commerciale")).length],
    ["  Restauration collective", OFFRES_EMPLOI.filter(j => j.secteur.includes("collective")).length],
    ["  Multi-secteurs / autres", OFFRES_EMPLOI.filter(j => !j.secteur.includes("commerciale") && !j.secteur.includes("collective")).length],
    ["", ""],
    ["🎯 PROFIL CANDIDAT", ""],
    ["  Poste visé:", "Directeur des Opérations / Directeur Multi-Sites"],
    ["  Secteur cible:", "Restauration commerciale, collective, rapide"],
    ["  Zone géographique:", "Brest → Bordeaux (arc Atlantique)"],
    ["  Type de contrat:", "CDI statut cadre"],
    ["  Salaire cible:", "50 000 - 70 000 € brut/an + avantages"],
    ["  Points forts:", "Management d'équipes, développement commercial, multi-sites"],
    ["", ""],
    ["💡 SITES À CONSULTER EN PRIORITÉ (QUOTIDIEN)", ""],
    ["  APEC:", "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration"],
    ["  LinkedIn:", "https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois"],
    ["  L'Hôtellerie-Restauration:", "https://www.lhotellerie-restauration.fr/emplois/direction"],
    ["", ""],
    ["🚀 ACTIONS IMMÉDIATES RECOMMANDÉES", ""],
    ["  1.", "Postuler CRESCENDO RESTAURATION - Directeur Régional Bordeaux (50k€+)"],
    ["  2.", "Postuler ELIOR - Responsable Régional Exploitation Restauration Collective"],
    ["  3.", "Vérifier SODEXO - Management Opérationnel Loire-Atlantique"],
    ["  4.", "Créer alerte emploi sur APEC + LinkedIn"],
    ["  5.", "Contacter cabinet De Graët Consulting (Nantes/Bordeaux)"],
    ["  6.", "Contacter RESO France (agence spécialisée CHR Bretagne/PDL)"],
  ];

  ws.getRange(1, 1, data.length, 2).setValues(data);

  // Titre principal
  ws.getRange(1, 1, 1, 2).merge();
  ws.getRange(1, 1).setBackground("#1A1A2E").setFontColor("#FFFFFF")
    .setFontWeight("bold").setFontSize(14).setHorizontalAlignment("center");
  ws.setRowHeight(1, 40);

  ws.getRange(2, 1, 1, 2).merge();
  ws.getRange(2, 1).setBackground("#16213E").setFontColor("#E8E8E8")
    .setFontSize(11).setHorizontalAlignment("center").setFontStyle("italic");

  // Titres de sections
  [7, 13, 19, 24, 30, 35, 42].forEach(row => {
    if (ws.getRange(row, 1).getValue() !== "") {
      ws.getRange(row, 1, 1, 2).setBackground("#2E86AB").setFontColor("#FFFFFF")
        .setFontWeight("bold").setFontSize(11);
    }
  });

  ws.setColumnWidth(1, 300);
  ws.setColumnWidth(2, 450);

  SpreadsheetApp.flush();
  Logger.log("✅ Onglet Stats créé");
}

// ─────────────────────────────────────────────
// FONCTION PRINCIPALE
// ─────────────────────────────────────────────

function creerFeuilleCandidatures() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  Logger.log("🍽️ Création de la feuille Directeur Opérations Restauration...");

  // Titre du spreadsheet
  ss.rename(`🍽️ Recherche Emploi - Directeur Opérations Restauration - ${new Date().toLocaleDateString('fr-FR')}`);

  // Création des onglets
  creerOngletOffres(ss);
  creerOngletJobboards(ss);
  creerOngletSuivi(ss);
  creerOngletStats(ss);

  // Aller sur le premier onglet
  ss.setActiveSheet(ss.getSheets()[0]);

  // Popup de confirmation
  const ui = SpreadsheetApp.getUi();
  ui.alert(
    "✅ Feuille créée avec succès !",
    `📊 ${OFFRES_EMPLOI.length} offres d'emploi chargées\n` +
    `📌 ${JOBBOARDS.length} jobboards référencés\n\n` +
    `🎯 Onglets créés:\n` +
    `  • 🍽️ Offres d'emploi\n` +
    `  • 📌 Jobboards à surveiller\n` +
    `  • 📋 Suivi candidatures\n` +
    `  • 📊 Stats & Résumé\n\n` +
    `💡 Commencez par l'onglet "Stats & Résumé" !\n` +
    `🔗 Liens directs vers chaque offre inclus.`,
    ui.ButtonSet.OK
  );

  Logger.log("✅ Feuille créée avec succès !");
}

/**
 * Ajouter une nouvelle offre manuellement depuis l'interface
 */
function ajouterOffre() {
  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName("🍽️ Offres d'emploi");

  if (!ws) {
    ui.alert("Erreur", "Feuille 'Offres d'emploi' introuvable. Relancez creerFeuilleCandidatures().", ui.ButtonSet.OK);
    return;
  }

  const lien = ui.prompt("Nouvelle offre", "URL de l'offre d'emploi:", ui.ButtonSet.OK_CANCEL);
  if (lien.getSelectedButton() !== ui.Button.OK) return;

  const titre = ui.prompt("Titre du poste:", "", ui.ButtonSet.OK);
  const entreprise = ui.prompt("Entreprise:", "", ui.ButtonSet.OK);
  const ville = ui.prompt("Ville:", "", ui.ButtonSet.OK);
  const salaire = ui.prompt("Salaire:", "", ui.ButtonSet.OK);

  ws.appendRow([
    "⭐⭐⭐",
    "À postuler",
    titre.getResponseText(),
    entreprise.getResponseText(),
    ville.getResponseText(),
    "",
    "CDI",
    salaire.getResponseText(),
    "Restauration",
    "",
    lien.getResponseText(),
    "Ajout manuel",
    new Date().toLocaleDateString('fr-FR'),
  ]);

  const lastRow = ws.getLastRow();
  ws.getRange(lastRow, 2).setBackground("#90EE90");
  ws.getRange(lastRow, 11).setFormula(`=HYPERLINK("${lien.getResponseText()}","Voir l'offre")`);

  ui.alert("✅ Offre ajoutée !", `"${titre.getResponseText()}" chez ${entreprise.getResponseText()} ajoutée.`, ui.ButtonSet.OK);
}

/**
 * Créer un menu personnalisé dans Google Sheets
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🍽️ Recherche Emploi")
    .addItem("🚀 Initialiser la feuille", "creerFeuilleCandidatures")
    .addSeparator()
    .addItem("➕ Ajouter une offre", "ajouterOffre")
    .addToUi();
}
