# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 20 offres collectées manuellement (import immédiat) |

---

## Option 1 — Script automatique Google Apps Script (recommandé)

Le script crée **2 onglets** dans votre Google Sheet :
- `📡 France Travail (API)` — offres fraîches via l'API officielle (18 départements × 10 mots-clés)
- `📋 Offres Manuelles` — 13 offres/sources collectées manuellement

### Étape 1 — Obtenir les identifiants API France Travail (5 min, gratuit)

1. Aller sur [francetravail.io](https://francetravail.io/data/api)
2. Créer un compte (gratuit)
3. **Mes applications** → **Créer une application**
4. Ajouter l'API : **Offres d'emploi v2**
5. Copier le `CLIENT_ID` et le `CLIENT_SECRET`

### Étape 2 — Configurer le Google Sheet

1. Ouvrir un **nouveau Google Sheet**
2. Menu **Extensions** → **Apps Script**
3. Effacer le contenu existant, coller `google_apps_script.js`
4. Remplacer :
   ```javascript
   const CLIENT_ID     = 'VOTRE_CLIENT_ID';
   const CLIENT_SECRET = 'VOTRE_CLIENT_SECRET';
   ```
5. **▶ Exécuter** → `searchJobs` → autoriser les permissions → attendre ~2 min

> **Sans credentials API** : cliquer sur `loadManualOffersOnly` — les offres manuelles se chargent immédiatement, sans compte.

### Ce que vous obtenez

Chaque offre affiche :
- Titre · Entreprise · Ville · Région
- Type de contrat · Salaire min/max
- Date de publication · Lien cliquable
- Extrait de description · **Colonne Statut** (À contacter / Postulé / Refus…)

**18 départements couverts :** Finistère, Côtes-d'Armor, Morbihan, Ille-et-Vilaine, Loire-Atlantique, Vendée, Maine-et-Loire, Sarthe, Mayenne, Deux-Sèvres, Vienne, Charente-Maritime, Charente, Haute-Vienne, Corrèze, Dordogne, Lot-et-Garonne, Gironde

**10 critères de recherche :** directeur opérations restauration, directeur multi-sites, directeur exploitation, directeur régional, directeur d'exploitation hôtellerie, responsable opérations, directeur de restaurant, area manager, directeur secteur restauration collective, responsable multi-restaurants

---

## Option 2 — Importation CSV immédiate (sans compte)

Le fichier `offres_trouvees_manuellement.csv` contient **20 offres/sources** collectées manuellement.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule**

---

## Plateformes à surveiller régulièrement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Volume estimé |
|---|---|---|
| **LinkedIn** | [Dir. restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–60 offres actives |
| **HelloWork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **Macarons Recrutement** | [macarons-recrutement.com](https://www.macarons-recrutement.com) | Cabinet spécialisé CHR |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OptionCarrière** | [Dir. régional NA](https://www.optioncarriere.com/emploi-directeur-regional-restauration/nouvelle-aquitaine-24102.html) | 15 offres NA |

---

## Cabinets de recrutement à contacter directement

Ces cabinets sont spécialisés sur le secteur CHR (cafés, hôtels, restaurants) et recrutent en France comme à l'international :

| Cabinet | Spécialité |
|---|---|
| [Macarons Recrutement](https://www.macarons-recrutement.com) | CHR haut de gamme, Bretagne |
| [Michael Page Hôtellerie-Restauration](https://www.michaelpage.fr/recrutement/h%C3%B4tellerie-restauration-tourisme) | Cadres direction, national |
| [CIRCA RH](https://www.circa-rh.com/) | Luxe, restauration haut de gamme |
| [Oui Chef! Recrutement](https://www.ouichefrecrutement.com/) | CHR, France & international |
| [Potentiel Conseil](https://www.potentiel-conseil.fr/entreprises/secteurs/tourisme-hotellerie-restauration/) | Cadres direction, national |
| [RESO 44 Nantes](https://resofrance.fr/reso-44-recrutement-hotellerie-restauration-nantes/) | Spécialisé Nantes/Pays de la Loire |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :

| Secteur | Titre recherché |
|---|---|
| Retail / Grande distribution | Directeur régional |
| Hôtellerie / Tourisme | Directeur des opérations |
| Services à la personne / Santé | Directeur d'exploitation |
| Coiffure / Beauté / Fitness | Directeur multi-sites |
| Logistique / Transport | Directeur des opérations |

Ajoutez ces termes dans `MOTS_CLES` dans le script pour élargir la recherche automatique.
