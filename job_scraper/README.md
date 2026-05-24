# 🔍 Job Scraper — Directeur des Opérations / Multi-sites

Scraper automatique d'offres d'emploi pour des postes de **Directeur des Opérations** ou **Directeur Multi-Sites** dans la restauration et autres secteurs, sur l'axe **Brest → Bordeaux** (Ouest de la France).

**Sources** : API officielle France Travail (Pôle Emploi)  
**Export** : Google Sheets (avec 6 onglets structurés) + CSV de secours

---

## 🗂️ Ce que vous obtiendrez dans Google Sheets

| Onglet | Contenu |
|---|---|
| 📋 Toutes les offres | 100 % des offres trouvées |
| 🍽️ Restauration | Offres identifiées comme liées à la restauration |
| 📍 Bretagne | Finistère, Côtes-d'Armor, Ille-et-Vilaine, Morbihan |
| 📍 Pays de la Loire | Loire-Atlantique, Vendée, Maine-et-Loire |
| 📍 Nouvelle-Aquitaine | Gironde, Charente-Maritime, Landes, Pyrénées-Atlantiques… |
| 📊 Suivi candidatures | Tableau de bord avec statut, date contact, notes |

Chaque offre contient : titre, entreprise, ville, région, contrat, salaire, date, description, lien direct.

---

## ⚙️ Installation — 10 minutes chrono

### 1. Prérequis
- Python 3.10+ installé
- Compte Google

### 2. Installer les dépendances

```bash
cd job_scraper
pip install -r requirements.txt
```

### 3. Configurer l'API France Travail (gratuit)

1. Rendez-vous sur **https://francetravail.io**
2. Cliquez **"Se connecter"** → Créez un compte (gratuit)
3. Dans le **Catalogue des API**, cherchez **"Offres d'emploi v2"**
4. Cliquez **"S'abonner"** → Créez une **Application**
5. Récupérez votre **Client ID** et **Client Secret**
6. Copiez le fichier de config :
   ```bash
   cp config.env.example config.env
   ```
7. Ouvrez `config.env` et renseignez vos identifiants :
   ```
   FT_CLIENT_ID=votre_client_id
   FT_CLIENT_SECRET=votre_client_secret
   ```

### 4. Configurer Google Sheets (export automatique)

#### A. Créer le projet Google Cloud

1. Allez sur **https://console.cloud.google.com**
2. Créez un **nouveau projet** (ex: "job-scraper")
3. Dans "APIs et services" → **"Activer les APIs"**
4. Activez **"Google Sheets API"** ET **"Google Drive API"**

#### B. Créer un compte de service

1. "APIs et services" → **"Identifiants"** → **"Créer des identifiants"** → **"Compte de service"**
2. Donnez-lui un nom (ex: "job-scraper-bot")
3. Cliquez sur le compte créé → **"Clés"** → **"Ajouter une clé"** → **"JSON"**
4. Un fichier `.json` se télécharge → **renommez-le `gs_credentials.json`** et placez-le dans ce dossier

#### C. Partager votre Google Sheet avec le bot

1. Ouvrez (ou créez) un Google Sheet
2. Notez le nom exact du sheet (ex: "Offres Emploi — Directeur Opérations")
3. Cliquez **"Partager"** → entrez l'email du compte de service
   *(visible dans `gs_credentials.json` → champ `"client_email"`)*
4. Donnez les droits **"Éditeur"**
5. Mettez le même nom dans `config.env` :
   ```
   GS_SHEET_NAME=Offres Emploi — Directeur Opérations
   ```

> **Note :** Si le sheet n'existe pas, le script le créera automatiquement.  
> Il faudra ensuite l'associer à votre Drive manuellement ou via le lien affiché.

---

## 🚀 Lancement

```bash
python job_scraper.py
```

Le script :
1. Se connecte à l'API France Travail
2. Lance ~50 recherches croisées (mots-clés × départements × secteurs)
3. Déduplique les résultats
4. Exporte dans Google Sheets (6 onglets) ET sauvegarde un CSV local

**Durée estimée** : 5 à 15 minutes selon le nombre d'offres trouvées.

---

## 📍 Zone géographique couverte

| Région | Départements |
|---|---|
| **Bretagne** | 29 (Brest, Quimper), 22 (Saint-Brieuc), 35 (Rennes), 56 (Vannes, Lorient) |
| **Pays de la Loire** | 44 (Nantes), 85 (Vendée), 49 (Angers) |
| **Poitou-Charentes** | 17 (La Rochelle), 79, 86, 16 |
| **Nouvelle-Aquitaine** | 33 (Bordeaux), 47, 24, 40, 64 (Bayonne), 79, 16 |

---

## 🔑 Mots-clés utilisés

**Spécifiques restauration :**
- directeur des opérations restauration
- directeur multi-sites restauration
- directeur régional restauration
- directeur exploitation restauration

**Généraux (par département) :**
- directeur des opérations
- directeur multi-sites
- directeur opérationnel
- directeur régional

**+ recherche par codes NAF restauration** (5610A, 5610B, 5610C, 5621Z…)

---

## 🔄 Automatisation (lancer chaque semaine)

### Linux / Mac (cron)
```bash
crontab -e
# Ajouter cette ligne (tous les lundis à 8h) :
0 8 * * 1 cd /chemin/vers/job_scraper && python job_scraper.py >> scraper.log 2>&1
```

### Windows (Planificateur de tâches)
1. Ouvrez "Planificateur de tâches"
2. "Créer une tâche basique"
3. Déclencheur : hebdomadaire
4. Action : `python C:\chemin\vers\job_scraper.py`

---

## ❓ Dépannage

| Problème | Solution |
|---|---|
| `HTTP 401` | Vérifiez vos Client ID/Secret France Travail |
| `SpreadsheetNotFound` | Vérifiez que le nom du sheet dans `config.env` correspond exactement |
| `PermissionDenied` | Partagez le sheet avec l'email du compte de service |
| Aucune offre trouvée | L'API France Travail peut être en maintenance — réessayez plus tard |
| `ModuleNotFoundError` | Relancez `pip install -r requirements.txt` |

---

## 📞 Liens utiles

- [francetravail.io — Catalogue API](https://francetravail.io/data/api)
- [Documentation API Offres d'emploi](https://francetravail.io/data/documentation)
- [Google Cloud Console](https://console.cloud.google.com)
- [Documentation gspread](https://docs.gspread.org/)
