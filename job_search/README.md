# 🍽️ Recherche d'Emploi - Directeur des Opérations / Multi-Sites Restauration
**Zone géographique : Brest → Bordeaux (arc Atlantique)**

---

## 📊 Résumé des offres trouvées

| # | Titre | Entreprise | Ville | Salaire | ⭐ |
|---|-------|-----------|-------|---------|-----|
| 1 | Directeur Régional | Crescendo Restauration | **Bordeaux** | 50 000€+ + primes + voiture | ⭐⭐⭐⭐⭐ |
| 2 | Responsable Régional d'Exploitation | **ELIOR** | Région Ouest | Cadre | ⭐⭐⭐⭐⭐ |
| 3 | Directeur des Opérations Restauration | Multi (via APEC) | Bretagne/PDL/Bordeaux | Cadre | ⭐⭐⭐⭐⭐ |
| 4 | Directeur Unité Gestion Pôle Restauration | CROUS Nantes | **Nantes** | FPE | ⭐⭐⭐⭐ |
| 5 | Directeur Secteur Management Opérationnel | **SODEXO** | Loire-Atlantique (44) | Cadre | ⭐⭐⭐⭐ |
| 6 | Directeur de Restaurant | Crescendo Restauration | Thouaré/Loire (44) | À négocier | ⭐⭐⭐⭐ |
| 7 | Directeur Régional | De Graët Consulting | Bretagne | À négocier | ⭐⭐⭐ |
| 8 | Directeur/Directrice Restauration | Groupe confidentiel | **Rennes (35)** | NC | ⭐⭐⭐ |
| 9 | Directeur Cuisine Centrale | SODEXO | Nouvelle-Aquitaine | Cadre | ⭐⭐⭐ |
| 10 | Directeur de Restaurant | Crescendo Restauration | Aire-s-l'Adour (40) | À négocier | ⭐⭐⭐ |
| 11 | Directeur de Restaurant | Crescendo Restauration | Saumur (49) | À négocier | ⭐⭐⭐ |

> 📌 **Note** : La majorité des jobboards (Indeed, HelloWork, LinkedIn, APEC, France Travail) bloquent le scraping automatique.
> Les offres ci-dessus sont issues des résultats de recherche Google. D'autres offres sont disponibles directement sur ces plateformes.

---

## 🚀 Méthode 1 — Google Apps Script (RECOMMANDÉ, le plus simple)

**⏱️ Temps : 3 minutes | Aucune installation requise**

1. Ouvrir [Google Sheets](https://sheets.google.com) → créer un nouveau fichier vide
2. Menu **Extensions → Apps Script**
3. Tout sélectionner (Ctrl+A) → coller le contenu de **`google_apps_script.js`**
4. Cliquer **💾 Sauvegarder** (icône disquette)
5. Sélectionner la fonction `creerFeuilleCandidatures` dans le menu déroulant
6. Cliquer **▶️ Exécuter**
7. Autoriser les permissions demandées
8. **Votre Google Sheet est prêt !** 🎉

**Ce que le script crée automatiquement :**
- ✅ Onglet **🍽️ Offres d'emploi** (11 offres avec liens, couleurs par région, filtre)
- ✅ Onglet **📌 Jobboards à surveiller** (15 plateformes avec liens de recherche)
- ✅ Onglet **📋 Suivi candidatures** (tableau de bord avec validation)
- ✅ Onglet **📊 Stats & Résumé** (synthèse + actions immédiates)
- ✅ **Menu personnalisé** "🍽️ Recherche Emploi" dans Google Sheets

---

## 🐍 Méthode 2 — Python + API Google Sheets

**⏱️ Temps : 15 minutes | Nécessite Python**

### Installation

```bash
pip install requests beautifulsoup4 pandas gspread google-auth lxml
```

### Configuration Google API

1. Aller sur [console.cloud.google.com](https://console.cloud.google.com)
2. Créer un projet → **APIs & Services** → Activer :
   - `Google Sheets API`
   - `Google Drive API`
3. **Identifiants → Compte de service** → Télécharger le JSON
4. Renommer le fichier en `credentials.json` dans ce dossier
5. (Optionnel) Dans le JSON, copier l'email du compte de service

### Utilisation

```bash
# Lancer le scraper + export CSV
python scraper_jobboards.py

# Uploader le CSV vers Google Sheets
python upload_to_google_sheets.py

# Uploader un CSV existant
python upload_to_google_sheets.py --csv offres_emploi_directeur_operations.csv

# Utiliser OAuth2 (ouvre le navigateur)
python upload_to_google_sheets.py --oauth
```

---

## 🔍 Sites à consulter MANUELLEMENT (PRIORITÉ)

### 🔴 Quotidien (priorité absolue)

| Site | Lien direct |
|------|-------------|
| **APEC** | [Directeur des opérations restauration](https://www.apec.fr/candidat/recherche-emploi.html/emploi?motsCles=DIRECTEUR+DES+OPERATIONS+Activit%C3%A9+de+Restauration) |
| **LinkedIn** | [Directeur de la restauration](https://fr.linkedin.com/jobs/directeur-de-la-restauration-emplois) |
| **L'Hôtellerie-Restauration** | [Direction](https://www.lhotellerie-restauration.fr/emplois/direction) |

### 🟡 2x par semaine

| Site | Lien direct |
|------|-------------|
| **Indeed.fr** | [Directeur opérations restauration - Bretagne](https://fr.indeed.com/emplois?q=directeur+operations+restauration&l=Bretagne&radius=100) |
| **Indeed.fr** | [Directeur opérations restauration - Nantes](https://fr.indeed.com/emplois?q=directeur+operations+restauration&l=Nantes) |
| **Indeed.fr** | [Directeur opérations restauration - Bordeaux](https://fr.indeed.com/emplois?q=directeur+operations+restauration&l=Bordeaux) |
| **HelloWork** | [Directeur des opérations - Bretagne](https://www.hellowork.com/fr-fr/emploi/metier_directeur-des-operations-region_bretagne.html) |
| **France Travail** | [Directeur de restaurant](https://candidat.francetravail.fr/offres/emploi/directeur-de-restaurant/s24m10) |

### 🟢 Hebdomadaire

| Site | Lien direct |
|------|-------------|
| **Michael Page HRT** | [Direction de restaurant](https://www.michaelpage.fr/jobs/direction-de-restaurant) |
| **Elior** | [Offres emploi](https://www.elior.fr/nous-rejoindre/offres-emploi) |
| **Sodexo** | [Management opérationnel](https://sodexo-recrute.talent-soft.com/offre-de-emploi/liste-toutes-offres.aspx?changefacet=1&facet_JobFamily=1612) |
| **Crescendo Restauration** | [Toutes offres](https://www.crescendo-restauration.fr/offres-emplois/) |
| **Compass Group** | [Annonces](https://recrute.compass-group.fr/fr/annonces) |
| **Ansamble** | [Offres emploi](https://www.ansamble.fr/rejoignez-nous/offres-emploi) |
| **Glassdoor** | [Directeur restauration Rennes](https://www.glassdoor.fr/Emploi/rennes-directeur-de-la-restauration-emplois-SRCH_IL.0,6_IC2949687_KO7,35.htm) |

---

## 🎯 Actions immédiates recommandées

1. **[URGENT]** Postuler CRESCENDO RESTAURATION - Directeur Régional Bordeaux (50k€+)
2. **[URGENT]** Postuler/contacter ELIOR - Responsable Régional Exploitation
3. **Vérifier** SODEXO - Management Opérationnel Loire-Atlantique
4. **Créer alertes emploi** sur APEC + LinkedIn (mots-clés: "directeur opérations restauration")
5. **Contacter** cabinet De Graët Consulting (Nantes: ✉️ nantes@de-graet.fr)
6. **Contacter** RESO France (agence spécialisée CHR Bretagne/PDL)
7. **S'inscrire** sur Carrière Restauration

---

## 📁 Fichiers du projet

```
job_search/
├── README.md                        ← Ce fichier
├── google_apps_script.js            ← Script Google Apps (méthode recommandée)
├── scraper_jobboards.py             ← Scraper Python
├── upload_to_google_sheets.py       ← Upload vers Google Sheets (Python)
└── jobs_found.csv                   ← Données brutes CSV
```

---

*Données collectées le 26/05/2026 — Zone: Brest → Bordeaux*
