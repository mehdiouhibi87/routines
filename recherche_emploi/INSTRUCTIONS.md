# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé) |
| `offres_trouvees_manuellement.csv` | 12 offres de départ à importer |

---

## Option 1 — Script automatique Google Apps Script ✅ (recommandé)

> Recherche **automatique et hebdomadaire** sur **France Travail** (ex Pôle Emploi).
> Couvre **18 départements**, **16 critères de recherche**, **5 secteurs**.

### Étape 1 — Identifiants API France Travail (5 min, 100% gratuit)

1. Aller sur [francetravail.io/data/api](https://francetravail.io/data/api)
2. Créer un compte gratuit
3. **Mes applications** → **Créer une application**
4. Ajouter l'API : **"Offres d'emploi v2"**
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
6. **Enregistrer** (Ctrl+S)
7. Cliquer sur **▶ Exécuter** → choisir `searchJobs`
8. Autoriser les permissions → Attendre ~3-4 min

### Résultat automatique dans le Google Sheet

Le sheet se remplira avec **2 onglets** :

**Onglet "Offres Emploi"** (colonnes) :
| Colonne | Contenu |
|---|---|
| Titre du poste | Intitulé exact de l'offre |
| Entreprise | Nom ou "Non communiqué" |
| Ville | Localisation précise |
| Département | Code + nom + ville principale |
| Secteur | 🍽️ Restauration / 🏨 Hôtellerie / 🛒 Retail… |
| Contrat | CDI, CDD, Intérim… |
| Salaire Min / Max | Si renseigné |
| Publié le | Date jj/mm/aaaa |
| Offre | Lien cliquable "Voir l'offre" |
| **Statut** | Menu déroulant : À postuler / Postulé / Entretien / Refusé / Abandonné |
| Notes perso | Colonne libre |
| Description | Extrait 400 caractères |

**Onglet "Statistiques"** :
- Total offres trouvées
- Répartition par département
- Répartition par secteur

### Activer le refresh automatique hebdomadaire

Dans le sheet, menu **🔍 Recherche Emploi** → **Activer le refresh automatique (lundi 7h)**
→ La recherche se relancera seule chaque lundi matin.

---

## Option 2 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient **12 offres de départ**.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : **virgule**

---

## Couverture géographique

**18 départements** — de Brest à Bordeaux :

| Région | Départements |
|---|---|
| Bretagne | Finistère (29), Côtes-d'Armor (22), Morbihan (56), Ille-et-Vilaine (35) |
| Pays de la Loire | Loire-Atlantique (44), Vendée (85), Maine-et-Loire (49), Sarthe (72), Mayenne (53) |
| Poitou-Charentes | Deux-Sèvres (79), Vienne (86), Charente-Maritime (17), Charente (16) |
| Limousin | Haute-Vienne (87), Corrèze (19) |
| Périgord / Lot | Dordogne (24), Lot-et-Garonne (47) |
| Gironde | Gironde (33) — **Bordeaux** |

---

## Secteurs couverts (transposable hors restauration)

| Secteur | Mots-clés recherchés |
|---|---|
| 🍽️ Restauration | directeur opérations / multi-sites / exploitation / régional / collective |
| 🏨 Hôtellerie | directeur opérations / multi-sites / exploitation hôtel |
| 🛒 Retail | directeur régional / multi-sites distribution / opérations commerce |
| 🏥 Services | directeur opérations services à la personne / multi-sites / exploitation réseau |
| 🎯 Loisirs | directeur opérations loisirs / multi-sites fitness |

---

## Sites à consulter manuellement (protection anti-scraping)

Ces plateformes sont actives mais inaccessibles automatiquement :

| Plateforme | Lien direct | Volume |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | ~374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |
| **Macarons Recrutement** | [macarons-recrutement.com](https://www.macarons-recrutement.com) | Spécialisé CHR |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional Grand Ouest |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
