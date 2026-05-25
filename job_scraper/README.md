# 🍽️ Scraper Emploi – Directeur des Opérations / Multi-Sites
## Zone : Brest → Bordeaux | Secteur Restauration & HCR

---

## 📋 Ce que fait ce script

| Fonctionnalité | Détail |
|---|---|
| 🔍 Sources | France Travail API + HelloWork + APEC + offres pré-collectées |
| 📍 Zone | Bretagne, Pays de la Loire, Nouvelle-Aquitaine (depts 29,22,56,35,44,85,49,17,33,40,64) |
| 💼 Postes | Directeur opérations, Directeur multi-sites, Directeur régional, Responsable régional |
| 📊 Export | Google Sheets (automatique) + CSV (toujours généré) |
| 🎨 Mise en forme | Couleurs par statut, en-têtes, liens cliquables |

---

## ⚡ Installation

```bash
# Cloner / se placer dans le dossier
cd job_scraper

# Installer les dépendances
pip install requests gspread google-auth google-auth-oauthlib beautifulsoup4 lxml
```

---

## 🔑 Configuration (2 étapes)

### Étape 1 – API France Travail (GRATUIT)

1. Aller sur **[https://francetravail.io](https://francetravail.io)**
2. Créer un compte → "Mes applications" → "Créer une application"
3. S'abonner à **"API Offres d'emploi v2"**
4. Copier `Client ID` et `Client Secret`
5. Les renseigner dans `scraper_emploi.py` :

```python
FT_CLIENT_ID     = "votre_client_id_ici"
FT_CLIENT_SECRET = "votre_client_secret_ici"
```

### Étape 2 – Google Sheets (Service Account)

1. Aller sur **[https://console.cloud.google.com](https://console.cloud.google.com)**
2. Créer un projet (ou en sélectionner un)
3. **APIs & Services** → **Activer** :
   - "Google Sheets API"
   - "Google Drive API"
4. **Credentials** → **Create Credentials** → **Service Account**
   - Donner un nom, cliquer "Done"
5. Cliquer sur le service account créé → **Keys** → **Add Key** → **JSON**
6. Télécharger le fichier JSON → le renommer `google_credentials.json`
7. Le placer dans le dossier `job_scraper/`

8. **Créer votre Google Sheet** :
   - Ouvrir [https://sheets.google.com](https://sheets.google.com) → Nouveau classeur
   - Copier l'ID dans l'URL : `https://docs.google.com/spreadsheets/d/**ID_ICI**/edit`
   - Dans le sheet, **Partager** avec l'email du Service Account (ex: `monapp@monprojet.iam.gserviceaccount.com`)

9. Mettre à jour `scraper_emploi.py` :

```python
GOOGLE_CREDENTIALS_FILE = "google_credentials.json"
SPREADSHEET_ID          = "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms"  # votre ID
WORKSHEET_NAME          = "Offres Emploi"
```

---

## 🚀 Lancement

```bash
python scraper_emploi.py
```

### Sans configuration API (mode minimal)

Le script fonctionne même sans credentials :
- ✅ Génère un **CSV** `offres_emploi.csv` avec les offres pré-collectées
- ✅ Peut être importé dans Google Sheets manuellement : **Fichier → Importer**

---

## 📊 Structure du Google Sheet

| Colonne | Description |
|---|---|
| **Source** | Site d'origine (France Travail, APEC, etc.) |
| **Titre** | Intitulé du poste |
| **Entreprise** | Nom de la société |
| **Ville** | Localisation |
| **Département** | Numéro de département |
| **Type de contrat** | CDI, CDD... |
| **Salaire** | Fourchette si indiquée |
| **Description** | Résumé du poste |
| **Date de publication** | Date de l'offre |
| **Lien** | URL directe de l'offre |
| **Statut** | À contacter / Postulé / Entretien / Refusé |
| **Notes** | Vos notes personnelles |

### 🎨 Code couleur automatique

| Couleur | Statut |
|---|---|
| 🟢 Vert clair | À contacter |
| 🟡 Jaune | À vérifier |
| 🔵 Bleu clair | À rechercher |
| 🟠 Orange | Postulé |
| 🔴 Rouge clair | Refusé |
| 💚 Vert foncé | Entretien |

---

## 🔄 Automatisation (optionnel)

### Lancer toutes les semaines (cron Linux/Mac)
```bash
# Éditer crontab
crontab -e

# Ajouter cette ligne (lancement chaque lundi à 8h00)
0 8 * * 1 cd /chemin/vers/job_scraper && python scraper_emploi.py
```

### Windows Task Scheduler
Créer une tâche planifiée pointant vers `python scraper_emploi.py`

---

## 🗺️ Départements couverts

```
Bretagne           : 29 (Brest), 22 (St-Brieuc), 56 (Vannes), 35 (Rennes)
Pays de la Loire   : 44 (Nantes), 85 (Vendée), 49 (Angers)
Nouvelle-Aquitaine : 17 (La Rochelle), 33 (Bordeaux), 40 (Landes), 64 (Pyrénées-Atl.)
```

---

## 🏢 Entreprises à cibler directement

| Entreprise | Site recrutement | Type |
|---|---|---|
| Elior | elior.fr/rejoignez-nous | Restauration collective |
| Sodexo | sodexo.com/fr | Restauration collective |
| Compass (Eurest) | compass-group.fr | Restauration collective |
| Crescendo Restauration | crescendo-restauration.fr/recrutement | Restauration traditionnelle |
| Burger King | nosoffres.burgerking.fr | Restauration rapide |
| McDonald's | mcdonalds-recrute.fr | Restauration rapide |
| Newrest | newrest.com | Restauration aéroportuaire |
| Areas | areas.com | Restauration voyage |

---

## 📬 Cabinets de recrutement spécialisés HCR

| Cabinet | Spécialité |
|---|---|
| **Michael Page HCR** | michaelpage.fr | 
| **VIDAL Associates** | vidal-associates.com |
| **Robert Half** | roberthalf.fr |
| **RESO France** (Rennes/Nantes) | resofrance.fr |
| **Talent Program** (Rennes) | talentprogram.fr |

---

*Script généré le 2026-05-25 | Zone : Brest → Bordeaux*
