# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script Google Sheets : recherche auto (France Travail) + offres manuelles |
| `offres_trouvees_manuellement.csv` | 18 offres concrètes collectées manuellement |

---

## Option 1 — Script automatique (Google Apps Script) ⭐ Recommandé

> Recherche automatique sur **France Travail** (ex Pôle Emploi) dans **18 départements** + chargement des **14 offres manuelles** trouvées.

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
6. Cliquer sur **▶ Exécuter** → `searchJobs` (recherche auto) ou `loadManualJobs` (offres manuelles)
7. Autoriser les permissions → Attendre ~2 min

### Résultat obtenu

Le sheet se remplira automatiquement avec **2 feuilles** :

**Feuille "Offres Emploi"** (recherche France Travail automatique) :
- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, Lien cliquable vers l'offre
- Extrait de la description

**Feuille "Offres Manuelles"** (14 offres ciblées trouvées lors du scraping) :
- Toutes les infos + colonne **Statut** avec dropdown (À postuler / Candidature envoyée / Entretien planifié / Refusé / Offre reçue)

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

**10 mots-clés de recherche :**
- directeur opérations restauration
- directeur multi-sites restauration
- directeur exploitation restauration
- directeur régional restauration
- directeur exploitation hôtellerie
- responsable opérations restauration
- directeur réseau restauration
- directeur de secteur restauration
- superviseur multi-sites restauration
- directeur opérations hôtellerie

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **18 offres** dont 14 avec entreprise et lien identifiés.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Offres concrètes trouvées (résumé)

| Entreprise | Poste | Ville | Salaire | Lien |
|---|---|---|---|---|
| **CRESCENDO RESTAURATION** | Directeur Régional | Bordeaux | NC | [Voir](https://www.bordeaux-emplois.com/emplois/78719614.html) |
| **VIDAL ASSOCIATES** (client confidentiel) | Directeur des Opérations | Le Mans / Ouest | NC | [Voir](https://talentup.com/Offre-Emploi/Vm8586D/directeur-des-operations-restauration-h-f.html) |
| **POPEYES** | Directeur de Restaurant | Nantes | NC | [Voir](https://www.hellowork.com/fr-fr/emplois/75929129.html) |
| **POKAWA** | Directeur de Restaurant | Nantes | ~2 085 €/mois | [Voir](https://www.nantes-emplois.com/emplois/66694067.html) |
| **POKAWA** | Directeur Régional | Ouest France | NC | [Voir](https://careers.flatchr.io/vacancy/vq1xlpraowa96zem-directeur-regional-cdi/) |
| **BREIZH CAFÉ** | Directeur de Restaurant | Multi-sites | NC | [Voir](https://nousrejoindre.breizhcafe.com/jobs/7151229-directeur-de-restaurant-h-f-cdi) |
| **BREIZH CAFÉ** | Directeur Adjoint | Multi-sites | NC | [Voir](https://nousrejoindre.breizhcafe.com/jobs/7507027-directeur-adjoint-de-restaurant-h-f-cdi) |
| **Cabinet SOLVÉ** (client) | Directeur de Restaurant | Rennes | NC | [Voir](https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10) |
| **LOBSTER RECRUTEMENT** (client) | Directeur restauration rapide | Loire-Atlantique | NC | [Voir](https://www.lobster-recrutement.com/cabinet/nantes) |
| **MACARONS RECRUTEMENT** (client) | Dir. Exploitation étoilé | Bretagne | NC | [Voir](https://www.macarons-recrutement.com/directeur-dexploitation-restaurant-etoile-expansion-multi-activites-en-bretagne/) |
| **DEL ARTE** (Le Duff Group) | Directeur de Restaurant | Bretagne / Pays-Loire | NC | [Voir](https://www.jobijoba.com/fr/emploi/Directeur+de+restaurant_Del+Arte) |
| **FLUNCH** | Directeur de Restaurant | Gironde & Morbihan | NC | [Voir](https://www.jobijoba.com/fr/emploi/Flunch/Gironde) |
| **FERRÉ HOTELS** | Directeur Opérations Multi-sites | Ouest France | NC | [Voir](https://fr.indeed.com/q-directeur-la-restauration-emplois.html) |
| **ALPHÉA CONSEIL** (client) | Directeur cadres restauration | Bretagne | NC | [Voir](https://www.alphea-conseil.fr/offres-d-emploi.html) |

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **LinkedIn** | [Directeur restauration](https://fr.linkedin.com/jobs/directeur-des-op%C3%A9rations-emplois) | 3 000+ France |
| **Hellowork** | [Dir. opérations France](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html) | 250+ actives |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Indeed Bretagne** | [Dir. restaurant Bretagne](https://fr.indeed.com/q-restauration-l-bretagne-emplois.html) | 2 000+ |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Spécialisé restauration |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emploi-directeur-regional) | Spécialisé secteur |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :
- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme**
- Directeur d'exploitation — **services à la personne / santé**
- Directeur multi-sites — **coiffure / beauté / fitness**

Ajoutez ces termes dans le script (`MOTS_CLES`) pour élargir la recherche.
