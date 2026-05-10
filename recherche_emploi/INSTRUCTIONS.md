# Recherche Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Secteur : Restauration & transposable

---

## Fichiers disponibles

| Fichier | Description |
|---|---|
| `google_apps_script.js` | Script automatique Google Sheets (recommandé — sans installation) |
| `recherche_emploi.py` | Script Python alternatif (plus puissant, requiert Python 3.9+) |
| `offres_trouvees_manuellement.csv` | 20 offres collectées manuellement — importable immédiatement |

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

## Option 2 — Script Python (ligne de commande)

> Plus puissant, tourne en local. Idéal si vous préférez éviter Apps Script.

```bash
# Installation
pip install requests gspread google-auth

# Export CSV uniquement (sans Google Sheets)
python recherche_emploi.py --csv-only

# Avec Google Sheets (nécessite credentials.json service account)
python recherche_emploi.py --sheet "Mon Sheet de Recherche"

# Avec Google Sheets ET export CSV local
python recherche_emploi.py --sheet "Mon Sheet" --csv

# Credentials via variables d'environnement
export FT_CLIENT_ID=xxx
export FT_CLIENT_SECRET=yyy
python recherche_emploi.py --csv-only
```

**Setup Google Sheets pour Python :**
1. [console.cloud.google.com](https://console.cloud.google.com) → Nouveau projet
2. APIs & Services → Activer **Google Sheets API** + **Google Drive API**
3. Identifiants → Compte de service → Créer une clé **JSON**
4. Sauvegarder sous `credentials.json` (même dossier que le script)
5. Partager votre Google Sheet avec l'email du compte de service (vu dans le JSON)

---

## Option 3 — Importation CSV immédiate

Le fichier `offres_trouvees_manuellement.csv` contient 20 offres/sources trouvées lors de la recherche initiale.

1. Ouvrir Google Sheets
2. **Fichier** → **Importer** → `offres_trouvees_manuellement.csv`
3. Séparateur : virgule

---

## Plateformes à surveiller manuellement

Ces sites n'ont pas pu être scrapés automatiquement (protection anti-bot) mais sont très actifs :

| Plateforme | Lien direct | Nb offres estimé |
|---|---|---|
| **LinkedIn** | [Directeur restauration Nantes](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois-nantes) | 14–21 actives |
| **Hellowork** | [Dir. opérations Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) | 374 offres |
| **Indeed Aquitaine** | [Dir. restaurant Aquitaine](https://fr.indeed.com/Aquitaine-Emplois-Directeur-De-Restaurant) | 400+ |
| **Macarons Recrutement** | [Cabinet spécialisé CHR](https://www.macarons-recrutement.com) | Spécialisé restauration |
| **L'Hôtellerie-Restauration** | [Postes direction](https://www.lhotellerie-restauration.fr/emplois/direction) | Spécialisé secteur |
| **Carrière Restauration** | [carriere-restauration.com](https://carriere-restauration.com/) | Spécialisé |
| **OuestJob** | [Dir. exploitation Brest](https://www.ouestjob.com/brest-29200-emplois-directeur-d-exploitation.html) | Régional |
| **Bretagne Emploi Tourisme** | [bretagne-emploi-tourisme.com](https://bretagne-emploi-tourisme.com/emploi/) | Régional spécialisé |
| **APEC** | [Dir. opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) | Cadres uniquement |

---

## Profil transposable hors restauration

Votre profil (management, multi-sites, développement) correspond aussi à :
- Directeur régional — **retail / grande distribution**
- Directeur des opérations — **hôtellerie / tourisme**
- Directeur d'exploitation — **services à la personne / santé**
- Directeur multi-sites — **coiffure / beauté / fitness**

Ajoutez ces termes dans le script (`MOTS_CLES`) pour élargir la recherche.
