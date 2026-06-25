/**
 * RECHERCHE EMPLOI - Directeur des Opérations / Directeur Multi-Sites Restauration
 * Arc Brest → Bordeaux | Juin 2026
 *
 * COMMENT UTILISER :
 * 1. Ouvrez Google Sheets (sheets.new)
 * 2. Menu Extensions > Apps Script
 * 3. Collez ce code entier (remplacez le contenu existant)
 * 4. Cliquez ▶ Run (bouton play) sur la fonction "creerFeuilleSuiviEmploi"
 * 5. Autorisez le script lors de la première exécution
 * 6. Retournez dans votre Google Sheet → les données apparaissent !
 */

function creerFeuilleSuiviEmploi() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // ─── ONGLET 1 : OFFRES TROUVÉES ───────────────────────────────────────────
  let sheet1 = ss.getSheetByName("Offres Trouvées");
  if (sheet1) ss.deleteSheet(sheet1);
  sheet1 = ss.insertSheet("Offres Trouvées", 0);

  // En-têtes
  const headers = [
    "# ", "Statut", "Titre du Poste", "Entreprise / Recruteur", "Client / Groupe",
    "Ville", "Département", "Région", "Type Contrat", "Salaire (€ brut/an)",
    "Date Publication", "Nb Sites Managés", "Secteur", "Profil Requis",
    "Points Forts", "URL Offre", "Source", "Date Candidature", "Notes"
  ];

  sheet1.appendRow(headers);

  // Style en-têtes
  const headerRange = sheet1.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#1a237e")
             .setFontColor("#ffffff")
             .setFontWeight("bold")
             .setFontSize(10)
             .setHorizontalAlignment("center")
             .setWrap(true);
  sheet1.setFrozenRows(1);

  // ─── DONNÉES : OFFRES CONFIRMÉES ──────────────────────────────────────────
  const offres = [
    // [#, Statut, Titre, Recruteur, Client, Ville, Dept, Région, Contrat, Salaire, Date, NbSites, Secteur, Profil, Points Forts, URL, Source, DateCandidature, Notes]
    [
      1, "🔴 À POSTULER",
      "Directeur des Opérations H/F",
      "Page Personnel (PageGroup)",
      "Acteur familial Hôtellerie-Restauration",
      "Vannes", "56 - Morbihan", "Bretagne",
      "CDI Cadre", "40 000 – 55 000",
      "05/02/2026", "5 établissements",
      "Hôtellerie & Restauration",
      "Exp. direction multi-sites, gestion P&L, management équipes",
      "Proche profil recherché, salaire cible, secteur pertinent",
      "https://www.neorestauration.com/offre-emploi/offre-emploi-directeur-des-operations-h-f-o-4305932",
      "Néo Restauration / Page Personnel",
      "", "Rattaché DG. Pilotage 5 établissements en Bretagne. Indicateurs éco, RH, opérationnels."
    ],
    [
      2, "🔴 À POSTULER",
      "Directeur Régional (Jules & John)",
      "Crescendo Restauration",
      "Crescendo Restauration (Jules & John)",
      "Bordeaux", "33 - Gironde", "Nouvelle-Aquitaine",
      "CDI Cadre", "50 000 + primes (≈4 mois)",
      "Juin 2026", "~10 restaurants",
      "Restauration Casual Dining",
      "Formation sup. (commerce ou hôtellerie), exp. multi-sites commercial",
      "Salaire attractif, management multi-sites, groupe en croissance",
      "https://www.bordeaux-emplois.com/emplois/78719614.html",
      "Bordeaux Emplois / JobinTree",
      "", "Optimise rentabilité d'une région. Domaines: commercial, RH, gestion, technique."
    ],
    [
      3, "🔴 À POSTULER",
      "Directeur de Restaurant H/F",
      "Popeyes France (Groupe Kerberos)",
      "Popeyes France",
      "Nantes", "44 - Loire-Atlantique", "Pays de la Loire",
      "CDI Temps Plein", "NC",
      "21/04/2026", "1 restaurant (évolution multi)",
      "Restauration Rapide (QSR)",
      "2-3 ans exp. directeur restauration rapide ou grande distribution",
      "Marque américaine en expansion, opportunité d'évolution nationale",
      "https://www.hellowork.com/fr-fr/emplois/75929129.html",
      "HelloWork / Popeyes France",
      "", "Chef d'entreprise, gestion compte d'exploitation, management personnel. Mobilité nationale possible."
    ],
    [
      4, "🔴 À POSTULER",
      "Responsable de Secteur F/H",
      "Elior Restauration",
      "Elior Group",
      "Rennes", "35 - Ille-et-Vilaine", "Bretagne",
      "CDI", "NC",
      "2026", "Secteur multi-sites",
      "Restauration Collective",
      "Exp. restauration collective, management, sens commercial",
      "N°1 restau. collective en France, stabilité, évolution de carrière",
      "https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-de-secteur-fh-rennes-cdi",
      "Elior.fr",
      "", "Garantit conformité contrats, développe CA, supervise procédures, gère P&L et équipes."
    ],
    [
      5, "🟡 À VÉRIFIER",
      "Directeur/Directrice Pôle Restauration",
      "Crous Rennes Bretagne",
      "Crous Bretagne (Ministère Enseignement Sup.)",
      "Brest", "29 - Finistère", "Bretagne",
      "Emploi Public (Contractuel/Fonctionnaire)", "Grille FP",
      "2026", "Pôle restauration étudiante",
      "Restauration Publique / Universitaire",
      "Exp. direction restauration, management, gestion budgétaire",
      "Secteur public stable, responsabilité pôle complet",
      "https://www.crous-rennes.fr/offres-emploi/",
      "Crous Rennes Bretagne / WttJ",
      "", "Direction pôle restauration étudiante à Brest. Vérifier disponibilité offre."
    ],
    [
      6, "🟡 À VÉRIFIER",
      "Directeur de Secteur / Management Opérationnel",
      "Sodexo",
      "Sodexo France",
      "Nantes / Bordeaux / Rennes", "44 / 33 / 35", "Multi-régions",
      "CDI", "NC",
      "2026 (8 offres actives)", "Secteur multi-sites",
      "Restauration Collective & Services",
      "Exp. management, restauration collective ou services, leadership",
      "Leader mondial, package complet, évolution internationale possible",
      "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612",
      "Sodexo Recrutement Officiel",
      "", "8 offres management opérationnel actives. Filtrer sur Bretagne / Pays-de-la-Loire / Nouvelle-Aquitaine."
    ],
    [
      7, "🟡 À VÉRIFIER",
      "Directeur Régional / Directeur des Opérations",
      "Michael Page",
      "Clients confidentiels (restauration)",
      "Nantes / Bordeaux / Rennes", "44 / 33 / 35", "Grand Ouest",
      "CDI Cadre", "NC",
      "2026", "Multi-sites",
      "Hôtellerie-Restauration-Tourisme",
      "Exp. direction multi-sites, restauration, management",
      "Cabinet de recrutement premium, postes confidentiels non publiés",
      "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme",
      "Michael Page France",
      "", "Visiter et postuler en direct. Activer le contact avec un consultant spécialisé HRT."
    ],
    [
      8, "🟡 À VÉRIFIER",
      "Directeur des Opérations / Directeur Régional",
      "APEC (Annonces cadres)",
      "Divers employeurs",
      "Brest → Bordeaux", "Multi-dept.", "Multi-régions",
      "CDI Cadre", "NC",
      "2026", "Multi-sites",
      "Restauration (tous secteurs)",
      "Cadre sup., exp. direction, gestion multi-établissements",
      "Référence emploi cadre, offres exclusives APEC",
      "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration",
      "APEC",
      "", "Créer alerte emploi sur APEC avec critères: Directeur opérations + Restauration + Bretagne/PDL/NA."
    ],
    [
      9, "🟡 À VÉRIFIER",
      "Directeur Regional / Directeur des Opérations",
      "API Restauration (apirecrute.com)",
      "API Restauration (4ème acteur restau. collective)",
      "Bretagne (multi-villes)", "Multi-dept.", "Bretagne",
      "CDI", "NC",
      "2026 (22 offres Bretagne)", "Multi-sites",
      "Restauration Collective",
      "Exp. restauration collective, management, sens commercial client",
      "12 000 salariés, groupe en croissance, 4ème acteur national",
      "https://www.apirecrute.com/jobs",
      "API Recrutement",
      "", "Vérifier offres direction sur apirecrute.com. 22 offres actives en Bretagne selon Indeed."
    ],
    [
      10, "🟡 À VÉRIFIER",
      "Directeur de Secteur / Directeur Régional",
      "Compass Group France",
      "Compass Group (leader mondial restau. collective)",
      "Bretagne / Nantes / Bordeaux", "Multi-dept.", "Multi-régions",
      "CDI", "NC",
      "2026 (22 offres Bretagne)", "Multi-sites",
      "Restauration Collective",
      "Exp. direction multi-sites, P&L, management",
      "Leader mondial N°1, présence locale forte en Bretagne",
      "https://recrute.compass-group.fr/fr/annonces",
      "Compass Group France Carrières",
      "", "Filtrer sur management/direction dans les régions cibles. 22 offres Bretagne détectées."
    ],
    [
      11, "🟡 À VÉRIFIER",
      "Directeur de Secteur / Opérations",
      "Restalliance",
      "Groupe Restalliance (restau. santé/EHPAD)",
      "Nantes / Bretagne / Bordeaux", "Multi-dept.", "Multi-régions",
      "CDI", "NC",
      "2026", "Multi-établissements",
      "Restauration Santé (EHPAD, cliniques)",
      "Exp. direction, restauration santé ou collective, management",
      "Spécialiste santé, croissance soutenue, profil transférable",
      "https://recrutement.restalliance.fr/jobs",
      "Restalliance Recrutement",
      "", "Acteur spécialisé EHPAD/cliniques. Compétences transposables depuis restauration commerciale."
    ],
    [
      12, "🟡 À VÉRIFIER",
      "Directeur des Opérations / Direction Régionale",
      "Newrest Restauration Collective",
      "Newrest (acteur international)",
      "Bretagne / Nantes / Bordeaux", "Multi-dept.", "Multi-régions",
      "CDI", "NC",
      "2026 (+25 offres actives)",
      "Multi-sites",
      "Restauration Collective & Retail",
      "Exp. management restauration collective, leadership, P&L",
      "Groupe international, postes variés, forte croissance",
      "https://careers.newrest.eu/fr/annonces",
      "Newrest Careers",
      "", "Actif en recrutement. Vérifier postes direction sur le portail carrière."
    ],
  ];

  // Ajouter les lignes de données
  offres.forEach(offre => sheet1.appendRow(offre));

  // ─── MISE EN FORME LIGNES DE DONNÉES ──────────────────────────────────────
  const totalRows = offres.length + 1;
  const dataRange = sheet1.getRange(2, 1, offres.length, headers.length);
  dataRange.setFontSize(9).setWrap(true).setVerticalAlignment("top");

  // Couleurs alternées (lignes)
  offres.forEach((_, i) => {
    const rowNum = i + 2;
    const rowRange = sheet1.getRange(rowNum, 1, 1, headers.length);
    rowRange.setBackground(i % 2 === 0 ? "#f8f9fa" : "#ffffff");
  });

  // Colonne Statut - couleurs selon statut
  offres.forEach((offre, i) => {
    const cell = sheet1.getRange(i + 2, 2);
    if (offre[1].includes("À POSTULER")) {
      cell.setBackground("#fce4ec").setFontColor("#c62828").setFontWeight("bold");
    } else if (offre[1].includes("À VÉRIFIER")) {
      cell.setBackground("#fff8e1").setFontColor("#e65100").setFontWeight("bold");
    } else if (offre[1].includes("POSTULÉ")) {
      cell.setBackground("#e8f5e9").setFontColor("#2e7d32").setFontWeight("bold");
    }
  });

  // Largeurs colonnes
  const colWidths = [30, 110, 220, 200, 200, 120, 120, 140, 100, 130, 100, 120, 170, 250, 250, 350, 180, 120, 300];
  colWidths.forEach((w, i) => sheet1.setColumnWidth(i + 1, w));

  // Filtre sur toutes les colonnes
  sheet1.getRange(1, 1, totalRows, headers.length).createFilter();

  // Titre du tableau
  sheet1.insertRowBefore(1);
  const titleCell = sheet1.getRange(1, 1, 1, headers.length);
  titleCell.merge()
           .setValue("🍽️  OFFRES D'EMPLOI — Directeur des Opérations / Directeur Multi-Sites Restauration | Arc Brest → Bordeaux | Mise à jour : " + new Date().toLocaleDateString('fr-FR'))
           .setBackground("#0d47a1")
           .setFontColor("#ffffff")
           .setFontWeight("bold")
           .setFontSize(12)
           .setHorizontalAlignment("center")
           .setVerticalAlignment("middle");
  sheet1.setRowHeight(1, 40);
  sheet1.setFrozenRows(2);

  // ─── ONGLET 2 : SOURCES & PLATEFORMES ────────────────────────────────────
  let sheet2 = ss.getSheetByName("Sources & Plateformes");
  if (sheet2) ss.deleteSheet(sheet2);
  sheet2 = ss.insertSheet("Sources & Plateformes", 1);

  const srcHeaders = ["Plateforme", "Type", "URL directe (recherche ciblée)", "Mots-clés recommandés", "Priorité", "Notes"];
  sheet2.appendRow(srcHeaders);
  sheet2.getRange(1, 1, 1, srcHeaders.length)
        .setBackground("#1b5e20").setFontColor("#ffffff")
        .setFontWeight("bold").setHorizontalAlignment("center");
  sheet2.setFrozenRows(1);

  const sources = [
    ["APEC", "Emploi Cadre", "https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration", "Directeur des opérations / Directeur régional / Directeur multi-sites", "⭐⭐⭐⭐⭐", "Créer une alerte email quotidienne. Offres exclusives cadres."],
    ["Michael Page HRT", "Cabinet de recrutement", "https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme", "Directeur des opérations restauration", "⭐⭐⭐⭐⭐", "Contacter directement un consultant spécialisé HRT (Hôtellerie-Restauration-Tourisme)."],
    ["L'Hôtellerie-Restauration", "Spécialisé CHR", "https://www.lhotellerie-restauration.fr/emploi-directeur-regional", "Directeur régional / Directeur d'exploitation", "⭐⭐⭐⭐⭐", "50 000 offres CHR/an. Créer alerte emploi. Référence du secteur."],
    ["Indeed France", "Agrégateur généraliste", "https://fr.indeed.com/q-directeur-la-restauration-emplois.html", "\"directeur des opérations\" restauration Bretagne OR Bordeaux OR Nantes", "⭐⭐⭐⭐", "Configurer une alerte email Indeed. Très bon volume d'offres."],
    ["HelloWork", "Agrégateur", "https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_bretagne.html", "Directeur de restaurant / Directeur régional", "⭐⭐⭐⭐", "100+ offres directeur restauration en Bretagne recensées."],
    ["LinkedIn Jobs", "Réseau pro + emploi", "https://www.linkedin.com/jobs/search/?keywords=directeur+op%C3%A9rations+restauration&location=Bretagne", "directeur opérations restauration Bretagne OR Nantes OR Bordeaux", "⭐⭐⭐⭐⭐", "Activer les alertes. Contacter des recruteurs en direct. Profil optimisé = candidatures entrantes."],
    ["France Travail (Pôle Emploi)", "Emploi public + privé", "https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10", "Directeur de restaurant / Directeur d'exploitation", "⭐⭐⭐", "Gratuit. Offres variées. Peut manquer les postes cadres haut de gamme."],
    ["Elior Carrières", "Recruteur direct", "https://www.elior.fr/nous-rejoindre/liste-offres-emploi", "Responsable de secteur / Directeur régional", "⭐⭐⭐⭐", "N°1 restau. collective France. Offre Rennes en CDI détectée. Postuler en direct."],
    ["Sodexo Carrières", "Recruteur direct", "https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612", "Management Opérationnel / Directeur de secteur", "⭐⭐⭐⭐", "8 offres management opérationnel actives. Filtrer par région Ouest / Sud-Ouest."],
    ["Compass Group Carrières", "Recruteur direct", "https://recrute.compass-group.fr/fr/annonces", "Directeur de secteur / Area Manager", "⭐⭐⭐⭐", "Leader mondial. 22 offres Bretagne actives. Postuler en direct sur le portail."],
    ["API Restauration", "Recruteur direct", "https://www.apirecrute.com/jobs", "Directeur / Manager opérationnel", "⭐⭐⭐⭐", "4ème acteur national restau. collective. 22 offres Bretagne. Postuler en direct."],
    ["Restalliance Carrières", "Recruteur direct", "https://recrutement.restalliance.fr/jobs", "Directeur de secteur / Directeur régional", "⭐⭐⭐", "Spécialiste santé (EHPAD/cliniques). Compétences transposables. En croissance."],
    ["Newrest Carrières", "Recruteur direct", "https://careers.newrest.eu/fr/annonces", "Directeur des opérations / Manager régional", "⭐⭐⭐", "International. +25 offres actives. Postuler sur portail carrière."],
    ["Crescendo Restauration", "Recruteur direct", "https://www.crescendo-restauration.fr/recrutement/", "Directeur régional / Directeur d'exploitation", "⭐⭐⭐⭐", "Offre active Bordeaux confirmée. Concept Jules & John. Candidature spontanée possible."],
    ["Néo Restauration", "Spécialisé restau.", "https://www.neorestauration.com/offre-emploi/", "Directeur des opérations", "⭐⭐⭐⭐", "Plateforme spécialisée. Offre Vannes/Page Personnel confirmée (4305932)."],
    ["JobinTree", "Agrégateur", "https://www.jobintree.com/emploi/domaine_restauration.html", "Directeur régional restauration", "⭐⭐⭐", "Offre Crescendo Bordeaux visible sur cette plateforme."],
    ["RESO 44", "Cabinet spécialisé CHR", "https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/", "Directeur multi-sites / Directeur d'exploitation", "⭐⭐⭐⭐", "Spécialiste CHR Grand Ouest (Nantes, Saint-Nazaire). Contacter directement."],
    ["Cabinet le-cabrh.fr", "Cabinet recrutement CHR", "https://www.le-cabrh.fr/", "Directeur des opérations / Directeur de région", "⭐⭐⭐", "Cabinet d'approche directe spécialisé CHR. Envoyer candidature spontanée."],
    ["Carrière Restauration", "Spécialisé CHR", "https://www.carriere-restauration.com/Res/home", "Directeur / Cadre restauration", "⭐⭐⭐", "Site dédié professionnels restauration, hôtellerie, loisirs."],
  ];

  sources.forEach(src => sheet2.appendRow(src));

  const srcDataRange = sheet2.getRange(2, 1, sources.length, srcHeaders.length);
  srcDataRange.setFontSize(9).setWrap(true).setVerticalAlignment("top");
  sources.forEach((_, i) => {
    sheet2.getRange(i + 2, 1, 1, srcHeaders.length)
          .setBackground(i % 2 === 0 ? "#f1f8e9" : "#ffffff");
  });

  // Priorité - mise en forme étoiles
  sources.forEach((src, i) => {
    const cell = sheet2.getRange(i + 2, 5);
    if (src[4].includes("⭐⭐⭐⭐⭐")) {
      cell.setBackground("#c8e6c9").setFontColor("#1b5e20").setFontWeight("bold");
    } else if (src[4].includes("⭐⭐⭐⭐")) {
      cell.setBackground("#fff9c4").setFontColor("#f57f17");
    } else {
      cell.setBackground("#ffebee").setFontColor("#b71c1c");
    }
  });

  const srcColWidths = [180, 180, 450, 300, 100, 350];
  srcColWidths.forEach((w, i) => sheet2.setColumnWidth(i + 1, w));

  sheet2.insertRowBefore(1);
  sheet2.getRange(1, 1, 1, srcHeaders.length).merge()
        .setValue("📋  PLATEFORMES & SOURCES — Recherche Emploi Directeur Opérations Restauration (Brest → Bordeaux)")
        .setBackground("#1b5e20").setFontColor("#ffffff")
        .setFontWeight("bold").setFontSize(12)
        .setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet2.setRowHeight(1, 40);
  sheet2.setFrozenRows(2);
  sheet2.getRange(2, 1, sources.length + 1, srcHeaders.length).createFilter();

  // ─── ONGLET 3 : TABLEAU DE BORD ───────────────────────────────────────────
  let sheet3 = ss.getSheetByName("Tableau de Bord");
  if (sheet3) ss.deleteSheet(sheet3);
  sheet3 = ss.insertSheet("Tableau de Bord", 2);

  const dashboard = [
    ["📊  TABLEAU DE BORD — Suivi Candidatures", "", ""],
    ["", "", ""],
    ["Mise à jour", new Date().toLocaleDateString('fr-FR'), ""],
    ["", "", ""],
    ["RÉSUMÉ", "NOMBRE", "DÉTAIL"],
    ["Offres confirmées (à postuler en priorité)", 5, "Vannes, Bordeaux, Nantes, Rennes, Brest"],
    ["Offres à vérifier / Explorer", 7, "Sodexo, Michael Page, APEC, API, Compass, Restalliance, Newrest"],
    ["Candidatures envoyées", 0, "→ À mettre à jour manuellement"],
    ["Entretiens obtenus", 0, "→ À mettre à jour manuellement"],
    ["", "", ""],
    ["ZONES GÉOGRAPHIQUES COUVERTES", "", ""],
    ["Brest (29)", "✓ Crous Bretagne", ""],
    ["Quimper / Lorient / Vannes (29/56)", "✓ Page Personnel / API / Compass", ""],
    ["Rennes (35)", "✓ Elior, Compass Group, API", ""],
    ["Nantes (44)", "✓ Popeyes, Sodexo, RESO 44, Newrest", ""],
    ["La Rochelle / Rochefort (17)", "→ À explorer (APEC, Michael Page)", ""],
    ["Bordeaux (33)", "✓ Crescendo Restauration, Sodexo, Compass", ""],
    ["", "", ""],
    ["SECTEURS COUVERTS", "", ""],
    ["Restauration rapide (QSR)", "Popeyes Nantes", ""],
    ["Restauration casual dining", "Crescendo / Jules & John Bordeaux", ""],
    ["Restauration collective (entreprises)", "Elior, Sodexo, Compass, API Restauration", ""],
    ["Restauration santé (EHPAD)", "Restalliance, Newrest", ""],
    ["Restauration publique (universités)", "Crous Bretagne Brest", ""],
    ["", "", ""],
    ["PROCHAINES ACTIONS", "", ""],
    ["1. Postuler aux 5 offres confirmées (onglet 'Offres Trouvées')", "URGENT", "Brest, Vannes, Nantes, Rennes, Bordeaux"],
    ["2. Créer alertes emploi sur APEC, Indeed, LinkedIn", "Cette semaine", "Termes: directeur opérations / directeur régional / multi-sites restauration"],
    ["3. Contacter Michael Page consultant HRT Grand Ouest", "Cette semaine", "Cabinet recrutement premium - postes non publiés disponibles"],
    ["4. Candidature spontanée chez Compass Group, Sodexo, API, Elior", "Sous 15 jours", "Viser les directeurs régionaux RH directement"],
    ["5. Contacter RESO 44 (spécialiste CHR Grand Ouest)", "Sous 15 jours", "Réseau CHR Nantes-Saint-Nazaire"],
    ["6. Optimiser profil LinkedIn + activer mode 'Ouvert aux opportunités'", "Immédiat", "Mots-clés: directeur opérations, multi-sites, restauration, développement"],
  ];

  dashboard.forEach(row => sheet3.appendRow(row));

  // Formatage tableau de bord
  sheet3.getRange(1, 1, 1, 3).merge()
        .setBackground("#004d40").setFontColor("#ffffff")
        .setFontWeight("bold").setFontSize(14)
        .setHorizontalAlignment("center").setVerticalAlignment("middle");
  sheet3.setRowHeight(1, 50);

  // Sections
  const sectionRows = [5, 11, 19, 25];
  sectionRows.forEach(r => {
    sheet3.getRange(r, 1, 1, 3).setBackground("#37474f").setFontColor("#ffffff")
          .setFontWeight("bold").setFontSize(10);
  });

  // Ligne URGENT
  sheet3.getRange(26, 2).setBackground("#d32f2f").setFontColor("#ffffff").setFontWeight("bold");
  sheet3.getRange(27, 2).setBackground("#f57c00").setFontColor("#ffffff");
  sheet3.getRange(28, 2).setBackground("#f57c00").setFontColor("#ffffff");

  [160, 280, 350].forEach((w, i) => sheet3.setColumnWidth(i + 1, w));

  // Activer l'onglet offres
  ss.setActiveSheet(sheet1);

  SpreadsheetApp.getUi().alert(
    "✅ Feuille créée avec succès !\n\n" +
    "📋 3 onglets créés :\n" +
    "  • 'Offres Trouvées' — 12 offres/sources (5 confirmées, 7 à vérifier)\n" +
    "  • 'Sources & Plateformes' — 19 plateformes à consulter\n" +
    "  • 'Tableau de Bord' — Suivi & prochaines actions\n\n" +
    "🎯 Prochaine étape : Postulée aux 5 offres confirmées en priorité !"
  );
}
