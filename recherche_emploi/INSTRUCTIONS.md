# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable
## Dernière mise à jour : 21 juin 2026

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 17 offres collectées + sources agrégées |

---

## Option 1 — Script automatique (Google Apps Script)

> Recherche automatique sur **France Travail** (ex Pôle Emploi) dans **18 départements**.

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
5. Remplacer les lignes :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre ~2 min

### Résultat obtenu

Le sheet se remplira automatiquement avec :
- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, Lien cliquable vers l'offre
- Extrait de la description

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **17 offres/sources** collectées (21/06/2026).

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Offres spécifiques identifiées (21 juin 2026)

### 🔴 PRIORITÉ HAUTE — Offres directes avec détails

| Entreprise | Poste | Ville | Salaire | Lien |
|---|---|---|---|---|
| **Crescendo Restauration** | Directeur Régional — Jules & John | **Bordeaux (33)** | NC | [Voir l'offre](https://www.crescendo-restauration.fr/offre-emploi-directeur-regional-jules-john-region-sud-3454.html) |
| **Crescendo Restauration** | Directeur de Restaurant — Jules & John & Crescendo | **Nantes (44)** | NC | [Hellowork](https://www.hellowork.com/fr-fr/emplois/57755258.html) |
| **Groupe Le Duff (Brioche Dorée)** | Directeur Opérationnel Grands Comptes | **Rennes (35)** | ~67 500 €/an | [Hellowork](https://www.hellowork.com/fr-fr/emplois/60903412.html) |
| **Groupe Le Duff (Brioche Dorée)** | Directeur Opérationnel Régional | Rennes / France | NC | [LinkedIn](https://fr.linkedin.com/jobs/view/directeur-op%C3%A9rationnel-r%C3%A9gional-brioche-dor%C3%A9e-f-h-at-groupe-le-duff-3707076631) |
| **ESPACES Tourisme** | Directeur d'Exploitation Hôtel-Resort | Côte Atlantique | NC | [Voir l'offre](https://www.tourisme-espaces.com/emplois-stage/8341.directeur-exploitation-hotel-resort-f.html) |

### 🟡 TRANSPOSABLE — Secteurs adjacents

| Entreprise | Poste | Ville | Salaire | Lien |
|---|---|---|---|---|
| **UGECAM Bretagne** | Directeur d'Établissement (médico-social) | **Chantepie — Rennes** | **+90 000 €/an** (14 mois) | [StaffSanté](https://www.staffsante.fr/offres-emploi-de-directeur-detablissement-social-ou-medico-social/3891955-ugecam-bretagne-pays-de-la-loire-directeur-d-etablissement-f-h-chantepie) |
| **Macarons Recrutement** | Dir. Exploitation Restaurant Étoilé + Multi-Activités | Bretagne | NC | [Voir l'offre](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) |

---

## Entreprises à cibler directement

| Entreprise | Secteur | Taille réseau | Site carrières |
|---|---|---|---|
| **Groupe Le Duff** (Brioche Dorée, Del Arte) | Restauration / Boulangerie | 500+ points de vente | [recrutement.groupeleduff.com](https://recrutement.groupeleduff.com/) |
| **Crescendo Restauration** | Restauration commerciale | Réseau national | [crescendo-restauration.fr/recrutement](https://www.crescendo-restauration.fr/recrutement/) |
| **Elior** | Restauration collective | +2 000 sites en France | [elior.fr/rejoignez-nous](https://www.elior.fr/rejoignez-nous/offres-emploi) |
| **Sodexo** | Restauration collective | Leader mondial | [sodexo.fr/carrieres](https://www.sodexo.fr/carrieres/nous-rejoindre) |
| **Compass Group** | Restauration collective | 16 000 employés France | LinkedIn |
| **Areas** | Restauration transport (gares/autoroutes) | Leader concessions | [areas.com](https://www.areas.com/) |
| **Newrest** | Transport catering | International | [careers.newrest.eu](https://careers.newrest.eu/fr/annonces) |
| **Buffalo Grill / Courtepaille** | Restauration rapide/commerciale | 300+ restaurants | [carrieres.buffalo-grill.fr](https://carrieres.buffalo-grill.fr/) |
| **McDonald's France** | Restauration rapide | Directeur de zone | [mcdonalds.fr](https://www.mcdonalds.fr/recrutement) |

---

## Cabinets de recrutement spécialisés

| Cabinet | Spécialité | Contact |
|---|---|---|
| **AJ Conseil** | Hôtellerie-Restauration-Tourisme (25 ans, 120 missions/an) | [ajconseil.fr/emploi](https://www.ajconseil.fr/emploi-hotellerie-restauration-tourisme/) |
| **Michael Page** | HRT + multi-secteurs, bureau Nantes | [michaelpage.fr](https://www.michaelpage.fr/jobs/h%C3%B4tellerie-restauration-tourisme/h%C3%B4tellerie-restauration-tourisme/direction-g%C3%A9n%C3%A9rale-2) |
| **Solve Recrutement** | Hôtellerie-Restauration (Bordeaux) | [solverecrutement.com](https://hotellerierestauration.solverecrutement.com/) |
| **Macarons Recrutement** | CHR / Restauration gastronomique | [macarons-recrutement.com](https://www.macarons-recrutement.com/) |
| **CCLD Recrutement** | Restauration / Multi-sites | ccld.fr |

---

## Plateformes à surveiller manuellement

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **APEC** | [Dir. multi-sites](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DE+RESTAURANT+MULTI-SITES) | Cadres uniquement |
| **APEC** | [Dir. régional Bretagne](https://www.apec.fr/candidat/recherche-emploi.html/?motsCles=Directeur+Regional&lieux=705) | Cadres uniquement |
| **LinkedIn** | [Directeur des opérations](https://fr.linkedin.com/jobs/directeur-des-operations-emplois) | **1 000+** actives |
| **LinkedIn** | [Restauration collective Nantes](https://fr.linkedin.com/jobs/restauration-collective-emplois-nantes) | 90+ |
| **Hellowork** | [Dir. régional Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-region-region_bretagne.html) | **350+** |
| **Hellowork** | [Dir. restaurant France](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant.html) | **2 200+** |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | **400+** |
| **France Travail** | [Dir. restaurant](https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10) | Actif |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://www.carriere-restauration.com/Res/home) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
| **ESPACES Tourisme** | [tourisme-espaces.com](https://www.tourisme-espaces.com/emplois-stage/offres-emplois-tourisme.html) | Spécialisé HRT |
| **Meteojob** | [Dir. régional](https://www.meteojob.com/Emploi-Directeur-R%C3%A9gional) | 75+ |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :

| Secteur | Titre cible | Exemples d'entreprises |
|---|---|---|
| Hôtellerie / Tourisme | Directeur d'exploitation / Directeur de village | Club Med, Pierre & Vacances, Barrière |
| Santé / Médico-social | Directeur d'établissement, Directeur multi-sites | UGECAM, Korian, Clariane, Orpea |
| Retail / Grande distribution | Directeur régional / Directeur des opérations | Système U, E.Leclerc, Lidl, Action |
| Services à la personne | Directeur d'exploitation multi-agences | Sodexo Services, Elior Services |
| Fitness / Beauté / Loisirs | Directeur multi-clubs / Directeur réseau | Basic-Fit, Fitness Park, L'Oréal distribution |

Ajoutez ces termes dans le script (`MOTS_CLES`) pour élargir la recherche.
