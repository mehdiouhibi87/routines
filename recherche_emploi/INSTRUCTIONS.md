# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Offres concrètes identifiées (juin 2026)

| Poste | Entreprise | Ville | Salaire | Lien |
|---|---|---|---|---|
| **Directeur Régional** (Jules & John) | Crescendo Restauration | Bordeaux | 48–60 k€ fixe + 30 k€ var + voiture | [bordeaux-emplois.com](https://www.bordeaux-emplois.com/emplois/78719614.html) |
| **Directeur Opérations** (réf. 205CPVJ) | Non communiqué | Nantes (44) | 55–70 k€ + primes + voiture | [France Travail](https://candidat.francetravail.fr/offres/recherche/detail/205CPVJ) |
| **Responsable de Secteur F/H** | Elior Group | Rennes (35) | ~52 k€ + variable | [elior.fr](https://www.elior.fr/nous-rejoindre/offres-emploi/offre-emploi-responsable-de-secteur-fh-rennes-cdi) |
| **Responsable de Secteur H/F** | Sodexo | Nantes (44) | Fixe + primes | [sodexo-recrute.talent-soft.com](https://sodexo-recrute.talent-soft.com/) |
| **Directeur Hôtellerie-Restauration** | Cabinet HVLM | Bretagne | NC | [hellowork.com](https://www.hellowork.com/fr-fr/emplois/67902774.html) |
| **Directeur Unité Gestion Restauration** | CROUS Nantes | Nantes (44) | Grille FP | [service-public.fr](https://choisirleservicepublic.gouv.fr/offre-emploi/-directeurrice-d-unite-de-gestion-du-pole-restauration-nantes-est-au-crous-de-nantes-pays-de-la-loire--reference-2026-2157034/) |
| **Directeur Exploitation – Restauration étoilée** | Non communiqué | Bretagne | NC | [macarons-recrutement.com](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) |
| **Directeur Opérations Restauration** | Groupe franchise (35 k+ restaurants) | Ouest | NC | [talentup.com](https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html) |

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 17 offres collectées manuellement |

---

## Option 1 — Script automatique (Google Apps Script) ⭐ Recommandé

> Recherche automatique sur **France Travail** (API officielle gratuite) dans **18 départements**.
> Génère **2 onglets** : offres France Travail + pistes manuelles cliquables.

### Étape 1 — Obtenir les identifiants API France Travail (5 min, gratuit)

1. Aller sur [francetravail.io](https://francetravail.io/data/api)
2. Créer un compte (gratuit)
3. Aller dans **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant
4. Coller le contenu de `google_apps_script.js`
5. Remplacer les deux lignes :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `lancerRecherche`
7. Autoriser les permissions → Attendre ~2 min

### Ce que vous obtenez

**Onglet 1 — 🔍 Offres France Travail**
- Titre · Entreprise · Ville · Région · Domaine · Contrat
- Salaire min/max · Date publication · Lien cliquable
- Extrait description · Filtres automatiques · Couleurs alternées

**Onglet 2 — 🌐 Pistes manuelles**
- 19 plateformes référencées avec liens directs (LinkedIn, Hellowork, Indeed, APEC, cabinets spécialisés, Sodexo, Elior, Compass Group, Crescendo...)

**18 départements couverts :**
Finistère · Côtes-d'Armor · Morbihan · Ille-et-Vilaine · Loire-Atlantique · Vendée · Maine-et-Loire · Sarthe · Mayenne · Deux-Sèvres · Vienne · Charente-Maritime · Charente · Haute-Vienne · Corrèze · Dordogne · Lot-et-Garonne · Gironde

**Mots-clés restauration :** directeur opérations · directeur multi-sites · directeur exploitation · directeur régional · directeur d'exploitation hôtellerie · responsable opérations · directeur de secteur · directeur général

**Mots-clés transposables :** directeur multi-sites retail · directeur régional grande distribution · directeur opérations services · directeur multi-sites hôtellerie · directeur réseau franchise · directeur exploitation multi-sites

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **17 offres** collectées lors de la recherche.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule · Pas de conversion de type

---

## Plateformes prioritaires à consulter manuellement

Ces sites ont des volumes élevés mais bloquent le scraping automatique :

| Plateforme | Lien direct | Volume |
|---|---|---|
| **LinkedIn** | [Dir. des Opérations France](https://fr.linkedin.com/jobs/directeur-des-operations-emplois) | 1 000+ offres |
| **Hellowork** | [Dir. des Opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed** | [Dir. Restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ offres |
| **APEC** | [Dir. Opérations Restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé CHR |
| **Macarons Recrutement** | [Cabinet CHR Bretagne](https://www.macarons-recrutement.com) | Spécialisé |
| **Lobster Recrutement** | [Cabinet CHR Nantes](https://www.lobster-recrutement.com/cabinet/nantes) | Spécialisé |
| **Crescendo Restauration** | [Recrutement direct](https://www.crescendo-restauration.fr/recrutement/) | Actif |
| **Sodexo** | [Offres management](https://sodexo-recrute.talent-soft.com/) | 13+ management |
| **Elior** | [Toutes offres](https://eliorgroup.gestmax.fr/search) | 703 CDI |
| **Compass Group** | [Toutes offres](https://recrute.compass-group.fr/fr/annonces) | 22 en Bretagne |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |

---

## Profil transposable hors restauration

Votre expérience (management multi-sites · développement · pilotage P&L) correspond aussi à :

| Domaine | Intitulé cible |
|---|---|
| Retail / Grande distribution | Directeur régional · Directeur des opérations |
| Hôtellerie / Tourisme | Directeur d'exploitation · Directeur opérationnel |
| Services à la personne / Santé | Directeur multi-sites · Directeur de secteur |
| Coiffure / Beauté / Fitness | Directeur réseau · Directeur des opérations |
| Franchise | Responsable réseau · Directeur développement |

Ajoutez vos termes cibles dans `MOTS_CLES_TRANSPOSABLES` dans le script pour élargir la recherche automatiquement.
