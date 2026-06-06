/**
 * Colle ce script dans ton Google Sheet :
 *   Extensions > Apps Script > Coller > Enregistrer > Exécuter createOffresSheet()
 *
 * Il crée un onglet "Offres Emploi" avec toutes les offres, mise en forme et filtres.
 */

function createOffresSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Supprime l'onglet existant si besoin
  let sheet = ss.getSheetByName("Offres Emploi");
  if (sheet) ss.deleteSheet(sheet);
  sheet = ss.insertSheet("Offres Emploi");

  // ── En-têtes ──────────────────────────────────────────────────
  const headers = [
    "N°", "Titre du poste", "Entreprise", "Secteur",
    "Ville", "Département", "Salaire brut/mois", "Contrat",
    "Date", "Lien offre", "Description courte", "Source", "Statut candidature"
  ];

  // ── Données ───────────────────────────────────────────────────
  const data = [
    [1,"Directeur des Opérations / Animateur Réseau (H/F)","Groupe international (Vidal Associates)","Restauration rapide — franchise","Le Mans","Sarthe (72)","NC","CDI","2025-2026","https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html","Pilotage de 3-4 restaurants franchisés après ~18 mois d'intégration. Dynamique commerciale, recrutement, HACCP, accompagnement directeurs de site.","Talentup","À contacter"],
    [2,"Directeur multi-sites en Restauration Rapide (F/H)","Scalers","Restauration rapide (Burger King + Paul)","Saintes","Charente-Maritime (17)","NC","CDI","Oct. 2025","https://jobs-stages.letudiant.fr/entreprises/scalers/offres/directeur-multi-sites-en-restauration-rapide-f-h-saintes-france","Supervision 3 responsables de PDV + ~30 équipiers sur aire A10. Pilotage CA, marges, masse salariale, KPI, RH, standards de marque.","L'Etudiant / Jooble","À contacter"],
    [3,"Directeur de Restaurant (H/F) — Établissement prestige","Scalers France","Restauration prestige","Lège-Cap-Ferret","Gironde (33)","NC","CDI","2025-2026","https://fr.jooble.org/jdp/-1732476568235861435","Supervision et coordination des équipes en salle dans un établissement haut de gamme au Cap-Ferret. Profil expérimenté en management établissement premium.","Jooble","À contacter"],
    [4,"Directeur de Restaurant CDI (H/F) — BACI DI PEPPONE","Groupe Peppone","Restauration italienne traditionnelle","Lège-Cap-Ferret","Gironde (33)","4 000 – 5 000 €","CDI — forfait jour","2023 (actif)","https://fr.linkedin.com/jobs/view/cap-ferret-directeur-de-restaurant-cdi-h-f-at-groupe-peppone-3438827151","Direction complète du restaurant BACI DI PEPPONE. Qualité de service, gestion RH, objectifs financiers. 2 j repos consécutifs, mutuelle Alan.","LinkedIn","À contacter"],
    [5,"Directeur Régional — Jules & John (H/F)","Crescendo Restauration","Restauration rapide / boulangerie-burger","Bordeaux","Gironde (33)","NC (cadre)","CDI","05/05/2026","https://www.bordeaux-emplois.com/emplois/78719614.html","Optimise rentabilité d'une dizaine de restaurants Jules & John région Sud. Management d'équipe de directeurs, garant du concept et des KPIs. Déplacements 4j/sem.","Bordeaux-emplois","À contacter"],
    [6,"Directeur / Directrice de Restaurant — Jules & John","Crescendo Restauration","Restauration (brasserie-burgers)","Basse-Goulaine","Loire-Atlantique (44)","dès 3 200 €","CDI","2025-2026","https://www.hellowork.com/fr-fr/emplois/57755258.html","Direction restaurant Jules & John/Crescendo. Supervision 2-3 directeurs adjoints, pilotage commercial CA, gestion RH ~10 personnes, HACCP.","Hellowork","À contacter"],
    [7,"Directeur de Restaurant CDI (H/F) — POPEYES","POPEYES France (Groupe Kerberos)","Restauration rapide","Nantes","Loire-Atlantique (44)","NC","CDI","2025-2026","https://www.hellowork.com/fr-fr/emplois/75929129.html","Directeur de restaurant Popeyes. Développement des ventes, management équipes, programmes de reconnaissance. Évolution nationale possible.","Hellowork","À contacter"],
    [8,"Directeur de Restaurant H/F — KFC","KFC (franchisé)","Restauration rapide","Vannes","Morbihan (56)","NC","CDI","Actif 2026","https://fr.indeed.com/cmp/KFC/jobs/l-Vannes-(56)","Direction d'un restaurant KFC. Recrutement, management équipes, garant qualité opérationnelle, standards de marque, performance financière.","Indeed","À contacter"],
    [9,"Directeur(trice) d'Exploitation — Restauration Scolaire (H/F)","Sodexo","Restauration collective / scolaire","Nantes Sud","Loire-Atlantique (44)","NC (cadre CCN)","CDI","Avr. 2026","https://fr.indeed.com/q-directeur-des-op%C3%A9rations-l-nantes-(44)-emplois.html","Gestion contrat groupe scolaire maternelle au post-bac. Pilotage opérationnel, équipe encadrée, normes HACCP.","Indeed / Sodexo","À contacter"],
    [10,"Directeur·rice d'Unité de Gestion — Pôle Restauration Nantes Est","CROUS de Nantes Pays de la Loire","Restauration universitaire (FP)","Nantes","Loire-Atlantique (44)","RIFSEEP Groupe 2","Titulaire / contractuel","Limite 11/02/2026","https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/","3 restaurants universitaires + 3 cafétérias — 2 500 à 3 000 repas/jour. Encadrement 29 agents. Gestion budgétaire, hygiène, sécurité.","Choisir le Service Public","À vérifier (date limite)"],
    [11,"Directeur Unité de Gestion Adjoint — Pôle Restauration Nantes Centre","CROUS de Nantes Pays de la Loire","Restauration universitaire (FP)","Nantes","Loire-Atlantique (44)","Grille FP","Titulaire / contractuel","2025 (réf. 2025-1985061)","https://choisirleservicepublic.gouv.fr/offre-emploi/directeur-unite-de-gestion-adjoint-pole-restauration-nantes-centre-reference-2025-1985061/","Adjoint directeur unité de gestion, pôle restauration. Appui gestion administrative, financière et RH.","Choisir le Service Public","À vérifier (date limite)"],
    [12,"Directeur des Opérations (H/F) — Village Gourmand (3 établissements)","Groupe nantais (via Signature Hospitality)","Restauration multi-sites indépendant","Nantes","Loire-Atlantique (44)","NC","CDI","2026","https://signature-hospitality.fr/cabinet-de-recrutement-hotellerie-restauration-2/","Supervision opérations 3 restaurants sur même site (~60 collaborateurs). Qualité service et cuisine, contrôle coûts/stocks, optimisation processus.","Signature Hospitality","À contacter"],
    [13,"Responsable F&B — Hôtel 4 étoiles (préouverture)","Hôtel 4* (Macarons Recrutement — réf. AR2615)","Hôtellerie-restauration","La Baule","Loire-Atlantique (44)","4 100 € brut","CDI — cadre forfait jour","Prise de poste avr. 2026","https://www.macarons-recrutement.com/responsable-fb-hotel-4-la-baule/","Préouverture hôtel 4* ~100 chambres (ouverture juin 2026). Recrutement/formation équipes, procédures, fournisseurs. Exp. 4/5* requise.","Macarons Recrutement","À contacter"],
    [14,"Directeur F&B — Hôtels Barrière La Baule","Groupe Barrière (Le Royal + L'Hermitage)","Hôtellerie de luxe / restauration gastronomique","La Baule-Escoublac","Loire-Atlantique (44)","NC (luxe 5*)","CDI","13/02/2026","https://www.barriere-recrute.com/en/homepage/","Excellence opérationnelle de l'ensemble des points de vente restauration de 2 hôtels 5*. Supervision offre restauration, CA et satisfaction client. Anglais courant requis.","Barrière Recrute","À contacter"],
    [15,"COO / Directeur des Opérations et du Développement","Waffle Factory","Restauration rapide — réseau franchises","France Ouest (Tours/44)","Indre-et-Loire (37)","NC (CODIR)","CDI","Mai 2026","https://fr.linkedin.com/company/waffle-factory","Membre CODIR, management 8 personnes (directeurs régionaux + formateurs). Pilotage +80 restaurants franchisés et 7 succursales. Exp. réseau franchisé exigée.","LinkedIn","À contacter"],
    [16,"Directeur des Opérations (H/F)","BGE Pays de la Loire","Services / accompagnement entrepreneuriat multi-sites","Trélazé","Maine-et-Loire (49)","NC","CDI","2026","https://www.bge-paysdelaloire.com/offre-emploi-directeur-directrice-operations/","Direction département Opérations BGE PDL (5 départements). Co-gestion financière, construction budgétaire, pilotage stratégique. Permis B obligatoire.","BGE PDL","À contacter"],
    [17,"Directeur de Restaurant H/F — Crescendo Cestas","Crescendo Restauration","Restauration (brasserie)","Cestas (Bordeaux)","Gironde (33)","dès 3 200 €","CDI","2025-2026","https://www.cestas-emplois.com/emplois/69900860.html","Direction restaurant Crescendo. Pilotage commercial, management équipe, conformité HACCP. Rattaché directeur régional Sud.","Cestas-emplois","À contacter"],
    [18,"Directeur(trice) des Opérations — Groupe indépendant (~10 restaurants)","Groupe nantais familial (via Solve Recrutement)","Restauration indépendant multi-sites","Nantes","Loire-Atlantique (44)","NC","CDI","2026","https://hotellerierestauration.solverecrutement.com/nantes/","Direction opérationnelle groupe familial ~10 restaurants. Animation équipe de directeurs, gestion performance économique. Profil cadre expérimenté multi-sites.","Solve Recrutement","À contacter"]
  ];

  // ── Écriture en-têtes ──────────────────────────────────────────
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setBackground("#1a73e8");
  headerRange.setFontColor("#ffffff");
  headerRange.setFontWeight("bold");
  headerRange.setFontSize(11);

  // ── Écriture données ───────────────────────────────────────────
  sheet.getRange(2, 1, data.length, headers.length).setValues(data);

  // ── Liens cliquables sur la colonne "Lien offre" (col 10) ──────
  const urlCol = 10;
  data.forEach((row, i) => {
    const url = row[urlCol - 1];
    const titre = row[1];
    if (url && url.startsWith("http")) {
      const cell = sheet.getRange(i + 2, urlCol);
      cell.setValue(url);
      // Formule HYPERLINK pour un lien cliquable
      cell.setFormula(`=HYPERLINK("${url}","Voir l'offre")`);
    }
  });

  // ── Mise en forme alternée des lignes ──────────────────────────
  for (let i = 2; i <= data.length + 1; i++) {
    const bg = i % 2 === 0 ? "#e8f0fe" : "#ffffff";
    sheet.getRange(i, 1, 1, headers.length).setBackground(bg);
  }

  // ── Colonne statut colorée (col 13) ───────────────────────────
  const statutCol = 13;
  const statutColors = {
    "À contacter":       { bg: "#fff2cc", font: "#7d4e00" },
    "Candidature envoyée": { bg: "#d9ead3", font: "#274e13" },
    "Entretien programmé": { bg: "#cfe2f3", font: "#1c4587" },
    "Refusé":            { bg: "#f4cccc", font: "#660000" },
    "À vérifier (date limite)": { bg: "#fce5cd", font: "#7f4000" },
  };
  for (let i = 2; i <= data.length + 1; i++) {
    const cell = sheet.getRange(i, statutCol);
    const val = cell.getValue();
    if (statutColors[val]) {
      cell.setBackground(statutColors[val].bg);
      cell.setFontColor(statutColors[val].font);
    }
  }

  // ── Validation données colonne Statut ─────────────────────────
  const statutRange = sheet.getRange(2, statutCol, data.length);
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList([
      "À contacter",
      "Candidature envoyée",
      "Entretien programmé",
      "Refusé",
      "À vérifier (date limite)"
    ], true)
    .build();
  statutRange.setDataValidation(rule);

  // ── Largeurs de colonnes ───────────────────────────────────────
  sheet.setColumnWidth(1, 40);   // N°
  sheet.setColumnWidth(2, 280);  // Titre
  sheet.setColumnWidth(3, 200);  // Entreprise
  sheet.setColumnWidth(4, 180);  // Secteur
  sheet.setColumnWidth(5, 120);  // Ville
  sheet.setColumnWidth(6, 130);  // Département
  sheet.setColumnWidth(7, 120);  // Salaire
  sheet.setColumnWidth(8, 100);  // Contrat
  sheet.setColumnWidth(9, 110);  // Date
  sheet.setColumnWidth(10, 100); // Lien
  sheet.setColumnWidth(11, 350); // Description
  sheet.setColumnWidth(12, 140); // Source
  sheet.setColumnWidth(13, 160); // Statut

  // ── Figer la ligne d'en-tête + filtre automatique ─────────────
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, data.length + 1, headers.length).createFilter();

  // ── Wrap text sur colonne description ─────────────────────────
  sheet.getRange(1, 11, data.length + 1, 1).setWrap(true);

  // ── Note récap ────────────────────────────────────────────────
  const noteCell = sheet.getRange(1, 1);
  noteCell.setNote("Généré le " + new Date().toLocaleDateString("fr-FR") + " | 18 offres | Brest→Bordeaux | Directeur des opérations / multi-sites");

  SpreadsheetApp.getActiveSpreadsheet().toast(
    "18 offres importées avec succès !",
    "Offres Directeur des Opérations — Ouest France",
    5
  );
}
