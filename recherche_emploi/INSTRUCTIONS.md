# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script Google Sheets — à coller dans Apps Script (voir ci-dessous) |
| `offres_trouvees_manuellement.csv` | 19 offres pré-identifiées, importables directement |

---

## Option A — Script Google Apps Script *(recommandé)*

Le script crée automatiquement **4 onglets** dans un Google Sheet :

| Onglet | Contenu |
|---|---|
| 📋 **Offres identifiées** | 10+ offres pré-chargées (Crescendo, IZEE, Breizh Café, Sodexo…) |
| 🔍 **Offres France Travail** | Recherche automatique via API (18 depts × 10 mots-clés) |
| 📊 **Suivi candidatures** | Tableau de bord avec statuts, contacts, relances |
| 🌐 **Sites à surveiller** | 17 plateformes avec liens directs |

### Étape 1 — Créer le Google Sheet

1. Aller sur [sheets.google.com](https://sheets.google.com)
2. Créer un **nouveau classeur vide**
3. Menu **Extensions** → **Apps Script**
4. Effacer le contenu existant
5. Coller le contenu de `google_apps_script.js`
6. Cliquer **▶ Exécuter** → `searchJobs`
7. Autoriser les permissions → Attendre

> **Sans API :** le script charge quand même les 10+ offres manuelles + le tableau de suivi. Utilisable immédiatement.

### Étape 2 *(optionnel)* — Activer la recherche automatique France Travail

Pour +100 offres supplémentaires via l'API officielle :

1. Aller sur [francetravail.io](https://francetravail.io/data/api)
2. Créer un compte (gratuit, 2 min)
3. **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier `CLIENT_ID` et `CLIENT_SECRET`
6. Les coller dans le script (lignes 22-23)
7. Relancer `searchJobs`

**18 départements couverts :** Finistère · Côtes-d'Armor · Morbihan · Ille-et-Vilaine · Loire-Atlantique · Vendée · Maine-et-Loire · Sarthe · Mayenne · Deux-Sèvres · Vienne · Charente-Maritime · Charente · Haute-Vienne · Corrèze · Dordogne · Lot-et-Garonne · Gironde

---

## Option B — Import CSV immédiat

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → sélectionner `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule** · Convertir le texte : **Non**

---

## Offres clés identifiées (juin 2026)

| Poste | Entreprise | Ville | Salaire | Multi-sites |
|---|---|---|---|---|
| Directeur Régional | **Crescendo Restauration** (Jules & John) | Bordeaux | 50k€ + primes + véhicule | ✅ OUI |
| Dir. Exploitation Multi-sites | **Sodexo** | Nantes / Bordeaux | ~2 500€ + 13e + RTT | ✅ OUI |
| Dir. de Secteur | **Elior** | Bretagne / PDL | ~2 500€ + 13e + RTT | ✅ OUI |
| Dir. de Secteur | **Compass Group** | Ouest France | NC | ✅ OUI |
| Dir. Exploitation Étoilé | **Macarons Recrutement** | Bretagne | NC | ✅ OUI |
| Dir. Opérations | **Groupe restaurant** | Le Mans / Ouest | NC | ✅ OUI (3-4 restos) |
| Dir. de Restaurant | **Armelle Crêpes** | Rennes | NC | OUI (ouvertures 2026) |
| Dir. de Restaurant | **IZEE Restaurants** | Brest | NC + primes | Évolutif |
| Dir. de Restaurant | **Breizh Café** | Bretagne | NC | NON |
| Dir. de Restaurant | **Popeyes France** | Nantes | Bonus 10% | NON |

---

## Plateformes à consulter régulièrement

| Plateforme | Lien | Fréquence |
|---|---|---|
| LinkedIn | [Directeur régional restauration](https://fr.linkedin.com/jobs/directeur-regional-emplois) | Quotidienne |
| Indeed Bordeaux | [Dir. restaurant Bordeaux](https://fr.indeed.com/q-directeur-restaurant-l-bordeaux-(33)-emplois.html) | Bi-hebdo |
| Macarons Recrutement | [Cabinet CHR](https://www.macarons-recrutement.com) | Hebdo |
| L'Hôtellerie-Restauration | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Bi-hebdo |
| APEC | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Bi-hebdo |
| Hellowork | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | Hebdo |

---

## Votre profil est transposable vers

- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme**
- Directeur d'exploitation — **services à la personne / EHPAD**
- Directeur multi-sites — **coiffure / beauté / fitness / loisirs**

Ajoutez ces termes dans la liste `MOTS_CLES` du script pour élargir la recherche automatique.
