# 🔍 Scraper Offres Emploi — Directeur des Opérations / Multi-sites
## Zone : Brest → Bordeaux | Restauration & secteurs transposables

---

## ✅ Solution en 2 minutes : Google Apps Script (aucune installation)

**C'est la méthode la plus simple et la plus rapide.**

### Étapes :

1. **Créez un Google Sheet** sur [sheets.google.com](https://sheets.google.com)
2. Cliquez sur **Extensions → Apps Script**
3. **Copiez-collez** tout le contenu du fichier `google_apps_script.js`
4. Cliquez sur **▶ Exécuter** → sélectionnez `importerOffresEmploi`
5. Autorisez les permissions (compte Google requis)
6. **Retournez dans votre Sheet** → les offres sont là ! 🎉

Le script crée automatiquement :
- Un onglet **"Offres Emploi"** avec les 9 offres identifiées, formaté professionnellement
- Un onglet **"Sources & Liens"** avec les 25 sites à surveiller, avec liens cliquables
- Un menu **"🔍 Recherche Emploi"** dans votre Sheet

---

## 🐍 Solution avancée : Script Python (scraping automatique)

Pour actualiser les offres automatiquement depuis votre machine :

### Installation
```bash
pip install requests beautifulsoup4 gspread google-auth lxml
```

### Configuration Google Sheets
1. Aller sur [console.cloud.google.com](https://console.cloud.google.com)
2. Créer un projet → activer **Google Sheets API** + **Google Drive API**
3. Créer un **compte de service** → télécharger le JSON
4. Partager votre Google Sheet avec l'email du compte de service
5. Dans `scraper_jobs.py`, renseigner :
   ```python
   GOOGLE_CREDENTIALS_FILE = "credentials.json"
   SPREADSHEET_ID          = "votre_id_ici"  # dans l'URL du Sheet
   ```

### Lancement
```bash
python scraper_jobs.py
```

---

## 📊 Offres identifiées (9 offres confirmées)

| Pertinence | Titre | Localisation | Source |
|-----------|-------|--------------|--------|
| ⭐⭐⭐ | Directeur des Opérations Restauration H/F | Ouest France | Talentup |
| ⭐⭐⭐ | Directeur Régional Bretagne/Loire/Normandie | Rennes (35) | APEC |
| ⭐⭐⭐ | Directeur des Opérations — Développement 2026-2027 | Paris/Ouest | LeaderIA |
| ⭐⭐⭐ | Directeur Multi-Établissements H-R | Aquitaine | L'Hôtellerie-R. |
| ⭐⭐⭐ | Directeur Régional Elior H/F | Bretagne/Loire | Elior Group |
| ⭐⭐ | Responsable Régional Sodexo H/F | Bordeaux (33) | Sodexo |
| ⭐⭐ | Directeur Régional Sud-Ouest (CHR) | Bordeaux (33) | APEC |
| ⭐⭐ | Directeur Hôtel-Restaurant 4★ | Bordeaux (33) | Les-Offres |
| ⭐⭐ | Directeur de la Restauration (collect.) | National | Michael Page |

---

## 🔗 Sites à surveiller (2× par semaine)

**Spécialisés Restauration :**
- [L'Hôtellerie-Restauration — Direction](https://www.lhotellerie-restauration.fr/emplois/direction)
- [L'Hôtellerie-Restauration — Bretagne](https://www.lhotellerie-restauration.fr/emploi/bretagne)
- [L'Hôtellerie-Restauration — Nouvelle-Aquitaine](https://www.lhotellerie-restauration.fr/emploi/nouvelle-aquitaine)
- [L'Hôtellerie-Restauration — Directeur Régional](https://www.lhotellerie-restauration.fr/emploi-directeur-regional)
- [Restaff — Recrutement Restauration](https://www.restaff.fr/)
- [Elior Group — Offres](https://eliorgroup.gestmax.fr/search)

**Cadres / Exécutifs :**
- [APEC — Directeur Opérationnel Restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+OPERATIONNEL+RESTAURATION)
- [APEC — Directeur Multi-sites](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=directeur+multi-sites)
- [APEC — Directeur Régional Nord-Ouest](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=Directeur+r%C3%A9gional+Nord-Ouest)
- [Michael Page — Directeur Opérations Hôtellerie](https://www.michaelpage.fr/jobs/directeur-des-op%C3%A9rations/h%C3%B4tellerie-restauration-tourisme)
- [Cadremploi — Directeur Opérations](https://www.cadremploi.fr/emploi/liste_offres.html?kw=directeur+des+operations+restauration)

**Généralistes :**
- [Indeed — Directeur Opérationnel Restaurants](https://fr.indeed.com/Emplois-Directeur-Operationnel-Restaurants)
- [Hellowork — 250+ Directeur des Opérations](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations.html)
- [LinkedIn — Responsable Restauration](https://fr.linkedin.com/jobs/responsable-restauration-emplois)
- [Welcome to the Jungle](https://www.welcometothejungle.com/fr/jobs?query=directeur+operations+restauration)
- [Talentup — Bretagne](https://talentup.com/Offre-Emploi/Recherche/Localisation-en-Bretagne/emploi.html)

---

## 💡 Conseils stratégiques

### Mots-clés à utiliser sur chaque site
```
"directeur des opérations" restauration
"directeur multi-sites" restauration  
"directeur régional" restauration
"directeur opérationnel" restauration
"directeur de zone" restauration
```

### Créer des alertes email
- **APEC** : Mon espace → Alertes emploi
- **Indeed** : Bouton "Créer une alerte" en bas de chaque recherche
- **LinkedIn** : "Définir une alerte emploi"
- **Hellowork** : Alerte par email disponible sur chaque recherche

### Secteurs à cibler en parallèle (transposition)
1. **Restauration collective** (Elior, Sodexo, Compass, API, Newrest)
2. **Grande distribution** (directeur régional)
3. **Franchise multi-sites** (toute enseigne)
4. **Hôtellerie** (directeur multi-établissements)
5. **Services aux entreprises** (facility management)

---

## 📁 Structure des fichiers

```
job_scraper/
├── scraper_jobs.py         # Script Python (scraping + Google Sheets API)
├── google_apps_script.js   # Script Google Apps (méthode rapide)
└── README.md               # Ce fichier
```

---

*Généré le 2026-05-23 | Zone : Brest → Bordeaux*
