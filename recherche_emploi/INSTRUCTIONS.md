# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script Google Sheets (recommandé — 4 onglets automatiques) |
| `offres_trouvees_manuellement.csv` | 22 offres collectées manuellement — import immédiat |

---

## Option 1 — Script Google Apps Script (recommandé)

Génère **4 onglets automatiquement** dans votre Google Sheet :
- `✅ Offres Identifiées` — 11 offres concrètes trouvées lors de la veille
- `🍽️ API — Restauration` — offres France Travail (restauration)
- `🔄 API — Transposable` — offres France Travail (multi-sites, retail, services)
- `📋 Plateformes & Cabinets` — 20 liens directs vers les sites actifs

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
5. Remplacer dans le code :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
6. Cliquer sur **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre ~2-3 min

### Ce que vous obtenez

- Titre du poste, Entreprise, Ville, Région
- Type de contrat, Salaire min/max
- Date de publication, **Lien cliquable** vers l'offre
- Extrait de la description
- Filtres automatiques sur toutes les colonnes
- Couleurs alternées pour la lisibilité

**18 départements couverts :** Finistère (Brest), Côtes-d'Armor, Morbihan, Ille-et-Vilaine (Rennes), Loire-Atlantique (Nantes), Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde (Bordeaux)

---

## Option 2 — Importation CSV immédiate (sans API)

Le fichier `offres_trouvees_manuellement.csv` contient **22 offres identifiées** lors de la veille.

1. Ouvrir [Google Sheets](https://sheets.google.com)
2. **Fichier** → **Importer** → sélectionner `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule** → Importer

---

## Offres concrètes identifiées (session juin 2026)

| Poste | Entreprise | Ville | Contrat |
|---|---|---|---|
| Directeur Régional (~10 restaurants) | **Crescendo Restauration** (Jules & John) | **Bordeaux** | CDI Cadre |
| Directeur Unité Gestion Restauration | **CROUS Nantes** | **Nantes** | FP |
| Directeur des Opérations Restauration | **Groupe Kolibri** (7 concepts) | **Nantes** | CDI |
| Directeur de Restaurant | **KFC** | **Vannes** | CDI Cadre |
| Directeur Hôtel-Restaurant 4★ | NC | **Bordeaux** | CDI |
| Directeur des Opérations / Exploitation | Groupe en développement | **Ouest (mobilité)** | CDI |
| Dir. Exploitation Restaurant Étoilé | NC | **Bretagne** | CDI |
| Directeur des Opérations (3-4 restos) | Groupe 35 000 restaurants | **Le Mans / Ouest** | CDI |
| Directeur Multi-Établissements | **Groupe PVG** | **Ouest France** | CDI |
| Directeur d'Exploitation / Secteur | **Sodexo** | **Gironde / Bretagne** | CDI |
| Directeur Opérations Multi-sites | **Compass Group France** | **Loire / Gironde** | CDI |

---

## Plateformes à surveiller (non-automatisables)

| Plateforme | Lien direct | Nb offres |
|---|---|---|
| **LinkedIn** | [Dir. restaurant Nantes](https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-nantes) | 21 actives |
| **LinkedIn** | [Dir. restaurant Bordeaux](https://fr.linkedin.com/jobs/directeur-de-restaurant-emplois-bordeaux) | 50 actives |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Indeed Bretagne** | [Dir. Bretagne](https://fr.indeed.com/q-directeur-l-bretagne-emplois.html) | 100+ |
| **Hellowork Nouvelle-Aquitaine** | [Dir. opérations](https://www.hellowork.com/fr-fr/emploi/metier_directeur-de-restaurant-region_nouvelle-aquitaine.html) | 200+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Exclusif |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé |
| **Carrière Restauration** | [carriere-restauration.com](https://www.carriere-restauration.com/) | Spécialisé |

## Cabinets de recrutement spécialisés

| Cabinet | Spécialité | Contact |
|---|---|---|
| **Michael Page** | Cadres CHR | [michaelpage.fr](https://www.michaelpage.fr/recrutement/hotellerie-restauration-tourisme) |
| **RESO 35 (Rennes)** | CHR Bretagne | [resofrance.fr](https://resofrance.fr/reso-35-rennes-recrutement-hotellerie-restauration/) |
| **Hospitali-T** | Dir. multi-sites CHR | [hospitali-t.fr](https://hospitali-t.fr/recrutement-chr/) |
| **Axemploi (Nantes)** | CHR Pays de la Loire | [axemploi.fr](https://www.axemploi.fr/hotellerie-restauration-et-tourisme.html) |
| **Linking Talents** | Cadres Bretagne/PDL | [linkingtalents.fr](https://www.linkingtalents.fr/groupe/france/bretagne/) |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :
- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme**
- Directeur d'exploitation — **services à la personne / santé**
- Directeur multi-sites — **coiffure / beauté / fitness**

Ajoutez ces termes dans le script (`MOTS_CLES_TRANSPOSABLES`) pour élargir la recherche.
