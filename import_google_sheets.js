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
    "Titre du poste", "Entreprise", "Ville", "Dpt", "Région",
    "Contrat", "Salaire (brut/an)", "Secteur", "Date publication",
    "Description", "Lien offre", "Statut candidature", "Notes"
  ];

  // [Titre, Entreprise, Ville, Dpt, Région, Contrat, Salaire, Secteur, Date, Description, URL]
  const offres = [
    // ═══════════════════ POSTES DIRECTION MULTI-SITES (priorité haute) ═══════════════════
    [
      "Directeur Régional (Jules & John)", "Crescendo Restauration",
      "Bordeaux", "33", "Nouvelle-Aquitaine", "CDI",
      "50 000 € + 4 mois primes + véhicule", "Restauration commerciale / Franchise",
      "Avr-Mai 2026",
      "Pilotage rentabilité d'une dizaine de restaurants. Management des DR, développement commercial, gestion RH/financière/technique.",
      "https://www.crescendo-restauration.fr/offre-emploi-directeur-regional-jules-john-region-sud-3454.html"
    ],
    [
      "Directeur Régional Grand Ouest (H/F)", "Groupe Réside Etudes",
      "Nantes", "44", "Pays de la Loire", "CDI",
      "Jusqu'à 69 400 €", "Hébergement / Résidentiel géré / Tourisme",
      "2026",
      "Pilotage de ~20 résidences étudiantes sur le Grand Ouest. Objectifs financiers (CA, marge), management terrain. Min. 5 ans multi-sites.",
      "https://www.hellowork.com/fr-fr/emplois/77896200.html"
    ],
    [
      "Directeur des Opérations", "Somm-It",
      "Bordeaux", "33", "Nouvelle-Aquitaine", "CDI",
      "36 000 € – 50 000 €", "Tech / SaaS / Restauration",
      "Mai 2026",
      "Bras droit du CEO : RH, stratégie, gestion admin/financière, développement international. Pilotage projets transversaux. Anglais requis.",
      "https://www.welcometothejungle.com/fr/companies/somm-it/jobs/directeur-des-operations_bordeaux"
    ],
    [
      "Dir. Régional des Opérations Camping", "Non divulguée",
      "La Rochelle", "17", "Nouvelle-Aquitaine", "CDI",
      "75 000 € + 6 500 € primes astreintes", "Tourisme / Hôtellerie de plein air",
      "2026",
      "Supervision campings zone Nouvelle-Aquitaine. Expérience client premium. KPIs financiers et qualitatifs. Reporting direction nationale.",
      "https://fr.indeed.com/q-directeur-r%C3%A9gional,-retail-l-nouvelle-aquitaine-emplois.html"
    ],
    // ═══════════════════ RESTAURATION COLLECTIVE (multi-sites, secteur porteur) ═══════════
    [
      "Directeur de Secteur / Responsable Multi-sites", "Sodexo France",
      "Nantes / Bordeaux", "44/33", "Multi", "CDI",
      "45 000 € – 65 000 €", "Restauration collective",
      "2026",
      "Pilotage d'un district de restaurants collectifs (entreprises, santé, éducation). Animation des DR d'établissement, développement commercial. 18 postes actifs.",
      "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612"
    ],
    [
      "Directeur de Secteur / Responsable Multi-sites", "Compass Group France (Medirest / Eurest)",
      "Bretagne / PDL", "Multi", "Multi", "CDI",
      "45 000 € – 60 000 €", "Restauration collective",
      "2026",
      "Management multi-clients (santé, entreprise, éducation). Pilotage gérants, développement portefeuille, HACCP. 22 postes actifs en Bretagne.",
      "https://recrute.compass-group.fr/fr/annonces"
    ],
    [
      "Directeur de Secteur / Responsable Opérationnel", "Elior Group / Ansamble",
      "Bretagne / PDL", "Multi", "Multi", "CDI",
      "40 000 € – 55 000 €", "Restauration collective",
      "2026",
      "Supervision portefeuille restaurants collectifs (entreprises, hôpitaux, scolaires). Management gérants, KPIs qualité. 32 postes actifs en Bretagne.",
      "https://www.elior.fr/nous-rejoindre/liste-offres-emploi"
    ],
    [
      "Responsable de Secteur F/H", "Groupe Restalliance",
      "Bretagne / PDL / Bordeaux", "Multi", "Multi", "CDI",
      "38 000 € – 50 000 €", "Restauration santé / EHPAD / Cliniques",
      "2026",
      "Supervision 12 à 15 établissements de santé (EHPAD, résidences, centres handicap). Management gérants, audits qualité et HACCP.",
      "https://recrutement.restalliance.fr/jobs/7342907-responsable-de-secteur-f-h"
    ],
    [
      "Responsable de Secteur F/H", "Restoria",
      "Carquefou / Nantes", "44", "Pays de la Loire", "CDI",
      "À partir de 38 000 € + variable", "Restauration collective / Santé",
      "2026",
      "Gestion d'un secteur de ~15 restaurants (EHPAD, cliniques, résidences seniors) en Loire-Atlantique. Suivi économique, commercial, audits qualité, management gérants.",
      "https://carrieres.restoria.fr/offres-emploi/"
    ],
    // ═══════════════════ TOURISME / PLEIN AIR ════════════════════════════════════════════
    [
      "Dir. d'Exploitation Camping F/H", "MAGORA / Flower Campings",
      "Nantes", "44", "Pays de la Loire", "CDI",
      "Selon profil + véhicule de fonction", "Hôtellerie de plein air / Tourisme",
      "2026",
      "Pilier stratégique de plusieurs campings. Performance financière, commerciale, qualitative. Supervise directeurs de camping, gère investissements.",
      "https://www.welcometothejungle.com/fr/companies/magora/jobs/directeur-trice-exploitation-camping-f-h-cdi_nantes_MEGO_Z088b7y"
    ],
    [
      "Directeur de Camping F/H", "MAGORA / Flower Campings",
      "Quiberon", "56", "Bretagne", "CDI",
      "Selon profil + logement de fonction", "Hôtellerie de plein air / Loisirs",
      "2026",
      "Gestion complète d'un camping (RH, budget, coordination). Management multi-équipes en environnement saisonnier. 8 sites Flower Campings Bretagne.",
      "https://recrutement.odalys-groupe.com/fr/annonce/3695597-directeurtrice-de-camping-fh-cdi-france"
    ],
    // ═══════════════════ SECTEUR PUBLIC ═══════════════════════════════════════════════════
    [
      "Directeur de la Restauration Collective H/F", "Collectivités Bretagne / Rennes Métropole",
      "Rennes", "35", "Bretagne", "CDI / FPT",
      "35 000 € – 50 000 €", "Restauration collective / Secteur public",
      "Juin 2026",
      "Pilotage service restauration durable, management multi-sites, politique alimentaire bio/locale, HACCP. Poste Rennes Métropole publié le 02/06/2026.",
      "https://www.emploi-collectivites.fr/emploi-directeur-restauration-collective/recherche"
    ],
    [
      "Directeur de la Restauration Collective H/F", "Collectivités Bordeaux / Gironde",
      "Bordeaux", "33", "Nouvelle-Aquitaine", "CDI / FPT",
      "40 000 € – 43 000 € + 10%", "Restauration collective / Secteur public",
      "2026",
      "Direction du service restauration collective pour une collectivité. Management multi-sites, HACCP, politique nutritionnelle, marchés publics alimentaires.",
      "https://www.emploi-collectivites.fr/emploi-directeur-restauration-33/recherche"
    ],
    // ═══════════════════ RESTAURATION COMMERCIALE — ENSEIGNES ════════════════════════════
    [
      "Directeur de Restaurant H/F", "Five Guys France",
      "Bordeaux", "33", "Nouvelle-Aquitaine", "CDI",
      "51 000 € – 62 600 € (moy. 55 608 €)", "Restauration rapide / Fast casual",
      "2025",
      "Pilotage du restaurant, service et qualité produits, HACCP, gestion P&L, développement rentabilité. Marque en forte expansion, mobilité interne nationale vers poste multi-sites.",
      "https://www.hellowork.com/fr-fr/emplois/67622111.html"
    ],
    [
      "Directeur de Restaurant H/F", "Monsieur Madame",
      "Saint-Malo", "35", "Bretagne", "CDI",
      "48 000 € (4 000 €/mois) + primes + logement", "Restauration commerciale",
      "Sep 2025",
      "Sécurité alimentaire, communication et marketing, élaboration carte avec le chef, gestion des coûts et marges, développement CA.",
      "https://www.hellowork.com/fr-fr/emplois/66732269.html"
    ],
    [
      "Directeur de Restaurant H/F", "Del Arte (Groupe Le Duff)",
      "Brest", "29", "Bretagne", "CDI",
      "30 000 € – 35 000 €", "Restauration commerciale / Franchise italienne",
      "2025",
      "Supervision des équipes, gestion plannings, contrôle qualité, management 20 à 60 personnes, gestion stocks, optimisation marges. Tremplin DR dans un groupe solide.",
      "https://www.brest-emplois.com/emplois/62499950.html"
    ],
    [
      "Directeur de Restaurant H/F", "Popeyes France (Groupe Kerberos)",
      "Nantes", "44", "Pays de la Loire", "CDI",
      "~41 000 € (moy. Popeyes France)", "Restauration rapide / Franchise",
      "2026",
      "Business owner : P&L, excellence opérationnelle, standards de marque, recrutement et développement des équipes. Enseigne en développement sur l'Ouest France.",
      "https://carriere.popeyesfrance.fr/jobs/7592603-directeur-h-f"
    ],
    [
      "Directeur de Restaurant H/F", "KFC",
      "Vannes", "56", "Bretagne", "CDI",
      "31 214 € – 43 900 €", "Restauration rapide / Franchise",
      "2026",
      "Gestion et animation des moyens techniques, commerciaux et humains. KFC ouvre ~20 restaurants/an en France, forte mobilité interne vers multi-sites.",
      "https://fr.indeed.com/viewjob?jk=360b9055b50663ef"
    ],
    [
      "Directeur de Restaurant H/F", "KFC",
      "Rennes", "35", "Bretagne", "CDI",
      "31 214 € – 43 900 €", "Restauration rapide / Franchise",
      "2026",
      "Gestion et animation des moyens techniques, commerciaux et humains. Tremplin vers poste de Directeur Régional KFC.",
      "https://kfcrecrute.postule.fr/"
    ],
    [
      "Manager Multi-sites", "Holding SEG (O'Tacos / Black & White Burger)",
      "Nantes", "44", "Pays de la Loire", "CDI",
      "Non précisé", "Restauration rapide / Franchise multi-enseignes",
      "2025",
      "Animation multi-sites, coordination opérationnelle, process internes, qualité et conformité hygiène-sécurité. Réseau de 7 restaurants en expansion sur Nantes.",
      "https://www.nantes-emplois.com/emplois/68214651.html"
    ],
    // ═══════════════════ AUTRES SECTEURS TRANSPOSABLES ═══════════════════════════════════
    [
      "Responsable Retail Régional Ouest F/H", "Non divulguée",
      "Rennes", "35", "Bretagne", "CDI",
      "45 000 € – 50 000 € + primes + véhicule", "Retail / Commerce",
      "2026",
      "Pilotage ouvertures de magasins sur la région Ouest, développement stratégie régionale, animation équipes et suivi performances.",
      "https://candidat.francetravail.fr/offres/recherche/detail/197PZRQ"
    ],
    [
      "Directeur Régional Pays de la Loire", "Multiples employeurs",
      "Nantes", "44", "Pays de la Loire", "CDI (91%)",
      "45 000 € – 70 000 €", "Retail / Grande Distribution / Services",
      "Mai-Juin 2026",
      "Pilotage réseau de points de vente PDL. Rentabilité de région, management directeurs de magasin. 120 offres LinkedIn Nantes actives.",
      "https://fr.linkedin.com/jobs/directeur-r%C3%A9gional-emplois-nantes"
    ],
    [
      "Directeur Régional Bretagne", "Multiples employeurs",
      "Rennes", "35", "Bretagne", "CDI (91%)",
      "Variable selon secteur", "Multi-secteurs (retail, services, franchise)",
      "Juin 2026",
      "Direction ~20 points de vente/sites. Management directeurs de site/magasin, interface réseau-siège, développement commercial. 390 offres Hellowork actives.",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_bretagne.html"
    ],
    [
      "Directeur Régional La Rochelle", "Multiples employeurs",
      "La Rochelle", "17", "Nouvelle-Aquitaine", "CDI",
      "45 000 € – 75 000 €", "Multi-secteurs",
      "2026",
      "Direction régionale CDI couvrant Charente-Maritime et Vienne. Retail, services, logistique, multi-sites. 83 offres Jobeka actives.",
      "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-ville_la-rochelle-17000.html"
    ]
  ];

  // ═══════════════════ ÉCRITURE DES DONNÉES ════════════════════════════════════════════

  // Headers
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setBackground("#1a1a2e");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);
  headerRange.setVerticalAlignment("middle");

  // Données (sans la colonne URL — gérée séparément comme hyperlien)
  const dataWithoutUrl = offres.map(row => [...row.slice(0, 10), "", "", ""]);
  const dataRange = sheet.getRange(2, 1, offres.length, headers.length);
  dataRange.setValues(dataWithoutUrl);

  // ═══════════════════ MISE EN FORME ═══════════════════════════════════════════════════

  // Couleurs alternées + catégories visuelles
  const categorieColors = {
    "Restauration commerciale / Franchise": "#fff3cd",
    "Restauration collective": "#d1ecf1",
    "Restauration santé / EHPAD / Cliniques": "#d1ecf1",
    "Restauration santé / EHPAD": "#d1ecf1",
    "Hôtellerie de plein air / Tourisme": "#d4edda",
    "Hôtellerie de plein air / Loisirs": "#d4edda",
    "Restauration collective / Secteur public": "#e2d9f3",
    "Restauration collective / Santé": "#d1ecf1",
    "Tourisme / Hôtellerie de plein air": "#d4edda",
    "Hébergement / Résidentiel géré / Tourisme": "#d4edda",
    "Tech / SaaS / Restauration": "#fce4ec",
    "Restauration rapide / Fast casual": "#fff3cd",
    "Restauration rapide / Franchise": "#fff3cd",
    "Restauration rapide / Franchise multi-enseignes": "#fff3cd",
    "Restauration commerciale": "#fff3cd",
    "Restauration commerciale / Franchise italienne": "#fff3cd",
  };

  for (let i = 0; i < offres.length; i++) {
    const row = sheet.getRange(i + 2, 1, 1, headers.length);
    const secteur = offres[i][7];
    const bgColor = categorieColors[secteur] || (i % 2 === 0 ? "#f8f9fa" : "#ffffff");
    row.setBackground(bgColor);

    // Highlight salaire si chiffré
    const salaire = offres[i][6];
    if (salaire && salaire !== "Non précisé" && salaire !== "Selon profil + véhicule de fonction"
        && salaire !== "Selon profil + logement de fonction" && salaire !== "Variable selon secteur") {
      sheet.getRange(i + 2, 7).setFontWeight("bold");
    }

    // Colonne URL → hyperlien cliquable
    const url = offres[i][10];
    if (url) {
      sheet.getRange(i + 2, 11).setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
      sheet.getRange(i + 2, 11).setFontColor("#0563C1");
    }
  }

  // ═══════════════════ LARGEUR DES COLONNES ════════════════════════════════════════════
  sheet.setColumnWidth(1, 280);  // Titre
  sheet.setColumnWidth(2, 210);  // Entreprise
  sheet.setColumnWidth(3, 150);  // Ville
  sheet.setColumnWidth(4, 60);   // Dpt
  sheet.setColumnWidth(5, 160);  // Région
  sheet.setColumnWidth(6, 90);   // Contrat
  sheet.setColumnWidth(7, 200);  // Salaire
  sheet.setColumnWidth(8, 230);  // Secteur
  sheet.setColumnWidth(9, 110);  // Date
  sheet.setColumnWidth(10, 380); // Description
  sheet.setColumnWidth(11, 100); // Lien
  sheet.setColumnWidth(12, 160); // Statut
  sheet.setColumnWidth(13, 200); // Notes

  // ═══════════════════ DROPDOWN STATUT ═════════════════════════════════════════════════
  const statutRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["", "⭐ À postuler en priorité", "📤 Candidature envoyée", "⏳ En attente", "📅 Entretien planifié", "❌ Refus", "✅ Offre reçue"])
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 12, offres.length, 1).setDataValidation(statutRule);

  // ═══════════════════ FINITIONS ════════════════════════════════════════════════════════
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, offres.length + 1, headers.length).createFilter();
  sheet.getRange(2, 10, offres.length, 1).setWrap(true); // Description en wrap

  // Ajuste hauteur des lignes
  for (let i = 2; i <= offres.length + 1; i++) {
    sheet.setRowHeight(i, 60);
  }
  sheet.setRowHeight(1, 35);

  SpreadsheetApp.getActiveSpreadsheet().toast(
    `✅ ${offres.length} offres importées avec succès !`,
    "Import terminé — Offres Directeur Opérations Ouest France",
    8
  );

  Logger.log(`Import terminé : ${offres.length} offres chargées.`);
}
