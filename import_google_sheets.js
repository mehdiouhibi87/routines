// GOOGLE APPS SCRIPT — Import offres d'emploi dans un Google Sheet
// Instructions :
// 1. Ouvre Google Sheets → crée un nouveau fichier
// 2. Menu "Extensions" → "Apps Script"
// 3. Colle ce script → clique "Exécuter" → autorise les permissions
// 4. Le sheet se remplit automatiquement

function importOffresEmploi() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.setName("Offres Emploi - Directeur Opérations");
  sheet.clearContents();

  const headers = [
    "Titre du poste", "Entreprise", "Ville", "Département", "Région",
    "Contrat", "Salaire (brut/an)", "Secteur", "Date publication",
    "Description", "URL", "Statut candidature", "Notes"
  ];

  const offres = [
    [
      "Directeur des Opérations",
      "Somm-It",
      "Bordeaux", "33", "Nouvelle-Aquitaine",
      "CDI", "36 000 € – 50 000 €",
      "Tech / SaaS / Restauration",
      "Mai 2026",
      "Bras droit du CEO sur RH, stratégie, gestion administrative/financière, développement international. Anglais requis.",
      "https://www.welcometothejungle.com/fr/companies/somm-it/jobs/directeur-des-operations_bordeaux",
      "", ""
    ],
    [
      "Directeur Régional Grand Ouest (H/F)",
      "Groupe Réside Etudes",
      "Nantes", "44", "Pays de la Loire",
      "CDI", "Jusqu'à 69 400 €",
      "Hébergement / Tourisme / Résidentiel géré",
      "2026",
      "Pilotage de ~20 résidences étudiantes sur le Grand Ouest. Objectifs financiers (CA, marge), management terrain, politique tarifaire. Min. 5 ans multi-sites.",
      "https://www.hellowork.com/fr-fr/emplois/77896200.html",
      "", ""
    ],
    [
      "Directeur(trice) d'Exploitation Camping F/H",
      "MAGORA / Flower Campings",
      "Nantes", "44", "Pays de la Loire",
      "CDI", "Selon profil + véhicule de fonction",
      "Hôtellerie de plein air / Tourisme / Loisirs",
      "2026",
      "Pilier stratégique de plusieurs campings. Performance financière, commerciale, qualitative. Supervise les directeurs de camping, gère les investissements.",
      "https://www.welcometothejungle.com/fr/companies/magora/jobs/directeur-trice-exploitation-camping-f-h-cdi_nantes_MEGO_Z088b7y",
      "", ""
    ],
    [
      "Directeur(trice) de Camping F/H",
      "MAGORA / Flower Campings",
      "Quiberon", "56", "Bretagne",
      "CDI", "Selon profil + logement de fonction",
      "Hôtellerie de plein air / Loisirs",
      "2026",
      "Gestion complète d'un camping (RH, budget). Pilotage multi-équipes en environnement saisonnier. 8 sites régionaux Flower Campings Bretagne.",
      "https://recrutement.odalys-groupe.com/fr/annonce/3695597-directeurtrice-de-camping-fh-cdi-france",
      "", ""
    ],
    [
      "Directeur Régional",
      "Crescendo Restauration (Jules & John)",
      "Bordeaux", "33", "Nouvelle-Aquitaine",
      "CDI", "À partir de 50 000 € + 4 mois de primes",
      "Restauration / Franchise / Multi-sites",
      "2026",
      "Pilotage rentabilité d'une dizaine de restaurants. Management Directeurs de restaurant, développement commercial, gestion RH/financière/technique.",
      "https://www.bordeaux-emplois.com/emplois/78719614.html",
      "", ""
    ],
    [
      "Responsable Retail Régional Ouest F/H",
      "Non divulguée",
      "Rennes", "35", "Bretagne",
      "CDI", "45 000 € – 50 000 € + primes + véhicule",
      "Retail / Commerce",
      "2026",
      "Pilotage ouvertures de magasins sur la région Ouest, développement stratégie régionale, animation équipes et suivi performances.",
      "https://candidat.francetravail.fr/offres/recherche/detail/197PZRQ",
      "", ""
    ],
    [
      "Directeur Régional GMS / Grande Distribution",
      "Non divulguée",
      "Bordeaux", "33", "Nouvelle-Aquitaine",
      "CDI", "Non précisé",
      "Grande Distribution / FMCG",
      "Mars 2026",
      "Responsable du développement CA et performance commerciale sur la région Sud. Management de la force de vente GMS.",
      "https://www.directemploi.com/lists-offre/directeur-regional-metiers-secteurs",
      "", ""
    ],
    [
      "Directeur Régional des Opérations Camping",
      "Non divulguée",
      "La Rochelle", "17", "Nouvelle-Aquitaine",
      "CDI", "À partir de 75 000 € + 6 500 € primes astreintes",
      "Tourisme / Hôtellerie plein air",
      "2026",
      "Supervision campings zone Nouvelle-Aquitaine. Expérience client premium. KPIs financiers et qualitatifs. Reporting direction nationale.",
      "https://fr.indeed.com/q-directeur-r%C3%A9gional,-retail-l-nouvelle-aquitaine-emplois.html",
      "", ""
    ],
    [
      "Directeur(trice) Régional(e) Nord-Ouest",
      "Crystal / Murano",
      "Nantes ou Rennes", "44/35", "Bretagne / Pays de la Loire",
      "CDI", "37 000 € – 47 500 € + variable",
      "Services financiers / Réseau multi-partenaires",
      "2025",
      "Développement réseau partenaires CGPI sur Bretagne et Pays-de-la-Loire. Prospection Family Offices et courtiers. Composante commerciale forte.",
      "https://www.hellowork.com/fr-fr/emplois/70477022.html",
      "", ""
    ],
    [
      "Directeur des Opérations (H/F)",
      "Non divulguée",
      "Vannes", "56", "Bretagne",
      "CDI", "Non précisé",
      "Multi-secteurs",
      "Juin 2026",
      "Pilotage opérationnel zone Morbihan. 16+ offres actives Directeur exploitation Vannes. 50+ offres Indeed Directeur Opérations Morbihan.",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-d-exploitation-ville_vannes-56000.html",
      "", ""
    ],
    [
      "Directeur Commercial Réseau France",
      "Voluntae",
      "Rennes", "35", "Bretagne",
      "CDI", "Non précisé",
      "Services / Réseau commercial",
      "Mars 2026",
      "Direction commerciale réseau France depuis Rennes. Équipes commerciales régionales, développement partenariats, animation de réseau. Profil senior management réseau/franchise.",
      "https://www.hellowork.com/fr-fr/emplois/77350027.html",
      "", ""
    ],
    [
      "Directeur Régional Pays de la Loire (H/F)",
      "Multiples employeurs",
      "Nantes", "44", "Pays de la Loire",
      "CDI (91%)", "45 000 € – 70 000 €",
      "Retail / Grande Distribution / Services",
      "Mai-Juin 2026",
      "Pilotage réseau de points de vente PDL. Rentabilité de région, management directeurs de magasin. 120 offres LinkedIn Nantes actives.",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-emplois-nantes",
      "", ""
    ],
    [
      "Directeur Régional Bretagne",
      "Multiples employeurs",
      "Rennes", "35", "Bretagne",
      "CDI (91%)", "Variable selon secteur",
      "Multi-secteurs (retail, services, franchise)",
      "Juin 2026",
      "Direction ~20 points de vente/sites. Management directeurs de site/magasin, interface réseau-siège, développement commercial. 390 offres Hellowork actives.",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_bretagne.html",
      "", ""
    ],
    [
      "Directeur Régional La Rochelle / Charente-Maritime",
      "Multiples employeurs",
      "La Rochelle", "17", "Nouvelle-Aquitaine",
      "CDI et CDD", "45 000 € – 75 000 €",
      "Multi-secteurs",
      "2026",
      "Direction régionale CDI couvrant Charente-Maritime et Vienne. Retail, services, logistique, multi-sites. 83 offres Jobeka actives.",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-ville_la-rochelle-17000.html",
      "", ""
    ],
    [
      "Directeur Général / COO (tourisme/hébergement)",
      "Non divulguée",
      "Plérin / Rennes", "22/35", "Bretagne",
      "CDI", "Non précisé",
      "Tourisme / Hôtellerie",
      "Fin 2025",
      "Expérience significative en tant que Directeur des Opérations en structure touristique ou hôtelière. Pilotage global établissement/réseau d'hébergements.",
      "https://www.tourisme-espaces.com/emplois-stage/56274.cdi-directeur-general-f.html",
      "", ""
    ]
  ];

  // Écriture des headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);

  // Style des headers
  headerRange.setBackground("#1a1a2e");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);

  // Écriture des données
  const dataRange = sheet.getRange(2, 1, offres.length, headers.length);
  dataRange.setValues(offres);

  // Mise en forme alternée des lignes
  for (let i = 0; i < offres.length; i++) {
    const row = sheet.getRange(i + 2, 1, 1, headers.length);
    if (i % 2 === 0) {
      row.setBackground("#f8f9fa");
    } else {
      row.setBackground("#ffffff");
    }
  }

  // Mise en forme colonne Salaire (highlight si salaire connu)
  for (let i = 0; i < offres.length; i++) {
    const salaire = offres[i][6];
    if (salaire !== "Non précisé" && salaire !== "Selon profil + véhicule de fonction" && salaire !== "Variable selon secteur") {
      sheet.getRange(i + 2, 7).setBackground("#d4edda").setFontWeight("bold");
    }
  }

  // Colonne URL : rendre cliquable
  for (let i = 0; i < offres.length; i++) {
    const url = offres[i][10];
    const cell = sheet.getRange(i + 2, 11);
    cell.setValue("Voir l'offre");
    cell.setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
    cell.setFontColor("#0563C1");
  }

  // Largeur des colonnes
  sheet.setColumnWidth(1, 260);  // Titre
  sheet.setColumnWidth(2, 200);  // Entreprise
  sheet.setColumnWidth(3, 140);  // Ville
  sheet.setColumnWidth(4, 80);   // Département
  sheet.setColumnWidth(5, 160);  // Région
  sheet.setColumnWidth(6, 80);   // Contrat
  sheet.setColumnWidth(7, 180);  // Salaire
  sheet.setColumnWidth(8, 220);  // Secteur
  sheet.setColumnWidth(9, 110);  // Date
  sheet.setColumnWidth(10, 350); // Description
  sheet.setColumnWidth(11, 100); // URL
  sheet.setColumnWidth(12, 150); // Statut candidature
  sheet.setColumnWidth(13, 200); // Notes

  // Figer la première ligne
  sheet.setFrozenRows(1);

  // Filtre automatique
  sheet.getRange(1, 1, offres.length + 1, headers.length).createFilter();

  // Dropdown statut candidature
  const statutRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["", "À postuler", "Candidature envoyée", "En attente", "Entretien planifié", "Refus", "Offre reçue"])
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 12, offres.length, 1).setDataValidation(statutRule);

  SpreadsheetApp.getActiveSpreadsheet().toast(
    `${offres.length} offres importées avec succès !`,
    "Import terminé",
    5
  );

  Logger.log(`Import terminé : ${offres.length} offres chargées.`);
}
